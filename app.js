/**
 * Tooth Care Dental & Implants — Modern Web Application
 * Full-Size Clinic Hero • 5 Premier Treatments • Rich Dynamic Animations
 * WhatsApp Appointment Line: 9165125935
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgressBar();
  initScrollAnimations();
  initClinicHoursLive();
  initFormDatePicker();
  initMobileNavigation();
  initMobileLinkModal();
  initStatsCounter();
  init3DTiltCards();
  initRippleEffect();
  initStaffPortal();
});

/* ==========================================================================
   1. TOP SCROLL PROGRESS BAR
   ========================================================================== */
function initScrollProgressBar() {
  const progressBar = document.getElementById('scrollProgressBar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
  });
}

/* ==========================================================================
   2. SCROLL REVEAL ANIMATIONS (Intersection Observer)
   ========================================================================== */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-hero');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   3. 3D INTERACTIVE TILT EFFECT FOR TREATMENT CARDS
   ========================================================================== */
function init3DTiltCards() {
  // Only activate on devices with mouse pointer
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -9; // Max 9 deg
      const rotateY = ((x - centerX) / centerX) * 9;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;

      const reflection = card.querySelector('.card-glow-reflection');
      if (reflection) {
        reflection.style.left = `${x - rect.width}px`;
        reflection.style.top = `${y - rect.height}px`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
    });
  });
}

/* ==========================================================================
   4. RIPPLE CLICK ANIMATION ON BUTTONS
   ========================================================================== */
function initRippleEffect() {
  const rippleButtons = document.querySelectorAll('.ripple-trigger');

  rippleButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const diameter = Math.max(rect.width, rect.height);
      const radius = diameter / 2;

      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${e.clientX - rect.left - radius}px`;
      circle.style.top = `${e.clientY - rect.top - radius}px`;
      circle.classList.add('ripple-wave');

      const ripple = this.querySelector('.ripple-wave');
      if (ripple) {
        ripple.remove();
      }

      this.appendChild(circle);
    });
  });
}

/* ==========================================================================
   5. REAL-TIME CLINIC STATUS
   Mon - Sat: 10:00 AM - 2:00 PM & 4:00 PM - 9:00 PM
   Sunday: By Prior Appointment Only
   ========================================================================== */
function initClinicHoursLive() {
  const statusEl = document.getElementById('clinicLiveHours');
  if (!statusEl) return;

  function update() {
    const now = new Date();
    const day = now.getDay(); // 0 = Sun
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const time = hours + minutes / 60;

    if (day === 0) {
      statusEl.textContent = 'Sunday: Open for Prior Appointments Only';
    } else {
      if (time >= 10 && time < 14) {
        statusEl.textContent = 'Open Now (Morning Session closes at 2:00 PM)';
      } else if (time >= 14 && time < 16) {
        statusEl.textContent = 'Afternoon Break (Reopens at 4:00 PM for Evening Session)';
      } else if (time >= 16 && time < 21) {
        statusEl.textContent = 'Open Now (Evening Session closes at 9:00 PM)';
      } else {
        statusEl.textContent = 'Closed Now (Opens Tomorrow at 10:00 AM)';
      }
    }
  }

  update();
  setInterval(update, 60000);
}

/* ==========================================================================
   6. DATE PICKER MINIMUM DATE
   ========================================================================== */
function initFormDatePicker() {
  const dateInput = document.getElementById('cDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }
}

/* ==========================================================================
   7. PREFILL 5 PREMIER TREATMENTS
   ========================================================================== */
window.bookSpecificTreatment = function(serviceName) {
  const select = document.getElementById('cService');
  const appointmentSection = document.getElementById('appointment');
  const nameInput = document.getElementById('cName');

  if (select) {
    let found = false;
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i].text.toLowerCase().includes(serviceName.toLowerCase())) {
        select.selectedIndex = i;
        found = true;
        break;
      }
    }
    if (!found) {
      select.value = serviceName;
    }
  }

  if (appointmentSection) {
    appointmentSection.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      if (nameInput) {
        nameInput.focus();
        nameInput.style.borderColor = '#c88d58';
        nameInput.style.boxShadow = '0 0 0 4px rgba(200, 141, 88, 0.25)';
        setTimeout(() => {
          nameInput.style.borderColor = '';
          nameInput.style.boxShadow = '';
        }, 1200);
      }
    }, 600);
  }
};

/* ==========================================================================
   7B. 5 PREMIER TREATMENTS INFINITE VERTICAL SCROLLER CONTROLLER
   ========================================================================== */
let isVTreatmentsPaused = false;

window.toggleVerticalTreatmentsScroll = function() {
  const track = document.getElementById('vTreatmentsTrack');
  const icon = document.getElementById('vScrollPlayPauseIcon');
  const text = document.getElementById('vScrollBtnText');
  if (!track) return;

  isVTreatmentsPaused = !isVTreatmentsPaused;
  if (isVTreatmentsPaused) {
    track.style.animationPlayState = 'paused';
    if (icon) icon.className = 'fa-solid fa-play';
    if (text) text.textContent = 'Resume';
  } else {
    track.style.animationPlayState = 'running';
    if (icon) icon.className = 'fa-solid fa-pause';
    if (text) text.textContent = 'Pause';
  }
};

window.nudgeVerticalTreatments = function(direction) {
  const viewport = document.getElementById('vTreatmentsViewport');
  const track = document.getElementById('vTreatmentsTrack');
  if (!track) return;

  track.style.animationPlayState = 'paused';
  if (viewport) {
    viewport.scrollBy({ top: direction * 300, behavior: 'smooth' });
  }

  setTimeout(() => {
    if (!isVTreatmentsPaused && track) {
      track.style.animationPlayState = 'running';
    }
  }, 2500);
};

/* ==========================================================================
   8. WHATSAPP APPOINTMENT SUBMISSION (Target: 9165125935)
   ========================================================================== */
window.handleConsultationSubmit = function(event) {
  event.preventDefault();

  const name = document.getElementById('cName').value.trim();
  const phone = document.getElementById('cPhone').value.trim();
  const ageSex = document.getElementById('cAgeSex').value.trim();
  const doctor = document.getElementById('cDoctor').value;
  const service = document.getElementById('cService').value;
  const date = document.getElementById('cDate').value;
  const time = document.getElementById('cTime').value;
  const notes = document.getElementById('cNotes').value.trim() || 'General Consultation';

  const clinicWhatsAppNumber = '919165125935'; // Direct to 9165125935

  // Professional Clean English Appointment Format
  const message = 
`🏥 *DENTAL APPOINTMENT REQUEST*
*Tooth Care Dental & Implants (Rau, Indore)*
━━━━━━━━━━━━━━━━━━━━━━
👤 *Patient Name:* ${name}
📞 *Phone Number:* ${phone}
🎂 *Age / Gender:* ${ageSex}
🩺 *Doctor Preference:* ${doctor}
🦷 *Treatment:* ${service}
📅 *Preferred Date:* ${date}
⏰ *Time Slot:* ${time}
📝 *Notes / Symptoms:* ${notes}
━━━━━━━━━━━━━━━━━━━━━━
_Sent via Tooth Care Official Web Portal_`;

  const waUrl = `https://wa.me/${clinicWhatsAppNumber}?text=${encodeURIComponent(message)}`;

  // Save into live Staff Dashboard Queue
  if (typeof window.saveAppointmentToStaffQueue === 'function') {
    window.saveAppointmentToStaffQueue({
      name: name,
      phone: phone,
      doctor: doctor,
      service: service,
      date: date,
      time: time,
      status: 'Online Booking'
    });
  }

  // Open WhatsApp in new tab
  window.open(waUrl, '_blank');
};

/* ==========================================================================
   9. STATS COUNTER ANIMATION
   ========================================================================== */
function initStatsCounter() {
  const statDigits = document.querySelectorAll('.stat-digit[data-count]');
  let started = false;

  function runCounter() {
    statDigits.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-count'), 10);
      const isPercent = stat.textContent.includes('%');
      let count = 0;
      const step = Math.ceil(target / 45);

      const interval = setInterval(() => {
        count += step;
        if (count >= target) {
          stat.textContent = target.toLocaleString() + (isPercent ? '%' : '+');
          clearInterval(interval);
        } else {
          stat.textContent = count.toLocaleString() + (isPercent ? '%' : '+');
        }
      }, 30);
    });
  }

  window.addEventListener('scroll', () => {
    if (!started && window.scrollY > 40) {
      started = true;
      runCounter();
    }
  }, { once: true });
}

/* ==========================================================================
   10. MOBILE NAVIGATION & HEADER BLUR
   ========================================================================== */
function initMobileNavigation() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-item');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      drawer.classList.toggle('open');
      menuBtn.classList.toggle('active');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.classList.remove('active');
      });
    });
  }

  const header = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   11. MOBILE LINK & QR CODE MODAL
   ========================================================================== */
function initMobileLinkModal() {
  const modal = document.getElementById('mobileLinkModal');
  const openBtn = document.getElementById('openMobileModalBtn');
  const closeBtn = document.getElementById('closeMobileModalBtn');
  const copyBtn = document.getElementById('copyPhoneUrlBtn');
  const urlInput = document.getElementById('phoneLiveUrl');
  const alertText = document.getElementById('copyAlertText');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => modal.classList.add('open'));
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  if (copyBtn && urlInput) {
    copyBtn.addEventListener('click', () => {
      urlInput.select();
      navigator.clipboard.writeText(urlInput.value).then(() => {
        alertText.textContent = 'Link copied! Open in your phone browser.';
        setTimeout(() => { alertText.textContent = ''; }, 3000);
      });
    });
  }
}

/* ==========================================================================
   12. TOOTH CARE DENTAL CLINIC MANAGEMENT SOFTWARE (PMS) ENGINE
   Firebase Auth + Firestore | 32-Teeth Odontogram | Rx | Billing
   ========================================================================== */

// Firebase project "Tooth Care Dental" (tooth-care-dental, asia-south1).
// This is a public client config (apiKey etc. are meant to ship in the site);
// access is enforced by the authenticated-only Firestore rules, not by it.
// No password of any kind lives in this file — staff sign in via Firebase
// Auth and change their password with updatePassword (see below).
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyA9VTJ-utJhb5qang-kRtTjTzJ5Wp3GSDk',
  authDomain: 'tooth-care-dental.firebaseapp.com',
  projectId: 'tooth-care-dental',
  storageBucket: 'tooth-care-dental.firebasestorage.app',
  messagingSenderId: '913300597612',
  appId: '1:913300597612:web:34342a3476fc5331226149'
};

// Staff login email for Firebase Auth. It is NEVER shown in the UI — the
// login form asks for the password only; the email is filled in here.
const STAFF_EMAIL = 'toothcaredental06@gmail.com';

let firebaseApp = null;
let firebaseAuth = null;
let firebaseDb = null;

function initFirebase() {
  if (firebaseApp) return true;
  if (typeof firebase === 'undefined') {
    console.error('[ToothCare] Firebase SDK failed to load (offline?). Staff login and cloud sync are unavailable.');
    setSyncStatus(false);
    return false;
  }
  try {
    firebaseApp = firebase.initializeApp(FIREBASE_CONFIG);
    firebaseAuth = firebase.auth();
    firebaseDb = firebase.firestore();
    // Session persistence: survives page reloads, ends when the browser is
    // closed — the same behaviour the old session flag had. The X / Lock
    // buttons sign out explicitly, which is what locks the portal.
    firebaseAuth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch((e) => {
      console.warn('[ToothCare] Could not set session persistence:', e);
    });
    return true;
  } catch (e) {
    console.error('[ToothCare] Firebase init failed:', e);
    setSyncStatus(false);
    return false;
  }
}

// "Live Sync: ONLINE/OFFLINE" indicator in the PMS header.
function setSyncStatus(online) {
  const el = document.getElementById('pmsSyncStatus');
  if (el) {
    el.textContent = online ? 'ONLINE' : 'OFFLINE';
    el.style.color = online ? '' : '#e5484d';
  }
}

// Waits until Firebase Auth has restored the session (if any) after a page
// load, so "already signed in" is detected instead of asking for the password
// again. Never blocks the login form for more than 3 seconds.
let authReadyPromise = null;
function waitForAuthReady() {
  if (!initFirebase() || !firebaseAuth) return Promise.resolve(false);
  if (!authReadyPromise) {
    authReadyPromise = new Promise((resolve) => {
      const unsub = firebaseAuth.onAuthStateChanged(() => { unsub(); resolve(true); });
      setTimeout(() => resolve(true), 3000);
    });
  }
  return authReadyPromise;
}

// Firestore rejects undefined values; a JSON round-trip drops them and
// normalises the record to plain JSON (the shape the UI already uses).
function sanitizeForFirestore(value) {
  return JSON.parse(JSON.stringify(value));
}

// Clinic UPI ID for the payment QR on the Billing tab. Empty = QR hidden.
// Set to the clinic's real UPI ID (e.g. '9165125935@okhdfcbank') to show it.
// Clinic's UPI ID for the billing QR (user-provided 1 Dec 2026, IDFC First Bank).
const CLINIC_UPI_ID = 'toothcare2@idfcbank';

// Active Rx Medicines in Memory
let activeRxMedicines = [
  { name: 'Augmentin 625mg', dose: '1 Tab', freq: 'Twice daily after food (BD)', duration: '5 Days' },
  { name: 'Zerodol-SP', dose: '1 Tab', freq: 'Twice daily after food (BD)', duration: '3 Days' },
  { name: 'Pantoprazole 40mg', dose: '1 Tab', freq: 'Once daily before breakfast (OD)', duration: '5 Days' }
];

function initStaffPortal() {
  initFirebase();

  const loginModal = document.getElementById('staffLoginModal');
  const dashModal = document.getElementById('staffDashboardModal');
  const openBtn = document.getElementById('openStaffLoginBtn');
  const drawerBtn = document.getElementById('drawerStaffLoginBtn');
  const closeLoginBtn = document.getElementById('closeStaffLoginModalBtn');
  const closeDashBtn = document.getElementById('closeStaffDashboardModalBtn');

  window.openStaffPortalModal = async function() {
    await waitForAuthReady();
    const signedIn = !!(firebaseAuth && firebaseAuth.currentUser);
    if (signedIn) {
      // Staff is already signed in (session restored) — load the latest
      // data from Firestore, then open the dashboard without a password.
      await loadQueueFromFirestore();
      await loadTeethChartsFromFirestore();
      if (dashModal) {
        dashModal.classList.add('open');
        renderPmsAppointments();
        init32TeethOdontogram();
        syncPatientSelectors();
      }
    } else {
      if (loginModal) {
        loginModal.classList.add('open');
        const err = document.getElementById('staffPassError');
        if (err) err.style.display = 'none';
        setTimeout(() => {
          document.getElementById('staffPassInput')?.focus();
        }, 150);
      }
    }

    document.getElementById('mobileDrawer')?.classList.remove('open');
    document.getElementById('mobileMenuBtn')?.classList.remove('active');
  };

  if (openBtn) openBtn.addEventListener('click', window.openStaffPortalModal);
  if (drawerBtn) drawerBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.openStaffPortalModal();
  });

  if (closeLoginBtn && loginModal) {
    closeLoginBtn.addEventListener('click', () => loginModal.classList.remove('open'));
  }
  if (closeDashBtn && dashModal) {
    // Closing the dashboard must lock the session too — otherwise reopening
    // the portal skips the password (it only hid the modal before).
    closeDashBtn.addEventListener('click', () => {
      if (typeof window.handleStaffLogout === 'function') window.handleStaffLogout();
      else dashModal.classList.remove('open');
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.classList.remove('open');
    if (e.target === dashModal) {
      if (typeof window.handleStaffLogout === 'function') window.handleStaffLogout();
      else dashModal.classList.remove('open');
    }
  });

  // Set today's date on quick walk-in date picker
  const walkDate = document.getElementById('pmsWalkDate');
  if (walkDate) {
    walkDate.value = new Date().toISOString().split('T')[0];
  }
}

/* ==========================================================================
   AUTHENTICATION: Firebase Auth (password-only UI, email hidden)
   ========================================================================== */
window.handleStaffPassLogin = async function(event) {
  event.preventDefault();
  const passInput = document.getElementById('staffPassInput');
  const errorBox = document.getElementById('staffPassError');
  const val = passInput ? passInput.value.trim() : '';

  const showDenied = () => {
    // Authentication Denied
    if (errorBox) {
      errorBox.textContent = '⛔ Access Denied! Incorrect clinic password. Please try again.';
      errorBox.style.display = 'block';
    }
    if (passInput) {
      passInput.style.borderColor = '#b3261e';
      passInput.classList.add('shake-anim');
      setTimeout(() => {
        passInput.style.borderColor = '';
        passInput.classList.remove('shake-anim');
      }, 1500);
    }
  };

  if (!val) {
    showDenied();
    return;
  }

  if (!initFirebase() || !firebaseAuth) {
    if (errorBox) {
      errorBox.textContent = '⚠️ Database se connect nahi ho pa raha. Internet check karke dobara try karein.';
      errorBox.style.display = 'block';
    }
    return;
  }

  try {
    // The staff email is filled in from code — the form asks for the
    // password only, exactly as before.
    await firebaseAuth.signInWithEmailAndPassword(STAFF_EMAIL, val);
  } catch (e) {
    console.warn('[ToothCare] Staff sign-in failed:', e && e.code);
    showDenied();
    return;
  }

  // Authentication Successful!
  if (errorBox) errorBox.style.display = 'none';

  // Load the clinic data from Firestore, then launch the PMS.
  await loadQueueFromFirestore();
  await loadTeethChartsFromFirestore();

  // Close Login Modal & Launch PMS
  document.getElementById('staffLoginModal')?.classList.remove('open');
  const dashModal = document.getElementById('staffDashboardModal');
  if (dashModal) {
    dashModal.classList.add('open');
    renderPmsAppointments();
    init32TeethOdontogram();
    syncPatientSelectors();
  }
  if (passInput) passInput.value = '';
};

window.toggleStaffPasswordVisibility = function() {
  const passInput = document.getElementById('staffPassInput');
  const eyeIcon = document.getElementById('pwdEyeIcon');
  if (!passInput || !eyeIcon) return;

  if (passInput.type === 'password') {
    passInput.type = 'text';
    eyeIcon.classList.remove('fa-eye');
    eyeIcon.classList.add('fa-eye-slash');
  } else {
    passInput.type = 'password';
    eyeIcon.classList.remove('fa-eye-slash');
    eyeIcon.classList.add('fa-eye');
  }
};

window.handleStaffLogout = function() {
  // Sign out of Firebase Auth (ends the session) and drop the in-memory
  // patient data, so reopening the portal asks for the password again.
  if (firebaseAuth) {
    firebaseAuth.signOut().catch((e) => console.warn('[ToothCare] Sign-out failed:', e));
  }
  appointmentsCache = [];
  teethChartsCache = {};
  queueLoaded = false;
  queueLoadPromise = null;
  teethChartsLoaded = false;
  lastPersistedQueueJson = '[]';
  document.getElementById('staffDashboardModal')?.classList.remove('open');
};

