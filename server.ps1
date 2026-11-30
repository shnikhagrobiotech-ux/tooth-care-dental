# Tooth Care Dental & Implants - High Performance Dual-Stack Multi-Device Server
param(
    [int]$Port = 8080
)

$RootPath = $PSScriptRoot
if (-not $RootPath) {
    $RootPath = (Get-Location).Path
}

# 1. Clean up any previous server holding this port
try {
    $conns = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue | Where-Object { $_.State -eq 'Listen' }
    foreach ($conn in $conns) {
        $procId = $conn.OwningProcess
        if ($procId -and $procId -ne $PID) {
            Write-Host "Releasing port $Port from previous process (PID $procId)..." -ForegroundColor Yellow
            Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
        }
    }
    Start-Sleep -Milliseconds 400
} catch {}

# 2. Detect Real Wi-Fi IP (filtering out WSL/Hyper-V virtual switches)
$wifiIp = (Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object { 
    $_.InterfaceAlias -match 'Wi-Fi|WLAN|Wireless' -and 
    $_.InterfaceAlias -notmatch 'vEthernet|Loopback|Virtual|Default Switch' -and
    $_.IPAddress -notmatch '^(127\.|169\.254\.)'
} | Select-Object -First 1).IPAddress

if (-not $wifiIp) {
    $wifiIp = (Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object { 
        $_.IPAddress -match '^192\.168\.' -or ($_.IPAddress -match '^10\.' -and $_.InterfaceAlias -notmatch 'vEthernet')
    } | Select-Object -First 1).IPAddress
}

if (-not $wifiIp) { $wifiIp = "192.168.100.63" }

# 3. Compile Dual-Stack C# Server (Supports IPv4 + IPv6 localhost + LAN simultaneously)
$csharpCode = @"
using System;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Collections.Generic;

public class ToothCareDualServer {
    private TcpListener listener;
    private string rootDir;
    private bool isRunning;
    private static readonly Dictionary<string, string> mimeTypes = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) {
        { ".html", "text/html; charset=utf-8" },
        { ".htm", "text/html; charset=utf-8" },
        { ".css", "text/css; charset=utf-8" },
        { ".js", "application/javascript; charset=utf-8" },
        { ".json", "application/json; charset=utf-8" },
        { ".jpg", "image/jpeg" },
        { ".jpeg", "image/jpeg" },
        { ".png", "image/png" },
        { ".gif", "image/gif" },
        { ".svg", "image/svg+xml" },
        { ".webp", "image/webp" },
        { ".ico", "image/x-icon" },
        { ".woff", "font/woff" },
        { ".woff2", "font/woff2" },
        { ".ttf", "font/ttf" },
        { ".mp4", "video/mp4" },
        { ".webm", "video/webm" }
    };

    public ToothCareDualServer(string path, int port) {
        rootDir = path;
        try {
            listener = new TcpListener(IPAddress.IPv6Any, port);
            listener.Server.DualMode = true;
        } catch {
            listener = new TcpListener(IPAddress.Any, port);
        }
    }

    public void Start() {
        listener.Start(100);
        isRunning = true;
        while (isRunning) {
            try {
                var client = listener.AcceptTcpClient();
                ThreadPool.QueueUserWorkItem(HandleClient, client);
            } catch {
                if (!isRunning) break;
            }
        }
    }

    public void Stop() {
        isRunning = false;
        try { listener.Stop(); } catch {}
    }

    private void HandleClient(object obj) {
        using (var client = (TcpClient)obj) {
            try {
                client.ReceiveTimeout = 4000;
                client.SendTimeout = 4000;
                using (var stream = client.GetStream()) {
                    var reader = new StreamReader(stream, Encoding.UTF8);
                    string requestLine = reader.ReadLine();
                    if (string.IsNullOrEmpty(requestLine)) return;

                    var parts = requestLine.Split(' ');
                    if (parts.Length < 2) return;
                    string method = parts[0].ToUpper();
                    string urlPath = parts[1].Split('?')[0];

                    // Drain remaining HTTP request headers so Windows does not send TCP RST on close
                    string headerLine;
                    while (!string.IsNullOrEmpty(headerLine = reader.ReadLine())) { }

                    if (urlPath == "/" || string.IsNullOrWhiteSpace(urlPath)) {
                        urlPath = "/index.html";
                    }

                    urlPath = Uri.UnescapeDataString(urlPath).TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
                    string fullPath = Path.Combine(rootDir, urlPath);

                    if (File.Exists(fullPath)) {
                        string ext = Path.GetExtension(fullPath);
                        string mime = mimeTypes.ContainsKey(ext) ? mimeTypes[ext] : "application/octet-stream";
                        byte[] fileBytes = File.ReadAllBytes(fullPath);

                        string header = "HTTP/1.1 200 OK\r\n" +
                                        "Content-Type: " + mime + "\r\n" +
                                        "Content-Length: " + fileBytes.Length + "\r\n" +
                                        "Access-Control-Allow-Origin: *\r\n" +
                                        "Cache-Control: no-cache\r\n" +
                                        "Connection: close\r\n\r\n";
                        byte[] headerBytes = Encoding.UTF8.GetBytes(header);
                        stream.Write(headerBytes, 0, headerBytes.Length);
                        if (method != "HEAD") {
                            stream.Write(fileBytes, 0, fileBytes.Length);
                        }
                        stream.Flush();
                    } else {
                        string notFound = "HTTP/1.1 404 Not Found\r\nContent-Type: text/plain\r\nContent-Length: 13\r\nConnection: close\r\n\r\n404 Not Found";
                        byte[] nfBytes = Encoding.UTF8.GetBytes(notFound);
                        stream.Write(nfBytes, 0, nfBytes.Length);
                        stream.Flush();
                    }
                    try { client.Client.Shutdown(SocketShutdown.Send); } catch {}
                }
            } catch { }
        }
    }
}
"@

if (-not ([System.Management.Automation.PSTypeName]'ToothCareDualServer').Type) {
    Add-Type -TypeDefinition $csharpCode -Language CSharp
}

$server = New-Object ToothCareDualServer($RootPath, $Port)

$phoneUrl = "http://" + $wifiIp + ":" + $Port + "/"
$laptopUrl1 = "http://127.0.0.1:" + $Port + "/"
$laptopUrl2 = "http://localhost:" + $Port + "/"

Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "  TOOTH CARE DENTAL & IMPLANTS - DUAL-STACK WEB SERVER         " -ForegroundColor Green
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host " Folder Path : $RootPath" -ForegroundColor White
Write-Host ""
Write-Host "[1] LAPTOP / PC PE CHALANE KE LIYE (Chrome / Edge me kholein):" -ForegroundColor Cyan
Write-Host "    Link 1 (Direct IP) : $laptopUrl1" -ForegroundColor Yellow
Write-Host "    Link 2 (Localhost) : $laptopUrl2" -ForegroundColor Yellow
Write-Host ""
Write-Host "[2] MOBILE PHONE PE CHALANE KE LIYE (Same Wi-Fi se connect):" -ForegroundColor Cyan
Write-Host "    Phone Link         : $phoneUrl" -ForegroundColor Green
Write-Host ""
Write-Host "----------------------------------------------------------------" -ForegroundColor Gray
Write-Host " Server active on IPv4 + IPv6 + LAN on Port $Port - Ready!" -ForegroundColor Green
Write-Host " Press Ctrl+C to stop server." -ForegroundColor Gray
Write-Host "================================================================" -ForegroundColor Cyan

try {
    $server.Start()
} finally {
    $server.Stop()
}
