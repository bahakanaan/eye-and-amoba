// ================== Global Variables ==================
let currentUser = null;
let videoViews = { 1: 0, 2: 0, 3: 0, 4: 0 };
let videoRates = { 1: [], 2: [], 3: [], 4: [] };
let darkMode = false;

// ================== Login System ==================
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const errorEl = document.getElementById("error");

  if (!email || !password) {
    errorEl.textContent = "الرجاء ملء جميع الحقول!";
    shakeElement("loginBox");
    return;
  }

  if (validateEmail(email) && password.length >= 6) {
    currentUser = email;
    localStorage.setItem("user", currentUser);
    showNotification("تم تسجيل الدخول بنجاح 🎉");
    setTimeout(() => {
      window.location.href = "menu.html";
    }, 1000);
  } else {
    errorEl.textContent = "البريد أو كلمة السر غير صحيحة!";
    shakeElement("loginBox");
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ================== Check Login ==================
function checkLogin() {
  const stored = localStorage.getItem("user");
  if (!stored) {
    window.location.href = "b.html";
  } else {
    currentUser = stored;
  }
}

// ================== Logout ==================
function logout() {
  localStorage.removeItem("user");
  showNotification("تم تسجيل الخروج 🔒");
  setTimeout(() => {
    window.location.href = "b.html";
  }, 1000);
}

// ================== Dark Mode Toggle ==================
function toggleDark() {
  darkMode = !darkMode;
  document.body.classList.toggle("dark", darkMode);
  showNotification(darkMode ? "الوضع الليلي مفعل 🌙" : "الوضع النهاري مفعل ☀️");
}

// ================== Shake Animation ==================
function shakeElement(id) {
  const el = document.getElementById(id);
  el.style.animation = "shake 0.5s";
  setTimeout(() => el.style.animation = "", 500);
}

// ================== Show Notification ==================
function showNotification(message) {
  const n = document.createElement("div");
  n.className = "notification";
  n.textContent = message;
  document.body.appendChild(n);
  setTimeout(() => n.remove(), 3000);
}

// ================== Video Functions ==================
function showLoading() {
  const loader = document.getElementById("loader");
  const vid = document.getElementById("vid");
  loader.style.display = "block";
  vid.style.display = "none";
  setTimeout(() => {
    loader.style.display = "none";
    vid.style.display = "block";
    videoViews[getVideoId()]++;
    updateViews();
  }, 1500);
}

function getVideoId() {
  const url = window.location.href;
  if (url.includes("video1")) return 1;
  if (url.includes("video2")) return 2;
  if (url.includes("video3")) return 3;
  if (url.includes("reels")) return 4;
  return 0;
}

function updateViews() {
  const vidId = getVideoId();
  const viewsEl = document.getElementById("views");
  if (viewsEl) viewsEl.textContent = videoViews[vidId];
}

function rate(videoId, value) {
  videoRates[videoId].push(value);
  const badge = document.getElementById("badge");
  if (badge) badge.textContent = `تم تقييمك: ${value}`;
  createEmojiRain(value);
}

// ================== Emoji Rain ==================
function createEmojiRain(value) {
  const emojis = ["🔥","❤️‍🔥","🦅","⭐","✨","🎉"];
  const emojiCount = 20;
  for(let i=0;i<emojiCount;i++){
    const e = document.createElement("div");
    e.className = "emoji-rain";
    e.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    e.style.left = Math.random()*window.innerWidth+"px";
    e.style.animationDuration = (Math.random()*3 + 2)+"s";
    document.body.appendChild(e);
    setTimeout(()=>e.remove(),4000);
  }
}

// ================== Video Controls ==================
function replayVideo() {
  const vid = document.getElementById("vid");
  vid.currentTime = 0;
  vid.play();
}

function nextVideo(next) {
  window.location.href = next;
}

function changeSpeed(val) {
  const vid = document.getElementById("vid");
  vid.playbackRate = parseFloat(val);
  showNotification(`سرعة التشغيل: ${val}x`);
}

// ================== Extra Floating Notifications ==================
setInterval(() => {
  const messages = [
    "🎬 لا تنسى تقييم الفيديو!",
    "🔥 جديد وممتع!",
    "💡 اكتشف المزيد!",
    "❤️‍🔥 شارك الإبداع!"
  ];
  const msg = messages[Math.floor(Math.random()*messages.length)];
  const n = document.createElement("div");
  n.className = "notification";
  n.textContent = msg;
  n.style.bottom = Math.random()*window.innerHeight*0.8+"px";
  n.style.right = Math.random()*window.innerWidth*0.8+"px";
  document.body.appendChild(n);
  setTimeout(()=>n.remove(),3000);
}, 10000);

// ================== Initialize ==================
document.addEventListener("DOMContentLoaded",()=>{
  const vid = document.getElementById("vid");
  if(vid){
    vid.addEventListener("ended",()=>{
      showNotification("الفيديو انتهى ⏹️");
    });
  }
});