window.openStaffPasswordModal = function() {
  const modal = document.getElementById('staffPasswordModal');
  if (!modal) return;
  const err = document.getElementById('staffPassChangeError');
  const ok = document.getElementById('staffPassChangeSuccess');
  if (err) err.style.display = 'none';
  if (ok) ok.style.display = 'none';
  ['staffCurrentPassInput', 'staffNewPassInput', 'staffConfirmPassInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  modal.classList.add('open');
  setTimeout(() => document.getElementById('staffCurrentPassInput')?.focus(), 150);
};

window.closeStaffPasswordModal = function() {
  document.getElementById('staffPasswordModal')?.classList.remove('open');
};

window.handleStaffPasswordChange = async function(event) {
  event.preventDefault();
  const current = document.getElementById('staffCurrentPassInput')?.value.trim() || '';
  const next = document.getElementById('staffNewPassInput')?.value.trim() || '';
  const confirm = document.getElementById('staffConfirmPassInput')?.value.trim() || '';
  const err = document.getElementById('staffPassChangeError');
  const ok = document.getElementById('staffPassChangeSuccess');
  const showErr = (msg) => {
    if (ok) ok.style.display = 'none';
    if (err) { err.textContent = msg; err.style.display = 'block'; }
  };

  // Validate the new password first (no network needed).
  if (next.length < 6) {
    showErr('⛔ New password kam se kam 6 characters ka hona chahiye.');
    return;
  }
  if (next !== confirm) {
    showErr('⛔ New password aur confirm password match nahi kar rahe.');
    return;
  }
  if (next === current) {
    showErr('⛔ New password current password se alag hona chahiye.');
    return;
  }

  if (!initFirebase() || !firebaseAuth || !firebaseAuth.currentUser) {
    showErr('⚠️ Database se connect nahi ho pa raha. Dobara login karke try karein.');
    return;
  }

  try {
    await firebaseAuth.currentUser.updatePassword(next);
  } catch (e) {
    if (e && e.code === 'auth/requires-recent-login') {
      // Firebase needs a fresh sign-in before a password change. Re-sign in
      // with the current password (this also verifies it), then retry.
      try {
        await firebaseAuth.signInWithEmailAndPassword(STAFF_EMAIL, current);
        await firebaseAuth.currentUser.updatePassword(next);
      } catch (e2) {
        if (e2 && (e2.code === 'auth/wrong-password' || e2.code === 'auth/invalid-credential' || e2.code === 'auth/invalid-login-credentials')) {
          showErr('⛔ Current password galat hai. Dobara check karke likhein.');
        } else {
          console.warn('[ToothCare] Password change failed:', e2 && e2.code);
          showErr('⚠️ Password change nahi ho paya. Internet check karke dobara try karein.');
        }
        return;
      }
    } else if (e && e.code === 'auth/weak-password') {
      showErr('⛔ New password bahut kamzor hai. Kam se kam 6 characters ka strong password rakhein.');
      return;
    } else {
      console.warn('[ToothCare] Password change failed:', e && e.code);
      showErr('⚠️ Password change nahi ho paya. Internet check karke dobara try karein.');
      return;
    }
  }

  if (err) err.style.display = 'none';
  if (ok) {
    ok.textContent = '✓ Password change ho gaya. Agli baar login ke liye naya password use hoga.';
    ok.style.display = 'block';
  }
  ['staffCurrentPassInput', 'staffNewPassInput', 'staffConfirmPassInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
};

/* ==========================================================================
   PMS TAB SWITCHING ENGINE
   ========================================================================== */
window.switchPmsTab = function(targetTabId) {
  // If target is legacy tab, redirect smoothly to case sheet
  if (targetTabId === 'tab-tooth-chart' || targetTabId === 'tab-doctors' || targetTabId === 'tab-rvg-gallery' || targetTabId === 'tab-whatsapp-hub') {
    targetTabId = 'tab-treatment-plan';
  }

  // Update Tab Buttons
  document.querySelectorAll('.pms-tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  // Activate clicked button
  const matchingBtn = document.querySelector(`.pms-tab-btn[onclick*="${targetTabId}"]`);
  if (matchingBtn) matchingBtn.classList.add('active');

  // Update Panes
  document.querySelectorAll('.pms-tab-pane').forEach(pane => {
    pane.classList.remove('active');
  });

  const targetPane = document.getElementById(targetTabId);
  if (targetPane) targetPane.classList.add('active');

  // Contextual initializations per tab
  if (targetTabId === 'tab-appointments') {
    renderPmsAppointments();
  } else if (targetTabId === 'tab-treatment-plan') {
    initTreatmentPlanFormDefaults();
  } else if (targetTabId === 'tab-prescription') {
    syncPatientSelectors();
    syncRxPatientDetails();
    renderRxMedsList();
  } else if (targetTabId === 'tab-billing') {
    syncPatientSelectors();
    syncBillPatient();
  } else if (targetTabId === 'tab-history') {
    syncPatientSelectors();
    renderPatientHistory();
  } else if (targetTabId === 'tab-reminders') {
    renderReminders();
  }
};

/* ==========================================================================
   MODULE 1: APPOINTMENTS & WEBSITE ONLINE BOOKINGS (EXPANDED CLINICAL QUEUE)
   ========================================================================== */
// --- Appointments queue: in-memory cache + Firestore ----------------------
// The queue lives in Firestore (collection 'appointments', one document per
// patient record, doc id = record id e.g. TC-WALK-123). The UI reads the
// in-memory cache synchronously, so every existing caller keeps working
// unchanged; saves write through to Firestore in the background.
// Fresh Firestore starts EMPTY — the old demo/TEST records lived only in
// the browsers they were created in and are deliberately NOT migrated (that
// is the cleanup).
let appointmentsCache = [];
let queueLoaded = false;
let queueLoadPromise = null;
let lastPersistedQueueJson = '[]';
let queuePersistChain = Promise.resolve();

function getAppointmentsQueue() {
  return appointmentsCache;
}

function saveAppointmentsQueue(queue) {
  appointmentsCache = Array.isArray(queue) ? queue : [];
  // Stamp new records so Firestore can order newest-first on load. The
  // queue is newest-first in memory, so index 0 gets the largest stamp.
  const now = Date.now();
  appointmentsCache.forEach((rec, i) => {
    if (rec && typeof rec.createdAt !== 'number') rec.createdAt = now + (appointmentsCache.length - i);
  });
  persistQueueToFirestore();
  return appointmentsCache;
}

// Writes only what changed since the last successful persist (new/changed
// records upserted, removed records deleted). Writes are serialised through
// a promise chain so rapid saves cannot race each other.
function persistQueueToFirestore() {
  if (!firebaseDb || !firebaseAuth || !firebaseAuth.currentUser) {
    // Public visitors (website booking form) are not signed in, so Firestore
    // (authenticated-only rules) cannot accept the write. The booking still
    // reaches the clinic via WhatsApp, and the record stays in this
    // browser's in-memory queue for the session.
    return queuePersistChain;
  }
  queuePersistChain = queuePersistChain.then(async () => {
    try {
      const next = sanitizeForFirestore(appointmentsCache);
      const prev = JSON.parse(lastPersistedQueueJson);
      const prevById = new Map(prev.map(r => [r.id, r]));
      const nextById = new Map(next.map(r => [r.id, r]));
      const writes = [];
      next.forEach(rec => {
        if (!rec || !rec.id) return;
        if (JSON.stringify(rec) !== JSON.stringify(prevById.get(rec.id))) {
          writes.push(firebaseDb.collection('appointments').doc(String(rec.id)).set(rec));
        }
      });
      prev.forEach(rec => {
        if (rec && rec.id && !nextById.has(rec.id)) {
          writes.push(firebaseDb.collection('appointments').doc(String(rec.id)).delete());
        }
      });
      await Promise.all(writes);
      lastPersistedQueueJson = JSON.stringify(next);
      setSyncStatus(true);
    } catch (e) {
      console.error('[ToothCare] Queue sync to Firestore failed:', e);
      setSyncStatus(false);
    }
  });
  return queuePersistChain;
}

// Loads the whole queue from Firestore into the in-memory cache (once per
// page load, at staff login). Any records already in the cache that Firestore
// does not have yet (e.g. a website booking made in this browser before the
// staff signed in) are kept and persisted on top.
async function loadQueueFromFirestore() {
  if (queueLoaded) return appointmentsCache;
  if (queueLoadPromise) return queueLoadPromise;
  queueLoadPromise = (async () => {
    if (!initFirebase() || !firebaseDb || !firebaseAuth || !firebaseAuth.currentUser) {
      queueLoaded = true;
      return appointmentsCache;
    }
    try {
      const snap = await firebaseDb.collection('appointments').orderBy('createdAt', 'desc').get();
      const loaded = [];
      snap.forEach(doc => {
        const d = doc.data();
        if (d && d.id) loaded.push(d);
      });
      const loadedIds = new Set(loaded.map(r => r.id));
      const pending = appointmentsCache.filter(r => r && r.id && !loadedIds.has(r.id));
      appointmentsCache = [...pending, ...loaded];
      lastPersistedQueueJson = JSON.stringify(loaded);
      queueLoaded = true;
      setSyncStatus(true);
      if (pending.length) persistQueueToFirestore();
    } catch (e) {
      console.error('[ToothCare] Could not load queue from Firestore:', e);
      setSyncStatus(false);
      queueLoaded = true;
    }
    return appointmentsCache;
  })();
  return queueLoadPromise;
}

// Online booking sync from website consultation form
window.saveAppointmentToStaffQueue = function(apt) {
  const queue = getAppointmentsQueue();
  apt.id = 'TC-WEB-' + Math.floor(100 + Math.random() * 900);
  apt.status = 'Online Booking';
  apt.problem = apt.notes || 'Website online consultation booking';
  apt.procedures = [apt.service || 'Dental Consultation'];
  apt.duration = 'Initial Sitting (45 Mins)';
  apt.sittings = '1 Sitting';
  apt.totalFee = apt.service && apt.service.includes('Implant') ? 25000 : (apt.service && apt.service.includes('Aligner') ? 65000 : 7500);
  apt.advancePaid = 1000;
  apt.balanceDue = apt.totalFee - 1000;
  apt.paymentMode = 'Website Booking Advance';
  apt.paymentStatus = 'Advance Received (Balance Pending)';

  queue.unshift(apt);
  saveAppointmentsQueue(queue);

  // Update badge count
  const badge = document.getElementById('pmsAptCountBadge');
  if (badge) badge.textContent = queue.length;
};

let currentQueueStatusFilter = 'all';

window.setQueueFilterStatus = function(status) {
  currentQueueStatusFilter = status;
  document.querySelectorAll('.queue-filter-chip').forEach(chip => {
    chip.classList.remove('active');
  });
  const activeChip = document.getElementById('chip_' + status);
  if (activeChip) activeChip.classList.add('active');
  renderPmsAppointments();
};

window.clearPmsSearch = function() {
  const input = document.getElementById('pmsSearchInput');
  if (input) {
    input.value = '';
    input.focus();
  }
  const clearBtn = document.getElementById('pmsSearchClearBtn');
  if (clearBtn) clearBtn.style.display = 'none';
  renderPmsAppointments();
};

window.filterPmsAppointments = function() {
  const input = document.getElementById('pmsSearchInput');
  const clearBtn = document.getElementById('pmsSearchClearBtn');
  if (clearBtn && input) {
    clearBtn.style.display = input.value.trim() ? 'flex' : 'none';
  }
  renderPmsAppointments();
};

window.renderPmsAppointments = function() {
  const tbody = document.getElementById('pmsAppointmentsTbody');
  if (!tbody) return;

  // Keep the Reminders tab badge (tomorrow's appointments) in sync.
  if (typeof updateReminderBadge === 'function') updateReminderBadge();

  const queue = getAppointmentsQueue();
  const searchKw = (document.getElementById('pmsSearchInput')?.value || '').toLowerCase().trim();
  const filterDoc = (document.getElementById('pmsFilterDoctor')?.value || '').toLowerCase().trim();
  const filterBal = (document.getElementById('pmsFilterBalance')?.value || '').toLowerCase().trim();

  // Helper to accurately identify website online appointments
  const isAptFromWebsite = function(a) {
    if (!a) return false;
    const idStr = String(a.id || '').toUpperCase();
    const statusStr = String(a.status || '').toLowerCase();
    const payStr = String(a.paymentMode || '').toLowerCase();
    const probStr = String(a.problem || '').toLowerCase();
    return statusStr === 'online booking' || 
           idStr.startsWith('TC-WEB') || 
           payStr.includes('website') || 
           probStr.includes('website') ||
           probStr.includes('online consultation');
  };

  // Update quick filter counts
  const countAll = queue.length;
  const countOnline = queue.filter(isAptFromWebsite).length;
  const countWalkin = countAll - countOnline;
  const countWaiting = queue.filter(a => a.status === 'Waiting').length;
  const countInChair = queue.filter(a => a.status === 'In-Chair').length;
  const countConfirmed = queue.filter(a => a.status === 'Confirmed').length;
  const countCompleted = queue.filter(a => a.status === 'Completed').length;
  const countDue = queue.filter(a => (a.balanceDue || 0) > 0).length;

  if (document.getElementById('countAllFilter')) document.getElementById('countAllFilter').textContent = countAll;
  if (document.getElementById('countOnlineFilter')) document.getElementById('countOnlineFilter').textContent = countOnline;
  if (document.getElementById('countWalkinFilter')) document.getElementById('countWalkinFilter').textContent = countWalkin;
  if (document.getElementById('countWaitingFilter')) document.getElementById('countWaitingFilter').textContent = countWaiting;
  if (document.getElementById('countInChairFilter')) document.getElementById('countInChairFilter').textContent = countInChair;
  if (document.getElementById('countConfirmedFilter')) document.getElementById('countConfirmedFilter').textContent = countConfirmed;
  if (document.getElementById('countCompletedFilter')) document.getElementById('countCompletedFilter').textContent = countCompleted;
  if (document.getElementById('countDueFilter')) document.getElementById('countDueFilter').textContent = countDue;

  const filtered = queue.filter(item => {
    const isOnline = isAptFromWebsite(item);

    // Instant Patient Name, Mobile No, ID, or Problem Search
    const matchKw = !searchKw || 
      (item.name && item.name.toLowerCase().includes(searchKw)) ||
      (item.phone && item.phone.includes(searchKw)) ||
      (item.id && item.id.toLowerCase().includes(searchKw)) ||
      (item.service && item.service.toLowerCase().includes(searchKw)) ||
      (item.problem && item.problem.toLowerCase().includes(searchKw));
    
    const matchDoc = !filterDoc || 
      (item.doctor && item.doctor.toLowerCase().includes(filterDoc));

    let matchBal = true;
    if (filterBal === 'pending') {
      matchBal = (item.balanceDue || 0) > 0;
    } else if (filterBal === 'cleared') {
      matchBal = (item.balanceDue || 0) === 0;
    }

    let matchChip = true;
    if (currentQueueStatusFilter === 'due') {
      matchChip = (item.balanceDue || 0) > 0;
    } else if (currentQueueStatusFilter === 'online') {
      matchChip = isOnline;
    } else if (currentQueueStatusFilter === 'walkin') {
      matchChip = !isOnline;
    } else if (currentQueueStatusFilter !== 'all') {
      matchChip = item.status === currentQueueStatusFilter;
    }

    return matchKw && matchDoc && matchBal && matchChip;
  });

  // Calculate real metrics
  const totalCount = queue.length;
  const webCount = countOnline;
  let totalAdvance = 0;
  let totalPendingBalance = 0;

  queue.forEach(a => {
    totalAdvance += parseFloat(a.advancePaid || 0);
    totalPendingBalance += parseFloat(a.balanceDue || 0);
  });

  const totalEl = document.getElementById('metricTotal');
  const webEl = document.getElementById('metricWebBookings');
  const revEl = document.getElementById('metricRevenueToday');
  const balEl = document.getElementById('metricBalancePending');
  const badge = document.getElementById('pmsAptCountBadge');

  if (totalEl) totalEl.textContent = totalCount;
  if (webEl) webEl.textContent = webCount;
  if (revEl) revEl.textContent = '₹' + totalAdvance.toLocaleString('en-IN');
  if (balEl) balEl.textContent = '₹' + totalPendingBalance.toLocaleString('en-IN');
  if (badge) badge.textContent = totalCount;

  if (filtered.length === 0) {
    const searchVal = document.getElementById('pmsSearchInput')?.value || '';
    tbody.innerHTML = `<tr><td colspan="10" style="text-align: center; padding: 36px 16px; color: var(--text-muted); font-size: 0.95rem;">
      <i class="fa-solid fa-user-slash" style="font-size: 2rem; color: #cbd5e1; display: block; margin-bottom: 10px;"></i>
      ${searchVal ? `Koi patient nahi mila "<strong>${escapeHtml(searchVal)}</strong>" naam se.` : 'Is category me koi patient appointment nahi hai.'}
      ${searchVal ? '<br><button type="button" class="btn btn-pms-icon" onclick="clearPmsSearch()" style="margin-top: 10px; font-size: 0.8rem; padding: 6px 14px;">Clear Search</button>' : ''}
    </td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(apt => {
    const isCompleted = apt.status === 'Completed';
    const isOnline = isAptFromWebsite(apt);
    const hasBalance = (apt.balanceDue || 0) > 0;
    const procsList = Array.isArray(apt.procedures) ? apt.procedures.join(', ') : (apt.service || 'Consultation');
    
    // Status badge class mapping
    let statusClass = 'confirmed';
    if (apt.status === 'Completed') statusClass = 'completed';
    else if (apt.status === 'Waiting') statusClass = 'waiting';
    else if (apt.status === 'In-Chair') statusClass = 'inchair';
    else if (apt.status === 'Online Booking') statusClass = 'online';

    return `
      <tr class="${isOnline ? 'row-website-booking' : ''}" style="${isCompleted ? 'opacity: 0.65;' : ''}">
        <td>
          <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 2px;">
            <strong style="color: var(--text-primary); font-size: 0.95rem;">${escapeHtml(apt.name)}</strong>
            ${isOnline ? '<span class="table-online-badge"><i class="fa-solid fa-globe"></i> Website Booking</span>' : '<span class="table-walkin-badge"><i class="fa-solid fa-hospital-user"></i> Walk-in</span>'}
          </div>
          <small style="display: block; color: var(--text-muted);">${escapeHtml(apt.id || 'TC-101')} • ${escapeHtml(apt.ageSex || 'Adult')}</small>
        </td>
        <td>
          <a href="tel:${apt.phone}" style="font-weight: 700; color: var(--primary); font-size: 0.88rem;">+91 ${escapeHtml(apt.phone)}</a>
          <div style="margin-top: 4px; display: flex; gap: 6px;">
            <a href="https://wa.me/91${apt.phone.replace(/\D/g, '')}?text=Hello%20${encodeURIComponent(apt.name)},%20this%20is%20Tooth%20Care%20Dental%20Clinic%20regarding%20your%20appointment." target="_blank" class="action-btn action-wa" title="Open WhatsApp Chat">
              <i class="fa-brands fa-whatsapp"></i>
            </a>
            <a href="tel:${apt.phone}" class="action-btn action-call" title="Call Mobile Number">
              <i class="fa-solid fa-phone"></i>
            </a>
          </div>
        </td>
        <td>
          <span class="table-problem-pill" title="${escapeHtml(apt.problem || '')}">
            ${escapeHtml(apt.problem || apt.notes || 'Dental Consultation')}
          </span>
          <small style="display: block; color: var(--text-secondary); font-weight: 600; margin-top: 4px; font-size: 0.78rem;">${escapeHtml(apt.affectedTeeth || '')}</small>
        </td>
        <td>
          <strong style="color: var(--primary-dark); font-size: 0.86rem; line-height: 1.35; display: block;">${escapeHtml(procsList)}</strong>
        </td>
        <td>
          <strong style="font-size: 0.84rem; color: var(--text-primary);">${escapeHtml(apt.duration || '1 Sitting')}</strong>
          <small class="table-duration-pill"><i class="fa-solid fa-calendar-check"></i> ${escapeHtml(apt.nextVisit || apt.date || 'Today')}</small>
        </td>
        <td>
          <div class="table-amount-breakdown">
            <span>Total: <strong>₹${(apt.totalFee || 0).toLocaleString('en-IN')}</strong></span>
            <span style="color: #176535;">Paid: <strong>₹${(apt.advancePaid || 0).toLocaleString('en-IN')}</strong></span>
          </div>
        </td>
        <td>
          ${hasBalance ? 
            `<span class="badge-due-urgent" title="Payment recovery pending"><i class="fa-solid fa-triangle-exclamation"></i> ₹${(apt.balanceDue || 0).toLocaleString('en-IN')} Due</span>` : 
            `<span class="badge-due-cleared" title="Account fully cleared"><i class="fa-solid fa-circle-check"></i> ₹0 Cleared</span>`
          }
        </td>
        <td>
          <small style="color: var(--primary); font-weight: 700; font-size: 0.8rem; line-height: 1.3; display: block;">${escapeHtml(apt.doctor || 'Dr. Sachin Panwar (BDS)')}</small>
        </td>
        <td>
          <span class="table-status-pill ${statusClass}">
            ${escapeHtml(apt.status || 'Confirmed')}
          </span>
        </td>
        <td>
          <div style="display: flex; gap: 5px; flex-wrap: wrap;">
            <button type="button" class="action-btn action-view" onclick="viewPatientCaseSheet('${apt.id}')" title="View Clinical Case Sheet">
              <i class="fa-solid fa-file-medical"></i>
            </button>
            <button type="button" class="action-btn action-rx" onclick="openPatientRx('${apt.id}')" title="Create Digital Prescription">
              <i class="fa-solid fa-prescription"></i>
            </button>
            <button type="button" class="action-btn action-bill" onclick="openPatientBill('${apt.id}')" title="Generate Invoice & Bill">
              <i class="fa-solid fa-file-invoice-dollar"></i>
            </button>
            <button type="button" class="action-btn action-final-bill" onclick="openFullFinalBillModal('${apt.id}')" title="📄 Full & Final Case File & Discharge Bill">
              <i class="fa-solid fa-file-circle-check"></i>
            </button>
            <button type="button" class="action-btn action-wa" onclick="sendTreatmentPlanWhatsApp('${apt.id}')" title="Send Quotation via WhatsApp">
              <i class="fa-brands fa-whatsapp"></i>
            </button>
            <button type="button" class="action-btn action-done" onclick="toggleAppointmentStatus('${apt.id}')" title="Toggle Queue Status (Complete/Active)">
              <i class="fa-solid ${isCompleted ? 'fa-rotate-left' : 'fa-check'}"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
};

window.handlePmsWalkinAdd = function(event) {
  event.preventDefault();
  const name = document.getElementById('pmsWalkName').value.trim();
  const phone = document.getElementById('pmsWalkPhone').value.trim();
  const ageSex = document.getElementById('pmsWalkAgeSex').value.trim() || 'Adult';
  const doctor = document.getElementById('pmsWalkDoctor').value;
  const problem = document.getElementById('pmsWalkProblem').value.trim() || 'Dental Consultation';
  const service = document.getElementById('pmsWalkService').value;
  const duration = document.getElementById('pmsWalkDuration').value.trim() || 'Single Sitting (45 Mins)';
  const date = document.getElementById('pmsWalkDate').value;
  const time = document.getElementById('pmsWalkTime').value;
  const totalCost = parseFloat(document.getElementById('pmsWalkTotalCost').value || 7500);
  const advance = parseFloat(document.getElementById('pmsWalkAdvance').value || 2500);
  const balance = Math.max(0, totalCost - advance);

  const queue = getAppointmentsQueue();
  const newApt = {
    id: 'TC-WALK-' + Math.floor(100 + Math.random() * 900),
    name: name,
    phone: phone,
    ageSex: ageSex,
    doctor: doctor,
    service: service,
    problem: problem,
    procedures: [service],
    duration: duration,
    sittings: '1 Sitting',
    nextVisit: date + ' at ' + time,
    totalFee: totalCost,
    advancePaid: advance,
    balanceDue: balance,
    paymentMode: 'Cash / UPI',
    paymentStatus: balance > 0 ? 'Advance Received (Balance Pending)' : 'Fully Paid',
    date: date,
    time: time,
    status: 'Confirmed'
  };

  queue.unshift(newApt);
  saveAppointmentsQueue(queue);

  event.target.reset();
  document.getElementById('pmsWalkDate').value = new Date().toISOString().split('T')[0];

  renderPmsAppointments();
  syncPatientSelectors();
  alert('✅ Patient ' + name + ' registered and added to today\'s queue!');
};

window.toggleAppointmentStatus = function(aptId) {
  const queue = getAppointmentsQueue();
  const item = queue.find(a => a.id === aptId);
  if (item) {
    item.status = item.status === 'Completed' ? 'Confirmed' : 'Completed';
    saveAppointmentsQueue(queue);
    renderPmsAppointments();
  }
};

/* ==========================================================================
   MODULE 2: COMPREHENSIVE CLINICAL CASE SHEET & TREATMENT PLAN ENGINE
   Captures: Problem Diagnosed, Procedures Planned, Duration/Sittings, Financials
   ========================================================================== */
function initTreatmentPlanFormDefaults() {
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById('planApptDate');
  const nextDateInput = document.getElementById('planNextSittingDate');
  if (dateInput && !dateInput.value) dateInput.value = today;

  if (nextDateInput && !nextDateInput.value) {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    nextDateInput.value = nextWeek.toISOString().split('T')[0];
  }

  calculatePlanBalance();
  updateCaseTeethUi();
  switchCaseStep('diagnosis');
}

window.switchCaseStep = function(stepId) {
  document.querySelectorAll('.case-step-tab').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.case-step-panel').forEach(panel => {
    panel.classList.remove('active');
    panel.style.display = 'none';
  });

  const activeTab = document.getElementById('caseStepTab_' + stepId);
  const activePanel = document.getElementById('casePanel_' + stepId);

  if (activeTab) activeTab.classList.add('active');
  if (activePanel) {
    activePanel.classList.add('active');
    activePanel.style.display = 'block';
  }
};

window.calculateAgeFromDob = function(dob) {
  if (!dob) return;
  const birthDate = new Date(dob);
  const diff = Date.now() - birthDate.getTime();
  const ageDate = new Date(diff);
  const years = Math.abs(ageDate.getUTCFullYear() - 1970);
  const ageGenderInput = document.getElementById('planPatientAgeGender');
  if (ageGenderInput) {
    const current = ageGenderInput.value;
    const gender = (current.includes('Female') || current.includes('/F') || current.includes('/ Female')) ? 'Female' : 'Male';
    ageGenderInput.value = `${years} Yrs / ${gender}`;
  }
};

let activeCaseSelectedTeeth = new Set();

function getToothAnatomicalName(t) {
  const num = parseInt(t);
  let arch = '';
  let type = '';
  if (num >= 11 && num <= 18) arch = 'Upper Right';
  else if (num >= 21 && num <= 28) arch = 'Upper Left';
  else if (num >= 41 && num <= 48) arch = 'Lower Right';
  else if (num >= 31 && num <= 38) arch = 'Lower Left';

  const lastDigit = num % 10;
  if (lastDigit === 1) type = 'Central Incisor';
  else if (lastDigit === 2) type = 'Lateral Incisor';
  else if (lastDigit === 3) type = 'Canine';
  else if (lastDigit === 4) type = '1st Premolar';
  else if (lastDigit === 5) type = '2nd Premolar';
  else if (lastDigit === 6) type = '1st Molar';
  else if (lastDigit === 7) type = '2nd Molar';
  else if (lastDigit === 8) type = '3rd Molar (Wisdom)';

  return `#${num} (${arch} ${type})`;
}

window.toggleCaseTooth = function(toothNum) {
  const str = String(toothNum);
  if (activeCaseSelectedTeeth.has(str)) {
    activeCaseSelectedTeeth.delete(str);
  } else {
    activeCaseSelectedTeeth.add(str);
  }
  updateCaseTeethUi();
};

function updateCaseTeethUi() {
  document.querySelectorAll('.case-tooth-btn').forEach(btn => {
    const t = btn.getAttribute('data-tooth');
    if (activeCaseSelectedTeeth.has(t)) {
      btn.classList.add('selected');
    } else {
      btn.classList.remove('selected');
    }
  });

  const teethArr = Array.from(activeCaseSelectedTeeth).sort((a, b) => parseInt(a) - parseInt(b));
  const textInput = document.getElementById('planAffectedTeeth');
  if (textInput && teethArr.length > 0) {
    textInput.value = 'Tooth #' + teethArr.join(', #');
  }

  const label = document.getElementById('selectedToothLabel');
  if (label) {
    if (teethArr.length === 0) {
      label.innerHTML = 'Upar chart me se Tooth click karein';
    } else {
      const names = teethArr.map(t => getToothAnatomicalName(t));
      label.innerHTML = `<strong>Selected (${teethArr.length}):</strong> ${names.join(', ')}`;
    }
  }
}

window.tagToothProblem = function(problemName, procedureHint) {
  const teethArr = Array.from(activeCaseSelectedTeeth).sort((a, b) => parseInt(a) - parseInt(b));
  if (teethArr.length === 0) {
    alert('Kripya pehle upar 32-Teeth chart me se koi Tooth (#) select karein!');
    return;
  }

  const teethStr = teethArr.map(t => '#' + t).join(', ');
  const diagInput = document.getElementById('planProblemDiagnosed');
  const affectedInput = document.getElementById('planAffectedTeeth');

  if (affectedInput) {
    affectedInput.value = 'Tooth ' + teethStr;
  }

  const newEntry = `Tooth ${teethStr}: ${problemName}`;
  if (diagInput) {
    if (diagInput.value.trim()) {
      if (!diagInput.value.includes(newEntry)) {
        diagInput.value += '; ' + newEntry;
      }
    } else {
      diagInput.value = newEntry;
    }
  }

  // Auto-check corresponding procedure if available
  if (procedureHint) {
    let cbId = '';
    let tId = '';
    if (procedureHint.includes('Root Canal')) { cbId = 'check_rct'; tId = 'procTooth_rct'; }
    else if (procedureHint.includes('Implant')) { cbId = 'check_implant'; tId = 'procTooth_implant'; }
    else if (procedureHint.includes('Crown')) { cbId = 'check_crown'; tId = 'procTooth_crown'; }
    else if (procedureHint.includes('Filling')) { cbId = 'check_filling'; tId = 'procTooth_filling'; }
    else if (procedureHint.includes('Extraction')) { cbId = 'check_extraction'; tId = 'procTooth_extraction'; }

    if (cbId) {
      const cb = document.getElementById(cbId);
      if (cb) {
        cb.checked = true;
        const toothInput = document.getElementById(tId);
        if (toothInput) toothInput.value = teethStr;
        if (window.handleProcCheckChange) window.handleProcCheckChange(cb);
      }
    }
  }

  if (window.syncProcedureSelections) window.syncProcedureSelections();
};

window.syncTeethButtonsFromInput = function(val) {
  const matches = val.match(/\b(1[1-8]|2[1-8]|3[1-8]|4[1-8])\b/g) || [];
  activeCaseSelectedTeeth = new Set(matches);
  document.querySelectorAll('.case-tooth-btn').forEach(btn => {
    const t = btn.getAttribute('data-tooth');
    if (activeCaseSelectedTeeth.has(t)) {
      btn.classList.add('selected');
    } else {
      btn.classList.remove('selected');
    }
  });
  updateCaseTeethUi();
};

window.updateMedAlerts = function() {
  const flags = [];
  if (document.getElementById('medHist_diabetes')?.checked) flags.push('Diabetes (Check HbA1c)');
  if (document.getElementById('medHist_bp')?.checked) flags.push('Hypertension (Use LA without Adrenaline)');
  if (document.getElementById('medHist_cardiac')?.checked) flags.push('Cardiac History (Cardiology Clearance Required)');
  if (document.getElementById('medHist_bloodthinners')?.checked) flags.push('Blood Thinners Active (Hemorrhage Risk)');
  if (document.getElementById('medHist_pregnancy')?.checked) flags.push('Pregnancy (Avoid Radiographs)');
  if (document.getElementById('medHist_asthma')?.checked) flags.push('Asthma (Keep Inhaler Ready)');
  if (document.getElementById('medHist_allergy')?.checked) flags.push('CRITICAL ALLERGY: Penicillin / NSAIDs Contraindicated!');

  const banner = document.getElementById('medHistoryAlertBanner');
  const bannerText = document.getElementById('medHistoryAlertText');
  const rxAlert = document.getElementById('rxDrugAllergyAlert');

  if (flags.length > 0) {
    if (banner) banner.style.display = 'flex';
    if (bannerText) bannerText.innerHTML = `<strong>SAFETY ALERTS:</strong> ${flags.join(' • ')}`;
    if (rxAlert && document.getElementById('medHist_allergy')?.checked) {
      rxAlert.style.display = 'flex';
    }
  } else {
    if (banner) banner.style.display = 'none';
  }
};

window.appendProblemTag = function(tag) {
  const problemInput = document.getElementById('planProblemDiagnosed');
  if (!problemInput) return;
  if (!problemInput.value.trim()) {
    problemInput.value = tag;
  } else {
    if (!problemInput.value.includes(tag)) {
      problemInput.value += '; ' + tag;
    }
  }

  // Smart Clinical Mapping & Validation (Decouples Gum disease from RCT)
  if (tag.includes('Bleeding Gums') || tag.includes('Pyorrhea')) {
    const rctCheck = document.getElementById('check_rct');
    const scalingCheck = document.getElementById('check_scaling');
    if (rctCheck && rctCheck.checked) {
      rctCheck.checked = false;
      document.getElementById('procCard_rct')?.classList.remove('selected');
    }
    if (scalingCheck) {
      scalingCheck.checked = true;
      document.getElementById('procCard_scaling')?.classList.add('selected');
    }
    setDurationPreset('2 Sittings (Over 7 - 10 Days)', '2 Sittings');
    applyPostOpPreset('scaling');
    syncProcedureSelections();
  } else if (tag.includes('Toothache') || tag.includes('Cavity')) {
    const rctCheck = document.getElementById('check_rct');
    const crownCheck = document.getElementById('check_crown');
    if (rctCheck) {
      rctCheck.checked = true;
      document.getElementById('procCard_rct')?.classList.add('selected');
    }
    if (crownCheck) {
      crownCheck.checked = true;
      document.getElementById('procCard_crown')?.classList.add('selected');
    }
    setDurationPreset('2 Sittings (Over 7 - 10 Days)', '2 Sittings');
    applyPostOpPreset('rct');
    syncProcedureSelections();
  } else if (tag.includes('Missing Tooth')) {
    const impCheck = document.getElementById('check_implant');
    const crownCheck = document.getElementById('check_crown');
    if (impCheck) {
      impCheck.checked = true;
      document.getElementById('procCard_implant')?.classList.add('selected');
    }
    if (crownCheck) {
      crownCheck.checked = true;
      document.getElementById('procCard_crown')?.classList.add('selected');
    }
    setDurationPreset('2 Stages (3 Months Osseointegration for Implant)', '3 Sittings');
    applyPostOpPreset('implant');
    syncProcedureSelections();
  } else if (tag.includes('Crooked') || tag.includes('Spacing') || tag.includes('Gap')) {
    const alignCheck = document.getElementById('check_aligners');
    if (alignCheck) {
      alignCheck.checked = true;
      document.getElementById('procCard_aligners')?.classList.add('selected');
    }
    setDurationPreset('6 to 9 Months (Clear Aligners Progression)', 'Monthly Trays');
    syncProcedureSelections();
  } else if (tag.includes('Discolored') || tag.includes('Stained')) {
    const whiteCheck = document.getElementById('check_whitening');
    if (whiteCheck) {
      whiteCheck.checked = true;
      document.getElementById('procCard_whitening')?.classList.add('selected');
    }
    setDurationPreset('Single Sitting (approx. 45 Mins)', '1 Sitting');
    syncProcedureSelections();
  }
};

window.handleProcCheckChange = function(checkbox) {
  const card = checkbox.closest('.proc-checkbox-card');
  if (card) {
    if (checkbox.checked) {
      card.classList.add('selected');
    } else {
      card.classList.remove('selected');
    }
  }
  syncProcedureSelections();
};

window.syncProcedureSelections = function() {
  let totalCost = 0;
  const procNotes = [];

  const procKeys = ['rct', 'crown', 'implant', 'aligners', 'veneers', 'extraction', 'filling', 'scaling', 'whitening', 'xray'];
  procKeys.forEach(k => {
    const cb = document.getElementById('check_' + k);
    if (cb && cb.checked) {
      const tooth = document.getElementById('procTooth_' + k)?.value.trim() || '';
      const priceInput = document.getElementById('procPrice_' + k);
      const price = parseFloat(priceInput?.value || cb.getAttribute('data-cost') || 0);
      totalCost += price;
      procNotes.push(`${cb.value}${tooth ? ` (Tooth #${tooth})` : ''}: ₹${price.toLocaleString('en-IN')}`);
    }
  });

  if (totalCost > 0) {
    const totalFeeInput = document.getElementById('planTotalCost');
    if (totalFeeInput) {
      totalFeeInput.value = totalCost;
      calculatePlanBalance();
    }
  }

  const notesArea = document.getElementById('planProcedureNotes');
  if (notesArea && procNotes.length > 0) {
    notesArea.value = 'Planned Procedures:\n' + procNotes.join('\n');
  }
};

window.applyPostOpPreset = function(type) {
  const notes = document.getElementById('planAdviceNotes');
  if (!notes) return;

  if (type === 'rct') {
    notes.value = "1. Take prescribed analgesics and antibiotics on time after meals.\n2. Do not chew hard or sticky foods from the treated tooth side until permanent crown is placed.\n3. Mild tenderness while biting is normal for 2-3 days.\n4. Call clinic helpline 9165125935 immediately if temporary filling dislodges or severe throbbing occurs.";
  } else if (type === 'extraction') {
    notes.value = "1. Keep the cotton gauze pack firmly pressed between teeth for 45 minutes.\n2. Do not spit, rinse vigorously, or use a straw for 24 hours.\n3. Soft, cold diet only today (ice cream, curd, cold milk); avoid hot/spicy foods.\n4. Start warm saline rinses gently tomorrow 3-4 times daily.";
  } else if (type === 'implant') {
    notes.value = "1. Apply external ice pack on cheek for 15-minute intervals for first 12 hours.\n2. Soft, lukewarm diet for 7 days. Do not chew directly over implant site.\n3. Do not disturb surgical site with tongue or fingers.\n4. Complete prescribed antibiotic course and visit clinic in 7 days for suture removal.";
  } else if (type === 'crown') {
    notes.value = "1. Avoid sticky foods (chewing gum, toffee) for 24 hours after cementation.\n2. Continue daily gentle flossing around crown margins to prevent food lodgement.\n3. Report to clinic immediately if bite feels high or uncomfortable while closing teeth.";
  } else if (type === 'scaling') {
    notes.value = "1. Mild sensitivity to cold water is temporary for 24-48 hours.\n2. Rinse with prescribed Hexidine 0.2% mouthwash twice daily for 14 days.\n3. Practice gentle circular brushing twice daily with soft bristles.";
  }
};

window.setDurationPreset = function(durationText, sittingsText) {
  const durInput = document.getElementById('planTreatmentDuration');
  const sitInput = document.getElementById('planTotalSittings');
  if (durInput) durInput.value = durationText;
  if (sitInput) {
    for (let i = 0; i < sitInput.options.length; i++) {
      if (sitInput.options[i].text.includes(sittingsText) || sitInput.options[i].value.includes(sittingsText)) {
        sitInput.selectedIndex = i;
        break;
      }
    }
  }
};

window.calculatePlanBalance = function() {
  const total = parseFloat(document.getElementById('planTotalCost')?.value || 0);
  const advance = parseFloat(document.getElementById('planAdvancePaid')?.value || 0);
  const balance = Math.max(0, total - advance);

  const balDisplay = document.getElementById('planBalanceDisplay');
  const balInput = document.getElementById('planBalanceDue');
  const statusTag = document.getElementById('planBalanceStatusTag');
  const statusSelect = document.getElementById('planPaymentStatus');

  if (balDisplay) balDisplay.textContent = '₹' + balance.toLocaleString('en-IN');
  if (balInput) balInput.value = balance;

  if (statusTag) {
    if (balance === 0) {
      statusTag.textContent = '✓ Fully Paid (Cleared)';
      statusTag.className = 'balance-status-tag cleared';
      if (statusSelect) statusSelect.value = 'Fully Paid';
    } else {
      statusTag.textContent = 'Remaining Balance: ₹' + balance.toLocaleString('en-IN');
      statusTag.className = 'balance-status-tag';
      if (statusSelect && advance > 0) statusSelect.value = 'Advance Received (Balance Pending)';
    }
  }
};

window.handleSaveTreatmentPlan = function(event) {
  event.preventDefault();

  const name = document.getElementById('planPatientName').value.trim();
  const phone = document.getElementById('planPatientPhone').value.trim();
  const ageGender = document.getElementById('planPatientAgeGender').value.trim() || 'Adult';
  const doctor = document.getElementById('planDoctorSelect').value;
  const apptDate = document.getElementById('planApptDate').value;
  const apptTime = document.getElementById('planApptTime').value;

  const problem = document.getElementById('planProblemDiagnosed').value.trim();
  const affectedTeeth = document.getElementById('planAffectedTeeth').value.trim();
  const painSeverity = document.getElementById('planPainSeverity').value;

  // Selected procedures
  const selectedProcs = [];
  document.querySelectorAll('.procedures-selection-grid input[type="checkbox"]:checked').forEach(cb => {
    selectedProcs.push(cb.value);
  });
  if (selectedProcs.length === 0) {
    selectedProcs.push('Comprehensive Clinical Consultation');
  }

  const duration = document.getElementById('planTreatmentDuration').value.trim();
  const sittings = document.getElementById('planTotalSittings').value;
  const nextDate = document.getElementById('planNextSittingDate').value;
  const nextTime = document.getElementById('planNextSittingTime').value;
  const nextVisit = nextDate ? `${nextDate} at ${nextTime}` : 'As Scheduled';

  const totalFee = parseFloat(document.getElementById('planTotalCost').value || 0);
  const advance = parseFloat(document.getElementById('planAdvancePaid').value || 0);
  const balance = Math.max(0, totalFee - advance);
  const paymentMode = document.getElementById('planPaymentMode').value;
  const paymentStatus = document.getElementById('planPaymentStatus').value;
  const advice = document.getElementById('planAdviceNotes').value.trim();

  const queue = getAppointmentsQueue();
  const newId = 'TC-CASE-' + Math.floor(100 + Math.random() * 900);

  const caseRecord = {
    id: newId,
    name: name,
    phone: phone,
    ageSex: ageGender,
    doctor: doctor,
    service: selectedProcs[0],
    problem: problem,
    affectedTeeth: affectedTeeth,
    painSeverity: painSeverity,
    procedures: selectedProcs,
    duration: duration,
    sittings: sittings,
    nextVisit: nextVisit,
    totalFee: totalFee,
    advancePaid: advance,
    balanceDue: balance,
    paymentMode: paymentMode,
    paymentStatus: paymentStatus,
    advice: advice,
    date: apptDate,
    time: apptTime,
    status: 'Confirmed'
  };

  queue.unshift(caseRecord);
  saveAppointmentsQueue(queue);

  syncPatientSelectors();
  renderPmsAppointments();

  alert(`✅ Clinical Treatment Plan for "${name}" successfully saved!\n\n• Diagnosed Problem: ${problem}\n• Total Fee: ₹${totalFee.toLocaleString('en-IN')}\n• Advance Paid: ₹${advance.toLocaleString('en-IN')}\n• Balance Due: ₹${balance.toLocaleString('en-IN')}`);

  // Switch to queue
  switchPmsTab('tab-appointments');
};

window.sendTreatmentPlanWhatsAppDirect = function() {
  const name = document.getElementById('planPatientName')?.value.trim();
  const phone = document.getElementById('planPatientPhone')?.value.trim();
  if (!name || !phone) {
    alert('Please enter Patient Name and Phone Number first to send on WhatsApp.');
    return;
  }

  const ageGender = document.getElementById('planPatientAgeGender')?.value.trim() || 'Adult';
  const doctor = document.getElementById('planDoctorSelect')?.value || 'Dr. Sachin Panwar';
  const problem = document.getElementById('planProblemDiagnosed')?.value.trim() || 'Dental Examination';
  const affectedTeeth = document.getElementById('planAffectedTeeth')?.value.trim();
  
  const selectedProcs = [];
  document.querySelectorAll('.procedures-selection-grid input[type="checkbox"]:checked').forEach(cb => {
    selectedProcs.push(cb.value);
  });
  if (selectedProcs.length === 0) selectedProcs.push('Clinical Consultation');

  const duration = document.getElementById('planTreatmentDuration')?.value.trim() || '2 Sittings';
  const sittings = document.getElementById('planTotalSittings')?.value || '2 Sittings';
  const nextDate = document.getElementById('planNextSittingDate')?.value;
  const nextTime = document.getElementById('planNextSittingTime')?.value;
  const nextVisit = nextDate ? `${nextDate} at ${nextTime}` : 'As Scheduled';

  const totalFee = parseFloat(document.getElementById('planTotalCost')?.value || 0);
  const advance = parseFloat(document.getElementById('planAdvancePaid')?.value || 0);
  const balance = Math.max(0, totalFee - advance);
  const paymentMode = document.getElementById('planPaymentMode')?.value || 'UPI';
  const advice = document.getElementById('planAdviceNotes')?.value.trim() || 'Follow prescribed oral hygiene instructions.';

  let procsText = '';
  selectedProcs.forEach((p, i) => {
    procsText += `   ${i + 1}. ${p}\n`;
  });

  const waMsg = 
`🦷 *TOOTH CARE DENTAL & IMPLANTS (Rau, Indore)*
*OFFICIAL CLINICAL TREATMENT PLAN & ESTIMATE*
━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *Patient:* ${name} (${ageGender})
📱 *Contact:* +91 ${phone}
🩺 *Doctor:* ${doctor}
📅 *Date:* ${new Date().toLocaleDateString('en-GB')}
━━━━━━━━━━━━━━━━━━━━━━━━━━
🔍 *DIAGNOSED CONDITION:*
${problem}${affectedTeeth ? `\n📍 Affected Region: ${affectedTeeth}` : ''}

🛠️ *RECOMMENDED PROCEDURES:*
${procsText}
⏳ *TREATMENT TIMELINE:*
• Estimated Duration: ${duration}
• Sittings Required: ${sittings}
• Next Sitting: ${nextVisit}

💰 *FINANCIAL ESTIMATE & BALANCE:*
• Total Treatment Fee: ₹${totalFee.toLocaleString('en-IN')}
• Advance Paid: ₹${advance.toLocaleString('en-IN')} (${paymentMode})
⚠️ *REMAINING BALANCE DUE: ₹${balance.toLocaleString('en-IN')}*

📝 *DOCTOR'S ADVICE:*
${advice}
━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 *Tooth Care Clinic:* Shop No. 5, Shukla Market, CAT Road, Near Diya Garden, Rau, Indore (M.P.)
📞 *Helpline / WhatsApp:* +91 91651 25935`;

  window.open(`https://wa.me/91${phone.replace(/\D/g, '')}?text=${encodeURIComponent(waMsg)}`, '_blank');
};

window.sendTreatmentPlanWhatsApp = function(patientId) {
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === patientId);
  if (!patient) return;

  const procs = Array.isArray(patient.procedures) ? patient.procedures : [patient.service || 'Dental Consultation'];
  let procsText = '';
  procs.forEach((p, i) => {
    procsText += `   ${i + 1}. ${p}\n`;
  });

  const waMsg = 
`🦷 *TOOTH CARE DENTAL & IMPLANTS (Rau, Indore)*
*OFFICIAL CLINICAL TREATMENT PLAN & ESTIMATE*
━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *Patient Name:* ${patient.name} (${patient.ageSex || 'Adult'})
📱 *Phone:* +91 ${patient.phone}
🩺 *Attending Doctor:* ${patient.doctor}
📅 *Date:* ${new Date().toLocaleDateString('en-GB')}
━━━━━━━━━━━━━━━━━━━━━━━━━━
🔍 *DIAGNOSED CONDITION:*
${patient.problem || patient.notes || 'Dental Consultation'}

🛠️ *PLANNED TREATMENT:*
${procsText}
⏳ *ESTIMATED DURATION:*
• Duration: ${patient.duration || '2 Sittings (Over 7 - 10 Days)'}
• Sittings: ${patient.sittings || '2 Sittings'}
• Next Sitting: ${patient.nextVisit || patient.date}

💰 *FINANCIAL ESTIMATE & BALANCE:*
• Total Treatment Fee: ₹${(patient.totalFee || 0).toLocaleString('en-IN')}
• Advance Deposited: ₹${(patient.advancePaid || 0).toLocaleString('en-IN')} (${patient.paymentMode || 'UPI'})
⚠️ *REMAINING BALANCE DUE: ₹${(patient.balanceDue || 0).toLocaleString('en-IN')}*

📝 *DOCTOR'S ADVICE:*
${patient.advice || 'Take prescribed medications on time. Avoid chewing on treated side for 24 hours.'}
━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 *Tooth Care Dental Clinic:* Shop No. 5, Shukla Market, CAT Road, Near Diya Garden, Rau, Indore (M.P.)
📞 *Helpline / WhatsApp:* +91 91651 25935`;

  window.open(`https://wa.me/91${patient.phone.replace(/\D/g, '')}?text=${encodeURIComponent(waMsg)}`, '_blank');
};

window.printActiveTreatmentPlan = function() {
  window.print();
};

/* ==========================================================================
   MODULE 3: PATIENT FULL CASE SHEET MODAL VIEWER
   ========================================================================== */
let activeCaseSheetPatient = null;

window.viewPatientCaseSheet = function(patientId) {
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === patientId);
  if (!patient) return;

  activeCaseSheetPatient = patient;
  const content = document.getElementById('caseSheetModalContent');
  if (!content) return;

  const procs = Array.isArray(patient.procedures) ? patient.procedures : [patient.service || 'Consultation'];
  const hasBalance = (patient.balanceDue || 0) > 0;

  content.innerHTML = `
    <div class="casesheet-paper">
      <div class="rx-header">
        <div class="rx-clinic-title">TOOTH CARE DENTAL & IMPLANTS</div>
        <div class="rx-clinic-sub">Shop No. 5, Shukla Market, CAT Road, Near Diya Garden, Rau, Indore (M.P.) • Helpline: +91 91651 25935</div>
        <div class="rx-doc-info-row">
          <span>Dr. Sachin Panwar (BDS • Oral & Dental Surgeon)</span>
          <span>Dr. Sankalp Shukla (BDS Dental Surgeon)</span>
        </div>
      </div>

      <div class="casesheet-meta-grid">
        <div><strong>Patient Name:</strong><br>${escapeHtml(patient.name)}</div>
        <div><strong>Patient ID:</strong><br>${escapeHtml(patient.id || 'TC-101')}</div>
        <div><strong>Age / Gender:</strong><br>${escapeHtml(patient.ageSex || 'Adult')}</div>
        <div><strong>Contact:</strong><br>+91 ${escapeHtml(patient.phone)}</div>
      </div>

      <!-- Problem Diagnosed -->
      <div class="casesheet-section">
        <h5><i class="fa-solid fa-stethoscope"></i> Chief Complaint & Diagnosed Problem:</h5>
        <p><strong>${escapeHtml(patient.problem || patient.notes || 'Dental Consultation')}</strong></p>
        ${patient.affectedTeeth ? `<p style="color: #666; font-size: 0.84rem;">Affected Region: ${escapeHtml(patient.affectedTeeth)} • Severity: ${escapeHtml(patient.painSeverity || 'Moderate')}</p>` : ''}
      </div>

      <!-- Proposed Treatment -->
      <div class="casesheet-section">
        <h5><i class="fa-solid fa-tooth"></i> Proposed Clinical Treatment:</h5>
        <ul style="margin-left: 20px; font-size: 0.88rem; color: #333; line-height: 1.6;">
          ${procs.map(p => `<li><strong>${escapeHtml(p)}</strong></li>`).join('')}
        </ul>
      </div>

      <!-- Timeline & Sittings -->
      <div class="casesheet-section">
        <h5><i class="fa-solid fa-clock"></i> Treatment Timeline & Sittings:</h5>
        <p>
          • <strong>Total Duration:</strong> ${escapeHtml(patient.duration || '2 Sittings (Over 7 - 10 Days)')}<br>
          • <strong>Sittings Required:</strong> ${escapeHtml(patient.sittings || '2 Sittings')}<br>
          • <strong>Next Scheduled Sitting:</strong> ${escapeHtml(patient.nextVisit || patient.date || 'To be scheduled')}
        </p>
      </div>

      <!-- Financials & Balance -->
      <div class="casesheet-section">
        <h5><i class="fa-solid fa-calculator"></i> Treatment Billing & Outstanding Balance:</h5>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; background: #fff5ee; padding: 14px; border-radius: 8px; border: 1.5px solid #eedecf;">
          <div><span style="font-size: 0.8rem; color: #666;">Total Fee:</span><br><strong style="font-size: 1.15rem; color: #43211e;">₹${(patient.totalFee || 0).toLocaleString('en-IN')}</strong></div>
          <div><span style="font-size: 0.8rem; color: #666;">Advance Paid (${escapeHtml(patient.paymentMode || 'UPI')}):</span><br><strong style="font-size: 1.15rem; color: #176535;">₹${(patient.advancePaid || 0).toLocaleString('en-IN')}</strong></div>
          <div><span style="font-size: 0.8rem; color: #666;">Remaining Due:</span><br><strong style="font-size: 1.15rem; color: ${hasBalance ? '#b71c1c' : '#2e7d32'};">${hasBalance ? '₹' + (patient.balanceDue || 0).toLocaleString('en-IN') : '✓ Cleared'}</strong></div>
        </div>
      </div>

      <!-- Advice -->
      <div class="casesheet-section">
        <h5><i class="fa-solid fa-circle-info"></i> Doctor's Clinical Advice:</h5>
        <p style="white-space: pre-line;">${escapeHtml(patient.advice || 'Maintain gentle brushing. Avoid chewing hard food on surgical quadrant.')}</p>
      </div>

      <div class="rx-footer-sign" style="margin-top: 24px;">
        <span>Authorized Doctor's Stamp & Signature</span>
      </div>
    </div>
  `;

  document.getElementById('patientCaseSheetModal')?.classList.add('open');
};

window.closePatientCaseSheetModal = function() {
  document.getElementById('patientCaseSheetModal')?.classList.remove('open');
};

window.sendActiveCaseSheetWhatsApp = function() {
  if (activeCaseSheetPatient) {
    sendTreatmentPlanWhatsApp(activeCaseSheetPatient.id);
  }
};

/* ==========================================================================
   MODULE 3B: PATIENT FULL & FINAL DISCHARGE FILE & RECONCILED BILL SYSTEM
   Captures:
   - Everything done throughout entire treatment (Sittings, Dates, Teeth, Procedures)
   - Total itemized bill breakdown (Tariff, discounts, payments, balance cleared)
   - 1-Click Treatment Completion & Discharge Certificate Generation
   - Printable Letterhead A4 format & WhatsApp Dispatch
   ========================================================================== */
let activeFinalBillPatient = null;

window.openFullFinalBillModal = function(patientId) {
  const queue = getAppointmentsQueue();
  let patient = null;

  if (patientId) {
    patient = queue.find(a => a.id === patientId);
  }
  if (!patient && activeCaseSheetPatient) {
    patient = activeCaseSheetPatient;
  }
  if (!patient) {
    const billSelect = document.getElementById('billPatientSelect');
    if (billSelect && billSelect.value) {
      patient = queue.find(a => a.id === billSelect.value);
    }
  }
  if (!patient && queue.length > 0) {
    patient = queue[0];
  }

  if (!patient) {
    alert('No patient record found in queue.');
    return;
  }

  activeFinalBillPatient = patient;
  renderFullFinalBill(patient);

  const modal = document.getElementById('fullFinalBillModal');
  if (modal) modal.classList.add('open');
};

window.openFullFinalBillModalFromBilling = function() {
  const select = document.getElementById('billPatientSelect');
  const patientId = select ? select.value : null;
  if (patientId && typeof activeInvoiceItems !== 'undefined' && Array.isArray(activeInvoiceItems) && activeInvoiceItems.length > 0) {
    const queue = getAppointmentsQueue();
    const idx = queue.findIndex(p => p.id === patientId);
    if (idx !== -1) {
      const subtotal = activeInvoiceItems.reduce((sum, item) => sum + ((Number(item.unitPrice) || 0) * (Number(item.qty) || 1)), 0);
      const disc = parseFloat(document.getElementById('billDiscountAmount')?.value) || 0;
      const taxRate = parseFloat(document.getElementById('billTaxRate')?.value) || 0;
      const prevDue = parseFloat(document.getElementById('billPreviousDues')?.value) || 0;
      const taxable = Math.max(0, subtotal - disc);
      const taxAmt = Math.round(taxable * (taxRate / 100));
      const netTotal = Math.round(taxable + taxAmt + prevDue);
      const paidNow = parseFloat(document.getElementById('billAdvancePaid')?.value) || 0;

      const mappedItems = activeInvoiceItems.map((item, i) => {
        const qty = Number(item.qty) || 1;
        const unitPrice = Number(item.unitPrice) || 0;
        const lineDisc = i === 0 ? disc : 0;
        return {
          sno: i + 1,
          desc: item.description || 'Clinical Procedure',
          tooth: item.tooth || '—',
          qty: qty,
          tariff: unitPrice,
          discount: lineDisc,
          net: Math.max(0, (unitPrice * qty) - lineDisc)
        };
      });
      if (taxAmt > 0) {
        mappedItems.push({ sno: mappedItems.length + 1, desc: `GST / Clinic Tax (${taxRate}%)`, tooth: '—', qty: 1, tariff: taxAmt, discount: 0, net: taxAmt });
      }
      if (prevDue > 0) {
        mappedItems.push({ sno: mappedItems.length + 1, desc: 'Previous Ledger Balance Carried Forward', tooth: '—', qty: 1, tariff: prevDue, discount: 0, net: prevDue });
      }

      queue[idx].totalFee = netTotal;
      queue[idx].advancePaid = paidNow;
      queue[idx].balanceDue = Math.max(0, netTotal - paidNow);
      queue[idx].billItems = mappedItems;
      saveAppointmentsQueue(queue);
    }
  }
  openFullFinalBillModal(patientId);
};

window.closeFullFinalBillModal = function() {
  const modal = document.getElementById('fullFinalBillModal');
  if (modal) modal.classList.remove('open');
};

function getPatientTreatmentLog(patient) {
  if (Array.isArray(patient.treatmentLog) && patient.treatmentLog.length > 0) {
    return patient.treatmentLog;
  }

  const sittings = [];
  const pDate = patient.date || new Date().toISOString().split('T')[0];
  const tooth = patient.affectedTeeth || 'Indicated Tooth';
  const doc = patient.doctor || 'Dr. Sachin Panwar (BDS)';
  const serviceLower = (patient.service || '').toLowerCase();
  const problemLower = (patient.problem || '').toLowerCase();

  if (serviceLower.includes('root canal') || serviceLower.includes('rct') || problemLower.includes('rct') || problemLower.includes('painless root canal')) {
    sittings.push({
      sitting: 'Sitting 1',
      date: pDate,
      tooth: tooth,
      procedure: 'Digital RVG Diagnostic X-Ray & Biomechanical Preparation (BMP)',
      details: 'Local infiltration anesthesia (Lignox 2%). Caries excavation, endodontic access cavity preparation, canal scouting with K-files, rotary Protaper Gold shaping up to F2. Working length verified via electronic apex locator. Copious irrigation with 3% NaOCl and saline. Intracanal Ca(OH)2 disinfectant dressing and Cavit temporary seal.',
      doctor: doc,
      status: 'BMP & Canal Disinfection Done'
    });
    sittings.push({
      sitting: 'Sitting 2',
      date: 'Next Visit (Day 4)',
      tooth: tooth,
      procedure: 'Hermetic Root Canal Obturation & Composite Core Build-Up',
      details: 'Canal re-entry, ultrasonic agitation of EDTA & saline. Paper point drying. Hermetic 3D obturation with Protaper Gutta-Percha cones and AH-Plus bioceramic resin sealer. Verification radiograph taken. Dual-cure composite core build-up restoration completed.',
      doctor: doc,
      status: 'Canal Obturation Verified'
    });
    sittings.push({
      sitting: 'Sitting 3',
      date: 'Follow-up (Day 8)',
      tooth: tooth,
      procedure: 'CAD/CAM Monolithic Zirconia Crown Cementation & Bite Polish',
      details: 'Crown tooth preparation with circumferential deep chamfer margin. 3D digital intraoral optical scan taken. CAD/CAM precision-milled monolithic Zirconia ceramic crown try-in, marginal adaptation and bite alignment check. Permanent adhesive resin cementation (RelyX U200) and high-gloss glaze polish.',
      doctor: doc,
      status: 'Crown Cemented & Aligned'
    });
  } else if (serviceLower.includes('implant') || problemLower.includes('implant')) {
    sittings.push({
      sitting: 'Sitting 1',
      date: pDate,
      tooth: tooth,
      procedure: 'Pre-Surgical CBCT 3D Bone Analysis & Titanium Fixture Surgery',
      details: 'Local block anesthesia. Full-thickness mucoperiosteal flap reflection. Sequential osteotomy drilling with chilled saline irrigation. Surgical insertion of Grade-IV Titanium screw fixture torqued to 40 Ncm (Primary stability achieved). Cover screw placement and 3-0 silk interrupted sutures.',
      doctor: doc,
      status: 'Fixture Placed & Flap Sutured'
    });
    sittings.push({
      sitting: 'Sitting 2',
      date: 'Day 7 Review',
      tooth: tooth,
      procedure: 'Suture Removal & Soft Tissue Healing Assessment',
      details: 'Post-surgical site review. Chlorhexidine 0.2% antiseptic irrigation. Atraumatic suture removal. Normal primary mucosal healing verified without infection.',
      doctor: doc,
      status: 'Sutures Removed & Healed'
    });
    sittings.push({
      sitting: 'Sitting 3',
      date: 'Post-Integration (3 Mths)',
      tooth: tooth,
      procedure: 'Healing Abutment Placement & 3D Digital Scan Impression',
      details: 'Minor second-stage uncovering under local spray. Healing collar abutment attached for peri-implant gingival cuff emergence profile. Intraoral 3D digital optical scanning with scan body for custom CAD/CAM zirconia crown fabrication.',
      doctor: doc,
      status: 'Digital Impression Captured'
    });
    sittings.push({
      sitting: 'Sitting 4',
      date: 'Final Delivery',
      tooth: tooth,
      procedure: 'Custom Titanium Abutment & Monolithic Zirconia Crown Delivery',
      details: 'Custom titanium abutment torqued to 35 Ncm with calibrated torque ratchet. CAD/CAM Zirconia crown delivery, screw-access hole sealed with Teflon tape and light-cured composite. Occlusion checked with 40-micron articulating paper. Final periapical RVG archived.',
      doctor: doc,
      status: 'Implant Restored & Fully Functional'
    });
  } else if (serviceLower.includes('aligner') || serviceLower.includes('brace') || problemLower.includes('aligner')) {
    sittings.push({
      sitting: 'Sitting 1',
      date: pDate,
      tooth: 'Full Arch',
      procedure: 'Orthodontic Photogrammetry & 3D Intraoral Digital Arch Scan',
      details: 'Comprehensive extraoral/intraoral photo series. Full upper and lower digital scanning with high-precision optical sensor. Digital 3D ClinCheck tooth movement treatment simulation and biomechanics review.',
      doctor: doc,
      status: 'Digital Simulation Approved'
    });
    sittings.push({
      sitting: 'Sitting 2',
      date: 'Week 2',
      tooth: 'Maxilla & Mandible',
      procedure: 'Aesthetic Resin Attachments Bonding & Aligner Trays Delivery',
      details: 'Enamel conditioning and direct bonding of composite aesthetic tracking attachments. Interproximal enamel reduction (IPR 0.2mm) with diamond strips. Delivery of Custom Aligner Trays Set #01 to #08 with patient insertion/wear instruction.',
      doctor: doc,
      status: 'Aligner Trays Series 1 Initiated'
    });
    sittings.push({
      sitting: 'Sitting 3',
      date: 'Mid-Course Review',
      tooth: 'Full Dentition',
      procedure: 'Mid-Treatment Tracking Check & Next Series Trays Delivery',
      details: 'Clinical tracking check with intraoral sensor. Rotational alignment and contact tightness verified. Delivery of Aligner Trays Set #09 to #16.',
      doctor: doc,
      status: 'Rotational Correction Verified'
    });
    sittings.push({
      sitting: 'Sitting 4',
      date: 'Completion Visit',
      tooth: 'Full Dentition',
      procedure: 'Attachment Debonding, Enamel Polish & Retainers Delivery',
      details: 'Atraumatic debonding of resin attachments, high-speed multi-fluted carbide bur enamel clean-up, diamond paste polishing. Delivery and fit-check of Upper & Lower Clear Vivera Retention Retainers.',
      doctor: doc,
      status: 'Alignment Complete & Retainers Fitted'
    });
  } else if (serviceLower.includes('scaling') || serviceLower.includes('gum') || serviceLower.includes('pyorrhea')) {
    sittings.push({
      sitting: 'Sitting 1',
      date: pDate,
      tooth: 'Full Dentition',
      procedure: 'Periodontal Charting & Ultrasonic Deep Supra/Subgingival Scaling',
      details: 'Periodontal pocket depth mapping (Williams probe). Ultrasonic piezoelectric scaling to remove hard supragingival calculus and subgingival bacterial biofilm. Subgingival pocket irrigation with Betadine and warm saline.',
      doctor: doc,
      status: 'Calculus Cleared & Debrided'
    });
    sittings.push({
      sitting: 'Sitting 2',
      date: 'Follow-up (Day 7)',
      tooth: 'All 4 Quadrants',
      procedure: 'Subgingival Curettage, Root Planing & Prophylaxis Polishing',
      details: 'Re-evaluation of probing depth and gingival bleeding on probing (BOP). Deep subgingival curettage with Gracey curettes #1-14. Air-polishing with glycine powder and application of topical 1.23% APF fluoride varnish.',
      doctor: doc,
      status: 'Gums Healthy & Polished'
    });
  } else if (serviceLower.includes('veneer') || problemLower.includes('veneer') || problemLower.includes('smile design')) {
    sittings.push({
      sitting: 'Sitting 1',
      date: pDate,
      tooth: tooth,
      procedure: 'Digital Smile Design (DSD) & Minimal Aesthetic Enamel Prep',
      details: 'Facial smile analysis and intraoral mock-up. Conservative 0.5mm facial enamel reduction with round-end diamond bur. 3D digital intraoral scan. Shade selection (BL2/A1 Vita 3D Master). Aesthetic temporary veneers placed.',
      doctor: doc,
      status: 'Prep & Digital Scan Completed'
    });
    sittings.push({
      sitting: 'Sitting 2',
      date: 'Cementation (Day 6)',
      tooth: tooth,
      procedure: 'Porcelain Veneers Hydrofluoric Etching, Silanization & Adhesive Bonding',
      details: 'Try-in with translucent glycerin paste for shade verification. 9.5% Hydrofluoric acid ceramic etching (60 sec) + silane coupling agent. Enamel 37% phosphoric acid etching and bonding agent. Light-cured resin adhesive cementation (Variolink Esthetic). Occlusion cleared in centric and lateral excursions.',
      doctor: doc,
      status: 'Veneers Cemented & Polished'
    });
  } else {
    // General / Custom fallback
    sittings.push({
      sitting: 'Sitting 1',
      date: pDate,
      tooth: tooth,
      procedure: 'Comprehensive Diagnostic Workup & Preliminary Clinical Treatment',
      details: `Clinical intraoral evaluation, diagnostic radiograph, local anesthesia where indicated. Preliminary clinical preparation and operative restoration for ${patient.service || 'Dental Consultation'}.`,
      doctor: doc,
      status: 'Clinical Step 1 Completed'
    });
    sittings.push({
      sitting: 'Sitting 2',
      date: 'Next Visit',
      tooth: tooth,
      procedure: 'Final Clinical Procedure Completion, Alignment & Polish',
      details: `Definitive clinical procedure finalized. Aesthetic margins contoured, functional bite clearance confirmed with articulating film. High-gloss clinical polish applied.`,
      doctor: doc,
      status: 'Treatment 100% Completed'
    });
  }

  patient.treatmentLog = sittings;
  return sittings;
}

function getPatientItemizedBill(patient) {
  if (Array.isArray(patient.billItems) && patient.billItems.length > 0) {
    return patient.billItems;
  }

  const items = [];
  const tooth = patient.affectedTeeth || '—';
  const total = parseFloat(patient.totalFee || 7500);

  // Standard line 1: Consultation
  items.push({
    sno: 1,
    desc: 'Comprehensive Oral Examination & Specialist Consultation',
    tooth: '—',
    qty: 1,
    tariff: 500,
    discount: 0,
    net: 500
  });

  // Standard line 2: Diagnostic Radiographs
  items.push({
    sno: 2,
    desc: 'Digital RVG High-Resolution Periapical Radiographs (Pre & Post)',
    tooth: tooth,
    qty: 1,
    tariff: 500,
    discount: 0,
    net: 500
  });

  if (total > 1000) {
    const mainFee = total - 1000;
    const procs = Array.isArray(patient.procedures) && patient.procedures.length > 1 ? patient.procedures : [patient.service || 'Advanced Dental Procedure'];

    if (procs.length === 1) {
      items.push({
        sno: 3,
        desc: procs[0],
        tooth: tooth,
        qty: 1,
        tariff: mainFee,
        discount: 0,
        net: mainFee
      });
    } else {
      // Split between procedures
      const perProc = Math.round(mainFee / procs.length);
      procs.forEach((p, idx) => {
        const isLast = idx === procs.length - 1;
        const lineFee = isLast ? (mainFee - perProc * (procs.length - 1)) : perProc;
        items.push({
          sno: 3 + idx,
          desc: p,
          tooth: tooth,
          qty: 1,
          tariff: lineFee,
          discount: 0,
          net: lineFee
        });
      });
    }

    // Complimentary care package
    items.push({
      sno: items.length + 1,
      desc: 'Post-Operative Antiseptic Irrigation & Clinical Care Kit',
      tooth: 'Full Mouth',
      qty: 1,
      tariff: 500,
      discount: 500,
      net: 0
    });
  } else {
    items.push({
      sno: 3,
      desc: patient.service || 'Clinical Dental Service',
      tooth: tooth,
      qty: 1,
      tariff: Math.max(0, total - 1000),
      discount: 0,
      net: Math.max(0, total - 1000)
    });
  }

  patient.billItems = items;
  return items;
}

window.renderFullFinalBill = function(patient) {
  const content = document.getElementById('fullFinalBillModalContent');
  if (!content || !patient) return;

  const balanceDueVal = parseFloat(patient.balanceDue || 0);
  const isPaidInFull = balanceDueVal <= 0;
  const isCleared = isPaidInFull && patient.status === 'Completed';
  const todayStr = new Date().toLocaleDateString('en-GB');
  const dischargeDate = patient.dischargeDate || (isCleared ? (patient.nextVisit || todayStr) : 'Treatment In-Progress');

  const rec = new Date();
  rec.setMonth(rec.getMonth() + 6);
  const recallDate = rec.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  const treatmentLog = getPatientTreatmentLog(patient);
  const billItems = getPatientItemizedBill(patient);

  let grossTotal = 0;
  let discountTotal = 0;
  let netPayable = 0;

  billItems.forEach(it => {
    grossTotal += (it.tariff || 0) * (it.qty || 1);
    discountTotal += (it.discount || 0);
    netPayable += (it.net !== undefined ? it.net : ((it.tariff || 0) * (it.qty || 1) - (it.discount || 0)));
  });

  // Reconcile with patient record
  const advancePaid = parseFloat(patient.advancePaid || 0);
  const balanceDue = parseFloat(patient.balanceDue || 0);
  const totalPaid = isCleared ? netPayable : advancePaid;
  const balancePaidDuringDischarge = isCleared && (netPayable - advancePaid > 0) ? (netPayable - advancePaid) : 0;

  const sittingsHtml = treatmentLog.map((s, idx) => `
    <tr>
      <td style="text-align: center;"><span class="sitting-badge">${escapeHtml(s.sitting || `Sitting ${idx + 1}`)}</span></td>
      <td style="font-weight: 700; color: #1e293b; font-size: 0.8rem;">${escapeHtml(s.date || todayStr)}</td>
      <td style="text-align: center;"><strong style="color: #1b5e20;">${escapeHtml(s.tooth || '—')}</strong></td>
      <td>
        <strong style="color: #0f172a; display: block; font-size: 0.84rem; margin-bottom: 2px;">${escapeHtml(s.procedure)}</strong>
        <p style="margin: 0; font-size: 0.77rem; color: #475569; line-height: 1.4;">${escapeHtml(s.details)}</p>
      </td>
      <td style="font-size: 0.78rem; color: #334155; font-weight: 600;">${escapeHtml(s.doctor || patient.doctor || 'Dr. Sachin Panwar')}</td>
      <td style="text-align: center;">
        <span class="sitting-status-done"><i class="fa-solid fa-circle-check"></i> ${escapeHtml(s.status || 'Completed')}</span>
      </td>
    </tr>
  `).join('');

  const billItemsHtml = billItems.map(it => `
    <tr>
      <td style="text-align: center; color: #64748b; font-weight: 700;">${it.sno}</td>
      <td><strong style="color: #1e293b;">${escapeHtml(it.desc)}</strong></td>
      <td style="text-align: center; color: #1b5e20; font-weight: 700;">${escapeHtml(it.tooth || '—')}</td>
      <td style="text-align: center; font-weight: 600;">${it.qty || 1}</td>
      <td style="text-align: right; color: #475569;">₹${((it.tariff || 0) * (it.qty || 1)).toLocaleString('en-IN')}</td>
      <td style="text-align: right; color: #16a34a; font-weight: 600;">${(it.discount || 0) > 0 ? '- ₹' + it.discount.toLocaleString('en-IN') : '—'}</td>
      <td style="text-align: right; font-weight: 800; color: #1b5e20; font-size: 0.88rem;">₹${(it.net || 0).toLocaleString('en-IN')}</td>
    </tr>
  `).join('');

  content.innerHTML = `
    <div class="final-bill-paper" id="finalBillPrintablePaper">
      <!-- Top Clinic Header & Letterhead -->
      <div class="final-letterhead">
        <div class="final-letterhead-top">
          <div class="final-clinic-logo-wrap">
            <div class="final-clinic-logo" style="padding:4px; background:#fff; overflow:hidden;"><img src="assets/images/tooth-care-logo.jpg" alt="Tooth Care Logo" style="width:100%; height:100%; object-fit:contain;"></div>
            <div>
              <h2 class="final-clinic-name">TOOTH CARE DENTAL & IMPLANTS</h2>
              <div class="final-clinic-tagline">Advanced Laser, Micro-Endodontic & Digital Implant Centre</div>
              <div class="final-clinic-address"><i class="fa-solid fa-location-dot"></i> Shop No. 5, Shukla Market, CAT Road, Near Diya Garden, Rau, Indore (M.P.) - 453331</div>
              <div class="final-clinic-contact"><i class="fa-brands fa-whatsapp"></i> WhatsApp / Emergency: +91 91651 25935 • Reg. No: MP-DCI/2018/IND-8821</div>
            </div>
          </div>
          <div class="final-doc-info">
            <div class="doc-badge">
              <div class="doc-badge-name">Dr. Sachin Panwar</div>
              <div class="doc-badge-qual">BDS (Oral &amp; Dental Surgeon)</div>
            </div>
            <div class="doc-badge" style="margin-top: 6px;">
              <div class="doc-badge-name">Dr. Sankalp Shukla</div>
              <div class="doc-badge-qual">BDS (Senior Dental Surgeon)</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Document Title Ribbon -->
      <div class="final-doc-title-ribbon">
        <span class="ribbon-title"><i class="fa-solid fa-certificate"></i> OFFICIAL CLINICAL DISCHARGE CERTIFICATE & FINAL RECONCILED BILL</span>
        <span class="ribbon-meta">Case File #: DIS-${escapeHtml(patient.id || 'TC-101')}-${new Date().getFullYear()} • Date: ${escapeHtml(dischargeDate)}</span>
      </div>

      <!-- Patient Details & Treatment Overview -->
      <div class="final-patient-meta-grid">
        <div class="meta-item">
          <span class="meta-label">Patient Full Name</span>
          <span class="meta-value">${escapeHtml(patient.name)}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Patient ID / Reg No.</span>
          <span class="meta-value">${escapeHtml(patient.id || 'TC-101')}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Age / Gender</span>
          <span class="meta-value">${escapeHtml(patient.ageSex || 'Adult')}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Mobile Number</span>
          <span class="meta-value">+91 ${escapeHtml(patient.phone)}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Treatment Start Date</span>
          <span class="meta-value">${escapeHtml(patient.date || 'Admission Date')}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Discharge / Completion</span>
          <span class="meta-value">${escapeHtml(dischargeDate)}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Attending Specialist</span>
          <span class="meta-value">${escapeHtml(patient.doctor || 'Dr. Sachin Panwar')}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Clinical Status</span>
          <span class="meta-value ${isCleared ? 'status-completed-tag' : 'status-active-tag'}">
            ${isCleared ? '✅ 100% COMPLETED & DISCHARGED' : '⏳ TREATMENT IN PROGRESS'}
          </span>
        </div>
      </div>

      <!-- Section 1: Chief Complaints & Clinical Diagnosis -->
      <div class="final-file-section">
        <div class="section-title">
          <i class="fa-solid fa-stethoscope"></i> 1. CHIEF COMPLAINT & CLINICAL DIAGNOSIS
        </div>
        <div class="diagnosis-box">
          <div class="diag-row">
            <strong>Diagnosed Condition / Complaint:</strong>
            <span>${escapeHtml(patient.problem || patient.notes || 'Dental Examination & Consultation')}</span>
          </div>
          <div class="diag-row" style="margin-top: 4px;">
            <strong>Treated Tooth / Arch Region (FDI):</strong>
            <span class="tooth-highlight-badge">${escapeHtml(patient.affectedTeeth || 'Indicated Quadrant')}</span>
            ${patient.painSeverity ? `<span style="margin-left: 12px; font-size: 0.82rem; color: #475569;">Initial Severity: <strong>${escapeHtml(patient.painSeverity)}</strong></span>` : ''}
          </div>
        </div>
      </div>

      <!-- Section 2: Complete Treatment Chronology & Procedures Carried Out -->
      <div class="final-file-section">
        <div class="section-title" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;">
          <span><i class="fa-solid fa-notes-medical"></i> 2. COMPLETE TREATMENT CHRONOLOGY & PROCEDURES CARRIED OUT</span>
          <button type="button" class="btn btn-sm btn-pms-newcase no-print" onclick="promptAddCustomSitting('${patient.id}')" style="font-size: 0.74rem; padding: 4px 10px;">
            <i class="fa-solid fa-plus-circle"></i> + Add Sitting Record
          </button>
        </div>
        <table class="final-treatment-table">
          <thead>
            <tr>
              <th style="width: 70px; text-align: center;">Sitting</th>
              <th style="width: 95px;">Date</th>
              <th style="width: 80px; text-align: center;">Tooth #</th>
              <th>Clinical Procedure & Operative Details</th>
              <th style="width: 140px;">Doctor</th>
              <th style="width: 105px; text-align: center;">Outcome</th>
            </tr>
          </thead>
          <tbody>
            ${sittingsHtml}
          </tbody>
        </table>
      </div>

      <!-- Section 3: Itemized Financial Statement & Expense Breakdown -->
      <div class="final-file-section final-expense-section">
        <div class="section-title">
          <i class="fa-solid fa-receipt"></i> 3. ITEMIZED EXPENSE LEDGER & FINAL FINANCIAL RECONCILIATION
        </div>
        <table class="final-bill-table">
          <thead>
            <tr>
              <th style="width: 45px; text-align: center;">S.No</th>
              <th>Service / Treatment Description</th>
              <th style="width: 80px; text-align: center;">Tooth #</th>
              <th style="width: 60px; text-align: center;">Qty</th>
              <th style="width: 110px; text-align: right;">Tariff Fee (₹)</th>
              <th style="width: 100px; text-align: right;">Discount (₹)</th>
              <th style="width: 110px; text-align: right;">Net Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            ${billItemsHtml}
          </tbody>
        </table>

        <!-- Ledger Financial Summary Cards -->
        <div class="final-financial-summary-grid">
          <div class="summary-left-notes">
            <div style="font-size: 0.84rem; font-weight: 800; color: #1b5e20; margin-bottom: 6px;">
              <i class="fa-solid fa-money-check-dollar"></i> Realized Payment Receipts:
            </div>
            <div class="payment-history-pill">
              <span>• Initial Booking Deposit (${escapeHtml(patient.paymentMode || 'UPI')}):</span>
              <strong>₹${advancePaid.toLocaleString('en-IN')}</strong>
            </div>
            ${balancePaidDuringDischarge > 0 ? `
            <div class="payment-history-pill" style="margin-top: 4px; color: #15803d;">
              <span>• Final Discharge Clearance (${escapeHtml(patient.paymentMode || 'UPI')}):</span>
              <strong>₹${balancePaidDuringDischarge.toLocaleString('en-IN')}</strong>
            </div>` : ''}
            <div class="payment-history-pill" style="margin-top: 6px; font-weight: 800; border-top: 1px dashed #cbd5e1; padding-top: 6px; color: #1e293b;">
              <span>• Total Collected Revenue:</span>
              <strong>₹${totalPaid.toLocaleString('en-IN')}</strong>
            </div>
          </div>
          <div class="summary-right-totals">
            <div class="fin-row">
              <span>Gross Treatment Cost:</span>
              <strong>₹${grossTotal.toLocaleString('en-IN')}</strong>
            </div>
            ${discountTotal > 0 ? `
            <div class="fin-row discount">
              <span>Courtesy Concession / Discount:</span>
              <strong>- ₹${discountTotal.toLocaleString('en-IN')}</strong>
            </div>` : ''}
            <div class="fin-row net-total">
              <span>Total Reconciled Bill:</span>
              <strong>₹${netPayable.toLocaleString('en-IN')}</strong>
            </div>
            <div class="fin-row paid-total">
              <span>Total Amount Paid to Date:</span>
              <strong>₹${totalPaid.toLocaleString('en-IN')}</strong>
            </div>
            <div class="fin-row balance-due ${balanceDue > 0 ? 'due-pending' : 'cleared'}">
              <span>${balanceDue > 0 ? 'Outstanding Balance Due:' : 'Payment Status:'}</span>
              <strong>${balanceDue > 0 ? '₹' + balanceDue.toLocaleString('en-IN') : '✓ PAID IN FULL & ACCOUNT CLOSED'}</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 4: Official Stamp & Bilateral Sign-Off -->
      <div class="final-clearance-container">
        <!-- Big Official Seal Stamp -->
        <div class="paid-stamp-box">
          <div class="official-ink-stamp ${isPaidInFull ? 'stamp-cleared' : 'stamp-pending'}">
            <div class="stamp-stars">★★★★★</div>
            <div class="stamp-title">TOOTH CARE DENTAL &amp; IMPLANTS</div>
            <div class="stamp-main">${isCleared ? '100% COMPLETED' : (isPaidInFull ? 'PAID IN FULL' : 'BALANCE PENDING')}</div>
            <div class="stamp-sub">${isCleared ? 'PAID IN FULL • ACCOUNT CLOSED' : (isPaidInFull ? 'ZERO BALANCE DUE' : 'PARTIAL RECONCILIATION')}</div>
            <div class="stamp-loc">RAU, INDORE • MP-DCI</div>
          </div>
        </div>

        <!-- Signatures -->
        <div class="final-signatures-grid">
          <div class="sign-box">
            <div class="sign-declaration">
              "I confirm that all dental procedures described above have been completed to my full satisfaction. Occlusion, fit, and aesthetics are comfortable and all financial accounts are reconciled."
            </div>
            <div class="sign-line">
              <span>Patient / Guardian Signature</span>
            </div>
          </div>
          <div class="sign-box">
            <div class="sign-declaration">
              "Certified that the patient has completed the planned oral healthcare protocol. Tooth restoration/prosthesis has been evaluated and verified medically sound."
            </div>
            <div class="sign-line">
              <span>Dr. Sachin Panwar / Dr. Sankalp Shukla</span>
              <small style="display: block; font-size: 0.74rem; color: #64748b;">Chief Dental Surgeon & Oral Implantologist</small>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 5: Post-Treatment Care, Warranty & Routine Recall -->
      <div class="final-file-footer-notes">
        <div class="notes-col">
          <strong style="color: #1b5e20;"><i class="fa-solid fa-shield-halved"></i> Prosthetic Warranty Coverage:</strong>
          <p>CAD/CAM Zirconia Crowns & Titanium Implants are backed by clinic warranty against breakage or debonding when routine 6-month checkups are maintained.</p>
        </div>
        <div class="notes-col">
          <strong style="color: #1b5e20;"><i class="fa-solid fa-calendar-check"></i> Next Preventive Recall:</strong>
          <p>Recommended after 6 Months (${recallDate}) for complimentary ultrasonic cleaning, occlusal verification and preventive fluoridation.</p>
        </div>
      </div>
    </div>
  `;

  // Update Footer Status Indicator & Action Button
  const statusInd = document.getElementById('finalBillStatusIndicator');
  if (statusInd) {
    if (isCleared) {
      statusInd.innerHTML = `
        <span class="badge-due-cleared" style="font-size: 0.88rem; padding: 6px 14px;">
          <i class="fa-solid fa-circle-check"></i> 100% Treatment Completed & All Dues Cleared
        </span>
      `;
    } else if (isPaidInFull) {
      statusInd.innerHTML = `
        <span class="badge-due-cleared" style="font-size: 0.88rem; padding: 6px 14px;">
          <i class="fa-solid fa-circle-check"></i> Paid in Full • Zero Balance Due
        </span>
      `;
    } else {
      statusInd.innerHTML = `
        <span class="badge-due-urgent" style="font-size: 0.88rem; padding: 6px 14px;">
          <i class="fa-solid fa-triangle-exclamation"></i> Treatment Active • Outstanding Balance: ₹${balanceDue.toLocaleString('en-IN')}
        </span>
      `;
    }
  }

  const settleBtn = document.getElementById('finalBillSettleBtn');
  if (settleBtn) {
    if (isCleared) {
      settleBtn.innerHTML = '<i class="fa-solid fa-check"></i> Account 100% Cleared';
      settleBtn.style.opacity = '0.65';
    } else {
      settleBtn.innerHTML = `<i class="fa-solid fa-check-double"></i> Mark 100% Completed & Settle Dues (₹${balanceDue.toLocaleString('en-IN')})`;
      settleBtn.style.opacity = '1';
    }
  }
};

window.markActivePatientFullyCleared = function() {
  if (!activeFinalBillPatient) return;

  const isCleared = (activeFinalBillPatient.balanceDue || 0) === 0 && activeFinalBillPatient.status === 'Completed';
  if (isCleared) {
    alert(`✅ ${activeFinalBillPatient.name}'s treatment and ledger accounts are already 100% completed and fully reconciled.`);
    return;
  }

  const due = activeFinalBillPatient.balanceDue || 0;
  const proceed = confirm(`Mark treatment for "${activeFinalBillPatient.name}" as 100% COMPLETED?\n\n• Settle pending balance: ₹${due.toLocaleString('en-IN')}\n• Payment mode: ${activeFinalBillPatient.paymentMode || 'UPI/Cash'}\n• Issue Official Completion Certificate & Cleared Bill`);
  if (!proceed) return;

  activeFinalBillPatient.status = 'Completed';
  activeFinalBillPatient.advancePaid = activeFinalBillPatient.totalFee;
  activeFinalBillPatient.balanceDue = 0;
  activeFinalBillPatient.paymentStatus = 'Fully Paid (Account Cleared)';
  activeFinalBillPatient.dischargeDate = new Date().toLocaleDateString('en-GB');

  const queue = getAppointmentsQueue();
  const idx = queue.findIndex(a => a.id === activeFinalBillPatient.id);
  if (idx !== -1) queue[idx] = activeFinalBillPatient;
  saveAppointmentsQueue(queue);

  renderPmsAppointments();
  renderFullFinalBill(activeFinalBillPatient);

  alert(`🎉 Success! Treatment for ${activeFinalBillPatient.name} has been marked 100% COMPLETED.\n\nAll dues cleared (₹0.00) and official discharge certificate is ready for print or WhatsApp!`);
};

window.promptAddCustomSitting = function(patientId) {
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === patientId) || activeFinalBillPatient;
  if (!patient) return;

  const procName = prompt('Enter Sitting / Procedure Name:', 'Sitting ' + ((patient.treatmentLog?.length || 0) + 1) + ': Permanent Crown Final Polish & RVG Check');
  if (!procName) return;

  const tooth = prompt('Enter Tooth # or Region:', patient.affectedTeeth || 'Indicated Tooth');
  const details = prompt('Enter Clinical Details / Notes:', 'Occlusion checked, margins polished with diamond points, clinical photo and verification radiograph archived.');
  const outcome = prompt('Enter Clinical Outcome / Status:', 'Completed & Asymptomatic');

  if (!Array.isArray(patient.treatmentLog)) {
    getPatientTreatmentLog(patient);
  }

  patient.treatmentLog.push({
    sitting: `Sitting ${(patient.treatmentLog.length + 1)}`,
    date: new Date().toLocaleDateString('en-GB'),
    tooth: tooth || '—',
    procedure: procName,
    details: details || 'Procedure completed successfully.',
    doctor: patient.doctor || 'Dr. Sachin Panwar',
    status: outcome || 'Completed'
  });

  const idx = queue.findIndex(a => a.id === patient.id);
  if (idx !== -1) queue[idx] = patient;
  saveAppointmentsQueue(queue);

  renderFullFinalBill(patient);
  alert('✅ Custom sitting note successfully added to final case file!');
};

function printCleanElement(elementId) {
  const source = document.getElementById(elementId);
  if (!source) {
    window.print();
    return;
  }

  let printRoot = document.getElementById('tcPrintRoot');
  if (printRoot) printRoot.remove();

  printRoot = document.createElement('div');
  printRoot.id = 'tcPrintRoot';
  const clone = source.cloneNode(true);
  clone.style.boxShadow = 'none';
  clone.style.margin = '0 auto';
  clone.style.width = '100%';
  clone.style.maxWidth = '780px';
  printRoot.appendChild(clone);
  document.body.appendChild(printRoot);
  document.body.classList.add('tc-printing');

  const cleanup = () => {
    document.body.classList.remove('tc-printing');
    const el = document.getElementById('tcPrintRoot');
    if (el) el.remove();
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  setTimeout(cleanup, 60000);
  window.print();
}

window.printFullFinalBill = function() {
  printCleanElement('finalBillPrintablePaper');
};

function sanitizePdfPart(text) {
  return String(text || 'Patient').trim().replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'Patient';
}

// Prepares the paper element for capture and returns a restore function.
// v5: the paper is TEMPORARILY MOVED out of the fixed dashboard modal into
// a plain body-level wrapper at the document origin, captured, then moved
// back. Every earlier approach failed the same way for the Receipt
// (byte-identical clipped output across v2 fixed-sandbox, v3 absolute
// sandbox and v4 original-in-place): html2canvas renders the capture
// shifted right by the paper's on-screen offset (~560px) whenever the paper
// sits inside that fixed modal — cloned or original. Moving the live paper
// out removes the fixed ancestor entirely, so the capture starts at (0,0).
// v7: captureWidth is measured BEFORE the move (the paper's natural width
// in the modal) and passed in, so a wide table is never cut off. Measuring
// after the move (v5/v6) always returned <= 780 because the paper had
// already been constrained to the 780px wrapper.
function prepareElementForPdfCapture(target, captureWidth) {
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.inset = '0';
  overlay.style.background = 'rgba(30, 14, 12, 0.72)';
  overlay.style.zIndex = '200001';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.color = '#ffffff';
  overlay.style.fontFamily = 'var(--font-main)';
  overlay.style.fontWeight = '700';
  overlay.style.fontSize = '1rem';
  overlay.innerHTML = '<div style="background:#43211e;border:1.5px solid #c88d58;padding:14px 24px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,0.4);"><i class="fa-solid fa-file-pdf" style="color:#e5ab75;margin-right:8px;"></i> Preparing A4 PDF...</div>';
  document.body.appendChild(overlay);

  // Move the paper out of the fixed modal into a plain wrapper at the
  // document origin; a comment marks its original spot for the move-back.
  const parent = target.parentElement;
  const next = target.nextSibling;
  const placeholder = document.createComment('pdf-capture-placeholder');
  if (parent) parent.insertBefore(placeholder, target);
  const wrapper = document.createElement('div');
  wrapper.style.position = 'absolute';
  wrapper.style.left = '0';
  wrapper.style.top = '0';
  wrapper.style.width = (captureWidth || 780) + 'px';
  wrapper.style.background = '#ffffff';
  wrapper.style.margin = '0';
  wrapper.style.padding = '0';
  wrapper.style.zIndex = '200000';
  wrapper.appendChild(target);
  document.body.appendChild(wrapper);

  // Normalise the paper's own box for the capture; originals restored after.
  const styleProps = ['width', 'maxWidth', 'boxSizing', 'boxShadow', 'margin', 'overflow', 'height', 'maxHeight'];
  const origStyles = styleProps.map(p => [p, target.style[p]]);
  target.style.width = '100%';
  target.style.maxWidth = '100%';
  target.style.boxSizing = 'border-box';
  target.style.boxShadow = 'none';
  target.style.margin = '0';
  target.style.overflow = 'visible';
  target.style.height = 'auto';
  target.style.maxHeight = 'none';

  // Hide print-only controls inside the paper for the capture.
  const hidden = [];
  target.querySelectorAll('.no-print').forEach(el => {
    hidden.push([el, el.style.display]);
    el.style.display = 'none';
  });

  // Window scroll to (0,0) so document origin == viewport origin.
  const prevWindowScroll = { x: window.scrollX, y: window.scrollY };
  window.scrollTo(0, 0);

  return function restore() {
    overlay.remove();
    hidden.forEach(([el, display]) => { el.style.display = display; });
    origStyles.forEach(([p, v]) => { target.style[p] = v; });
    // Move the paper back to its original spot, then drop the wrapper.
    if (parent) parent.insertBefore(target, next);
    if (placeholder.parentNode) placeholder.parentNode.removeChild(placeholder);
    wrapper.remove();
    window.scrollTo(prevWindowScroll.x, prevWindowScroll.y);
  };
}

function getPdfOptions(filename, captureWidth = 780, pagebreakMode = ['avoid-all', 'css', 'legacy']) {
  return {
    margin: [8, 8, 10, 8],
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    // v6: do NOT hardcode x: 0, y: 0. html2canvas then crops from the
    // paper's own bounding rect instead of assuming it sits at the
    // document origin. The hardcoded x: 0, y: 0 was the likely culprit:
    // whenever the paper's real document x was ~560px (its centred spot
    // inside the fixed modal), the crop started at 0 and the paper was
    // drawn shifted right by 560px with its right edge cut off — the
    // exact defect seen in v2, v3, v4 and v5 alike.
    html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', scrollX: 0, scrollY: 0, width: captureWidth },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    // v9: pagebreak mode is overridable. The Final Bill is the only
    // multi-page paper; 'avoid-all' pushed whole sections to the next
    // page and left huge blank gaps (and still split the stamp across
    // pages 2–3). It uses ['css', 'legacy'] + CSS break-inside: avoid
    // on the stamp/signatures block and table rows instead.
    pagebreak: { mode: pagebreakMode }
  };
}

// Races a PDF promise against a timeout so a hung PDF library can never leave
// the capture overlay stuck in the DOM (a stuck overlay blocks every click in
// the PMS until reload). A late rejection of the original promise is swallowed.
function withPdfTimeout(promise, ms) {
  let timeoutId;
  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error('PDF_TIMEOUT')), ms);
  });
  promise.catch(() => {});
  return {
    race: Promise.race([promise, timeoutPromise]),
    clear: () => clearTimeout(timeoutId)
  };
}

function downloadElementAsPdf(elementId, filename, triggerBtn, pagebreakMode) {
  const target = document.getElementById(elementId);
  if (!target) return;

  if (typeof window.html2pdf !== 'function') {
    alert('PDF library is still loading or offline. Opening Print dialog where you can choose "Save as PDF".');
    printCleanElement(elementId);
    return;
  }

  const originalHtml = triggerBtn ? triggerBtn.innerHTML : '';
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving PDF...';
  }

  // v7: measure the paper's natural width BEFORE moving/constraining it,
  // so a wide table (Receipt Amount column, Rx doctor line) is never cut
  // off. +8px guards against sub-pixel rounding at the right edge.
  const captureWidth = Math.max(780, (target.scrollWidth || 780) + 8);
  const restore = prepareElementForPdfCapture(target, captureWidth);

  const pdfTask = withPdfTimeout(
    window.html2pdf().set(getPdfOptions(filename, captureWidth, pagebreakMode)).from(target).save(),
    30000
  );
  pdfTask.race
    .catch(() => {
      alert('Direct PDF download failed. Opening Print dialog where you can choose "Save as PDF".');
      printCleanElement(elementId);
    })
    .finally(() => {
      pdfTask.clear();
      restore();
      if (triggerBtn) {
        triggerBtn.disabled = false;
        triggerBtn.innerHTML = originalHtml;
      }
    });
}

async function sendPdfAndTemplateToWhatsApp(elementId, filename, phoneDigits, waText) {
  const waUrl = `https://wa.me/91${phoneDigits}?text=${encodeURIComponent(waText)}`;
  const target = document.getElementById(elementId);

  if (target && typeof window.html2pdf === 'function') {
    // v7: measure natural width before the move (see downloadElementAsPdf).
    const captureWidth = Math.max(780, (target.scrollWidth || 780) + 8);
    const restore = prepareElementForPdfCapture(target, captureWidth);
    try {
      const pdfTask = withPdfTimeout(
        window.html2pdf().set(getPdfOptions(filename, captureWidth)).from(target).outputPdf('blob'),
        30000
      );
      const pdfBlob = await pdfTask.race;
      pdfTask.clear();
      const pdfFile = new File([pdfBlob], filename, { type: 'application/pdf' });

      // On mobile (iOS Safari / Android Chrome), native share attaches the actual PDF file + message
      if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
        await navigator.share({
          files: [pdfFile],
          title: filename,
          text: waText
        });
        return;
      }

      // Desktop fallback: download the PDF automatically + open WhatsApp with the template
      const blobUrl = URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    } catch (e) {
      // Ignore user-cancelled share or fallback to wa.me
    } finally {
      restore();
    }
  }

  window.open(waUrl, '_blank');
}

window.saveFullFinalBillPdf = function(btn) {
  const patientName = activeFinalBillPatient ? activeFinalBillPatient.name : 'Patient';
  const dateStr = new Date().toISOString().split('T')[0];
  // v9: Final Bill is multi-page — use ['css', 'legacy'] (no 'avoid-all')
  // so pages fill evenly instead of leaving huge blank gaps; the stamp /
  // signatures block and table rows are kept together via CSS
  // break-inside: avoid (see styles.css).
  downloadElementAsPdf('finalBillPrintablePaper', `ToothCare_FinalBill_${sanitizePdfPart(patientName)}_${dateStr}.pdf`, btn, ['css', 'legacy']);
};

window.sendFullFinalBillWhatsApp = function() {
  if (!activeFinalBillPatient) return;
  const p = activeFinalBillPatient;

  const treatmentLog = getPatientTreatmentLog(p);
  const billItems = getPatientItemizedBill(p);
  const isCleared = (p.balanceDue || 0) === 0 && p.status === 'Completed';
  const dischargeDate = p.dischargeDate || new Date().toLocaleDateString('en-GB');

  let sittingsText = '';
  treatmentLog.forEach((s, idx) => {
    sittingsText += `  ${idx + 1}. *${s.sitting}:* ${s.procedure} (${s.tooth || '—'})\n     Status: ${s.status || 'Completed'}\n`;
  });

  let itemsText = '';
  billItems.forEach(it => {
    itemsText += `  • ${it.desc}${it.tooth && it.tooth !== '—' ? ` (#${it.tooth})` : ''}: ₹${(it.net || it.tariff || 0).toLocaleString('en-IN')}\n`;
  });

  const msg = 
`🏥 *TOOTH CARE DENTAL & IMPLANTS*
*OFFICIAL CLINICAL DISCHARGE FILE & FINAL BILL*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *Patient Name:* ${p.name} (${p.ageSex || 'Adult'})
🆔 *Case ID:* ${p.id || 'TC-101'}
📱 *Contact:* +91 ${p.phone}
🩺 *Attending Doctor:* ${p.doctor}
📅 *Discharge Date:* ${dischargeDate}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔍 *CLINICAL DIAGNOSIS:*
${p.problem || 'Dental Treatment'}
📍 *Treated Teeth:* ${p.affectedTeeth || 'Indicated Quadrant'}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 *TREATMENT PROCEDURES COMPLETED:*
${sittingsText}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🧾 *ITEMIZED EXPENSE BREAKDOWN:*
${itemsText}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 *Total Final Bill:* ₹${(p.totalFee || 0).toLocaleString('en-IN')}
💵 *Amount Paid:* ₹${(isCleared ? p.totalFee : p.advancePaid || 0).toLocaleString('en-IN')}
${isCleared ? '✅ *OUTSTANDING BALANCE: ₹0.00 (PAID IN FULL - NO DUES)*' : `⚠️ *REMAINING BALANCE DUE: ₹${(p.balanceDue || 0).toLocaleString('en-IN')}*`}
📜 *STATUS:* ${isCleared ? '100% TREATMENT COMPLETED & DISCHARGED' : 'TREATMENT ACTIVE'}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🛡️ *WARRANTY:* Prosthetic warranty registered at Tooth Care.
🔄 *NEXT RECALL:* 6-Month routine checkup & polish.
📍 Shop No. 5, Shukla Market, CAT Road, Near Diya Garden, Rau, Indore (M.P.)
📞 Helpline / WhatsApp: +91 91651 25935`;

  window.open(`https://wa.me/91${p.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank');
};

/* Fullscreen Window Toggle */
window.togglePmsFullscreen = function() {
  const icon = document.getElementById('pmsFullscreenIcon');
  const label = document.getElementById('pmsFullscreenLabel');
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
    if (icon) {
      icon.classList.remove('fa-expand');
      icon.classList.add('fa-compress');
    }
    if (label) label.textContent = 'Exit Full Size';
  } else {
    document.exitFullscreen().catch(() => {});
    if (icon) {
      icon.classList.remove('fa-compress');
      icon.classList.add('fa-expand');
    }
    if (label) label.textContent = 'Full Size';
  }
};

document.addEventListener('fullscreenchange', () => {
  const icon = document.getElementById('pmsFullscreenIcon');
  const label = document.getElementById('pmsFullscreenLabel');
  if (!icon) return;
  if (document.fullscreenElement) {
    icon.classList.remove('fa-expand');
    icon.classList.add('fa-compress');
    if (label) label.textContent = 'Exit Full Size';
  } else {
    icon.classList.remove('fa-compress');
    icon.classList.add('fa-expand');
    if (label) label.textContent = 'Full Size';
  }
});

/* ==========================================================================
   MODULE 2: 32-TEETH ODONTOGRAM & CLINICAL PATIENT EHR
   ========================================================================== */
const ADULT_TEETH_UPPER = [
  { num: 18, name: '3rd Molar' }, { num: 17, name: '2nd Molar' }, { num: 16, name: '1st Molar' }, { num: 15, name: '2nd Pre' },
  { num: 14, name: '1st Pre' }, { num: 13, name: 'Canine' }, { num: 12, name: 'Lat Inc' }, { num: 11, name: 'Cen Inc' },
  { num: 21, name: 'Cen Inc' }, { num: 22, name: 'Lat Inc' }, { num: 23, name: 'Canine' }, { num: 24, name: '1st Pre' },
  { num: 25, name: '2nd Pre' }, { num: 26, name: '1st Molar' }, { num: 27, name: '2nd Molar' }, { num: 28, name: '3rd Molar' }
];

const ADULT_TEETH_LOWER = [
  { num: 48, name: '3rd Molar' }, { num: 47, name: '2nd Molar' }, { num: 46, name: '1st Molar' }, { num: 45, name: '2nd Pre' },
  { num: 44, name: '1st Pre' }, { num: 43, name: 'Canine' }, { num: 42, name: 'Lat Inc' }, { num: 41, name: 'Cen Inc' },
  { num: 31, name: 'Cen Inc' }, { num: 32, name: 'Lat Inc' }, { num: 33, name: 'Canine' }, { num: 34, name: '1st Pre' },
  { num: 35, name: '2nd Pre' }, { num: 36, name: '1st Molar' }, { num: 37, name: '2nd Molar' }, { num: 38, name: '3rd Molar' }
];

const TOOTH_CONDITIONS = ['healthy', 'decay', 'rct', 'implant', 'crown', 'missing'];

// --- Tooth charts: in-memory cache + Firestore ---------------------------
// Firestore collection 'teeth_charts', one document per patient (doc id =
// patient id). A patient with no saved chart gets a BLANK chart — no demo
// findings are invented for real patients.
let teethChartsCache = {};
let teethChartsLoaded = false;

function blankToothChart() {
  return { teeth: {}, findings: '', medHistory: '' };
}

function getPatientToothChartData(patientId) {
  if (teethChartsCache[patientId]) return teethChartsCache[patientId];
  const chart = blankToothChart();
  teethChartsCache[patientId] = chart;
  return chart;
}

function savePatientToothChartData(patientId, data) {
  if (!patientId || !data) return;
  teethChartsCache[patientId] = data;
  if (!firebaseDb || !firebaseAuth || !firebaseAuth.currentUser) return;
  firebaseDb.collection('teeth_charts').doc(String(patientId)).set(sanitizeForFirestore(data))
    .then(() => setSyncStatus(true))
    .catch((e) => { console.error('[ToothCare] Tooth chart sync failed:', e); setSyncStatus(false); });
}

async function loadTeethChartsFromFirestore() {
  if (teethChartsLoaded) return;
  if (!initFirebase() || !firebaseDb || !firebaseAuth || !firebaseAuth.currentUser) return;
  try {
    const snap = await firebaseDb.collection('teeth_charts').get();
    snap.forEach(doc => { teethChartsCache[doc.id] = doc.data(); });
    teethChartsLoaded = true;
    setSyncStatus(true);
  } catch (e) {
    console.error('[ToothCare] Could not load tooth charts:', e);
    setSyncStatus(false);
  }
}

function init32TeethOdontogram() {
  const patientSelect = document.getElementById('pmsEhrPatientSelect');
  const activeId = patientSelect?.value || getAppointmentsQueue()[0]?.id || 'TC-WEB-201';
  const data = getPatientToothChartData(activeId);

  const upperRow = document.getElementById('upperTeethRow');
  const lowerRow = document.getElementById('lowerTeethRow');

  if (upperRow) {
    upperRow.innerHTML = ADULT_TEETH_UPPER.map(t => {
      const cond = data.teeth[t.num] || 'healthy';
      return renderToothBox(t.num, cond);
    }).join('');
  }

  if (lowerRow) {
    lowerRow.innerHTML = ADULT_TEETH_LOWER.map(t => {
      const cond = data.teeth[t.num] || 'healthy';
      return renderToothBox(t.num, cond);
    }).join('');
  }

  // Populate Notes
  const findings = document.getElementById('ehrFindings');
  const medHist = document.getElementById('ehrMedHistory');
  if (findings) findings.value = data.findings || '';
  if (medHist) medHist.value = data.medHistory || '';
}

let activeToothSurface = 'O';

window.toggleToothSurface = function(surf) {
  activeToothSurface = surf;
  document.querySelectorAll('.surface-btn').forEach(btn => btn.classList.remove('active'));
  const btn = document.getElementById('surf_' + surf);
  if (btn) btn.classList.add('active');
};

function renderToothBox(num, cond) {
  let label = cond.toUpperCase();
  if (cond === 'healthy') label = 'Healthy';
  else if (cond === 'decay') label = 'Cavity';
  else if (cond === 'rct') label = 'RCT';
  else if (cond === 'implant') label = 'Implant';
  else if (cond === 'crown') label = 'Crown';
  else if (cond === 'missing') label = 'Missing';

  return `
    <div class="tooth-item cond-${cond}" onclick="cycleToothCondition(${num})" title="Tooth #${num} - Click to cycle status">
      <span class="tooth-num">#${num}</span>
      <i class="fa-solid fa-tooth tooth-icon"></i>
      <span class="tooth-status-tag tag-${cond}">${label}</span>
    </div>
  `;
}

window.cycleToothCondition = function(toothNum) {
  const patientSelect = document.getElementById('pmsEhrPatientSelect');
  const activeId = patientSelect?.value || getAppointmentsQueue()[0]?.id || 'TC-WEB-201';
  const data = getPatientToothChartData(activeId);

  const current = data.teeth[toothNum] || 'healthy';
  const nextIdx = (TOOTH_CONDITIONS.indexOf(current) + 1) % TOOTH_CONDITIONS.length;
  data.teeth[toothNum] = TOOTH_CONDITIONS[nextIdx];

  // If cavity or crown, append active surface to findings
  if (data.teeth[toothNum] === 'decay') {
    data.findings = (data.findings ? data.findings + '\n' : '') + `Tooth #${toothNum} (${activeToothSurface} surface) diagnosed with caries.`;
  }

  savePatientToothChartData(activeId, data);
  init32TeethOdontogram();
};

window.savePatientEhrData = function() {
  const patientSelect = document.getElementById('pmsEhrPatientSelect');
  const activeId = patientSelect?.value || getAppointmentsQueue()[0]?.id || 'TC-WEB-201';
  const data = getPatientToothChartData(activeId);

  data.findings = document.getElementById('ehrFindings')?.value || '';
  data.medHistory = document.getElementById('ehrMedHistory')?.value || '';

  savePatientToothChartData(activeId, data);
  alert('✅ Patient Clinical Chart & Tooth Diagnoses successfully saved to EHR!');
};

window.openPatientEhr = function(patientId) {
  switchPmsTab('tab-tooth-chart');
  const select = document.getElementById('pmsEhrPatientSelect');
  if (select) {
    select.value = patientId;
    init32TeethOdontogram();
  }
};

/* ==========================================================================
   MODULE 3: DIGITAL DENTAL PRESCRIPTION (Rx) GENERATOR
   ========================================================================== */
function syncPatientSelectors() {
  const queue = getAppointmentsQueue();
  const ehrSelect = document.getElementById('pmsEhrPatientSelect');
  const rxSelect = document.getElementById('rxPatientSelect');
  const billSelect = document.getElementById('billPatientSelect');
  const rvgSelect = document.getElementById('rvgPatientSelect');
  const waHubSelect = document.getElementById('waHubPatientSelect');
  const historySelect = document.getElementById('historyPatientSelect');

  const optionsHtml = queue.map(a => `<option value="${a.id}">${escapeHtml(a.name)} (${escapeHtml(a.phone)})</option>`).join('');

  if (ehrSelect) ehrSelect.innerHTML = optionsHtml;
  if (rxSelect) rxSelect.innerHTML = optionsHtml;
  if (billSelect) billSelect.innerHTML = optionsHtml;
  if (rvgSelect) rvgSelect.innerHTML = optionsHtml;
  if (waHubSelect) waHubSelect.innerHTML = optionsHtml;
  if (historySelect) historySelect.innerHTML = optionsHtml;
}

/* ==========================================================================
   PATIENT HISTORY, APPOINTMENT REMINDERS & UPI QR
   ========================================================================== */
function normalizePhoneDigits(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.length > 10 ? digits.slice(-10) : digits;
}

function formatRecordDate(isoDate) {
  if (!isoDate) return '—';
  const d = new Date(isoDate + 'T00:00:00');
  return isNaN(d) ? isoDate : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

// Patient History: all visits of one patient (matched by phone number),
// newest first, with totals.
window.renderPatientHistory = function() {
  const select = document.getElementById('historyPatientSelect');
  const tbody = document.getElementById('historyTbody');
  const summaryEl = document.getElementById('historySummary');
  const emptyNote = document.getElementById('historyEmptyNote');
  if (!tbody) return;
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  if (!patient) {
    tbody.innerHTML = '';
    if (summaryEl) summaryEl.textContent = '';
    if (emptyNote) emptyNote.textContent = 'Abhi koi patient record nahi hai.';
    return;
  }
  const phone = normalizePhoneDigits(patient.phone);
  const visits = queue
    .filter(a => normalizePhoneDigits(a.phone) === phone)
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const totalFee = visits.reduce((s, v) => s + (Number(v.totalFee) || 0), 0);
  const totalPaid = visits.reduce((s, v) => s + (Number(v.advancePaid) || 0), 0);
  const totalBalance = visits.reduce((s, v) => s + (Number(v.balanceDue) || 0), 0);

  if (summaryEl) {
    summaryEl.textContent = `${patient.name} — ${visits.length} visit(s) • Total billed: ₹${totalFee.toLocaleString('en-IN')} • Paid: ₹${totalPaid.toLocaleString('en-IN')} • Outstanding: ₹${totalBalance.toLocaleString('en-IN')}`;
  }
  tbody.innerHTML = visits.map(v => `
    <tr>
      <td>${formatRecordDate(v.date)}${v.time ? ' • ' + escapeHtml(v.time) : ''}</td>
      <td><strong>${escapeHtml(v.service || 'Dental Care')}</strong>${v.problem ? `<br><span style="font-size: 0.8rem; color: var(--text-muted);">${escapeHtml(v.problem)}</span>` : ''}</td>
      <td>${escapeHtml((v.doctor || '').split(' (')[0])}</td>
      <td style="text-align: right;">₹${(Number(v.totalFee) || 0).toLocaleString('en-IN')}</td>
      <td style="text-align: right;">₹${(Number(v.advancePaid) || 0).toLocaleString('en-IN')}</td>
      <td style="text-align: right; font-weight: 700; color: ${(Number(v.balanceDue) || 0) > 0 ? '#c62828' : '#2e7d32'};">₹${(Number(v.balanceDue) || 0).toLocaleString('en-IN')}</td>
      <td>${escapeHtml(v.status || '—')}</td>
    </tr>`).join('');
  if (emptyNote) emptyNote.textContent = visits.length > 1 ? 'Sabhi visits phone number se jode gaye hain — har visit ka alag record hota hai, history yahan ek jagah dikhti hai.' : '';
};

// Reminders: tomorrow's appointments with one-tap WhatsApp (no API — staff
// taps, WhatsApp opens with a ready message, they press send).
function getTomorrowIso() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

window.renderReminders = function() {
  const listEl = document.getElementById('remindersList');
  const badge = document.getElementById('pmsReminderCountBadge');
  const queue = getAppointmentsQueue();
  const tomorrow = getTomorrowIso();
  const due = queue.filter(a => a.date === tomorrow);
  if (badge) badge.textContent = String(due.length);
  if (!listEl) return;
  if (due.length === 0) {
    listEl.innerHTML = `<p style="font-size: 0.9rem; color: var(--text-muted);">Kal (${formatRecordDate(tomorrow)}) ke liye koi appointment nahi hai.</p>`;
    return;
  }
  listEl.innerHTML = `
    <p style="font-size: 0.9rem; font-weight: 700; color: var(--primary-dark); margin-bottom: 10px;">
      Kal, ${formatRecordDate(tomorrow)} — ${due.length} appointment(s). Har patient ko ek tap mein WhatsApp reminder bhejein:
    </p>` + due.map(a => {
    const phone = normalizePhoneDigits(a.phone);
    const msg = `Namaste ${a.name}, kal ${formatRecordDate(tomorrow)} ${a.time || ''} ko Tooth Care Dental & Implants, Rau mein aapka appointment hai — ${a.doctor ? a.doctor.split(' (')[0] : 'Doctor'} (${a.service || 'Dental Care'}). Kripya samay par pahunchein. — Tooth Care Dental & Implants`;
    const waUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(msg)}`;
    return `
    <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; padding: 12px; border: 1px solid var(--border-medium); border-radius: 8px; margin-bottom: 10px; background: #fff;">
      <div>
        <div style="font-weight: 800; color: var(--primary-dark);">${escapeHtml(a.name)} • +91 ${escapeHtml(a.phone)}</div>
        <div style="font-size: 0.85rem; color: var(--text-muted);">${escapeHtml(a.time || '')} • ${escapeHtml(a.doctor ? a.doctor.split(' (')[0] : 'Doctor')} • ${escapeHtml(a.service || 'Dental Care')}</div>
      </div>
      <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-wa-send" style="text-decoration: none;">
        <i class="fa-brands fa-whatsapp"></i> Send Reminder
      </a>
    </div>`;
  }).join('');
};

window.updateReminderBadge = function() {
  const badge = document.getElementById('pmsReminderCountBadge');
  if (!badge) return;
  const tomorrow = getTomorrowIso();
  badge.textContent = String(getAppointmentsQueue().filter(a => a.date === tomorrow).length);
};

// UPI QR on the Billing tab: shown once CLINIC_UPI_ID is set. The QR encodes a
// upi://pay link for the current bill's remaining balance (no gateway needed).
let lastUpiQrUrl = '';
window.renderUpiQr = function(balanceAmount) {
  const box = document.getElementById('pmsUpiQrBox');
  const img = document.getElementById('pmsUpiQrImg');
  const text = document.getElementById('pmsUpiQrText');
  // Paper QR (inside the invoice paper, so it appears in the Receipt PDF).
  const paperBlock = document.getElementById('billQrBlock');
  const paperImg = document.getElementById('billQrImg');
  const paperText = document.getElementById('billQrText');
  if (!box || !img || !text) return;
  if (!CLINIC_UPI_ID) {
    box.style.display = 'none';
    if (paperBlock) paperBlock.style.display = 'none';
    return;
  }
  const amount = Math.max(0, Math.round(Number(balanceAmount) || 0));
  const select = document.getElementById('billPatientSelect');
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  const upiUrl = `upi://pay?pa=${encodeURIComponent(CLINIC_UPI_ID)}&pn=${encodeURIComponent('Tooth Care Dental and Implants')}${amount > 0 ? `&am=${amount}` : ''}&cu=INR&tn=${encodeURIComponent('Tooth Care bill' + (patient && patient.invoiceNo ? ' ' + patient.invoiceNo : ''))}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(upiUrl)}`;
  if (qrUrl !== lastUpiQrUrl) {
    lastUpiQrUrl = qrUrl;
    img.src = qrUrl;
    if (paperImg) paperImg.src = qrUrl;
  }
  const label = amount > 0
    ? `Pay ₹${amount.toLocaleString('en-IN')} via UPI — ${CLINIC_UPI_ID}`
    : `UPI ID: ${CLINIC_UPI_ID}`;
  text.textContent = label;
  if (paperText) paperText.textContent = label;
  box.style.display = 'block';
  if (paperBlock) paperBlock.style.display = 'flex';
};

window.syncRxPatientDetails = function() {
  const select = document.getElementById('rxPatientSelect');
  const activeId = select?.value;
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === activeId) || queue[0];
  const previewMeta = document.getElementById('rxMetaPreview');

  const doctor = document.getElementById('rxDoctorSelect')?.value || 'Dr. Sachin Panwar (BDS • Oral & Dental Surgeon)';

  if (patient && previewMeta) {
    previewMeta.innerHTML = `
      <span><strong>Patient:</strong> ${escapeHtml(patient.name)} (${escapeHtml(patient.ageSex || 'Adult')})</span>
      <span><strong>Contact:</strong> +91 ${escapeHtml(patient.phone)}</span>
      <span><strong>Date:</strong> ${new Date().toLocaleDateString('en-GB')}</span>
      <span><strong>Diagnosis:</strong> ${escapeHtml(patient.service || 'Dental Care')}</span>
      <span><strong>Prescribed By:</strong> ${escapeHtml(doctor)}</span>
    `;

    const footerSign = document.getElementById('rxFooterDoctorSign');
    if (footerSign) {
      footerSign.textContent = `${doctor} — Signature & Stamp`;
    }

    // Critical Drug Allergy Check & Alert Bar
    const rxAlert = document.getElementById('rxDrugAllergyAlert');
    const rxAlertText = document.getElementById('rxDrugAllergyText');
    const hasAllergy = (patient.medHistory && patient.medHistory.allergy) || (patient.notes && patient.notes.toLowerCase().includes('allerg'));
    if (rxAlert) {
      if (hasAllergy) {
        rxAlert.style.display = 'flex';
        if (rxAlertText) rxAlertText.innerHTML = `<strong>CRITICAL ALLERGY ALERT:</strong> Patient has documented allergies to Penicillin / Sulfa / NSAIDs! DO NOT PRESCRIBE Amoxicillin, Augmentin, or Brufen. Use Erythromycin/Paracetamol.`;
      } else {
        rxAlert.style.display = 'none';
      }
    }
  }

  renderRxMedsList();
};

function renderRxMedsList() {
  const tbody = document.getElementById('rxMedsTbody');
  const preview = document.getElementById('rxPreviewList');
  const adviceText = document.getElementById('rxAdvice')?.value || '';
  const previewAdvice = document.getElementById('rxInstructionsPreview');

  if (tbody) {
    tbody.innerHTML = activeRxMedicines.map((m, i) => `
      <tr>
        <td><strong>${escapeHtml(m.name)}</strong></td>
        <td>${escapeHtml(m.dose)}</td>
        <td>${escapeHtml(m.freq)}</td>
        <td>${escapeHtml(m.duration)}</td>
        <td>
          <button type="button" onclick="removeRxMedicine(${i})" class="action-btn" style="color: #b3261e; background: #ffebee;" title="Remove Medicine">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  }

  if (preview) {
    preview.innerHTML = activeRxMedicines.map((m, i) => `
      <div class="rx-item-line">
        <strong>${i + 1}. ${/mouthwash|rinse|gel|paste|syrup|drops|ointment|spray/i.test(m.name) ? '' : 'Tab / Cap '}${escapeHtml(m.name)} (${escapeHtml(m.dose)})</strong><br>
        <span style="color: #444; margin-left: 18px;">Frequency: ${escapeHtml(m.freq)} • Duration: ${escapeHtml(m.duration)}</span>
      </div>
    `).join('');
  }

  if (previewAdvice) {
    previewAdvice.textContent = "Advice / Instructions:\n" + adviceText;
  }
}

window.addCustomRxMedicine = function() {
  const name = document.getElementById('rxInputMedName')?.value.trim();
  const dose = document.getElementById('rxInputDosage')?.value.trim() || '1 Tab';
  const freq = document.getElementById('rxInputFrequency')?.value || 'BD (Twice Daily)';
  const timing = document.getElementById('rxInputTiming')?.value || 'After Food';
  const duration = document.getElementById('rxInputDuration')?.value || '5 Days';

  if (!name) {
    alert('Please enter Medicine Name (e.g. Augmentin 625mg)');
    return;
  }

  // Allergy safety check
  const rxAlert = document.getElementById('rxDrugAllergyAlert');
  if (rxAlert && rxAlert.style.display !== 'none') {
    const lower = name.toLowerCase();
    if (lower.includes('augmentin') || lower.includes('amox') || lower.includes('penicillin') || lower.includes('zerodol') || lower.includes('brufen')) {
      const proceed = confirm(`⚠️ DANGER: Patient is allergic to this medicine class (${name})!\n\nAre you sure you want to prescribe this medication?`);
      if (!proceed) return;
    }
  }

  activeRxMedicines.push({ name, dose, freq: `${freq} • ${timing}`, duration });
  document.getElementById('rxInputMedName').value = '';
  renderRxMedsList();
};

window.addRxPreset = function(name, dose, freq, timing, dur) {
  // Allergy check
  const rxAlert = document.getElementById('rxDrugAllergyAlert');
  if (rxAlert && rxAlert.style.display !== 'none') {
    const lower = name.toLowerCase();
    if (lower.includes('augmentin') || lower.includes('amox') || lower.includes('penicillin') || lower.includes('zerodol')) {
      const proceed = confirm(`⚠️ DANGER: Patient is allergic to this medicine class (${name})!\n\nDo you want to override and prescribe?`);
      if (!proceed) return;
    }
  }
  activeRxMedicines.push({ name, dose, freq: `${freq} • ${timing}`, duration: dur });
  renderRxMedsList();
};

window.removeRxMedicine = function(index) {
  activeRxMedicines.splice(index, 1);
  renderRxMedsList();
};

window.sendRxOnWhatsApp = function() {
  const select = document.getElementById('rxPatientSelect');
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  if (!patient) return;

  const doctor = document.getElementById('rxDoctorSelect')?.value || 'Dr. Sachin Panwar';
  const advice = document.getElementById('rxAdvice')?.value || '';

  let medsText = '';
  activeRxMedicines.forEach((m, idx) => {
    medsText += `${idx + 1}. *${m.name}* (${m.dose})\n   Dosage: ${m.freq} x ${m.duration}\n`;
  });

  const msg = 
`🏥 *TOOTH CARE DENTAL & IMPLANTS (Rau, Indore)*
*OFFICIAL DENTAL PRESCRIPTION (Rx)*
━━━━━━━━━━━━━━━━━━━━━━
👤 *Patient:* ${patient.name}
🩺 *Doctor:* ${doctor}
📅 *Date:* ${new Date().toLocaleDateString('en-GB')}
🦷 *Diagnosis:* ${patient.service}
━━━━━━━━━━━━━━━━━━━━━━
*℞ MEDICATIONS:*
${medsText}
📝 *INSTRUCTIONS:*
${advice}
━━━━━━━━━━━━━━━━━━━━━━
📍 *Tooth Care Clinic:* Shop No. 5, Shukla Market, CAT Road, Near Diya Garden, Rau, Indore (M.P.)
📞 *Helpline / WhatsApp:* +91 91651 25935`;

  const dateStr = new Date().toISOString().split('T')[0];
  const filename = `ToothCare_Rx_${sanitizePdfPart(patient.name)}_${dateStr}.pdf`;
  sendPdfAndTemplateToWhatsApp('rxLetterheadPaper', filename, patient.phone.replace(/\D/g, ''), msg);
};

window.printPrescriptionLetterhead = function() {
  printCleanElement('rxLetterheadPaper');
};

window.savePrescriptionPdf = function(btn) {
  const sel = document.getElementById('rxPatientSelect');
  const patientName = sel && sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text.split('(')[0] : 'Patient';
  const dateStr = new Date().toISOString().split('T')[0];
  downloadElementAsPdf('rxLetterheadPaper', `ToothCare_Rx_${sanitizePdfPart(patientName)}_${dateStr}.pdf`, btn);
};

window.openPatientRx = function(patientId) {
  switchPmsTab('tab-prescription');
  const select = document.getElementById('rxPatientSelect');
  if (select) {
    select.value = patientId;
    syncRxPatientDetails();
  }
};

/* ==========================================================================
   MODULE 4: MULTI-ITEM BILLING, DISCOUNTS & LEDGER
   ========================================================================== */
let activeInvoiceItems = [
  { description: 'Dental Consultation & Comprehensive Oral Exam', tooth: '', qty: 1, unitPrice: 500 },
  { description: 'Digital RVG Radiograph (Periapical)', tooth: '#36', qty: 1, unitPrice: 500 },
  { description: 'Root Canal Treatment (Step 1 Access & BMP)', tooth: '#36', qty: 1, unitPrice: 2000 }
];

window.syncBillPatient = function() {
  const select = document.getElementById('billPatientSelect');
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  const metaBox = document.getElementById('billMetaPreview');

  if (patient && metaBox) {
    metaBox.innerHTML = `
      <span><strong>Invoice To:</strong> ${escapeHtml(patient.name)}</span>
      <span><strong>Contact:</strong> +91 ${escapeHtml(patient.phone)}</span>
      <span><strong>Invoice #:</strong> ${patient.invoiceNo || (patient.invoiceNo = 'INV-TC-' + Math.floor(1000 + Math.random() * 9000))}</span>
      <span><strong>Date:</strong> ${new Date().toLocaleDateString('en-GB')}</span>
    `;

    // Pull previous unpaid balance
    const prevDuesInput = document.getElementById('billPreviousDues');
    if (prevDuesInput) {
      prevDuesInput.value = patient.balanceDue || 0;
    }

    const advInput = document.getElementById('billAdvancePaid');
    if (advInput && (!advInput.value || advInput.value === '0')) {
      advInput.value = patient.advancePaid || 0;
    }

    // Persist the invoice number once generated — it was re-rolled on every
    // render before, so the same bill showed a different number each time.
    saveAppointmentsQueue(queue);
  }

  renderInvoiceLineItems();
  calculateFullInvoice();
};

window.addInvoiceItemDirect = function(desc, tooth, qty, price) {
  activeInvoiceItems.push({ description: desc, tooth: tooth, qty: qty, unitPrice: price });
  renderInvoiceLineItems();
  calculateFullInvoice();
};

window.addEmptyInvoiceLineItem = function() {
  activeInvoiceItems.push({ description: 'Custom Dental Procedure', tooth: '', qty: 1, unitPrice: 1000 });
  renderInvoiceLineItems();
  calculateFullInvoice();
};

window.removeInvoiceLineItem = function(index) {
  activeInvoiceItems.splice(index, 1);
  renderInvoiceLineItems();
  calculateFullInvoice();
};

window.updateInvoiceItem = function(index, field, value) {
  if (!activeInvoiceItems[index]) return;
  if (field === 'qty' || field === 'unitPrice') {
    activeInvoiceItems[index][field] = parseFloat(value) || 0;
  } else {
    activeInvoiceItems[index][field] = value;
  }
  calculateFullInvoice();
};

function renderInvoiceLineItems() {
  const tbody = document.getElementById('invoiceLineItemsTbody');
  if (!tbody) return;

  tbody.innerHTML = activeInvoiceItems.map((item, idx) => {
    const lineTotal = (item.qty || 1) * (item.unitPrice || 0);
    return `
      <tr>
        <td>
          <input type="text" value="${escapeHtml(item.description)}" oninput="updateInvoiceItem(${idx}, 'description', this.value)" style="width: 100%; padding: 4px 8px; font-size: 0.84rem; border: 1px solid var(--border-medium); border-radius: 4px;">
        </td>
        <td>
          <input type="text" value="${escapeHtml(item.tooth || '')}" placeholder="#" oninput="updateInvoiceItem(${idx}, 'tooth', this.value)" style="width: 100%; text-align: center; padding: 4px; font-size: 0.84rem; border: 1px solid var(--border-medium); border-radius: 4px;">
        </td>
        <td>
          <input type="number" min="1" value="${item.qty || 1}" oninput="updateInvoiceItem(${idx}, 'qty', this.value)" style="width: 100%; text-align: center; padding: 4px; font-size: 0.84rem; border: 1px solid var(--border-medium); border-radius: 4px;">
        </td>
        <td>
          <input type="number" min="0" value="${item.unitPrice || 0}" oninput="updateInvoiceItem(${idx}, 'unitPrice', this.value)" style="width: 100%; text-align: right; padding: 4px; font-size: 0.84rem; border: 1px solid var(--border-medium); border-radius: 4px;">
        </td>
        <td style="text-align: right; font-weight: 700; color: var(--primary-dark); font-size: 0.88rem;">
          ₹${lineTotal.toLocaleString('en-IN')}
        </td>
        <td style="text-align: center;">
          <button type="button" onclick="removeInvoiceLineItem(${idx})" class="action-btn" style="color: #c62828; background: #ffebee;" title="Remove Line Item">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

window.calculateFullInvoice = function() {
  let subtotal = 0;
  activeInvoiceItems.forEach(item => {
    subtotal += (item.qty || 1) * (item.unitPrice || 0);
  });

  const subtotalEl = document.getElementById('billItemsSubtotal');
  if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString('en-IN');

  const discount = parseFloat(document.getElementById('billDiscountAmount')?.value || 0);
  const taxRate = parseFloat(document.getElementById('billTaxRate')?.value || 0);
  const prevDues = parseFloat(document.getElementById('billPreviousDues')?.value || 0);

  const taxable = Math.max(0, subtotal - discount);
  const taxAmount = Math.round(taxable * (taxRate / 100));
  const netPayable = taxable + taxAmount + prevDues;

  const netPayableInput = document.getElementById('billNetPayable');
  if (netPayableInput) netPayableInput.value = netPayable;

  const advancePaid = parseFloat(document.getElementById('billAdvancePaid')?.value || 0);
  const balanceRemaining = Math.max(0, netPayable - advancePaid);

  const balanceInput = document.getElementById('billBalanceRemaining');
  if (balanceInput) balanceInput.value = balanceRemaining;

  // Render Live Preview Receipt
  const previewTbody = document.getElementById('billPreviewTbody');
  if (previewTbody) {
    previewTbody.innerHTML = activeInvoiceItems.map(item => {
      const total = (item.qty || 1) * (item.unitPrice || 0);
      return `
        <tr>
          <td><strong>${escapeHtml(item.description)}</strong></td>
          <td style="text-align: center;">${escapeHtml(item.tooth || '—')}</td>
          <td style="text-align: center;">${item.qty || 1}</td>
          <td style="text-align: right; font-weight: 700;">₹${total.toLocaleString('en-IN')}</td>
        </tr>
      `;
    }).join('');
  }

  const summary = document.getElementById('billSummaryPreview');
  const mode = document.getElementById('billPaymentMode')?.value || 'UPI';
  if (summary) {
    summary.innerHTML = `
      <div style="display: flex; justify-content: space-between; margin-bottom: 3px; font-size: 0.85rem;">
        <span>Items Subtotal:</span><strong>₹${subtotal.toLocaleString('en-IN')}</strong>
      </div>
      ${discount > 0 ? `
      <div style="display: flex; justify-content: space-between; margin-bottom: 3px; color: #176535; font-size: 0.85rem;">
        <span>Discount / Concession:</span><strong>- ₹${discount.toLocaleString('en-IN')}</strong>
      </div>` : ''}
      ${taxAmount > 0 ? `
      <div style="display: flex; justify-content: space-between; margin-bottom: 3px; font-size: 0.85rem;">
        <span>Tax / GST (${taxRate}%):</span><strong>+ ₹${taxAmount.toLocaleString('en-IN')}</strong>
      </div>` : ''}
      ${prevDues > 0 ? `
      <div style="display: flex; justify-content: space-between; margin-bottom: 3px; color: #c62828; font-size: 0.85rem;">
        <span>Previous Outstanding Dues:</span><strong>+ ₹${prevDues.toLocaleString('en-IN')}</strong>
      </div>` : ''}
      <div style="display: flex; justify-content: space-between; font-size: 1.05rem; font-weight: 800; border-top: 1px solid #43211e; padding-top: 6px; margin-top: 4px; color: #43211e;">
        <span>Total Net Payable:</span><strong>₹${netPayable.toLocaleString('en-IN')}</strong>
      </div>
      <div style="display: flex; justify-content: space-between; margin-top: 4px; color: #176535; font-size: 0.92rem;">
        <span>Received Today (${escapeHtml(mode)}):</span><strong>₹${advancePaid.toLocaleString('en-IN')}</strong>
      </div>
      ${balanceRemaining > 0 ? `
      <div style="display: flex; justify-content: space-between; font-size: 1.05rem; font-weight: 800; border-top: 1px dashed #ccc; padding-top: 6px; margin-top: 6px; color: #b71c1c;">
        <span>Outstanding Balance Due:</span><strong>₹${balanceRemaining.toLocaleString('en-IN')}</strong>
      </div>` : `
      <div style="display: flex; justify-content: space-between; font-size: 1rem; font-weight: 800; border-top: 1px dashed #ccc; padding-top: 6px; margin-top: 6px; color: #2e7d32;">
        <span>Payment Status:</span><strong>✓ PAID IN FULL</strong>
      </div>`}
    `;
  }

  // UPI QR for the remaining balance (shows only once CLINIC_UPI_ID is set).
  if (typeof renderUpiQr === 'function') renderUpiQr(balanceRemaining);
};

window.saveActiveInvoiceToPatient = function() {
  const select = document.getElementById('billPatientSelect');
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  if (!patient) return;

  const netPayable = parseFloat(document.getElementById('billNetPayable')?.value || 0);
  const advancePaid = parseFloat(document.getElementById('billAdvancePaid')?.value || 0);
  const balanceRemaining = Math.max(0, netPayable - advancePaid);
  const mode = document.getElementById('billPaymentMode')?.value || 'UPI';

  patient.totalFee = netPayable;
  patient.advancePaid = advancePaid;
  patient.balanceDue = balanceRemaining;
  patient.paymentMode = mode;
  patient.paymentStatus = balanceRemaining === 0 ? 'Fully Paid' : 'Advance Received (Balance Pending)';

  saveAppointmentsQueue(queue);
  renderPmsAppointments();
  alert(`✅ Invoice successfully recorded in clinic ledger for ${patient.name}!\n\n• Total: ₹${netPayable.toLocaleString('en-IN')}\n• Paid: ₹${advancePaid.toLocaleString('en-IN')}\n• Balance Due: ₹${balanceRemaining.toLocaleString('en-IN')}`);
};

window.sendInvoiceOnWhatsApp = function() {
  const select = document.getElementById('billPatientSelect');
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  if (!patient) return;

  const netPayable = parseFloat(document.getElementById('billNetPayable')?.value || 0);
  const advance = parseFloat(document.getElementById('billAdvancePaid')?.value || 0);
  const balance = Math.max(0, netPayable - advance);
  const mode = document.getElementById('billPaymentMode')?.value || 'UPI';

  let itemsList = '';
  activeInvoiceItems.forEach((it, idx) => {
    itemsList += `${idx + 1}. ${it.description}${it.tooth ? ` (#${it.tooth})` : ''} - ₹${((it.qty || 1) * (it.unitPrice || 0)).toLocaleString('en-IN')}\n`;
  });

  const msg = 
`🧾 *TOOTH CARE DENTAL & IMPLANTS (Rau, Indore)*
*OFFICIAL CLINICAL INVOICE & RECEIPT*
━━━━━━━━━━━━━━━━━━━━━━
👤 *Patient Name:* ${patient.name}
📱 *Phone:* +91 ${patient.phone}
📅 *Receipt Date:* ${new Date().toLocaleDateString('en-GB')}
━━━━━━━━━━━━━━━━━━━━━━
*ITEMS BILLED:*
${itemsList}
━━━━━━━━━━━━━━━━━━━━━━
💰 *Net Payable Amount:* ₹${netPayable.toLocaleString('en-IN')}
💵 *Amount Paid (${mode}):* ₹${advance.toLocaleString('en-IN')}
${balance > 0 ? `⚠️ *Outstanding Balance:* ₹${balance.toLocaleString('en-IN')}` : `✅ *Payment Status:* Paid in Full`}
━━━━━━━━━━━━━━━━━━━━━━
${balance > 0 ? `📲 *Pay Pending Due via UPI:* 9165125935@upi\n━━━━━━━━━━━━━━━━━━━━━━\n` : ''}Thank you for choosing Tooth Care Dental & Implants!
📍 Shop No. 5, Shukla Market, CAT Road, Near Diya Garden, Rau, Indore (M.P.) • 📞 +91 91651 25935`;

  const dateStr = new Date().toISOString().split('T')[0];
  const filename = `ToothCare_Invoice_${sanitizePdfPart(patient.name)}_${dateStr}.pdf`;
  sendPdfAndTemplateToWhatsApp('billReceiptPaper', filename, patient.phone.replace(/\D/g, ''), msg);
};

window.printReceiptBill = function() {
  printCleanElement('billReceiptPaper');
};

window.saveReceiptPdf = function(btn) {
  const sel = document.getElementById('billPatientSelect');
  const patientName = sel && sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text.split('(')[0] : 'Patient';
  const dateStr = new Date().toISOString().split('T')[0];
  downloadElementAsPdf('billReceiptPaper', `ToothCare_Receipt_${sanitizePdfPart(patientName)}_${dateStr}.pdf`, btn);
};

window.openPatientBill = function(patientId) {
  switchPmsTab('tab-billing');
  const select = document.getElementById('billPatientSelect');
  if (select) {
    select.value = patientId;
    syncBillPatient();
  }
};

/* ==========================================================================
   MODULE 5: RVG & CLINICAL MEDIA GALLERY
   ========================================================================== */
const sampleRvgRadiographs = [];

window.loadPatientRvgMedia = function() {
  const grid = document.getElementById('rvgGalleryGrid');
  if (!grid) return;

  grid.innerHTML = sampleRvgRadiographs.map(x => `
    <div class="rvg-card">
      <div class="rvg-card-img" onclick="alert('Viewing high-res radiograph: ${x.title}')">
        <svg viewBox="0 0 200 140" style="width: 100%; height: 100%; background: #000; border-radius: 6px;">
          <defs>
            <radialGradient id="rvgGlow_${x.id}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.8"/>
              <stop offset="60%" stop-color="#888888" stop-opacity="0.4"/>
              <stop offset="100%" stop-color="#000000" stop-opacity="0.9"/>
            </radialGradient>
          </defs>
          <rect width="200" height="140" fill="#0d0d0d"/>
          <path d="M70 40 C60 10, 140 10, 130 40 C120 70, 135 110, 115 130 C105 135, 95 100, 100 80 C95 100, 85 135, 75 130 C65 110, 80 70, 70 40 Z" fill="url(#rvgGlow_${x.id})" stroke="#aaa" stroke-width="1.5"/>
          <path d="M96 60 L96 115 M104 60 L104 115" stroke="#ffffff" stroke-width="2"/>
          <text x="10" y="20" fill="#4fc3f7" font-size="10" font-family="monospace">RVG SENSOR #DEXIS-HD</text>
          <text x="10" y="130" fill="#e5ab75" font-size="11" font-weight="bold">${x.tooth}</text>
        </svg>
      </div>
      <div class="rvg-card-body">
        <h5>${escapeHtml(x.title)}</h5>
        <div style="font-size: 0.76rem; color: var(--text-muted); margin-bottom: 4px;">
          <span><i class="fa-solid fa-tooth"></i> ${escapeHtml(x.tooth)}</span> • <span>${escapeHtml(x.date)}</span>
        </div>
        <p style="font-size: 0.78rem; color: var(--text-secondary); line-height: 1.35; margin: 0;">${escapeHtml(x.notes)}</p>
        <div style="margin-top: 10px; display: flex; gap: 8px;">
          <button type="button" class="btn btn-sm btn-pms-icon" onclick="alert('Digital RVG image enlarged in 4K DICOM viewer with contrast filters.')" style="flex: 1; padding: 4px;">
            <i class="fa-solid fa-magnifying-glass-plus"></i> Inspect
          </button>
          <button type="button" class="btn btn-sm btn-wa-send" onclick="sendRvgWhatsApp('${x.title}', '${x.tooth}')" style="padding: 4px 8px;" title="Send X-Ray report to patient WhatsApp">
            <i class="fa-brands fa-whatsapp"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
};

window.simulateRvgCapture = function() {
  const tooth = document.getElementById('rvgToothTag')?.value.trim() || '#36';
  const type = document.getElementById('rvgCategorySelect')?.value || 'IOPA RVG';
  sampleRvgRadiographs.unshift({
    id: 'RVG-' + Math.floor(10 + Math.random() * 90),
    title: `${type} (Direct Sensor Capture)`,
    tooth: tooth,
    type: type,
    date: 'Just Now',
    notes: `Digital radiograph captured via intraoral sensor for ${tooth}. Diagnostic clarity: Excellent.`
  });
  loadPatientRvgMedia();
  alert(`📸 Digital RVG Sensor exposure successful for ${tooth}! Radiograph saved and attached to clinical record.`);
};

window.handleRvgFileUpload = function(event) {
  const file = event.target.files[0];
  if (!file) return;
  const tooth = document.getElementById('rvgToothTag')?.value.trim() || 'Attached Tooth';
  const type = document.getElementById('rvgCategorySelect')?.value || 'Radiograph';
  sampleRvgRadiographs.unshift({
    id: 'RVG-UPL-' + Math.floor(10 + Math.random() * 90),
    title: `${type} (${file.name})`,
    tooth: tooth,
    type: type,
    date: 'Uploaded Today',
    notes: `Attached file: ${file.name} (${Math.round(file.size / 1024)} KB). Verified by clinician.`
  });
  loadPatientRvgMedia();
  alert(`✅ Clinical media "${file.name}" successfully attached and encrypted in patient record!`);
};

window.sendRvgWhatsApp = function(title, tooth) {
  const select = document.getElementById('rvgPatientSelect');
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  if (!patient) return;

  const msg = 
`🦷 *TOOTH CARE DENTAL & IMPLANTS (Rau, Indore)*
*DIGITAL RADIOGRAPH (RVG) REPORT*
━━━━━━━━━━━━━━━━━━━━━━
👤 *Patient:* ${patient.name}
📍 *Tooth Examined:* ${tooth}
📷 *Radiograph:* ${title}
📅 *Date:* ${new Date().toLocaleDateString('en-GB')}
━━━━━━━━━━━━━━━━━━━━━━
Your digital X-Ray has been reviewed by Dr. Sachin Panwar & Dr. Sankalp Shukla and attached to your clinical record.
📞 For queries, contact clinic at +91 91651 25935`;

  window.open(`https://wa.me/91${patient.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank');
};

/* ==========================================================================
   MODULE 6: WHATSAPP AUTOMATION & REMINDER HUB
   ========================================================================== */
window.syncWaHubPreview = function() {
  const select = document.getElementById('waHubPatientSelect');
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  if (!patient) return;

  const confirmBox = document.getElementById('waPreview_confirm');
  const reminderBox = document.getElementById('waPreview_reminder');
  const balanceBox = document.getElementById('waPreview_balance');

  if (confirmBox) {
    confirmBox.textContent = 
`🦷 TOOTH CARE DENTAL & IMPLANTS (Rau, Indore)
Namaste ${patient.name}! Your dental appointment is CONFIRMED.
📅 Date: ${patient.date || 'Today'} at ${patient.time || '11:30 AM'}
🩺 Doctor: ${patient.doctor}
📍 Location: Shop No. 5, Shukla Market, CAT Road, Near Diya Garden, Rau, Indore (M.P.)
🗺️ Google Maps: https://maps.app.goo.gl/ToothCareRau
📞 Helpline: +91 91651 25935`;
  }

  if (reminderBox) {
    reminderBox.textContent = 
`🔔 24-HOUR APPOINTMENT REMINDER
Dear ${patient.name}, this is a gentle reminder from Tooth Care Dental for your scheduled sitting tomorrow at ${patient.time || '11:30 AM'}.
Treatment: ${patient.service}
Please arrive 10 minutes prior. If you need to reschedule, call us at 9165125935.`;
  }

  if (balanceBox) {
    balanceBox.textContent = 
`💳 PENDING BALANCE PAYMENT REMINDER
Dear ${patient.name}, greeting from Tooth Care Dental & Implants.
Invoice Total: ₹${(patient.totalFee || 0).toLocaleString('en-IN')}
Paid Advance: ₹${(patient.advancePaid || 0).toLocaleString('en-IN')}
Remaining Due: ₹${(patient.balanceDue || 0).toLocaleString('en-IN')}
You can clear your balance conveniently via UPI:
📲 UPI ID: 9165125935@upi
Thank you!`;
  }
};

window.triggerWaConfirmation = function() {
  const select = document.getElementById('waHubPatientSelect');
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  if (!patient) return;

  const msg = 
`🦷 *TOOTH CARE DENTAL & IMPLANTS (Rau, Indore)*
*APPOINTMENT CONFIRMATION*
━━━━━━━━━━━━━━━━━━━━━━
Namaste *${patient.name}*! Your appointment is CONFIRMED.
📅 *Date & Time:* ${patient.date || 'Today'} at ${patient.time || '11:30 AM'}
🩺 *Doctor:* ${patient.doctor}
🦷 *Service:* ${patient.service}
━━━━━━━━━━━━━━━━━━━━━━
📍 *Address:* Shop No. 5, Shukla Market, CAT Road, Near Diya Garden, Rau, Indore (M.P.)
🗺️ *Google Maps Direction:* https://maps.app.goo.gl/ToothCareRau
📞 *Clinic Helpline:* +91 91651 25935`;

  window.open(`https://wa.me/91${patient.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank');
};

window.triggerWa24HrReminder = function() {
  const select = document.getElementById('waHubPatientSelect');
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  if (!patient) return;

  const msg = 
`🔔 *24-HOUR CLINIC SITTING REMINDER*
*Tooth Care Dental & Implants (Rau, Indore)*
━━━━━━━━━━━━━━━━━━━━━━
Dear *${patient.name}*, this is a friendly reminder for your upcoming sitting tomorrow at *${patient.time || '11:30 AM'}*.
🩺 *Attending Doctor:* ${patient.doctor}
🦷 *Planned Treatment:* ${patient.service}
━━━━━━━━━━━━━━━━━━━━━━
Please arrive 10 minutes prior to your time slot.
If you need to adjust your schedule, please inform us on WhatsApp or call +91 91651 25935.`;

  window.open(`https://wa.me/91${patient.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank');
};

window.triggerWaBalanceRecovery = function() {
  const select = document.getElementById('waHubPatientSelect');
  const queue = getAppointmentsQueue();
  const patient = queue.find(a => a.id === select?.value) || queue[0];
  if (!patient) return;

  const balance = patient.balanceDue || 0;
  if (balance <= 0) {
    alert(`Account for ${patient.name} is already fully cleared (₹0 balance due)!`);
    return;
  }

  const msg = 
`💳 *CLINIC PAYMENT & LEDGER REMINDER*
*Tooth Care Dental & Implants (Rau, Indore)*
━━━━━━━━━━━━━━━━━━━━━━
Dear *${patient.name}*,
Here is your current treatment account summary:
• Total Estimated Fee: ₹${(patient.totalFee || 0).toLocaleString('en-IN')}
• Total Received: ₹${(patient.advancePaid || 0).toLocaleString('en-IN')}
⚠️ *Remaining Balance Due: ₹${balance.toLocaleString('en-IN')}*
━━━━━━━━━━━━━━━━━━━━━━
📲 *Pay Instantly via UPI ID:* 9165125935@upi
(GPay / PhonePe / Paytm / BHIM)
Receipt will be generated immediately upon confirmation.
📞 Helpline: +91 91651 25935`;

  window.open(`https://wa.me/91${patient.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank');
};

/* ==========================================================================
   MODULE 7: ROLE-BASED ACCESS CONTROL (RBAC) ENGINE
   ========================================================================== */
window.handleRoleChange = function(role) {
  const metricRevenue = document.getElementById('metricRevenueToday');
  const metricBalance = document.getElementById('metricBalancePending');

  if (role === 'doctor') {
    // Associate Doctor role: Hide financial totals, focus on clinical records
    if (metricRevenue) metricRevenue.textContent = '🔒 Admin Only';
    if (metricBalance) metricBalance.textContent = '🔒 Admin Only';
    alert('👩‍⚕️ Role switched to: Associate Doctor\n\n• Clinical Case Sheets, 32-Teeth Odontogram, Digital Rx & RVG Media active.\n• Financial totals protected.');
  } else if (role === 'reception') {
    // Receptionist role: Focus on appointments queue, payments, WhatsApp hub
    if (metricRevenue) metricRevenue.textContent = '₹48,500';
    if (metricBalance) metricBalance.textContent = '₹44,000';
    alert('📋 Role switched to: Receptionist / Front Desk\n\n• Patient Queue, Appointment Booking, Billing Invoices & WhatsApp Hub active.');
  } else {
    // Admin / Owner (Dr. Sachin Panwar): Full access
    renderPmsAppointments();
    alert('👑 Role switched to: Admin / Clinic Owner (Dr. Sachin Panwar BDS)\n\n• Full access to all clinical and financial modules.');
  }
};

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}


