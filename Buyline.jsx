import React, { useState, useEffect, useContext, createContext, useCallback, useRef } from "react";

// ── Config ────────────────────────────────────────────────────
const WA = "https://wa.me/923034491474";
const PHONE = "0303-4491474";
const STORE = "Buyline";
const TAGLINE = "Pakistan's #1 Online Shopping Destination";
const getStoreInfo = () => { try { return JSON.parse(localStorage.getItem("bl5_storeInfo") || "null") || { name:"Buyline", tagline:"Pakistan's Premier Online Shopping Destination — Fashion, Electronics & More", phone:"0303-4491474", whatsapp:"923034491474", payments:"COD · EasyPaisa · JazzCash · Bank Transfer", address:"Pakistan", owner:"Abdullah Asghar", developer:"Roshan Developer's", email:"buylinepakistan@gmail.com", facebook:"https://www.facebook.com/profile.php?id=61570979673064", instagram:"https://www.instagram.com/buylinepakistan?igsh=cDF0cm4zdHJ6bGs3", deliveryType:"free", deliveryCharge:200, freeDeliveryThreshold:5000, flashSaleActive:false, flashSaleTitle:"Flash Sale", flashSaleSubtitle:"", flashSaleStartTime:null, flashSaleEndTime:null, flashSaleBg:"#7f1d1d", flashSaleTextColor:"#ffffff", flashSaleShowCountdown:true, adsenseId:"", analyticsId:"" }; } catch { return { name:"Buyline", tagline:"Pakistan's Premier Online Shopping Destination — Fashion, Electronics & More", phone:"0303-4491474", whatsapp:"923034491474", payments:"COD · EasyPaisa · JazzCash · Bank Transfer", address:"Pakistan", owner:"Abdullah Asghar", developer:"Roshan Developer's", email:"buylinepakistan@gmail.com", facebook:"https://www.facebook.com/profile.php?id=61570979673064", instagram:"https://www.instagram.com/buylinepakistan?igsh=cDF0cm4zdHJ6bGs3", deliveryType:"free", deliveryCharge:200, freeDeliveryThreshold:5000, flashSaleActive:false, flashSaleTitle:"Flash Sale", flashSaleSubtitle:"", flashSaleStartTime:null, flashSaleEndTime:null, flashSaleBg:"#7f1d1d", flashSaleTextColor:"#ffffff", flashSaleShowCountdown:true, adsenseId:"", analyticsId:"" }; } };

// ── Delivery Charge Calculator ───────────────────────────────
function calcDelivery(orderTotal) {
  const si = (() => { try { return JSON.parse(localStorage.getItem("bl5_storeInfo") || "null") || {}; } catch { return {}; } })();
  const type = si.deliveryType || "free";
  if (type === "free") return 0;
  if (type === "charges") return si.deliveryCharge || 0;
  if (type === "threshold") {
    const thresh = si.freeDeliveryThreshold || 5000;
    return orderTotal >= thresh ? 0 : (si.deliveryCharge || 0);
  }
  return 0;
}
function DeliveryBadge({ orderTotal = 0 }) {
  const D = useD();
  const { storeInfo } = useApp();
  const si = storeInfo || {};
  const type = si.deliveryType || "free";
  const charge = calcDelivery(orderTotal);
  const thresh = si.freeDeliveryThreshold || 5000;
  const remaining = thresh - orderTotal;
  if (type === "free") return (
    <div style={{ display:"inline-flex", alignItems:"center", gap:5, background:"#f0fdf4", color:"#166534", border:"1px solid #bbf7d0", padding:"4px 10px", borderRadius:20, fontSize:11, fontWeight:700 }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      Free Delivery
    </div>
  );
  if (type === "charges") return (
    <div style={{ display:"inline-flex", alignItems:"center", gap:5, background:"#fff7ed", color:"#c2410c", border:"1px solid #fed7aa", padding:"4px 10px", borderRadius:20, fontSize:11, fontWeight:700 }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
      Delivery: PKR {(si.deliveryCharge || 0).toLocaleString()}
    </div>
  );
  if (type === "threshold") {
    if (charge === 0) return (
      <div style={{ display:"inline-flex", alignItems:"center", gap:5, background:"#f0fdf4", color:"#166534", border:"1px solid #bbf7d0", padding:"4px 10px", borderRadius:20, fontSize:11, fontWeight:700 }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        Free Delivery Qualified!
      </div>
    );
    return (
      <div style={{ display:"inline-flex", alignItems:"center", gap:5, background:"#fff7ed", color:"#c2410c", border:"1px solid #fed7aa", padding:"4px 10px", borderRadius:20, fontSize:11, fontWeight:700 }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
        Delivery: PKR {(charge || 0).toLocaleString()} · PKR {(remaining || 0).toLocaleString()} more for free delivery
      </div>
    );
  }
  return null;
}


function ProductDeliveryBadge({ p, orderTotal = 0 }) {
  const D = useD();
  const { storeInfo } = useApp();
  // Product-specific delivery override
  const pType = p?.productDeliveryType;
  if (pType === 'free') {
    return (
      <div style={{ display:"inline-flex", alignItems:"center", gap:5, background:"#f0fdf4", color:"#166534", border:"1px solid #bbf7d0", padding:"4px 10px", borderRadius:20, fontSize:11, fontWeight:700 }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        Free Delivery (This Product)
      </div>
    );
  }
  if (pType === 'custom') {
    const charge = Number(p.productDeliveryCharge) || 0;
    return (
      <div style={{ display:"inline-flex", alignItems:"center", gap:5, background:"#fff7ed", color:"#c2410c", border:"1px solid #fed7aa", padding:"4px 10px", borderRadius:20, fontSize:11, fontWeight:700 }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
        Delivery Charge: PKR {(charge || 0).toLocaleString()}
      </div>
    );
  }
  // Fall back to store-level delivery badge
  return <DeliveryBadge orderTotal={orderTotal} />;
}

// ── Responsive Hook ───────────────────────────────────────────
function useBreakpoint() {
  const [bp, setBp] = useState(() => {
    const w = window.innerWidth;
    if (w < 640) return "mobile";
    if (w < 1024) return "tablet";
    return "desktop";
  });
  useEffect(() => {
    const fn = () => {
      const w = window.innerWidth;
      if (w < 640) setBp("mobile");
      else if (w < 1024) setBp("tablet");
      else setBp("desktop");
    };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return bp;
}

// ── Firebase Config — APNA CONFIG YAHAN DALE ────────────────
// SETUP GUIDE:
// 1. https://console.firebase.google.com > New Project banao
// 2. Web App add karo > Config copy karo
// 3. Niche apna config paste karo
// 4. Firestore Database > Create > Test Mode (30 din)
// 5. Deploy karo — ab har device par orders dikhenge!

const FIREBASE_CONFIG = {
  apiKey:            "AIzaSyDC7kNoN5Po20oLZtcLuHSl-wpl1RD3r_4",
  authDomain:        "buylinepakistan-cd1a1.firebaseapp.com",
  databaseURL:       "https://buylinepakistan-cd1a1-default-rtdb.firebaseio.com",
  projectId:         "buylinepakistan-cd1a1",
  storageBucket:     "buylinepakistan-cd1a1.firebasestorage.app",
  messagingSenderId: "270684646257",
  appId:             "1:270684646257:web:d93334b3d389093083e4d0",
  measurementId:     "G-QDLZH71W9L"
};

// ── Firebase Init ─────────────────────────────────────────────
let _fbReady = false;
let _fbCallbacks = [];

async function initFirebase() {
  try {
    // Note: is project mein koi build step (npm/bundler) nahi hai — seedha
    // zip deploy hota hai. Isliye Firebase ko npm package se load nahi kar
    // sakte (bare "firebase/app" import browser mein resolve nahi hoga
    // bina bundler ke) — CDN URL hi sahi tareeqa hai is setup ke liye.
    // FIX: yeh do imports pehle EK KE BAAD EK (sequentially) await ho rahe
    // thay — firebase-firestore.js ka download firebase-app.js ke poora load
    // ho jaane ke baad hi shuru hota tha. Dono independent CDN files hain, to
    // Promise.all se ek saath (parallel) download karwana seedha load time
    // kam karta hai, khaaskar slow connection par.
    const [appMod, fsMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js")
    ]);
    const { initializeApp, getApps } = appMod;
    const { getFirestore, collection, doc, getDoc, getDocs, setDoc, deleteDoc, onSnapshot, query, orderBy, where, writeBatch } = fsMod;
    const app = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
    const db = getFirestore(app);
    window.__FB = { collection, doc, getDoc, getDocs, setDoc, deleteDoc, onSnapshot, query, orderBy, where, writeBatch, db };
    _fbReady = true;
    _fbCallbacks.forEach(fn => { try { fn(); } catch(e) {} });
    _fbCallbacks = [];
    console.log("Firebase connected!");
  } catch(e) {
    console.warn("Firebase unavailable, localStorage mode:", e.message);
  }
}
initFirebase();

function onFbReady(fn) {
  if (_fbReady) { try { fn(); } catch(e) {} }
  else _fbCallbacks.push(fn);
}

// ── Messaging System (OLX-style) ─────────────────────────────
// conversation_id = "user_{sessionId}_product_{productId}"
// Messages Firestore collection: "messages"
// Each doc: { _id, conversationId, productId, productName, productImage, senderType("user"|"admin"), text, createdAt, userName, userSession, read }

// ── Messaging System v2 (Photo + 2-way) ─────────────────────
function getSessionId() {
  let sid = localStorage.getItem("bl5_sid");
  if (!sid) { sid = Date.now().toString(36) + Math.random().toString(36).slice(2); localStorage.setItem("bl5_sid", sid); }
  return sid;
}

// Pura naam zaroori hai (kam se kam 2 alfaz) — taake admin General Chat list mein
// customers ek doosre se mil/clash na karein (jaise sirf "Ali" likhne se)
function isFullName(name) {
  const words = (name || "").trim().split(/\s+/).filter(Boolean);
  return words.length >= 2;
}

// Convert image file to base64
async function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Compress image before sending (max 800px, quality 0.7)
async function compressImage(file) {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const MAX = 800;
      let w = img.width, h = img.height;
      if (w > MAX) { h = Math.round(h * MAX / w); w = MAX; }
      if (h > MAX) { w = Math.round(w * MAX / h); h = MAX; }
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.72));
    };
    img.src = url;
  });
}

// Adaptive export: pehle maximum quality try karta hai, sirf tab tak quality
// thori kam karta hai jab tak file Firestore-safe size (targetBytes) mein fit na ho jaye.
// Isse single/kam photos hamesha bohot high quality par save hoti hain, aur sirf
// zyada photos (jin se total document size bad jaye) thori compress hoti hain — utni hi
// jitni zaroori ho, na ke hamesha fix kam quality.
function adaptiveCanvasExport(canvas, targetBytes = 220 * 1024) {
  const qualities = [0.95, 0.92, 0.88, 0.82, 0.75, 0.68, 0.6, 0.5, 0.4];
  let best = canvas.toDataURL("image/jpeg", qualities[0]);
  for (const q of qualities) {
    const out = canvas.toDataURL("image/jpeg", q);
    best = out;
    // base64 string length * 0.75 ≈ actual byte size
    if (out.length * 0.75 <= targetBytes) return out;
  }
  return best; // sabse zyada compress kiya hua version bhi return kar do, agar fir bhi bara ho
}

// Ek base64 image ko dobara compress karta hai jab tak target size na mil jaye —
// "drop" karne ki bajaye, taake har photo *kisi na kisi quality mein* dikhti rahe,
// gayab na ho. Resolution bhi thori kam karta hai agar sirf quality kam karne se
// target size nahi milta (bohot zyada photos hone ki soorat mein).
async function reencodeDataUrlToBytes(dataUrl, targetBytes) {
  if (!dataUrl || !dataUrl.startsWith("data:")) return dataUrl;
  const currentBytes = Math.round(dataUrl.length * 0.75);
  if (currentBytes <= targetBytes) return dataUrl;
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const qualities = [0.85, 0.75, 0.65, 0.55, 0.45, 0.35, 0.28, 0.22];
      const widths = [img.width, Math.round(img.width * 0.75), Math.round(img.width * 0.55), Math.round(img.width * 0.4)];
      let best = null;
      for (const w of widths) {
        const h = Math.round(img.height * (w / img.width));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(40, w); canvas.height = Math.max(40, h);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        for (const q of qualities) {
          const out = canvas.toDataURL("image/jpeg", q);
          best = out;
          if (out.length * 0.75 <= targetBytes) { resolve(out); return; }
        }
      }
      resolve(best || dataUrl); // sabse zyada compress version bhi return karo, blank nahi
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

// ── Notifications (mobile + desktop) ──────────────────────────
// Android Chrome par `new Notification()` fail hota hai, is liye pehle service worker se dikhate hain.
try {
  if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
    navigator.serviceWorker.addEventListener("message", e => {
      if (e.data && e.data.type === "bl-open-messenger") window.dispatchEvent(new CustomEvent("bl-open-messenger"));
    });
  }
} catch {}
function showNote(title, opts = {}, onclick) {
  try { if (typeof Notification === "undefined" || Notification.permission !== "granted") return; } catch { return; }
  const o = { icon: "/buyline-icon-192.png", badge: "/buyline-icon-192.png", ...opts };
  const direct = () => { try { const n = new Notification(title, o); if (onclick) n.onclick = onclick; } catch {} };
  try {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then(r => { if (r && r.showNotification) return r.showNotification(title, o); direct(); }).catch(direct);
      return;
    }
  } catch {}
  direct();
}
// Admin ka message user ko — chahe chat band ho
function notifyAdminMsg(msg) {
  showNote("New Message — Buyline", {
    body: msg.text || (msg.video ? "Video sent" : "Photo sent"),
    tag: "bl-msg-" + msg._id, requireInteraction: true, data: { open: "messenger" }
  }, () => { window.focus(); window.dispatchEvent(new CustomEvent("bl-open-messenger")); });
}
function askNotifPermission() {
  try { if (typeof Notification !== "undefined" && Notification.permission === "default") Notification.requestPermission(); } catch {}
}

// ── Cloudinary Config — APNA CONFIG YAHAN DALE ────────────────
// SETUP GUIDE:
// 1. https://cloudinary.com > free account banao (card zaroori nahi)
// 2. Dashboard par "Cloud name" milega — niche paste karo
// 3. Settings (gear icon) > Upload > "Upload presets" > Add upload preset
//    - Signing Mode: "Unsigned" rakhein (zaroori hai)
//    - "Allowed formats" mein jpg,png,webp,mp4,mov,webm likh dein (ads / product video ke liye)
//    - "Max file size" 50 MB set karein (ads 50 MB tak lagti hain)
// 4. Preset ka naam niche CLOUDINARY_UPLOAD_PRESET mein paste karo
const CLOUDINARY_CLOUD_NAME = "jqjmvmj7";
const CLOUDINARY_UPLOAD_PRESET = "buyline_products";

// Product image ko base64 (poori image ka text version) ki jagah
// Cloudinary par upload karta hai aur ek chhota HTTPS link deta hai.
// Isse Firestore document aur localStorage dono mein sirf ek link
// save hota hai — na 1MB Firestore/document limit ka masla, na
// localStorage full hone ka (jo "product add nahi ho raha" wale
// crash ki asal wajah thi).
// resourceType: "image" (default) ya "video". Video ke liye onProgress(0-100) milta hai.
function uploadToCloudinary(fileOrDataUrl, resourceType = "image", onProgress) {
  return new Promise((resolve, reject) => {
    if (CLOUDINARY_CLOUD_NAME === "YOUR_CLOUD_NAME") {
      reject(new Error("Upload service is not configured"));
      return;
    }
    const form = new FormData();
    form.append("file", fileOrDataUrl);
    form.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`);
    if (onProgress) {
      xhr.upload.onprogress = e => { if (e.lengthComputable) onProgress(Math.round(e.loaded / e.total * 100)); };
    }
    xhr.onload = () => {
      let data = null;
      try { data = JSON.parse(xhr.responseText); } catch { /* neeche handle hoga */ }
      if (xhr.status >= 200 && xhr.status < 300 && data && data.secure_url) resolve(data.secure_url);
      else reject(new Error((data && data.error && data.error.message) || ("Upload failed: HTTP " + xhr.status)));
    };
    xhr.onerror = () => reject(new Error("Please check your internet connection"));
    xhr.send(form);
  });
}

// Bari photo (50 MB tak) ko crop se pehle 1600px tak chhota karta hai taake crop tool phone par smooth chale.
// FileReader/base64 ki jagah object URL use hota hai, is liye 50 MB file ka 67 MB ka text nahi banta.
function prepareImageForCrop(file, maxSide = 1600, quality = 0.9) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); // transparent PNG JPEG mein kala na ho
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Could not read the image — try a JPG, PNG or WebP file")); };
    img.src = url;
  });
}

// ── Review media helpers (har extension ki photo + video) ─────
// Photo: jpg/png/webp/gif/bmp/avif/heic/heif/tiff... sab. Pehle browser mein chhoti karte hain (canvas);
// agar browser woh format read na kar sake (jaise HEIC) to original file seedha Cloudinary par jati hai
// aur Cloudinary f_auto se usay JPG/WebP bana kar deta hai.
const RV_IMG_EXT = /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif|tiff?|jfif|svg|ico)$/i;
const RV_VID_EXT = /\.(mp4|mov|qt|m4v|webm|mkv|avi|3gp|3gpp|3g2|mpe?g|mpg|wmv|asf|flv|f4v|ogv|ogg|ts|mts|m2ts|vob|divx|rm|rmvb|hevc|h264)$/i;
// <input accept> ke liye: video/* ke saath saari extensions (kuch Android/iOS pickers sirf extension se pehchante hain)
const VID_ACCEPT = "video/*,.mp4,.mov,.qt,.m4v,.webm,.mkv,.avi,.3gp,.3gpp,.3g2,.mpg,.mpeg,.wmv,.asf,.flv,.f4v,.ogv,.ts,.mts,.m2ts,.vob,.divx,.rm,.rmvb";
const isImgFile = f => (f.type || "").startsWith("image/") || RV_IMG_EXT.test(f.name || "");
const isVidFile = f => (f.type || "").startsWith("video/") || RV_VID_EXT.test(f.name || "");
const isCl = u => typeof u === "string" && u.includes("res.cloudinary.com") && u.includes("/upload/");
// Cloudinary image ko browser-friendly format (f_auto) mein deliver karo; gif animated rehne do
const clImg = u => (isCl(u) && !/\.gif($|\?)/i.test(u) && !u.includes("/upload/f_auto")) ? u.replace("/upload/", "/upload/f_auto,q_auto/") : u;
// Video ko mp4/h264 bana do taake mov/3gp/mkv bhi har phone par chalein
const clVid = u => (isCl(u) && !u.includes("vc_h264")) ? u.replace("/upload/", "/upload/vc_h264,q_auto/").replace(/\.[a-z0-9]+(\?.*)?$/i, ".mp4") : u;
// Product ki photo na ho to video ka pehla frame (Cloudinary) ya YouTube thumbnail photo ki jagah dikhao
const vidThumb = u => {
  if (!u || typeof u !== "string") return "";
  if (isCl(u) && u.includes("/video/upload/")) return u.replace("/upload/", "/upload/so_0,f_jpg,q_auto,w_700/").replace(/\.[a-z0-9]+(\?.*)?$/i, ".jpg");
  const m = u.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  return m ? `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg` : "";
};
const prodImg = p => {
  if (!p) return "";
  if (p.image && p.image !== "__local__") return p.image;
  const g = (p.images || []).find(u => u && u.trim());
  return g || vidThumb(p.videoUrl) || "";
};

async function prepareReviewImage(file) {
  if (/gif$/i.test(file.type) || /\.gif$/i.test(file.name || "")) return file; // animation na toote
  try { return await prepareImageForCrop(file, 1600, 0.86); }
  catch { return file; } // HEIC etc. — original upload, Cloudinary convert karega
}

// Image jo shimmer dikhata hai jab tak load ho, aur URL fail ho to original par fallback
function SmartImg({ src, alt = "", style = {}, imgStyle = {}, onClick, contain = false }) {
  const [cur, setCur] = useState(() => clImg(src));
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setCur(clImg(src)); setLoaded(false); }, [src]);
  return (
    <div className={loaded ? "" : "bl-shimmer"} onClick={onClick} style={{ position: "relative", overflow: "hidden", ...style }}>
      <img ref={el => { if (el && el.complete && el.naturalWidth) setLoaded(true); }} src={cur} alt={alt} onLoad={() => setLoaded(true)}
        onError={() => { if (cur !== src) setCur(src); else setLoaded(true); }}
        style={{ width: "100%", height: "100%", objectFit: contain ? "contain" : "cover", display: "block", opacity: loaded ? 1 : 0, transition: "opacity .25s", ...imgStyle }} />
    </div>
  );
}

function SmartVideo({ src, style = {}, controls = true, autoPlay = false, muted = false, poster }) {
  const [cur, setCur] = useState(() => clVid(src));
  useEffect(() => setCur(clVid(src)), [src]);
  return <video src={cur} poster={poster} controls={controls} autoPlay={autoPlay} muted={muted} playsInline preload="metadata"
    onError={() => { if (cur !== src) setCur(src); }} style={style} />;
}

// Review ki photo/video tap karne par poori screen par dikhane wala viewer
function MediaViewer({ items, index, onClose, setIndex, footer }) {
  const it = items[index];
  const touchX = useRef(null);
  useEffect(() => {
    const k = e => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") setIndex(i => Math.min(i + 1, items.length - 1)); if (e.key === "ArrowLeft") setIndex(i => Math.max(i - 1, 0)); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [items.length]);
  if (!it) return null;
  return (
    <div onClick={onClose}
      onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={e => { if (touchX.current === null) return; const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 50) setIndex(i => dx < 0 ? Math.min(i + 1, items.length - 1) : Math.max(i - 1, 0)); touchX.current = null; }}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.94)", zIndex: 10000, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div onClick={e => e.stopPropagation()} style={{ width: "100%", flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 0, padding: "56px 8px 8px" }}>
        {it.type === "video"
          ? <SmartVideo src={it.url} autoPlay style={{ maxWidth: "100%", maxHeight: "100%", borderRadius: 8, background: "#000" }} />
          : <img key={it.url} src={clImg(it.url)} alt="" onError={e => { if (e.target.src !== it.url) e.target.src = it.url; }} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", borderRadius: 8 }} />}
      </div>
      <button onClick={onClose} aria-label="Close" style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,.18)", border: "none", width: 42, height: 42, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      {items.length > 1 && <div style={{ position: "absolute", top: 24, left: 0, right: 0, textAlign: "center", color: "#fff", fontSize: 12, fontWeight: 700, pointerEvents: "none" }}>{index + 1} / {items.length}</div>}
      {items.length > 1 && index > 0 && <button onClick={e => { e.stopPropagation(); setIndex(i => i - 1); }} style={{ position: "absolute", left: 10, top: "50%", background: "rgba(255,255,255,.18)", border: "none", width: 38, height: 38, borderRadius: "50%", cursor: "pointer", color: "#fff", fontSize: 20 }}>‹</button>}
      {items.length > 1 && index < items.length - 1 && <button onClick={e => { e.stopPropagation(); setIndex(i => i + 1); }} style={{ position: "absolute", right: 10, top: "50%", background: "rgba(255,255,255,.18)", border: "none", width: 38, height: 38, borderRadius: "50%", cursor: "pointer", color: "#fff", fontSize: 20 }}>›</button>}
      {footer && <div onClick={e => e.stopPropagation()} style={{ width: "100%", padding: "10px 14px calc(14px + env(safe-area-inset-bottom))" }}>{footer}</div>}
    </div>
  );
}

// Review mein media thumbnails (photo + video) — tap karne par viewer khulta hai
function ReviewMediaStrip({ r, onOpen }) {
  const items = [...(r.images || []).map(u => ({ type: "image", url: u })), ...(r.video ? [{ type: "video", url: r.video }] : [])];
  if (!items.length) return null;
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
      {items.map((it, i) => (
        <div key={i} onClick={() => onOpen(items, i)} style={{ position: "relative", width: 72, height: 72, borderRadius: 10, overflow: "hidden", cursor: "pointer", border: "1px solid rgba(0,0,0,.1)", background: "#111" }}>
          {it.type === "image"
            ? <SmartImg src={it.url} style={{ width: "100%", height: "100%" }} />
            : <>
                <video src={clVid(it.url) + "#t=0.5"} preload="metadata" muted playsInline style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,.28)" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="11" fill="rgba(0,0,0,.45)"/><polygon points="10 8 16 12 10 16" fill="#fff"/></svg>
                </div>
              </>}
        </div>
      ))}
    </div>
  );
}




async function fbSendMessage(msgData) {
  if (!window.__FB) return false;
  try {
    const { doc, setDoc, db } = window.__FB;
    await setDoc(doc(db, "messages", msgData._id), msgData);
    return true;
  } catch(e) { console.warn("fbSendMessage:", e); return false; }
}

async function fbGetMessages(conversationId, callback) {
  if (!window.__FB) return null;
  try {
    const { collection, query, orderBy, where, onSnapshot, db } = window.__FB;
    // FIX: sirf is conversation ke messages fetch karo — poori collection nahi
    const q = query(
      collection(db, "messages"),
      where("conversationId", "==", conversationId),
      orderBy("createdAt", "asc")
    );
    return onSnapshot(q, snap => {
      const msgs = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
      callback(msgs);
    });
  } catch(e) { console.warn("fbGetMessages:", e); return null; }
}

async function fbGetAllConversations(callback) {
  if (!window.__FB) return null;
  try {
    const { collection, query, onSnapshot, db } = window.__FB;
    // FIX: orderBy hata diya — composite index ki zaroorat nahi, JS mein sort karenge
    const q = query(collection(db, "messages"));
    return onSnapshot(q, snap => {
      const all = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
      const convMap = {};
      all.forEach(m => {
        if (!convMap[m.conversationId]) {
          convMap[m.conversationId] = { conversationId: m.conversationId, productId: m.productId, productName: m.productName, productImage: m.productImage, userName: m.userName, userSession: m.userSession, messages: [], unreadAdmin: 0, lastAt: m.createdAt };
        }
        convMap[m.conversationId].messages.push(m);
        if (m.senderType === "user" && !m.readByAdmin) convMap[m.conversationId].unreadAdmin++;
        if (m.createdAt > convMap[m.conversationId].lastAt) convMap[m.conversationId].lastAt = m.createdAt;
      });
      // Sort karo JS mein — newest conversation pehle
      callback(Object.values(convMap).sort((a,b) => new Date(b.lastAt) - new Date(a.lastAt)));
    }, err => {
      console.warn("fbGetAllConversations error:", err);
      callback([]);
    });
  } catch(e) { console.warn("fbGetAllConversations:", e); return null; }
}

// ── Shared Message Bubble + Image viewer ──────────────────────
function MsgBubble({ m, isRight, senderLabel, onEdit, onDelete, adminView = false }) {
  const [zoom, setZoom] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [editing, setEditing] = React.useState(false);
  const [editText, setEditText] = React.useState(m.text || "");
  const [saving, setSaving] = React.useState(false);
  const pressTimer = React.useRef(null);
  const hasMedia = m.image || m.video;
  const isOrderMsg = m.isOrder === true;
  const canEdit = isRight && !isOrderMsg && !m.deleted && !!onEdit;   // sirf apni text message edit kar sakte hain
  // WhatsApp-style: 'Delete for me' har message par; 'Delete for everyone' sirf apni message par (admin kisi bhi par)
  const canDelete = !isOrderMsg && !m.deleted && !!onDelete && (isRight || adminView);
  const canInteract = !isOrderMsg;
  const [hidden, setHidden] = React.useState(() => isMsgHidden(m._id));

  const startPress = () => { if (!canInteract) return; pressTimer.current = setTimeout(() => setMenuOpen(true), 500); };
  const cancelPress = () => clearTimeout(pressTimer.current);

  const handleEdit = () => { setMenuOpen(false); setEditText(m.text || ""); setEditing(true); };
  const { confirm, ConfirmModal } = useConfirm();
  const handleDelete = async () => { setMenuOpen(false); if (!(await confirm("Delete this message for everyone?"))) return; if (onDelete) onDelete(m._id); };
  const handleDeleteMe = () => { setMenuOpen(false); hideMsgsForMe([m._id]); setHidden(true); };
  const saveEdit = async () => {
    if (!editText.trim() || saving) return;
    setSaving(true);
    if (onEdit) await onEdit(m._id, editText.trim());
    setSaving(false); setEditing(false);
  };

  if (hidden) return null;
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems: isRight ? "flex-end" : "flex-start" }}>
      <ConfirmModal />
      {zoom && m.image && (
        <div onClick={()=>setZoom(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.92)", zIndex:9999, display:"flex", alignItems:"center", justifyContent:"center", cursor:"zoom-out" }}>
          <img src={m.image} alt="photo" style={{ maxWidth:"95vw", maxHeight:"90vh", objectFit:"contain", borderRadius:10 }} />
          <button onClick={()=>setZoom(false)} style={{ position:"absolute", top:18, right:18, background:"rgba(255,255,255,.15)", border:"none", color:"#fff", width:40, height:40, borderRadius:"50%", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        </div>
      )}
      <div style={{ position:"relative" }}>
        {menuOpen && canInteract && (
          <MsgActionMenu isUser={isRight} hasText={canEdit && !!m.text} onEdit={handleEdit} onDelete={canDelete ? handleDelete : null} onDeleteMe={handleDeleteMe} onClose={()=>setMenuOpen(false)} />
        )}
        {editing ? (
          <div style={{ display:"flex", flexDirection:"column", gap:6, minWidth:180, maxWidth:"70vw" }}>
            <textarea value={editText} onChange={e=>setEditText(e.target.value)} autoFocus
              onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();saveEdit();} if(e.key==="Escape") setEditing(false); }}
              style={{ padding:"9px 12px", borderRadius:14, border:"2px solid #111111", fontSize:13, fontFamily:"inherit", resize:"none", outline:"none", lineHeight:1.4, background:"#fff", color:"#111111", minHeight:42 }} />
            <div style={{ display:"flex", gap:6, justifyContent:"flex-end" }}>
              <button onClick={()=>setEditing(false)} style={{ padding:"5px 12px", borderRadius:20, border:"1px solid #e5e5e5", background:"#f5f5f5", color:"#707072", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>Cancel</button>
              <button onClick={saveEdit} disabled={saving||!editText.trim()} style={{ padding:"5px 12px", borderRadius:20, border:"none", background:"linear-gradient(135deg,#111111,#000000)", color:"#fff", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit", opacity:saving?0.7:1 }}>{saving?"...":"Save"}</button>
            </div>
          </div>
        ) : (
          <div
            onTouchStart={startPress} onTouchEnd={cancelPress} onTouchMove={cancelPress}
            onMouseDown={startPress} onMouseUp={cancelPress} onMouseLeave={cancelPress}
            onClick={()=>{ if(canInteract) setMenuOpen(o=>!o); }}
            style={{ maxWidth:"78%", padding: hasMedia&&!m.text ? "4px" : "9px 13px", borderRadius: isRight ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: isRight ? "linear-gradient(135deg,#111111,#000000)" : "#f0f0f0", color: isRight ? "#fff" : "#111111", fontSize:13, lineHeight:1.5, boxShadow:"0 1px 6px rgba(0,0,0,.1)", wordBreak:"break-word", overflow:"hidden", cursor: canInteract ? "pointer" : "default", userSelect:"none", WebkitUserSelect:"none" }}>
            {senderLabel && <div style={{ fontSize:10, fontWeight:800, color: isRight ? "rgba(255,255,255,.8)" : "#111111", marginBottom:4 }}>{senderLabel}</div>}
            {m.deleted && <DeletedMsgText />}
            {m.image && <img src={m.image} alt="photo" onClick={e=>{e.stopPropagation();setZoom(true);}} style={{ display:"block", maxWidth:"100%", maxHeight:220, objectFit:"cover", borderRadius:10, cursor:"zoom-in", marginBottom: m.text?6:0 }} />}
            {m.video && <video src={clVid(m.video)} controls playsInline style={{ display:"block", maxWidth:"100%", maxHeight:220, borderRadius:10, marginBottom: m.text?6:0, background:"#000" }} />}
            {m.text && <span>{m.text}</span>}
          </div>
        )}
      </div>
      <div style={{ fontSize:10, color:"#9e9ea0", marginTop:3, paddingLeft:4, paddingRight:4, display:"flex", alignItems:"center", gap:4 }}>
        {m.edited && !m.deleted && <span style={{ fontStyle:"italic" }}>edited</span>}
        {new Date(m.createdAt).toLocaleTimeString("en-PK",{hour:"2-digit",minute:"2-digit"})}
        {isRight && m.readByAdmin && <span style={{ color:"#111111", display:"inline-flex" }}><svg width="14" height="10" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="1 8 5 12 12 3"/><polyline points="9 8 13 12 23 1"/></svg></span>}
      </div>
    </div>
  );
}

// ── Shared Chat Input (text + photo + camera) ─────────────────────────
function ChatInputBar({ onSend, sending, placeholder = "Type a message...", accentColor = "linear-gradient(135deg,#111111,#000000)" }) {
  const [text, setText] = React.useState("");
  const [imgPreview, setImgPreview] = React.useState(null);
  const [imgData, setImgData] = React.useState(null);
  const [videoData, setVideoData] = React.useState(null);
  const [videoPreview, setVideoPreview] = React.useState(null);
  const [mediaLoading, setMediaLoading] = React.useState(false);
  const fileRef = React.useRef(null);
  const cameraRef = React.useRef(null);
  const videoRef = React.useRef(null);

  const pickImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (isVidFile(file)) {
      if (file.size > 50 * 1024 * 1024) { alert("Select a video smaller than 50MB"); return; }
      setMediaLoading(true);
      uploadToCloudinary(file, "video").then(url => { setVideoData(url); setVideoPreview(URL.createObjectURL(file)); setImgData(null); setImgPreview(null); }).catch(err => alert("Video upload failed — " + err.message)).finally(() => setMediaLoading(false));
      e.target.value = ""; return;
    }
    const compressed = await compressImage(file);
    setImgData(compressed); setImgPreview(compressed);
    setVideoData(null); setVideoPreview(null);
    e.target.value = "";
  };

  const pickVideo = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 50 * 1024 * 1024) { alert("Select a video smaller than 50MB"); return; }
    if (!isVidFile(file)) { alert("Please select a video file"); e.target.value = ""; return; }
    setMediaLoading(true);
    uploadToCloudinary(file, "video").then(url => { setVideoData(url); setVideoPreview(URL.createObjectURL(file)); setImgData(null); setImgPreview(null); }).catch(err => alert("Video upload failed — " + err.message)).finally(() => setMediaLoading(false));
    e.target.value = "";
  };

  const clearMedia = () => { setImgPreview(null); setImgData(null); setVideoData(null); setVideoPreview(null); };

  const handleSend = () => {
    if ((!text.trim() && !imgData && !videoData) || sending) return;
    onSend({ text: text.trim(), image: imgData || null, video: videoData || null });
    setText(""); clearMedia();
  };

  const hasMedia = imgData || videoData;

  return (
    <div style={{ borderTop:"1px solid #e5e5e5", background:"#fff", flexShrink:0 }}>
      {(imgPreview || videoPreview || mediaLoading) && (
        <div style={{ padding:"8px 12px 0", display:"flex", alignItems:"flex-start", gap:8 }}>
          <div style={{ position:"relative", display:"inline-block" }}>
            {mediaLoading && <div style={{ width:64, height:64, background:"#f5f5f5", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center" }}><div style={{ width:20, height:20, border:"2px solid #111111", borderTopColor:"transparent", borderRadius:"50%", animation:"spin .7s linear infinite" }} /></div>}
            {imgPreview && !mediaLoading && <img src={imgPreview} alt="preview" style={{ height:64, width:64, objectFit:"cover", borderRadius:10, border:"2px solid #111111" }} />}
            {videoPreview && !mediaLoading && <video src={videoPreview} style={{ height:64, width:80, objectFit:"cover", borderRadius:10, border:"2px solid #111111" }} muted playsInline />}
            {!mediaLoading && <button onClick={clearMedia} style={{ position:"absolute", top:-6, right:-6, width:20, height:20, borderRadius:"50%", background:"#ef4444", border:"none", color:"#fff", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>}
          </div>
          <div style={{ fontSize:11, color:"#707072", paddingTop:6, fontWeight:600 }}>{videoPreview ? "Video ready — tap send" : "Photo ready — send it, or add a message first"}</div>
        </div>
      )}
      <div style={{ display:"flex", gap:6, alignItems:"flex-end", padding:"10px 12px" }}>
        {/* Gallery/Photo */}
        <button onClick={()=>fileRef.current?.click()} title="Photo/video from gallery" style={{ width:40, height:40, borderRadius:"50%", background:"#fff8ee", border:"1.5px solid #cfcfcf", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        </button>
        {/* Video button */}
        <button onClick={()=>videoRef.current?.click()} title="Send a video" style={{ width:40, height:40, borderRadius:"50%", background:"#f0f9ff", border:"1.5px solid #bae6fd", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
        </button>
        {/* Camera */}
        <button onClick={()=>cameraRef.current?.click()} title="Photo or video from camera" style={{ width:40, height:40, borderRadius:"50%", background:"#f0fdf4", border:"1.5px solid #bbf7d0", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#15803d" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
        </button>
        <input ref={fileRef} type="file" accept={"image/*," + VID_ACCEPT} onChange={pickImage} style={{ display:"none" }} />
        <input ref={videoRef} type="file" accept={VID_ACCEPT} onChange={pickVideo} style={{ display:"none" }} />
        <input ref={cameraRef} type="file" accept={"image/*," + VID_ACCEPT} capture="environment" onChange={pickImage} style={{ display:"none" }} />
        {/* Text input */}
        <textarea
          value={text}
          onChange={e=>setText(e.target.value)}
          onKeyDown={e=>{ if(e.key==="Enter" && !e.shiftKey){ e.preventDefault(); handleSend(); }}}
          placeholder={placeholder}
          rows={1}
          style={{ flex:1, padding:"10px 14px", border:"1.5px solid #e5e5e5", borderRadius:22, fontSize:13, outline:"none", fontFamily:"inherit", resize:"none", maxHeight:100, lineHeight:1.5, background:"#fafafa" }}
        />
        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={(!text.trim() && !hasMedia) || sending}
          style={{ width:42, height:42, borderRadius:"50%", background:(text.trim()||hasMedia) ? accentColor : "#e5e5e5", border:"none", cursor:(text.trim()||hasMedia) ? "pointer" : "default", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all .2s" }}
        >
          {sending
            ? <div style={{ width:16, height:16, border:"2px solid #fff", borderTopColor:"transparent", borderRadius:"50%", animation:"spin .7s linear infinite" }} />
            : <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          }
        </button>
      </div>
    </div>
  );
}

// ── Customer Chat Window (OLX Style) ─────────────────────────
function MessageChat({ product, onClose }) {
  const D = useD();
  const { storeInfo } = useApp();
  const [messages, setMessages] = React.useState([]);
  const [sending, setSending] = React.useState(false);
  const sessionId = getSessionId();
  const savedName = localStorage.getItem("bl5_userName") || "";
  const [myName, setMyName] = React.useState(savedName);
  const [nameSet, setNameSet] = React.useState(!!savedName);
  const [nameErr, setNameErr] = React.useState("");
  const conversationId = `user_${sessionId}_product_${product._id}`;
  const scrollRef = React.useRef(null);
  const unsubRef = React.useRef(null);
  const si = storeInfo || getStoreInfo();
  const { confirm: confirmClr, ConfirmModal: ClrModal } = useConfirm();
  const [, setClearTick] = React.useState(0);
  const clearChat = async () => {
    if (!(await confirmClr("Clear this chat? Messages will only be removed from your device."))) return;
    hideMsgsForMe(messages.map(x => x._id)); setClearTick(t => t + 1);
  };
  const visibleMsgs = messages.filter(x => !isMsgHidden(x._id));

  // Count unread messages from admin (new replies since last open)
  const [newReplies, setNewReplies] = React.useState(0);

  React.useEffect(() => {
    const loadMessages = () => {
      const local = JSON.parse(localStorage.getItem(`bl5_chat_${conversationId}`) || "[]");
      setMessages(local);
      fbGetMessages(conversationId, (msgs) => {
        setMessages(msgs);
        localStorage.setItem(`bl5_chat_${conversationId}`, JSON.stringify(msgs));
        // Count new admin messages
        const lastSeen = parseInt(localStorage.getItem(`bl5_chat_seen_${conversationId}`) || "0");
        const newAdminMsgs = msgs.filter(m => m.senderType === "admin" && new Date(m.createdAt).getTime() > lastSeen).length;
        setNewReplies(newAdminMsgs);
      }).then(unsub => { unsubRef.current = unsub; });
    };
    // FIX: Pehle localStorage se instant load karo, phir Firebase subscribe
    const local = JSON.parse(localStorage.getItem(`bl5_chat_${conversationId}`) || "[]");
    if (local.length > 0) setMessages(local);
    if (window.__FB) { loadMessages(); } else { onFbReady(loadMessages); }
    // Mark as seen
    localStorage.setItem(`bl5_chat_seen_${conversationId}`, Date.now().toString());
    return () => { if (unsubRef.current) unsubRef.current(); };
  }, [conversationId]);

  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async ({ text, image, video }) => {
    askNotifPermission();
    if (!nameSet) return;
    setSending(true);
    const msg = {
      _id: DB.id(),
      conversationId,
      productId: product._id,
      productName: product.name,
      productImage: product.image || "",
      senderType: "user",
      text: text || "",
      image: image || null,
      createdAt: new Date().toISOString(),
      userName: myName,
      userSession: sessionId,
      readByAdmin: false,
    };
    setMessages(prev => [...prev, msg]);
    await fbSendMessage(msg);
    setSending(false);
    try { window.dispatchEvent(new CustomEvent("bl-new-message")); } catch(e) {}
  };

  const confirmNameMC = () => {
    if (!isFullName(myName)) { setNameErr("Enter your full name (at least 2 words, e.g. Ali Khan)"); return; }
    setNameErr("");
    localStorage.setItem("bl5_userName", myName.trim());
    setNameSet(true);
  };

  return (
    <div style={{ position:"fixed", inset:0, zIndex:1100, display:"flex", alignItems:"flex-end", justifyContent:"center", background:"rgba(0,0,0,.55)", backdropFilter:"blur(4px)" }}>
      <div style={{ width:"100%", maxWidth:480, background:"#fff", borderRadius:"20px 20px 0 0", maxHeight:"88dvh", display:"flex", flexDirection:"column", overflow:"hidden", animation:"blFadeIn .22s ease", boxShadow:"0 -12px 50px rgba(0,0,0,.25)" }}>

        <ClrModal />
        {/* Header */}
        <div style={{ background:"linear-gradient(135deg,#111111,#000000)", padding:"14px 16px", display:"flex", alignItems:"center", gap:12, flexShrink:0 }}>
          <div style={{ position:"relative" }}>
            <img src={prodImg(product) || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=100&q=80"} alt={product.name} style={{ width:46, height:46, borderRadius:12, objectFit:"cover", border:"2px solid rgba(255,255,255,.35)" }} onError={e=>e.target.src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=100&q=80"} />
            {newReplies > 0 && <span style={{ position:"absolute", top:-4, right:-4, background:"#ef4444", color:"#fff", fontSize:9, fontWeight:900, width:16, height:16, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}>{newReplies}</span>}
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ color:"#fff", fontWeight:900, fontSize:14, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{product.name}</div>
            <div style={{ color:"rgba(255,255,255,.8)", fontSize:11, fontWeight:600, display:"flex", alignItems:"center", gap:4 }}>
              <span style={{ width:7, height:7, borderRadius:"50%", background:"#4ade80", display:"inline-block" }} />
              {si.name || "Buyline"} — Online
            </div>
          </div>
          {nameSet && messages.length > 0 && <ChatTrashBtn onClick={clearChat} label="Clear chat" dark />}
          <button onClick={onClose} style={{ background:"rgba(255,255,255,.2)", border:"none", color:"#fff", width:34, height:34, borderRadius:"50%", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Name input */}
        {!nameSet && (
          <div style={{ padding:"14px 16px", background:"#fffbeb", borderBottom:"1px solid #fde68a", flexShrink:0 }}>
            <div style={{ fontSize:13, fontWeight:700, color:"#92400e", marginBottom:8 }}>Please enter your full name first:</div>
            <div style={{ display:"flex", gap:8 }}>
              <input
                value={myName}
                onChange={e=>{ setMyName(e.target.value); if (nameErr) setNameErr(""); }}
                onKeyDown={e=>{ if(e.key==="Enter") confirmNameMC(); }}
                placeholder="Full name (e.g. Ali Khan)"
                autoFocus
                style={{ flex:1, padding:"10px 13px", border:`1.5px solid ${nameErr ? "#dc2626" : "#fde68a"}`, borderRadius:10, fontSize:13, outline:"none", fontFamily:"inherit", background:"#fff" }}
              />
              <button
                onClick={confirmNameMC}
                style={{ padding:"10px 18px", background:"linear-gradient(135deg,#111111,#000000)", color:"#fff", border:"none", borderRadius:10, fontWeight:800, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}
              >Start</button>
            </div>
            {nameErr && <div style={{ fontSize:12, color:"#dc2626", marginTop:6, fontWeight:600 }}>{nameErr}</div>}
          </div>
        )}

        {/* Messages area */}
        <div ref={scrollRef} style={{ flex:1, overflowY:"auto", padding:"14px 14px 8px", display:"flex", flexDirection:"column", gap:12, background:"#f9f7f4" }}>
          {visibleMsgs.length === 0 && (
            <div style={{ textAlign:"center", padding:"30px 20px", color:"#9e9ea0" }}>
              <div style={{ marginBottom:10 }}><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></div>
              <div style={{ fontWeight:800, fontSize:14, color:"#707072", marginBottom:4 }}>Hi! Have a question?</div>
              <div style={{ fontSize:12, lineHeight:1.6 }}>Chat with us directly about this product.<br/>You can send photos too!</div>
            </div>
          )}
          {visibleMsgs.map(m => (
            <MsgBubble
              key={m._id}
              m={m}
              isRight={m.senderType === "user"}
              senderLabel={m.senderType === "admin" ? `${si.name || "Buyline"}` : null}
              onEdit={async (id, txt) => {
                setMessages(prev => prev.map(x => x._id === id ? { ...x, text: txt, edited: true } : x));
                await fbEditMessage(id, txt);
              }}
              onDelete={async (id) => {
                setMessages(prev => prev.map(x => x._id === id ? { ...x, ...DELETED_PATCH } : x));
                await fbDeleteForEveryone("messages", id);
              }}
            />
          ))}
        </div>

        {/* Input */}
        {nameSet && (
          <ChatInputBar onSend={handleSend} sending={sending} placeholder="Type a message or send a photo..." />
        )}
      </div>
    </div>
  );
}

// ── Admin: General Messages Tab ───────────────────────────────
function AGeneralMessages() {
  const D = useD();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const { storeInfo } = useApp();
  const si = storeInfo || getStoreInfo();
  const [conversations, setConversations] = React.useState([]);
  const [selConv, setSelConv] = React.useState(null);
  const { confirm: confirmDel, ConfirmModal: DelModal } = useConfirm();
  const deleteChat = async () => {
    if (!selConv) return;
    if (!(await confirmDel("Delete the entire chat? It will also be removed for the customer."))) return;
    const ids = convMessages.map(x => x._id);
    await fbDeleteConversation("general_messages", ids);
    setConvMessages([]); setSelConv(null);
  };
  const [convMessages, setConvMessages] = React.useState([]);
  const [sending, setSending] = React.useState(false);
  const scrollRef = React.useRef(null);
  const unsubListRef = React.useRef(null);
  const unsubMsgRef = React.useRef(null);

  React.useEffect(() => {
    const load = () => {
      fbGetAllGeneralConversations(convs => setConversations(convs)).then(unsub => { unsubListRef.current = unsub; });
    };
    onFbReady(load);
    return () => { if (unsubListRef.current) unsubListRef.current(); if (unsubMsgRef.current) unsubMsgRef.current(); };
  }, []);

  React.useEffect(() => {
    if (!selConv) return;
    if (unsubMsgRef.current) unsubMsgRef.current();
    fbGetGeneralMessages(selConv.conversationId, msgs => {
      setConvMessages(msgs);
      msgs.filter(m => m.senderType === "user" && !m.readByAdmin).forEach(async m => {
        if (window.__FB) {
          const { doc, setDoc, db } = window.__FB;
          setDoc(doc(db, "general_messages", m._id), { ...m, readByAdmin: true }).catch(() => {});
        }
      });
    }).then(unsub => { unsubMsgRef.current = unsub; });
  }, [selConv?.conversationId]);

  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [convMessages]);

  const handleAdminReply = async ({ text, image, video }) => {
    if (!selConv) return;
    setSending(true);
    const msg = { _id: DB.id(), conversationId: selConv.conversationId, senderType: "admin", text: text || "", image: image || null, video: video || null, createdAt: new Date().toISOString(), userName: si.name || "Buyline", userSession: "admin", readByAdmin: true };
    setConvMessages(prev => [...prev, msg]);
    await fbSendGeneralMsg(msg);
    setSending(false);
  };

  const totalUnread = conversations.reduce((s, c) => s + (c.unreadAdmin || 0), 0);

  const ChatPanel = () => (
    <>
      <DelModal />
      <div style={{ padding: "12px 16px", borderBottom: `1px solid ${D.border}`, display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        {isMobile && (
          <button onClick={() => setSelConv(null)} style={{ background: "none", border: `1px solid ${D.border}`, width: 32, height: 32, borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
        )}
        <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,#1877f2,#0a58ca)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, color: "#fff", flexShrink: 0 }}>
          {(selConv?.userName || selConv?.conversationId || "?").charAt(selConv?.userName ? 0 : selConv?.conversationId?.length - 5 || 0).toUpperCase()}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 900, fontSize: 14, color: D.dark }}>
            {selConv?.userName || `Customer #${selConv?.conversationId?.slice(-5).toUpperCase()}`}
          </div>
          <div style={{ fontSize: 11, color: "#1877f2", fontWeight: 700 }}>General Chat</div>
        </div>
        <ChatTrashBtn onClick={deleteChat} label="Delete chat" />
      </div>
      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8, background: "#f0f2f5" }}>
        {convMessages.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px 20px", color: D.subtle }}>
            <div><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></div>
            <div style={{ marginTop: 8, fontSize: 13, fontWeight: 700, color: D.dark }}>No messages yet</div>
          </div>
        )}
        {convMessages.map(m => (
          <GChatBubble
            key={m._id} m={m} storeName={si.name || "Buyline"} viewerType="admin"
            onEdit={async (id, txt) => {
              setConvMessages(prev => prev.map(x => x._id === id ? { ...x, text: txt, edited: true } : x));
              await fbEditGeneralMsg(id, txt);
            }}
            onDelete={async (id) => {
              setConvMessages(prev => prev.map(x => x._id === id ? { ...x, ...DELETED_PATCH } : x));
              await fbDeleteForEveryone("general_messages", id);
            }}
          />
        ))}
      </div>
      <ChatInputBar onSend={handleAdminReply} sending={sending} placeholder="Type a reply..." accentColor="linear-gradient(135deg,#1877f2,#0a58ca)" />
    </>
  );

  if (isMobile && selConv) {
    return (
      <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 130px)", background: D.white, borderRadius: 12, overflow: "hidden" }}>
        <ChatPanel />
      </div>
    );
  }

  return (
    <div>
      <SectionHeader title={`General Chat${totalUnread > 0 ? ` (${totalUnread} unread)` : ""}`} sub="Conversations from the Messenger button on the website" />
      {conversations.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", color: D.subtle }}>
          <div style={{ marginBottom: 12 }}><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></div>
          <div style={{ fontWeight: 800, fontSize: 16, color: D.dark, marginBottom: 8 }}>No general chats yet</div>
          <div style={{ fontSize: 13, lineHeight: 1.7 }}>When visitors message you through the <strong>Messenger button</strong>,<br/>their conversations will appear here</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: selConv ? "320px 1fr" : "1fr", gap: 16, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {conversations.map(c => {
              const lastMsg = c.messages[c.messages.length - 1];
              const isActive = selConv?.conversationId === c.conversationId;
              return (
                <div key={c.conversationId} onClick={() => setSelConv(c)}
                  style={{ background: isActive ? "#eff6ff" : D.white, border: `1.5px solid ${isActive ? "#1877f2" : D.border}`, borderRadius: 12, padding: "13px 14px", cursor: "pointer", transition: "all .15s", display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#1877f2,#0a58ca)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 18, color: "#fff" }}>
                      {(c.userName || "?").charAt(0).toUpperCase()}
                    </div>
                    {c.unreadAdmin > 0 && <span style={{ position: "absolute", top: -4, right: -4, background: "#ef4444", color: "#fff", fontSize: 9, fontWeight: 900, width: 16, height: 16, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{c.unreadAdmin}</span>}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                      <div style={{ fontWeight: 800, fontSize: 13, color: D.dark }}>
                        {c.userName || `Customer #${c.conversationId.slice(-5).toUpperCase()}`}
                      </div>
                      <div style={{ fontSize: 10, color: D.subtle }}>{new Date(c.lastAt).toLocaleTimeString("en-PK", { hour: "2-digit", minute: "2-digit" })}</div>
                    </div>
                    <div style={{ fontSize: 12, color: D.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {lastMsg?.deleted ? "This message was deleted" : lastMsg?.image && !lastMsg?.text ? "Photo" : lastMsg?.image && lastMsg?.text ? `${lastMsg.text}` : lastMsg?.text || ""}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {selConv && (
            <div style={{ background: D.white, border: `1.5px solid ${D.border}`, borderRadius: 14, display: "flex", flexDirection: "column", height: 580, overflow: "hidden", position: "sticky", top: 20 }}>
              <ChatPanel />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Admin Messages Tab ────────────────────────────────────────
function AMessages() {
  const D = useD();
  const [conversations, setConversations] = React.useState([]);
  const [selConv, setSelConv] = React.useState(null);
  const { confirm: confirmDel, ConfirmModal: DelModal } = useConfirm();
  const deleteChat = async () => {
    if (!selConv) return;
    if (!(await confirmDel("Delete the entire chat? It will also be removed for the customer."))) return;
    const ids = convMessages.map(x => x._id);
    await fbDeleteConversation("messages", ids);
    setConvMessages([]); setSelConv(null);
  };
  const [convMessages, setConvMessages] = React.useState([]);
  const [sending, setSending] = React.useState(false);
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const isTablet = bp === "tablet";
  const unsubListRef = React.useRef(null);
  const unsubMsgRef = React.useRef(null);
  const scrollRef = React.useRef(null);
  const { storeInfo } = useApp();
  const si = storeInfo || getStoreInfo();

  React.useEffect(() => {
    const load = () => {
      fbGetAllConversations(convs => setConversations(convs)).then(unsub => { unsubListRef.current = unsub; });
    };
    onFbReady(load);
    return () => { if (unsubListRef.current) unsubListRef.current(); if (unsubMsgRef.current) unsubMsgRef.current(); };
  }, []);

  React.useEffect(() => {
    if (!selConv) return;
    if (unsubMsgRef.current) unsubMsgRef.current();
    fbGetMessages(selConv.conversationId, msgs => {
      setConvMessages(msgs);
      msgs.filter(m => m.senderType === "user" && !m.readByAdmin).forEach(async m => {
        if (window.__FB) {
          const { doc, setDoc, db } = window.__FB;
          setDoc(doc(db, "messages", m._id), { ...m, readByAdmin: true }).catch(()=>{});
        }
      });
    }).then(unsub => { unsubMsgRef.current = unsub; });
  }, [selConv?.conversationId]);

  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [convMessages]);

  const handleAdminSend = async ({ text, image, video }) => {
    if (!selConv) return;
    setSending(true);
    const msg = {
      _id: DB.id(),
      conversationId: selConv.conversationId,
      productId: selConv.productId,
      productName: selConv.productName,
      productImage: selConv.productImage || "",
      senderType: "admin",
      text: text || "",
      image: image || null,
      video: video || null,
      createdAt: new Date().toISOString(),
      userName: si.name || "Buyline",
      userSession: "admin",
      readByAdmin: true,
    };
    setConvMessages(prev => [...prev, msg]);
    await fbSendMessage(msg);
    setSending(false);
  };

  const totalUnread = conversations.reduce((s, c) => s + (c.unreadAdmin || 0), 0);

  // ── Chat panel (shared between mobile full-screen and desktop side panel) ──
  const ChatPanel = () => (
    <>
      <DelModal />
      {/* Chat header */}
      <div style={{ padding:"12px 16px", borderBottom:`1px solid ${D.border}`, display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
        {(isMobile || isTablet) && (
          <button onClick={()=>setSelConv(null)} style={{ background:"none", border:`1px solid ${D.border}`, width:32, height:32, borderRadius:8, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
        )}
        <img src={selConv.productImage || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=60&q=80"} alt="" style={{ width:40, height:40, borderRadius:9, objectFit:"cover" }} onError={e=>e.target.src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=60&q=80"} />
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:5, fontWeight:900, fontSize:14, color:D.dark }}>
            {selConv.userName || "Customer"}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:4, fontSize:11, color:D.rose, fontWeight:700, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
            {/* Blue Verified Tick — admin message view mein */}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" title="Verified Store"><circle cx="12" cy="12" r="12" fill="#1D9BF0"/><path d="M7 12.5L10.5 16L17 9" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            {selConv.productName}
          </div>
        </div>
        <ChatTrashBtn onClick={deleteChat} label="Delete chat" />
      </div>
      {/* Messages */}
      <div ref={scrollRef} style={{ flex:1, overflowY:"auto", padding:"14px 16px", display:"flex", flexDirection:"column", gap:12, background:"#f9f7f4" }}>
        {convMessages.length === 0 && (
          <div style={{ textAlign:"center", padding:"40px 20px", color:D.subtle }}>
            <div><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></div>
            <div style={{ marginTop:8, fontSize:13, fontWeight:700, color:D.dark }}>Start a conversation</div>
          </div>
        )}
        {convMessages.map(m => (
          <MsgBubble
            key={m._id}
            m={m}
            isRight={m.senderType === "admin"}
            adminView
            senderLabel={m.senderType === "user" ? `${m.userName || "Customer"}` : null}
            onEdit={m.senderType === "admin" ? async (id, txt) => {
              setConvMessages(prev => prev.map(x => x._id === id ? { ...x, text: txt, edited: true } : x));
              await fbEditMessage(id, txt);
            } : null}
            onDelete={async (id) => {
              setConvMessages(prev => prev.map(x => x._id === id ? { ...x, ...DELETED_PATCH } : x));
              await fbDeleteForEveryone("messages", id);
            }}
          />
        ))}
      </div>
      {/* Admin reply input with photo */}
      <ChatInputBar
        onSend={handleAdminSend}
        sending={sending}
        placeholder="Type a reply or send a photo..."
        accentColor="linear-gradient(135deg,#111111,#000000)"
      />
    </>
  );

  // Mobile + Tablet: full screen chat (tablet mein 320px list choti padti thi)
  if ((isMobile || isTablet) && selConv) {
    return (
      <div style={{ display:"flex", flexDirection:"column", height:"calc(100vh - 130px)", background:D.white, borderRadius:12, overflow:"hidden" }}>
        <ChatPanel />
      </div>
    );
  }

  return (
    <div>
      <SectionHeader title={`Messages${totalUnread > 0 ? ` (${totalUnread} unread)` : ""}`} sub="Customer conversations — send messages and photos both ways" />

      {conversations.length === 0 ? (
        <div style={{ textAlign:"center", padding:"60px 20px", color:D.subtle }}>
          <div style={{ marginBottom:12 }}><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></div>
          <div style={{ fontWeight:800, fontSize:16, color:D.dark, marginBottom:8 }}>No messages yet</div>
          <div style={{ fontSize:13, lineHeight:1.7 }}>When customers click <strong>"Message Us"</strong> on a product,<br/>their conversations will appear here</div>
        </div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns: selConv ? "320px 1fr" : "1fr", gap:16, alignItems:"start" }}>

          {/* Conversations list */}
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {conversations.map(c => {
              const lastMsg = c.messages[c.messages.length - 1];
              const isActive = selConv?.conversationId === c.conversationId;
              return (
                <div
                  key={c.conversationId}
                  onClick={()=>setSelConv(c)}
                  style={{ background: isActive ? D.roseL : D.white, border:`1.5px solid ${isActive ? D.rose : D.border}`, borderRadius:12, padding:"13px 14px", cursor:"pointer", transition:"all .15s", display:"flex", gap:10, alignItems:"flex-start" }}
                >
                  <div style={{ position:"relative", flexShrink:0 }}>
                    <img src={c.productImage || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=60&q=80"} alt="" style={{ width:46, height:46, borderRadius:10, objectFit:"cover" }} onError={e=>e.target.src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=60&q=80"} />
                    {c.unreadAdmin > 0 && <span style={{ position:"absolute", top:-4, right:-4, background:"#ef4444", color:"#fff", fontSize:9, fontWeight:900, width:16, height:16, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}>{c.unreadAdmin}</span>}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:2 }}>
                      <div style={{ fontWeight:800, fontSize:13, color:D.dark }}>{c.userName || "Customer"}</div>
                      <div style={{ fontSize:10, color:D.subtle }}>{new Date(c.lastAt).toLocaleTimeString("en-PK",{hour:"2-digit",minute:"2-digit"})}</div>
                    </div>
                    <div style={{ fontSize:11, color:D.rose, fontWeight:700, marginBottom:3, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.productName}</div>
                    <div style={{ fontSize:12, color:D.muted, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                      {lastMsg?.deleted ? "This message was deleted" : lastMsg?.image && !lastMsg?.text ? "Photo" : lastMsg?.image && lastMsg?.text ? `${lastMsg.text}` : lastMsg?.text || ""}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chat panel (desktop) */}
          {selConv && (
            <div style={{ background:D.white, border:`1.5px solid ${D.border}`, borderRadius:14, display:"flex", flexDirection:"column", height:580, overflow:"hidden", position:"sticky", top:20 }}>
              <ChatPanel />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── LocalStorage DB (fallback + cache) ───────────────────────
const DB = {
  g: k => { try { return JSON.parse(localStorage.getItem("bl5_" + k) || "null"); } catch { return null; } },
  s: (k, v) => {
    try {
      localStorage.setItem("bl5_" + k, JSON.stringify(v));
    } catch (e) {
      console.warn("DB.s: storage write failed for", k, e);
      // FIX: pehle yahan error uncaught throw hota tha (localStorage full —
      // khaas kar "products" mein base64 images jama hone se) → poori site
      // safed/blank ho jati thi kyunke koi ErrorBoundary nahi tha.
      // Ab agar pura data fit nahi hota, bhari images ke bagair chota version
      // save karte hain taake add/update crash na ho — Firestore hamesha
      // asli images ka source rehta hai, sirf is local cache mein khaali hongi.
      if (k === "products" && Array.isArray(v)) {
        try {
          const slim = v.map(p => ({ ...p, image: p.image === "__local__" ? p.image : "", images: [] }));
          localStorage.setItem("bl5_" + k, JSON.stringify(slim));
        } catch (e2) {
          console.warn("DB.s: slim fallback also failed for", k, e2);
        }
      }
    }
  },
  id: () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
  async fbSet(col, id, data) {
    try { if (window.__FB) { const { doc, setDoc, db } = window.__FB; await setDoc(doc(db, col, id), { ...data, _id: id }); } } catch(e) { console.warn("fbSet:", e); }
  },
  async fbSaveList(col, items) {
    // NOTE: previously this used one atomic writeBatch for the whole list —
    // if ANY single item was too large for Firestore's 1MB/doc limit, the
    // WHOLE batch failed and NOTHING synced (not even valid images/links).
    // Now each item is written independently so one bad item can't block the rest.
    if (!window.__FB) return { ok: true, failed: [] };
    try {
      const { collection, getDocs, doc, setDoc, deleteDoc, db } = window.__FB;
      const snap = await getDocs(collection(db, col));
      const existingIds = snap.docs.map(d => d.id);
      const newIds = items.map(i => i._id);
      await Promise.all(
        existingIds.filter(id => !newIds.includes(id)).map(id => deleteDoc(doc(db, col, id)).catch(() => {}))
      );
      const failed = [];
      await Promise.all(items.map(async item => {
        try { await setDoc(doc(db, col, item._id), { ...item }); }
        catch (e) { console.warn("fbSaveList item failed:", item._id, e); failed.push({ id: item._id, title: item.title, error: e?.message || "unknown" }); }
      }));
      if (failed.length) window.dispatchEvent(new CustomEvent("bl5_savefail", { detail: { col, failed } }));
      return { ok: failed.length === 0, failed };
    } catch(e) { console.warn("fbSaveList:", e); return { ok: false, failed: [] }; }
  },
  init() {
    const ver = this.g("initVer");
    if (ver === "v58") return;
    this.s("storeInfo", { name:"Buyline", tagline:"Pakistan's Premier Online Shopping Destination — Fashion, Electronics & More", phone:"0303-4491474", whatsapp:"923034491474", payments:"COD · EasyPaisa · JazzCash · Bank Transfer", address:"Pakistan", owner:"Abdullah Asghar", developer:"Roshan Developer's", email:"buylinepakistan@gmail.com", facebook:"https://www.facebook.com/profile.php?id=61570979673064", instagram:"https://www.instagram.com/buylinepakistan?igsh=cDF0cm4zdHJ6bGs3", deliveryType:"free", deliveryCharge:200, freeDeliveryThreshold:5000, flashSaleActive:false, flashSaleTitle:"Flash Sale", flashSaleSubtitle:"", flashSaleStartTime:null, flashSaleEndTime:null, flashSaleBg:"#7f1d1d", flashSaleTextColor:"#ffffff", flashSaleShowCountdown:true, adsenseId:"", analyticsId:"" });
    this.s("products", []);
    this.s("orders", []);
    this.s("reviews", []);
    this.s("notifs", []);
    this.s("admin", { username:"Ibrahim", password:"@Buyline2026" });
    this.s("shareUrl", "");
    this.s("coupons", []);
    this.s("ads", []);
    this.s("ok", true);
    this.s("initVer", "v58");
  }
};


// ── Context ───────────────────────────────────────────────────
const Ctx = createContext();
const useApp = () => useContext(Ctx);

function Provider({ children }) {
  const [products, setP] = useState([]);
  const [orders, setO]   = useState([]);
  const [reviews, setR]  = useState([]);
  const [notifs, setN]   = useState([]);
  const [coupons, setC]  = useState([]);
  const [ads, setAds]    = useState([]);
  const [admin, setAdmin] = useState(false);
  const [notifyList, setNotifyList] = useState(() => { try { return JSON.parse(localStorage.getItem("bl5_notifyList") || "[]"); } catch { return []; } });
  const [newsletterList, setNewsletterList] = useState(() => { try { return JSON.parse(localStorage.getItem("bl5_newsletter") || "[]"); } catch { return []; } });
  const [fbLoaded, setFbLoaded] = useState(false);
  // Separate from fbLoaded: fbLoaded just means "Firebase SDK connected", which
  // fires before the products listener has actually delivered its first snapshot.
  // Using fbLoaded alone for the Shop spinner made it flip to "No products found"
  // for a moment on a fresh visit, before real data arrived. productsLoaded only
  // becomes true once the products onSnapshot callback has actually fired once
  // (empty or not), so the spinner stays up for the real loading window.
  const [productsLoaded, setProductsLoaded] = useState(false);
  const [wishlist, setW]  = useState(() => { try { return JSON.parse(localStorage.getItem("bl5_wl") || "[]"); } catch { return []; } });
  const [storeInfo, setStoreInfo] = useState(() => getStoreInfo());
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem("bl5_cart") || "[]"); } catch { return []; } });
  const darkMode = false; // dark mode removed

  const syncP = () => setP(DB.g("products") || []);
  const syncO = () => setO(DB.g("orders") || []);
  const syncR = () => setR(DB.g("reviews") || []);
  const syncN = () => setN(DB.g("notifs") || []);
  const syncC = () => setC(DB.g("coupons") || []);
  const syncAds = () => setAds(DB.g("ads") || []);

  useEffect(() => {
    DB.init();
    // Pehle localStorage se instant load
    syncP(); syncO(); syncR(); syncN(); syncC(); syncAds();
    setStoreInfo(DB.g("storeInfo") || getStoreInfo());
    if (sessionStorage.getItem("bl_adm") === "1") setAdmin(true);

    // Safety net: agar Firebase kabhi connect hi na ho paye (network block,
    // script fail, etc.), onFbReady ka callback kabhi nahi chalega — jiske
    // bagair productsLoaded hamesha false rehta aur spinner hamesha ke liye
    // ghoomta rehta agar is device pe koi localStorage cache bhi na ho. 10s
    // ke baad force "loaded" mark kar do taake spinner "No products found"
    // (ya jo bhi localStorage se mila) tak fallback ho jaye, spin na kare.
    const fbTimeout = setTimeout(() => {
      setProductsLoaded(true);
      try { window.__blDataReady && window.__blDataReady(); } catch (e) {}
    }, 10000);

    // Firebase ready hone par real-time listeners
    let cleanupFb = () => {};
    onFbReady(() => {
      clearTimeout(fbTimeout);
      setFbLoaded(true);
      try { window.__blFbConnected && window.__blFbConnected(); } catch (e) {}
      const { collection, onSnapshot, query, orderBy, where, doc, db } = window.__FB;

      // ── Orders real-time listener ──
      const unsubOrders = onSnapshot(
        query(collection(db, "orders"), orderBy("createdAt", "desc")),
        snap => {
          const data = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
          setO(data);
          DB.s("orders", data);
        },
        err => console.warn("Orders:", err)
      );

      // ── Products real-time ──
      const unsubProducts = onSnapshot(
        query(collection(db, "products"), orderBy("createdAt", "desc")),
        snap => {
          const data = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
          // isActive:false wale permanently Firebase se bhi delete karo
          data.filter(p => p.isActive === false).forEach(p => {
            try { const { doc: d2, deleteDoc: del } = window.__FB; del(d2(db, "products", p._id)).catch(() => {}); } catch(e) {}
          });
          const activeOnly = data.filter(p => p.isActive !== false);
          // ── FIX: localStorage se base64 images merge karo (sirf isi device/browser par) ──
          // Firestore mein "__local__" main image, ya khaali gallery slots, ko localStorage
          // wali real image se replace karo agar wahi product isi browser se upload hua tha.
          const lsProds = DB.g("products") || [];
          const lsMap = {};
          lsProds.forEach(p => { if (p._id) lsMap[p._id] = p; });
          const merged = activeOnly.map(p => {
            const ls = lsMap[p._id];
            let out = p;
            if ((p.image === "__local__" || !p.image) && ls && ls.image && ls.image !== "__local__") {
              out = { ...out, image: ls.image };
            }
            if (ls && ls.images && ls.images.length) {
              // Fix: Firestore mein images kam hon ya empty hon — dono cases handle karo
              const fsImages = p.images || [];
              const totalSlots = Math.max(fsImages.length, ls.images.length);
              const filledImages = Array.from({ length: totalSlots }, (_, i) =>
                (fsImages[i] && fsImages[i].trim()) ? fsImages[i] : (ls.images[i] || "")
              ).filter(u => u && u.trim());
              if (filledImages.length > 0) out = { ...out, images: filledImages };
            }
            return out;
          });
          setP(merged);
          DB.s("products", merged);
          setProductsLoaded(true);
          try { window.__blDataReady && window.__blDataReady(); } catch (e) {}
        },
        err => {
          console.warn("Products:", err);
          setProductsLoaded(true);
          try { window.__blDataReady && window.__blDataReady(); } catch (e) {}
        }
      );

      // ── Coupons real-time ──
      const unsubCoupons = onSnapshot(
        collection(db, "coupons"),
        snap => {
          if (snap.empty) { const local = DB.g("coupons") || []; if (local.length > 0) DB.fbSaveList("coupons", local); return; }
          const data = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
          setC(data); DB.s("coupons", data);
        },
        err => console.warn("Coupons:", err)
      );

      // ── Reviews real-time ──
      const unsubReviews = onSnapshot(
        collection(db, "reviews"),
        snap => {
          if (snap.empty) { const local = DB.g("reviews") || []; if (local.length > 0) DB.fbSaveList("reviews", local); return; }
          const data = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
          setR(data); DB.s("reviews", data);
        },
        err => console.warn("Reviews:", err)
      );

      // ── Ads real-time ──
      const unsubAds = onSnapshot(
        collection(db, "ads"),
        snap => { const data = snap.docs.map(d => ({ ...d.data(), _id: d.id })); setAds(data); DB.s("ads", data); },
        err => console.warn("Ads:", err)
      );

      // ── StoreInfo real-time ──
      const unsubStore = onSnapshot(
        doc(db, "meta", "storeInfo"),
        snap => {
          if (snap.exists()) {
            const data = snap.data();
            setStoreInfo(data);
            DB.s("storeInfo", data);
          } else {
            const local = DB.g("storeInfo") || getStoreInfo();
            const { setDoc } = window.__FB;
            setDoc(doc(db, "meta", "storeInfo"), local).catch(() => {});
          }
        },
        err => console.warn("StoreInfo:", err)
      );

      // ── Admin credentials real-time (password cross-device sync) ──
      const unsubAdmin = onSnapshot(
        doc(db, "meta", "admin"),
        snap => {
          if (snap.exists()) {
            const data = snap.data();
            // Firebase wala data hamesha local ko override kare
            DB.s("admin", { username: data.username || "Ibrahim", password: data.password || "@Buyline2026" });
          } else {
            // Firebase mein nahi hai — default push karo
            const local = DB.g("admin") || { username: "Ibrahim", password: "@Buyline2026" };
            const { setDoc: sd } = window.__FB;
            sd(doc(db, "meta", "admin"), { username: local.username || "Ibrahim", password: local.password || "@Buyline2026" }).catch(() => {});
          }
        },
        err => console.warn("Admin sync:", err)
      );

      // ── Notifs real-time ──
      const unsubNotifs = onSnapshot(
        query(collection(db, "notifs"), orderBy("at", "desc")),
        snap => {
          const data = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
          setN(data); DB.s("notifs", data);
        },
        err => console.warn("Notifs:", err)
      );

      // ── General Messages Background Listener ──
      // Admin ka reply hamesha user ko mile — chahe chat window band ho
      const sessionId = getSessionId();
      const myConvId = `general_${sessionId}`;
      // ── Product Chat Background Listener (admin reply user ko mile) ──
      const unsubProductChatBg = onSnapshot(
        query(collection(db, "messages"), where("userSession", "==", sessionId), orderBy("createdAt", "asc")),
        snap => {
          const allMsgs = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
          // Group by conversationId
          const convMap = {};
          allMsgs.forEach(m => {
            if (!convMap[m.conversationId]) convMap[m.conversationId] = [];
            convMap[m.conversationId].push(m);
          });
          // For each conversation, update localStorage cache
          Object.entries(convMap).forEach(([cid, msgs]) => {
            const prev = JSON.parse(localStorage.getItem(`bl5_chat_${cid}`) || "[]");
            const hadCache = localStorage.getItem(`bl5_chat_${cid}`) !== null;
            const newAdminMsgs = msgs.filter(m => m.senderType === "admin" && !prev.find(p => p._id === m._id));
            if (newAdminMsgs.length > 0) {
              if (hadCache) newAdminMsgs.forEach(notifyAdminMsg);
              const curr = parseInt(localStorage.getItem("bl5_msg_unread") || "0");
              localStorage.setItem("bl5_msg_unread", (curr + newAdminMsgs.length).toString());
              window.dispatchEvent(new CustomEvent("bl-new-message"));
            }
            localStorage.setItem(`bl5_chat_${cid}`, JSON.stringify(msgs));
          });
        },
        err => console.warn("ProductChatBg:", err)
      );

      const unsubGeneralBg = onSnapshot(
        // FIX: sirf apni conversation ke messages fetch karo
        query(collection(db, "general_messages"), where("conversationId", "==", myConvId), orderBy("createdAt", "asc")),
        snap => {
          const myMsgs = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
          const hadCacheG = localStorage.getItem(`bl5_gchat_${myConvId}`) !== null;
          const prevStored = JSON.parse(localStorage.getItem(`bl5_gchat_${myConvId}`) || "[]");
          // New admin messages jo pehle nahi the
          const newAdminMsgs = myMsgs.filter(m =>
            m.senderType === "admin" &&
            !prevStored.find(p => p._id === m._id)
          );
          if (newAdminMsgs.length > 0) {
            const curr = parseInt(localStorage.getItem("bl5_msg_unread") || "0");
            localStorage.setItem("bl5_msg_unread", (curr + newAdminMsgs.length).toString());
            window.dispatchEvent(new CustomEvent("bl-new-message"));
            // Browser notification (sirf tab jab pehle se cache ho — pehli dafa purane messages ka dher na lage)
            if (hadCacheG) newAdminMsgs.forEach(notifyAdminMsg);
          }
          // Update localStorage cache
          localStorage.setItem(`bl5_gchat_${myConvId}`, JSON.stringify(myMsgs));
          // Update chat window if open
          window.dispatchEvent(new CustomEvent("bl-gchat-update", { detail: { conversationId: myConvId, messages: myMsgs } }));
        },
        err => console.warn("GeneralBg:", err)
      );

      cleanupFb = () => {
        try { unsubOrders(); unsubProducts(); unsubCoupons(); unsubReviews(); unsubAds(); unsubStore(); unsubNotifs(); unsubAdmin(); unsubProductChatBg(); unsubGeneralBg(); } catch(e) {}
      };
    });

    // FIX: this used to be `return` INSIDE the onFbReady() callback, which
    // does nothing — onFbReady() discards whatever its callback returns, so
    // React never actually unsubscribed these 10 Firestore listeners on
    // unmount/re-run. Returning it here from the effect itself is what
    // actually wires it up as the real cleanup function.
    return () => { clearTimeout(fbTimeout); cleanupFb(); };
  }, []);

  const toggleDark = () => {};

  

  const saveCart = c => { localStorage.setItem("bl5_cart", JSON.stringify(c)); setCart(c); };
  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i._id === product._id);
      const effectivePrice = (product.salePrice && product.salePrice < product.price) ? product.salePrice : product.price;
      let updated;
      if (existing) {
        updated = prev.map(i => i._id === product._id ? { ...i, qty: Math.min(i.qty + qty, product.quantity) } : i);
      } else {
        updated = [...prev, { _id: product._id, name: product.name, price: effectivePrice, originalPrice: product.price, image: product.image, qty, maxQty: product.quantity, category: product.category, productCode: product.productCode }];
      }
      localStorage.setItem("bl5_cart", JSON.stringify(updated));
      return updated;
    });
  };
  const removeFromCart = id => { const u = cart.filter(i => i._id !== id); saveCart(u); };
  const updateCartQty = (id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    const u = cart.map(i => i._id === id ? { ...i, qty: Math.min(qty, i.maxQty) } : i);
    saveCart(u);
  };
  const clearCart = () => saveCart([]);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const updateStoreInfo = info => {
    DB.s("storeInfo", info);
    setStoreInfo(info);
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      setDoc(doc(db, "meta", "storeInfo"), info).catch(() => {});
    }
  };

  // sP: products state + localStorage update karo
  // Note: addProduct/updateProduct/deleteProduct ab individual fbSet use karte hain
  // sP sirf quantity changes ke liye use hota hai (order place/reject par)
  const sP = u => {
    DB.s("products", u);
    setP(u);
    // Individual updates — batch write nahi (size limit avoid karna)
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      u.forEach(p => {
        toFbProduct(p).then(safe => {
          setDoc(doc(db, "products", p._id), safe).catch(() => {});
        });
      });
    }
  };
  const sO = u => { DB.s("orders", u); setO(u); DB.fbSaveList("orders", u); };
  const sR = u => { DB.s("reviews", u); setR(u); DB.fbSaveList("reviews", u); };
  const sN = u => { DB.s("notifs", u); setN(u); };
  const sC = u => { DB.s("coupons", u); setC(u); DB.fbSaveList("coupons", u); };
  const sAds = u => { DB.s("ads", u); setAds(u); DB.fbSaveList("ads", u); };

  const addAd    = d => { const n = { ...d, _id: DB.id(), active: true, createdAt: new Date().toISOString() }; sAds([n, ...(DB.g("ads") || [])]); };
  const updateAd = (id, d) => sAds((DB.g("ads") || []).map(a => a._id === id ? { ...a, ...d } : a));
  const deleteAd = id => sAds((DB.g("ads") || []).filter(a => a._id !== id));
  const toggleAd = id => sAds((DB.g("ads") || []).map(a => a._id === id ? { ...a, active: !a.active } : a));

  // ── Firebase-safe product object (Firestore document hard limit ≈ 1MB) ──
  // FIX: Pehle pura gallery hi blank kar diya jata tha agar koi bhi image base64 thi —
  // ab har image ko ek size budget ke andar fit karte hain. Jo images chhoti hain wo waisi
  // hi rehti hain; jo bari hain unhein "drop" nahi karte, balke dobara compress karte hain
  // taake koi bhi photo poori tarah gayab na ho — sirf thori chhoti/halki ho jaye.
  const FB_DOC_BUDGET = 880 * 1024; // ~880KB gallery+main image ke liye, baqi fields ke liye headroom
  const toFbProduct = async (p) => {
    const safe = { ...p };
    // base64 video Firestore mein nahi jaayegi (too large) — YouTube/URL only
    if (safe.videoUrl && safe.videoUrl.startsWith("data:")) delete safe.videoUrl;

    const galleryIdxs = [];
    if (safe.images && safe.images.length) {
      safe.images.forEach((u, i) => { if (u && u.startsWith("data:")) galleryIdxs.push(i); });
    }
    const totalDataImgCount = (safe.image && safe.image.startsWith("data:") ? 1 : 0) + galleryIdxs.length;
    if (totalDataImgCount === 0) return safe;

    // Har image ke liye barabar size budget — taake sab "kuch na kuch quality" mein bach sakein
    const perImageBudget = Math.max(35 * 1024, Math.floor(FB_DOC_BUDGET / totalDataImgCount));

    if (safe.image && safe.image.startsWith("data:")) {
      safe.image = await reencodeDataUrlToBytes(safe.image, perImageBudget);
    }
    if (galleryIdxs.length) {
      const newImages = [...safe.images];
      for (const i of galleryIdxs) {
        newImages[i] = await reencodeDataUrlToBytes(newImages[i], perImageBudget);
      }
      safe.images = newImages;
    }
    return safe;
  };

  const addProduct = d => {
    // React state use karo (not localStorage) — dono devices pe fresh count milta hai
    const ps = products;
    const codeNum = ps.length + 1;
    const productCode = d.productCode || `BL-${String(codeNum + 1000).slice(1)}`;
    const n = {
      ...d, _id: DB.id(), productCode, isActive: true, featured: false,
      createdAt: new Date().toISOString(),
      salePrice: d.salePrice ? +d.salePrice : null,
      productDeliveryType: d.productDeliveryType || "store",
      productDeliveryCharge: d.productDeliveryCharge ? +d.productDeliveryCharge : null,
      sizes: d.sizes || "", colors: d.colors || "",
      minOrderQty: d.minOrderQty ? +d.minOrderQty : 1,
    };
    // Individual fbSet — poora array nahi, sirf naya product
    // Isse doosre devices ko real-time update milta hai
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      toFbProduct(n).then(safe => {
        setDoc(doc(db, "products", n._id), safe).catch(e => console.warn("addProduct FB:", e));
      });
    }
    const updated = [n, ...ps];
    DB.s("products", updated);
    setP(updated);
    return n;
  };

  const updateProduct = (id, d) => {
    const updated = products.map(p => p._id === id ? { ...p, ...d } : p);
    DB.s("products", updated);
    setP(updated);
    // Individual update — sirf changed product Firebase mein
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      const changed = updated.find(p => p._id === id);
      if (changed) {
        toFbProduct(changed).then(safe => {
          setDoc(doc(db, "products", id), safe).catch(e => console.warn("updateProduct FB:", e));
        });
      }
    }
  };

  const deleteProduct = id => {
    const updated = products.filter(p => p._id !== id);
    DB.s("products", updated);
    setP(updated);
    if (window.__FB) {
      const { doc, deleteDoc, db } = window.__FB;
      deleteDoc(doc(db, "products", id)).catch(e => console.warn("deleteProduct FB:", e));
    }
  };

  const sendBrowserNotif = (title, body) => {
    try {
      if (Notification.permission === "granted") {
        new Notification(title, { body, icon: "/buyline-icon-192.png", badge: "/buyline-icon-192.png", tag: "buyline-order", requireInteraction: true });
      } else if (Notification.permission === "default") {
        Notification.requestPermission().then(p => { if (p === "granted") new Notification(title, { body, icon: "/buyline-icon-192.png", tag: "buyline-order", requireInteraction: true }); });
      }
    } catch(e) {}
  };

  const pushN = (type, msg, ownerSession) => {
    const n = { _id: DB.id(), type, msg, read: false, at: new Date().toISOString(), ...(ownerSession ? { sessionId: ownerSession } : {}) };
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      setDoc(doc(db, "notifs", n._id), n).catch(() => {});
    }
    const prev = DB.g("notifs") || [];
    DB.s("notifs", [n, ...prev.slice(0, 49)]);
    setN(p => [n, ...p.slice(0, 49)]);
    if (type === "order") sendBrowserNotif("New Order — Buyline!", msg);
  };

  const placeOrder = d => {
    const ps = DB.g("products") || [];
    const pr = ps.find(p => p._id === d.productId);
    if (!pr) throw new Error("Product not found");
    if (pr.quantity <= 0) throw new Error("This product is out of stock");
    if (pr.quantity < d.quantity) throw new Error(`Only ${pr.quantity} available`);
    const baseTotal = (pr.salePrice && pr.salePrice < pr.price ? pr.salePrice : pr.price) * d.quantity;
    const discount = d.discount || 0;
    const deliveryCharge = d.deliveryCharge || 0;
    const finalTotal = Math.max(0, baseTotal - discount + deliveryCharge);
    // Har order ka naya unique buying/tracking code — automatically generate
    const buyingCode = "BL" + Date.now().toString(36).toUpperCase().slice(-4) + Math.random().toString(36).toUpperCase().slice(2, 5);
    const raw = { ...d, _id: DB.id(), buyingCode, productCode: pr.productCode || "", productName: pr.name, productPrice: pr.price, totalPrice: finalTotal, originalTotal: baseTotal, discount, deliveryCharge, status: "Pending", createdAt: new Date().toISOString(), sessionId: getSessionId() };
    // Firebase undefined fix
    const o = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, v === undefined ? "" : v]));
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      setDoc(doc(db, "orders", o._id), o).catch(() => {});
    }
    sP(ps.map(p => p._id === d.productId ? { ...p, quantity: p.quantity - d.quantity } : p));
    const allOrders = DB.g("orders") || [];
    DB.s("orders", [o, ...allOrders]);
    setO(prev => [o, ...prev]);
    if (d.couponCode) { const cs = DB.g("coupons") || []; sC(cs.map(c => c.code === d.couponCode ? { ...c, uses: (c.uses || 0) + 1 } : c)); }
    // ── Save to bl5_myOrders → "My Orders" tab (auto-added) ──
    try {
      const effPrice = (pr.salePrice && pr.salePrice < pr.price ? pr.salePrice : pr.price);
      const myEntry = { _id: o._id, shortId: o._id.slice(-6).toUpperCase(), buyingCode: o.buyingCode || "", userName: d.userName, phone: d.phone, address: d.address, paymentMethod: d.paymentMethod || "Cash on Delivery", items: [{ name: pr.name, qty: d.quantity, price: effPrice, productId: pr._id }], totalPrice: finalTotal, deliveryCharge, status: "Pending", placedAt: o.createdAt, orderType: "product" };
      const prevMy = JSON.parse(localStorage.getItem("bl5_myOrders") || "[]");
      localStorage.setItem("bl5_myOrders", JSON.stringify([myEntry, ...prevMy]));
      window.dispatchEvent(new CustomEvent("bl-order-placed", { detail: myEntry }));
    } catch(e) {}
    // ── Order chat mein automatic message bhejo (OLX-style) — naam se shuru, undeletable ──
    try {
      const sessionId = getSessionId();
      const conversationId = `user_${sessionId}_product_${pr._id}`;
      const variantLine = d.variant ? `\nVariant: ${d.variant}` : "";
      const orderMsgText = `${d.userName} placed an order\n\nTracking Code: ${o.buyingCode}\nProduct: ${pr.name}${variantLine}\nQuantity: ${d.quantity}\nTotal: PKR ${(finalTotal || 0).toLocaleString()}\nPayment: ${d.paymentMethod || "Cash on Delivery"}\nAddress: ${d.address}\nPhone: ${d.phone}`;
      const orderMsg = {
        _id: DB.id(),
        conversationId,
        productId: pr._id,
        productName: pr.name,
        productImage: pr.image || "",
        senderType: "user",
        text: orderMsgText,
        image: null,
        isOrder: true,
        createdAt: new Date().toISOString(),
        userName: d.userName,
        userSession: sessionId,
        readByAdmin: false,
      };
      const prevChat = JSON.parse(localStorage.getItem(`bl5_chat_${conversationId}`) || "[]");
      localStorage.setItem(`bl5_chat_${conversationId}`, JSON.stringify([...prevChat, orderMsg]));
      fbSendMessage(orderMsg);
      window.dispatchEvent(new CustomEvent("bl-new-message"));
      // NEW: General chat mein bhi order notification bhejo taake admin ka Messages tab mein dikhay
      const generalConvId = `general_${sessionId}`;
      const generalOrderMsg = {
        _id: DB.id(),
        conversationId: generalConvId,
        senderType: "user",
        text: orderMsgText,
        image: null,
        isOrder: true,
        createdAt: new Date().toISOString(),
        userName: d.userName,
        userSession: sessionId,
        readByAdmin: false,
      };
      fbSendGeneralMsg(generalOrderMsg).catch(() => {});
      const prevGChat = JSON.parse(localStorage.getItem(`bl5_gchat_${generalConvId}`) || "[]");
      localStorage.setItem(`bl5_gchat_${generalConvId}`, JSON.stringify([...prevGChat, generalOrderMsg]));
    } catch(e) {}
    pushN("order", `New order: ${d.userName} ordered ${pr.name} (Qty: ${d.quantity}) via ${d.paymentMethod}${discount ? ` | Discount: PKR ${discount}` : ""}`);
    // Customer browser notification
    try {
      if (Notification.permission === "granted") {
        new Notification("Order Placed!", { body: `${pr.name} — Tracking: ${o.buyingCode} — your order has been received!`, icon: "/buyline-icon-192.png", tag: "buyline-cust" });
      } else if (Notification.permission === "default") {
        Notification.requestPermission().then(p => { if (p === "granted") new Notification("Order Placed!", { body: `Your order for ${pr.name} has been received!`, icon: "/buyline-icon-192.png" }); });
      }
    } catch(e) {}
    return o;
  };

  const verifyCoupon = (code, orderTotal) => {
    const cs = DB.g("coupons") || [];
    const c = cs.find(x => x.code.toUpperCase() === code.toUpperCase() && x.active);
    if (!c) return { ok: false, msg: "Invalid or expired coupon code" };
    if (orderTotal < c.minOrder) return { ok: false, msg: `Minimum order of PKR ${(c.minOrder || 0).toLocaleString()} required` };
    const disc = c.type === "percent" ? Math.round(orderTotal * c.value / 100) : c.value;
    return { ok: true, discount: disc, msg: `${c.type === "percent" ? c.value + "%" : "PKR " + c.value} discount applied!`, coupon: c };
  };

  const placeCartOrder = (orderData) => {
    const ps = DB.g("products") || [];
    const updated = ps.map(p => { const item = orderData.cartItems?.find(i => i.productId === p._id); if (item && p.quantity >= item.qty) return { ...p, quantity: p.quantity - item.qty }; return p; });
    sP(updated);
    // Unique buying/tracking code
    const buyingCode = orderData.buyingCode || ("BL" + Date.now().toString(36).toUpperCase().slice(-4) + Math.random().toString(36).toUpperCase().slice(2,5));
    const o = { ...orderData, buyingCode, status: "Pending", createdAt: new Date().toISOString(), sessionId: orderData.sessionId || getSessionId() };
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      setDoc(doc(db, "orders", o._id), o).catch(() => {});
    }
    const allOrders = DB.g("orders") || [];
    DB.s("orders", [o, ...allOrders]);
    setO(prev => [o, ...prev]);
    pushN("order", `New Cart Order: ${orderData.userName} ordered ${orderData.quantity} items. Total: PKR ${orderData.totalPrice}`);
    // ── Order chat mein automatic message bhejo (har cart item ke product chat mein) ──
    try {
      const sessionId = getSessionId();
      (orderData.cartItems || []).forEach(item => {
        const conversationId = `user_${sessionId}_product_${item.productId}`;
        const orderMsgText = `${orderData.userName} placed an order\n\nTracking Code: ${o.buyingCode}\nProduct: ${item.name}\nQuantity: ${item.qty}\nTotal: PKR ${o.totalPrice}\nPayment: ${o.paymentMethod || "Cash on Delivery"}\nAddress: ${o.address}\nPhone: ${o.phone}`;
        const orderMsg = {
          _id: DB.id(),
          conversationId,
          productId: item.productId,
          productName: item.name,
          productImage: item.image || "",
          senderType: "user",
          text: orderMsgText,
          image: null,
          isOrder: true,
          createdAt: new Date().toISOString(),
          userName: orderData.userName,
          userSession: sessionId,
          readByAdmin: false,
        };
        const prevChat = JSON.parse(localStorage.getItem(`bl5_chat_${conversationId}`) || "[]");
        localStorage.setItem(`bl5_chat_${conversationId}`, JSON.stringify([...prevChat, orderMsg]));
        fbSendMessage(orderMsg);
      });
      window.dispatchEvent(new CustomEvent("bl-new-message"));
      // NEW: General chat mein bhi cart order notification
      const cartGeneralConvId = `general_${sessionId}`;
      const cartOrderText = `${orderData.userName} placed a cart order\n\nTracking Code: ${o.buyingCode}\nItems: ${orderData.quantity} products\nTotal: PKR ${o.totalPrice?.toLocaleString()}\nPayment: ${o.paymentMethod || "Cash on Delivery"}\nAddress: ${o.address}\nPhone: ${o.phone}`;
      const cartGeneralMsg = {
        _id: DB.id(),
        conversationId: cartGeneralConvId,
        senderType: "user",
        text: cartOrderText,
        image: null,
        isOrder: true,
        createdAt: new Date().toISOString(),
        userName: orderData.userName,
        userSession: sessionId,
        readByAdmin: false,
      };
      fbSendGeneralMsg(cartGeneralMsg).catch(() => {});
      const prevCGChat = JSON.parse(localStorage.getItem(`bl5_gchat_${cartGeneralConvId}`) || "[]");
      localStorage.setItem(`bl5_gchat_${cartGeneralConvId}`, JSON.stringify([...prevCGChat, cartGeneralMsg]));
    } catch(e) {}
    // Notify NavBell count update
    try { window.dispatchEvent(new CustomEvent("bl-orders-updated")); } catch(e) {}
    return o;
  };

  const addCoupon    = d => { const n = { ...d, _id: DB.id(), uses: 0 }; sC([n, ...(DB.g("coupons") || [])]); };
  const deleteCoupon = id => sC((DB.g("coupons") || []).filter(c => c._id !== id));
  const toggleCoupon = id => sC((DB.g("coupons") || []).map(c => c._id === id ? { ...c, active: !c.active } : c));

  const moveToHistory = (orderId) => {
    try {
      const allOrders = DB.g("orders") || [];
      const o = allOrders.find(x => x._id === orderId);
      if (!o) return;
      const history = DB.g("orderHistory") || [];
      const alreadyIn = history.find(x => x._id === orderId);
      if (!alreadyIn) {
        DB.s("orderHistory", [{ ...o, archivedAt: new Date().toISOString() }, ...history.slice(0, 199)]);
      }
      const remaining = allOrders.filter(x => x._id !== orderId);
      DB.s("orders", remaining);
      setO(remaining);
      if (window.__FB) {
        const { doc, setDoc, deleteDoc, db } = window.__FB;
        setDoc(doc(db, "orderHistory", orderId), { ...o, archivedAt: new Date().toISOString() }).catch(() => {});
        deleteDoc(doc(db, "orders", orderId)).catch(() => {});
      }
    } catch(e) { console.warn("moveToHistory:", e); }
  };

  const updateStatus = (id, status, note = "") => {
    const all = DB.g("orders") || [];
    const o = all.find(x => x._id === id);
    if (!o) return;
    if (status === "Rejected" && o.status !== "Rejected") {
      const ps = DB.g("products") || [];
      if (o.orderType === "cart" && o.cartItems?.length > 0) {
        sP(ps.map(p => { const item = o.cartItems.find(i => i.productId === p._id); return item ? { ...p, quantity: p.quantity + item.qty } : p; }));
      } else {
        sP(ps.map(p => p._id === o.productId ? { ...p, quantity: p.quantity + o.quantity } : p));
      }
    }
    // Approved hone par: alert list se product hatao
    if (status === "Approved" && o.productId) {
      try {
        const alerts = JSON.parse(localStorage.getItem("bl5_alerts") || "[]");
        const filtered = alerts.filter(pid => pid !== o.productId);
        localStorage.setItem("bl5_alerts", JSON.stringify(filtered));
      } catch(e) {}
    }
    // Delivered hone par: history mein move karo + orders se hatao
    if (status === "Delivered") {
      const updatedOrder = { ...o, status: "Delivered", adminNote: note };
      const updatedAll = all.map(x => x._id === id ? updatedOrder : x);
      DB.s("orders", updatedAll);
      setO(updatedAll);
      if (window.__FB) {
        const { doc, setDoc, db } = window.__FB;
        setDoc(doc(db, "orders", id), updatedOrder).catch(() => {});
      }
      // Notify then archive after small delay
      setTimeout(() => moveToHistory(id), 100);
      // push notif & update myOrders
      pushN("status", `Order #${id.slice(-6).toUpperCase()} delivered — moved to History`, o.sessionId);
      try {
        const myOrders = JSON.parse(localStorage.getItem("bl5_myOrders") || "[]");
        const updated = myOrders.map(x => x._id === id ? { ...x, status: "Delivered" } : x);
        localStorage.setItem("bl5_myOrders", JSON.stringify(updated));
        window.dispatchEvent(new CustomEvent("bl-status-update", { detail: { orderId: id, status: "Delivered", title: "Order Delivered!", body: `Order #${id.slice(-6).toUpperCase()} delivered!` } }));
      } catch(e) {}
      try {
        if (Notification.permission === "granted") new Notification("Order Delivered!", { body: `Order #${id.slice(-6).toUpperCase()} delivered. Thank you!`, icon: "/buyline-icon-192.png", tag: `buyline-status-${id}` });
      } catch(e) {}
      return;
    }
    const updatedAll = all.map(x => x._id === id ? { ...x, status, adminNote: note } : x);
    DB.s("orders", updatedAll);
    setO(updatedAll);
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      const updatedOrder = updatedAll.find(x => x._id === id);
      if (updatedOrder) setDoc(doc(db, "orders", id), updatedOrder).catch(() => {});
    }
    // ── Admin notification ── (sessionId tag ho jati hai taake sirf yeh order wala customer hi ise apne notif drawer mein dekhe)
    pushN("status", `Order #${id.slice(-6).toUpperCase()} status changed to ${status}`, o.sessionId);

    // ── Customer browser notification — har status change par ──
    const shortId = id.slice(-6).toUpperCase();
    const productName = o.productName || (o.cartItems?.length > 0 ? `${o.cartItems.length} items` : "Order");
    const statusMessages = {
      "Pending":   { title: "Order Received — Buyline",      body: `Order #${shortId} received! We will confirm it shortly.` },
      "Approved":  { title: "Order Confirmed!",     body: `Order #${shortId} (${productName}) confirmed. It is being prepared!` },
      "Confirmed": { title: "Order Confirmed!",     body: `Order #${shortId} (${productName}) confirmed. It is being prepared!` },
      "Shipped":   { title: "Order Shipped!",        body: `Order #${shortId} (${productName}) is on its way. It will arrive soon!` },
      "Delivered": { title: "Order Delivered!",     body: `Order #${shortId} (${productName}) delivered. Thank you for shopping with Buyline!` },
      "Cancelled": { title: "Order Cancelled",       body: `Order #${shortId} cancelled. Message us on WhatsApp if you have any questions.` },
      "Rejected":  { title: "Order Rejected",       body: `Order #${shortId} rejected. Message us on WhatsApp if you have any questions.` },
    };
    const nm = statusMessages[status] || { title: `Order #${shortId} Update`, body: `Your order status: ${status}` };

    // Update bl5_myOrders mein bhi status sync karo (Track Order mein dikhe)
    try {
      const myOrders = JSON.parse(localStorage.getItem("bl5_myOrders") || "[]");
      const updated = myOrders.map(x => x._id === id ? { ...x, status } : x);
      localStorage.setItem("bl5_myOrders", JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent("bl-status-update", { detail: { orderId: id, status, title: nm.title, body: nm.body } }));
    } catch(e) {}

    // Browser push notification
    try {
      if (Notification.permission === "granted") {
        new Notification(nm.title, { body: nm.body, icon: "/buyline-icon-192.png", badge: "/buyline-icon-192.png", tag: `buyline-status-${id}`, requireInteraction: true });
      } else if (Notification.permission === "default") {
        Notification.requestPermission().then(p => { if (p === "granted") new Notification(nm.title, { body: nm.body, icon: "/buyline-icon-192.png", tag: `buyline-status-${id}`, requireInteraction: true }); });
      }
    } catch(e) {}
  };

  const saveAdminNote = (id, noteText) => {
    const all = DB.g("orders") || [];
    const updatedAll = all.map(x => x._id === id ? { ...x, adminNote: noteText } : x);
    DB.s("orders", updatedAll);
    setO(updatedAll);
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      const updatedOrder = updatedAll.find(x => x._id === id);
      if (updatedOrder) setDoc(doc(db, "orders", id), updatedOrder).catch(() => {});
    }
  };

  const addReview = d => {
    const n = { ...d, _id: DB.id(), createdAt: new Date().toISOString(), sessionId: getSessionId() };
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      setDoc(doc(db, "reviews", n._id), n).catch(() => {});
    }
    DB.s("reviews", [n, ...(DB.g("reviews") || [])]);
    setR(prev => [n, ...prev]);
    return n;
  };

  const readAll = () => {
    const updated = (DB.g("notifs") || []).map(n => ({ ...n, read: true }));
    DB.s("notifs", updated);
    setN(updated);
    if (window.__FB) DB.fbSaveList("notifs", updated);
  };

  const login = (pw, un) => {
    // Firebase se latest admin credentials (cross-device sync)
    const a = DB.g("admin") || { username: "Ibrahim", password: "@Buyline2026" };
    const correctUser = (a.username || "Ibrahim").toLowerCase().trim();
    if ((un || "").toLowerCase().trim() !== correctUser) return false;
    if (pw === a.password) {
      sessionStorage.setItem("bl_adm", "1");
      setAdmin(true);
      try { if (Notification.permission === "default") Notification.requestPermission(); } catch(e) {}
      return true;
    }
    return false;
  };
  const logout = () => { sessionStorage.removeItem("bl_adm"); setAdmin(false); };
  const changePw = (cur, nw) => {
    const a = DB.g("admin") || {};
    if (cur !== a.password) return false;
    const updated = { ...a, password: nw };
    // localStorage mein save
    DB.s("admin", updated);
    // Firebase mein bhi sync — doosre devices pe bhi naya password chalega
    if (window.__FB) {
      const { doc, setDoc, db } = window.__FB;
      setDoc(doc(db, "meta", "admin"), updated).catch(e => console.warn("changePw FB:", e));
    }
    return true;
  };
  const toggleWL  = id => { const nw = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id]; localStorage.setItem("bl5_wl", JSON.stringify(nw)); setW(nw); };

  // ── Notify Me (Out of Stock) ──────────────────────────────────
  const addNotifyMe = (productId, contact) => {
    const entry = { productId, contact: contact.trim(), at: new Date().toISOString() };
    const prev = notifyList.filter(x => !(x.productId === productId && x.contact === contact.trim()));
    const updated = [...prev, entry];
    setNotifyList(updated);
    localStorage.setItem("bl5_notifyList", JSON.stringify(updated));
  };
  const removeNotifyMe = (productId, contact) => {
    const updated = notifyList.filter(x => !(x.productId === productId && x.contact === contact.trim()));
    setNotifyList(updated);
    localStorage.setItem("bl5_notifyList", JSON.stringify(updated));
  };

  // ── Newsletter ──────────────────────────────────────────────
  const addNewsletterEmail = (email) => {
    const e2 = email.trim().toLowerCase();
    if (!e2 || !/^[^@]+@[^@]+\.[^@]+$/.test(e2)) return "invalid";
    const existing = newsletterList.find(x => x.email.toLowerCase() === e2);
    if (existing) return "exists";
    const entry = { email: e2, at: new Date().toISOString(), _id: DB.id() };
    const updated = [entry, ...newsletterList];
    setNewsletterList(updated);
    localStorage.setItem("bl5_newsletter", JSON.stringify(updated));
    return "ok";
  };

  // ── Delete Review ────────────────────────────────────────────
  const deleteReview = (id) => {
    const updated = (DB.g("reviews") || []).filter(r => r._id !== id);
    DB.s("reviews", updated); setR(updated);
    if (window.__FB) { const { doc, deleteDoc, db } = window.__FB; deleteDoc(doc(db, "reviews", id)).catch(() => {}); }
  };

  const updateReview = (id, changes) => {
    const updated = (DB.g("reviews") || []).map(r => r._id === id ? { ...r, ...changes } : r);
    sR(updated);
    if (window.__FB) { const { doc, setDoc, db } = window.__FB; const rev = updated.find(r => r._id === id); if (rev) setDoc(doc(db, "reviews", id), rev).catch(() => {}); }
  };

  const deleteNotif = (id) => {
    const updated = (DB.g("notifs") || []).filter(n => n._id !== id);
    DB.s("notifs", updated); setN(updated);
    if (window.__FB) { const { doc, deleteDoc, db } = window.__FB; deleteDoc(doc(db, "notifs", id)).catch(() => {}); }
  };

  const updateNotif = (id, changes) => {
    const updated = (DB.g("notifs") || []).map(n => n._id === id ? { ...n, ...changes } : n);
    DB.s("notifs", updated); setN(updated);
    if (window.__FB) { const { doc, setDoc, db } = window.__FB; const notif = updated.find(n => n._id === id); if (notif) setDoc(doc(db, "notifs", id), notif).catch(() => {}); }
  };

  const dTokens = getD(false);
  return (
    <DCtx.Provider value={dTokens}>
      <Ctx.Provider value={{ products, active: products.filter(p => p.isActive), orders, reviews, notifs, unread: notifs.filter(n => !n.read && n.type === "order").length, admin, wishlist, toggleWL, coupons, verifyCoupon, addCoupon, deleteCoupon, toggleCoupon, ads, addAd, updateAd, deleteAd, toggleAd, addProduct, updateProduct, deleteProduct, placeOrder, placeCartOrder, updateStatus, saveAdminNote, moveToHistory, addReview, deleteReview, updateReview, deleteNotif, updateNotif, readAll, login, logout, changePw, storeInfo, updateStoreInfo, cart, addToCart, removeFromCart, updateCartQty, clearCart, cartCount, cartTotal, darkMode, toggleDark, fbLoaded, productsLoaded, notifyList, addNotifyMe, removeNotifyMe, newsletterList, addNewsletterEmail }}>
        {children}
      </Ctx.Provider>
    </DCtx.Provider>
  );
}


// ── Toast ─────────────────────────────────────────────────────
function useToast() {
  const D = useD();
  const [list, set] = useState([]);
  const add = useCallback((m, t = "ok") => { const id = Date.now(); set(p => [...p, { id, m, t }]); setTimeout(() => set(p => p.filter(x => x.id !== id)), 3200); }, []);
  return { list, add };
}

// ── Confirm Dialog (replacement for window.confirm — blocked in some webviews/artifacts) ──
function useConfirm() {
  const [state, setState] = useState(null); // { message, resolve }
  const confirm = useCallback((message) => new Promise(resolve => setState({ message, resolve })), []);
  const ConfirmModal = useCallback(() => {
    if (!state) return null;
    const close = (result) => { state.resolve(result); setState(null); };
    return (
      <div onClick={()=>close(false)} style={{ position:"fixed", inset:0, zIndex:100000, background:"rgba(0,0,0,.5)", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
        <div onClick={e=>e.stopPropagation()} style={{ background:"#fff", borderRadius:14, padding:"20px", maxWidth:320, width:"100%", textAlign:"center", boxShadow:"0 10px 40px rgba(0,0,0,.25)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#111111", marginBottom:18, lineHeight:1.5 }}>{state.message}</div>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={()=>close(false)} style={{ flex:1, padding:"10px", borderRadius:10, border:"1px solid #e2e8f0", background:"#f8f9fb", color:"#111111", fontWeight:700, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>Cancel</button>
            <button onClick={()=>close(true)} style={{ flex:1, padding:"10px", borderRadius:10, border:"none", background:"linear-gradient(135deg,#ef4444,#dc2626)", color:"#fff", fontWeight:700, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>OK</button>
          </div>
        </div>
      </div>
    );
  }, [state]);
  return { confirm, ConfirmModal };
}
function Toasts({ list }) {
  const D = useD();
  const c = { ok: "#10b981", err: "#ef4444", warn: "#f59e0b" };
  return (
    <div style={{ position: "fixed", top: 80, right: 12, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none", maxWidth: "calc(100vw - 24px)" }}>
      {list.map(t => <div key={t.id} style={{ background: c[t.t] || c.ok, color: "#fff", padding: "12px 18px", borderRadius: 10, fontSize: 13, fontWeight: 600, boxShadow: "0 8px 32px rgba(0,0,0,.2)", animation: "blFadeIn .25s ease", minWidth: 200, maxWidth: 300 }}>{t.m}</div>)}
    </div>
  );
}

// ── Design Tokens (Dynamic Dark/Light) ───────────────────────
function getD(dark = false) {
  // Nike-style monochrome palette
  return {
    rose: dark ? "#ffffff" : "#111111", roseD: dark ? "#ffffff" : "#000000",
    roseL: dark ? "#2a2a2a" : "#f5f5f5",
    roseB: dark ? "#444444" : "#e5e5e5",
    amber: "#f59e0b", amberL: dark ? "#2a1f00" : "#fffbeb",
    dark:  dark ? "#ffffff" : "#111111",
    purple: dark ? "#ffffff" : "#111111",
    purpleM: dark ? "#cfcfcf" : "#707072",
    purpleL: dark ? "#222222" : "#f5f5f5",
    white:  dark ? "#1a1a1a" : "#ffffff",
    bg:     dark ? "#111111" : "#ffffff",
    bgAlt:  dark ? "#1f1f1f" : "#f5f5f5",
    border: dark ? "#333333" : "#e5e5e5",
    borderD:dark ? "#555555" : "#cacacb",
    text:   dark ? "#ffffff" : "#111111",
    muted:  dark ? "#b5b5b5" : "#707072",
    subtle: dark ? "#8a8a8a" : "#9e9ea0",
    green: dark ? "#34d399" : "#007d48",
    red:   dark ? "#f87171" : "#d30005",
    blue:  dark ? "#60a5fa" : "#1151ff",
    shadow:  dark ? "0 1px 4px rgba(0,0,0,.5)"   : "none",
    shadowM: dark ? "0 4px 24px rgba(0,0,0,.6)"  : "0 4px 20px rgba(0,0,0,.08)",
    shadowL: dark ? "0 20px 60px rgba(0,0,0,.8)" : "0 20px 60px rgba(0,0,0,.18)",
    goldGrad:  dark ? "#ffffff" : "#111111",
    goldShine: dark ? "#ffffff" : "#111111",
  };
}

// ── Design Context — har component mein D auto-update hoga ────
const DCtx = createContext(getD(false));
function useD() { return useContext(DCtx); }
// Module-level D sirf un jagahon ke liye jo context ke bahar hain
let D = getD(false);

// ── Reusable Components ───────────────────────────────────────
function Btn({ c, v = "rose", sz = "md", full, lIcon, rIcon, ...p }) {
  const D = useD();
  const s = {
    rose:   { bg: D.rose, cl: D.white, bd: "none" },
    dark:   { bg: D.dark, cl: D.white, bd: "none" },
    white:  { bg: D.white, cl: D.text, bd: `1.5px solid ${D.border}` },
    ghost:  { bg: "transparent", cl: D.rose, bd: `1.5px solid ${D.rose}` },
    green:  { bg: `linear-gradient(135deg,${D.green},#059669)`, cl: "#fff", bd: "none" },
    danger: { bg: `linear-gradient(135deg,#dc2626,#b91c1c)`, cl: "#fff", bd: "none" },
    wa:     { bg: "#25d366", cl: "#fff", bd: "none" },
    subtle: { bg: D.bgAlt, cl: D.muted, bd: `1px solid ${D.border}` },
    amber:  { bg: `linear-gradient(135deg,${D.amber},#d97706)`, cl: "#fff", bd: "none" },
  };
  const pd = { sm: "8px 14px", md: "11px 22px", lg: "13px 28px", xl: "15px 36px" };
  const fs = { sm: 12, md: 13, lg: 14, xl: 15 };
  const { bg, cl, bd } = s[v] || s.rose;
  return (
    <button {...p} style={{ padding: pd[sz] || pd.md, background: bg, color: cl, border: bd, borderRadius: 30, fontWeight: 500, fontSize: fs[sz] || 13, cursor: p.disabled ? "not-allowed" : "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "all .15s", opacity: p.disabled ? .45 : 1, width: full ? "100%" : undefined, fontFamily: "inherit", WebkitTapHighlightColor: "transparent", ...p.style }}>
      {lIcon}{c}{rIcon}
    </button>
  );
}

function Inp({ label, tag = "input", err, ...p }) {
  const D = useD();
  const base = { width: "100%", padding: "12px 14px", border: `1.5px solid ${err ? D.red : D.border}`, borderRadius: 9, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: D.white, transition: "all .15s", color: D.text };
  const f = e => { e.target.style.borderColor = D.rose; e.target.style.boxShadow = `0 0 0 3px ${D.roseB}66`; };
  const b = e => { e.target.style.borderColor = err ? D.red : D.border; e.target.style.boxShadow = "none"; };
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", marginBottom: 5, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>{label}</label>}
      {tag === "textarea"
        ? <textarea {...p} style={{ ...base, minHeight: 80, resize: "vertical", ...p.style }} onFocus={f} onBlur={b} />
        : tag === "select"
          ? <select {...p} style={{ ...base, cursor: "pointer", ...p.style }}>{p.children}</select>
          : <input {...p} type={p.type === "number" ? "text" : (p.type || "text")} inputMode={p.type === "number" ? "numeric" : p.inputMode} pattern={p.type === "number" ? "[0-9]*" : p.pattern} autoComplete={p.type === "number" ? "off" : p.autoComplete} autoCorrect="off" spellCheck="false" style={{ ...base, ...p.style }} onFocus={f} onBlur={b} />}
      {err && <span style={{ fontSize: 11, color: D.red, marginTop: 3, display: "block" }}>{err}</span>}
    </div>
  );
}

function Stars({ v = 0, set, sz = 15 }) {
  const D = useD();
  const [h, sH] = useState(0);
  return (
    <span style={{ display: "inline-flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map(s => (
        <span key={s} onClick={() => set && set(s)} onMouseEnter={() => set && sH(s)} onMouseLeave={() => set && sH(0)}
          style={{ color: s <= (h || v) ? "#f59e0b" : "#e4e4e7", cursor: set ? "pointer" : "default", fontSize: sz, lineHeight: 1, display: "inline-block" }}>
          <svg width={sz} height={sz} viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </span>
      ))}
    </span>
  );
}

function StockPill({ qty }) {
  const D = useD();
  const dark = D.bg === "#151008";
  if (qty > 0) return <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: dark ? "#0a2010" : "#f0fdf4", color: dark ? "#34d399" : "#166534", border: `1px solid ${dark ? "#166534" : "#bbf7d0"}`, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />In Stock ({qty})</span>;
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: dark ? "#200810" : "#fff1f2", color: dark ? "#f87171" : "#9f1239", border: `1px solid ${dark ? "#9f1239" : "#fecdd3"}`, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "#f43f5e", display: "inline-block" }} />Sold Out</span>;
}

function StatusBadge({ s }) {
  const D = useD();
  const dark = D.bg === "#151008";
  const m = {
    Pending:   dark ? { bg: "#2a1200", cl: "#fb923c", br: "#c2410c", d: "#fb923c" } : { bg: "#fff7ed", cl: "#c2410c", br: "#fed7aa", d: "#fb923c" },
    Approved:  dark ? { bg: "#0a2010", cl: "#34d399", br: "#166534", d: "#22c55e" } : { bg: "#f0fdf4", cl: "#166534", br: "#bbf7d0", d: "#22c55e" },
    Rejected:  dark ? { bg: "#200810", cl: "#f87171", br: "#9f1239", d: "#f43f5e" } : { bg: "#fff1f2", cl: "#9f1239", br: "#fecdd3", d: "#f43f5e" },
    Delivered: dark ? { bg: "#081830", cl: "#60a5fa", br: "#1e40af", d: "#60a5fa" } : { bg: "#eff6ff", cl: "#1d4ed8", br: "#bfdbfe", d: "#60a5fa" },
  };
  const cv = m[s] || m.Pending;
  return <span style={{ background: cv.bg, color: cv.cl, border: `1px solid ${cv.br}`, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 5 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: cv.d, display: "inline-block" }} />{s}</span>;
}

function Card({ children, style = {} }) {
  const D = useD();
  return <div style={{ background: D.white, borderRadius: 13, border: `1px solid ${D.border}`, boxShadow: D.shadow, ...style }}>{children}</div>;
}

// ── Responsive Modal ──────────────────────────────────────────
function Modal({ open, close, title, children, mw = 560 }) {
  const D = useD();
  const bp = useBreakpoint();
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  if (!open) return null;
  const isMobile = bp === "mobile";
  return (
    <div onClick={close} style={{ position: "fixed", inset: 0, background: "rgba(15,10,25,.75)", zIndex: 900, display: "flex", alignItems: isMobile ? "flex-end" : "center", justifyContent: "center", padding: isMobile ? 0 : 16, backdropFilter: "blur(8px)" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: D.white, borderRadius: isMobile ? "20px 20px 0 0" : 18, width: "100%", maxWidth: isMobile ? "100%" : mw, maxHeight: isMobile ? "92vh" : "93vh", overflowY: "auto", boxShadow: D.shadowL }}>
        {isMobile && <div style={{ width: 40, height: 4, background: D.border, borderRadius: 2, margin: "12px auto 0" }} />}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: isMobile ? "16px 20px 0" : "22px 26px 0" }}>
          <h3 style={{ margin: 0, fontSize: isMobile ? 16 : 18, fontWeight: 800, color: D.dark }}>{title}</h3>
          <button onClick={close} style={{ background: D.bgAlt, border: "none", width: 34, height: 34, borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: D.muted, fontSize: 18, fontWeight: 700, flexShrink: 0 }}>×</button>
        </div>
        <div style={{ padding: isMobile ? "16px 20px 28px" : "18px 26px 28px" }}>{children}</div>
      </div>
    </div>
  );
}

function DotsMenu({ items }) {
  const D = useD();
  const [open, sOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) sOpen(false); };
    document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <button onClick={e => { e.stopPropagation(); sOpen(o => !o); }} style={{ background: "rgba(255,255,255,.9)", border: `1px solid ${D.border}`, width: 34, height: 34, borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: D.muted, fontWeight: 800, fontSize: 16 }}>⋮</button>
      {open && (
        <div style={{ position: "absolute", right: 0, top: "calc(100% + 6px)", background: D.white, border: `1px solid ${D.border}`, borderRadius: 11, boxShadow: D.shadowL, zIndex: 500, minWidth: 170, overflow: "hidden" }}>
          {items.map((item, i) => (
            <button key={i} onClick={e => { e.stopPropagation(); item.action(); sOpen(false); }} style={{ display: "flex", width: "100%", alignItems: "center", gap: 9, padding: "11px 15px", background: "none", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, color: item.danger ? D.red : D.text, textAlign: "left", transition: "background .12s", fontFamily: "inherit" }}
              onMouseEnter={e => e.currentTarget.style.background = item.danger ? "#fff1f2" : D.bgAlt}
              onMouseLeave={e => e.currentTarget.style.background = "none"}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ImgCropper({ src, onDone, onCancel, defaultAspect = "1:1", label = "Product card frame" }) {
  const canvasRef = useRef();
  // Product card image 1:1 (square) hai — crop frame default 1:1 se shuru hota hai taake jo crop karo wahi card par dikhe
  const getInitialCrop = (asp) => {
    const ratios = { "1:1": 1, "9:16": 9/16, "3:4": 3/4, "16:9": 16/9, "4:3": 4/3, "2:1": 2, "3:1": 3, "4:1": 4, "free": null };
    const r = ratios[asp];
    if (!r) return { x: 10, y: 10, w: 80, h: 80 };
    const w = 80;
    const h = w / r;
    if (h > 90) { const newH = 80; const newW = newH * r; return { x: (100 - newW) / 2, y: 10, w: newW, h: newH }; }
    return { x: (100 - w) / 2, y: (100 - h) / 2, w, h };
  };
  const [crop, setCrop] = useState(() => getInitialCrop(defaultAspect));
  const [dragging, setDragging] = useState(null);
  const [img, setImg] = useState(null);
  const [aspect, setAspect] = useState(defaultAspect);
  const [zoom, setZoom] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [pinchStart, setPinchStart] = useState(null);
  const [panDrag, setPanDrag] = useState(null);
  const [rotation, setRotation] = useState(0); // 0, 90, 180, 270
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [tab, setTab] = useState("crop"); // "crop" | "rotate"

  const resetAll = () => { setCrop(getInitialCrop(defaultAspect)); setZoom(1); setPanOffset({ x: 0, y: 0 }); setRotation(0); setFlipH(false); setFlipV(false); setAspect(defaultAspect); };

  useEffect(() => {
    const image = new Image();
    image.onload = () => { setImg(image); resetAll(); };
    // Cloudinary URL dobara crop karne ke liye canvas ko CORS-safe hona chahiye
    if (/^https?:/.test(src)) image.crossOrigin = "anonymous";
    image.src = src;
  }, [src]);

  const applyAspect = (key, currentCrop) => {
    const ratios = { "1:1": 1, "9:16": 9/16, "3:4": 3/4, "16:9": 16/9, "4:3": 4/3, "2:1": 2, "3:1": 3, "4:1": 4, "5.8": 9/19.5 };
    if (key === "free" || !ratios[key]) return currentCrop;
    const r = ratios[key];
    const w = Math.min(currentCrop.w, 80);
    const h = w / r;
    if (h > 90) { const newH = 80; const newW = newH * r; return { x: (100-newW)/2, y: 10, w: newW, h: newH }; }
    return { x: currentCrop.x, y: currentCrop.y, w, h: Math.min(h, 90) };
  };

  const setAspectAndCrop = (key) => {
    setAspect(key);
    if (key !== "free") setCrop(c => applyAspect(key, c));
  };

  // Draw on canvas
  useEffect(() => {
    if (!img || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W/2, H/2);
    if (flipH) ctx.scale(-1, 1);
    if (flipV) ctx.scale(1, -1);
    ctx.rotate(rotation * Math.PI / 180);
    const iw = W * zoom, ih = H * zoom;
    const ix = -iw * panOffset.x / 100;
    const iy = -ih * panOffset.y / 100;
    ctx.drawImage(img, ix - W/2, iy - H/2, iw, ih);
    ctx.restore();
    const cx = crop.x * W / 100, cy = crop.y * H / 100;
    const cw = crop.w * W / 100, ch = crop.h * H / 100;
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.beginPath(); ctx.rect(cx, cy, cw, ch); ctx.clip();
    ctx.clearRect(cx, cy, cw, ch);
    ctx.translate(W/2, H/2);
    if (flipH) ctx.scale(-1, 1);
    if (flipV) ctx.scale(1, -1);
    ctx.rotate(rotation * Math.PI / 180);
    ctx.drawImage(img, ix - W/2, iy - H/2, iw, ih);
    ctx.restore();
    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.lineWidth = 1;
    for (let i = 1; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(cx+cw*i/3, cy); ctx.lineTo(cx+cw*i/3, cy+ch); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy+ch*i/3); ctx.lineTo(cx+cw, cy+ch*i/3); ctx.stroke();
    }
    // Border
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.strokeRect(cx, cy, cw, ch);
    // Corner brackets — moti safed L-shape (photo editor style)
    const bLen = 22, bW = 4;
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = bW; ctx.lineCap = "round"; ctx.lineJoin = "round";
    [[cx,cy,1,1],[cx+cw,cy,-1,1],[cx,cy+ch,1,-1],[cx+cw,cy+ch,-1,-1]].forEach(([bx,by,dx,dy]) => {
      ctx.beginPath(); ctx.moveTo(bx+dx*bLen,by); ctx.lineTo(bx,by); ctx.lineTo(bx,by+dy*bLen); ctx.stroke();
    });
    // Edge midpoint handles
    [[cx+cw/2,cy],[cx+cw/2,cy+ch],[cx,cy+ch/2],[cx+cw,cy+ch/2]].forEach(([hx,hy]) => {
      const horiz = Math.abs(hy - cy) < 1 || Math.abs(hy - (cy+ch)) < 1;
      ctx.fillStyle="#ffffff"; ctx.beginPath();
      if (horiz) ctx.roundRect(hx-14,hy-3,28,6,3); else ctx.roundRect(hx-3,hy-14,6,28,3);
      ctx.fill();
    });
  }, [img, crop, zoom, panOffset, rotation, flipH, flipV]);

  const getPos = e => {
    const rect = canvasRef.current.getBoundingClientRect();
    const W = canvasRef.current.width, H = canvasRef.current.height;
    const scaleX = W/rect.width, scaleY = H/rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { px:((clientX-rect.left)*scaleX/W)*100, py:((clientY-rect.top)*scaleY/H)*100 };
  };

  const onTouchStart = e => {
    if (e.touches.length===2) { const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); setPinchStart({dist:d,zoom}); e.preventDefault(); return; }
    onMouseDown(e);
  };
  const onTouchMove = e => {
    if (e.touches.length===2&&pinchStart) { const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); const nz=Math.max(1,Math.min(5,pinchStart.zoom*(d/pinchStart.dist))); setZoom(nz); setPanOffset(p=>({x:Math.max(0,Math.min(100-100/nz,p.x)),y:Math.max(0,Math.min(100-100/nz,p.y))})); e.preventDefault(); return; }
    onMouseMove(e);
  };
  const onTouchEnd = e => { if (e.touches.length<2) setPinchStart(null); setDragging(null); setPanDrag(null); };

  const onMouseDown = e => {
    const {px,py}=getPos(e); const {x,y,w,h}=crop; const near=(a,b)=>Math.abs(a-b)<7;
    if(near(px,x)&&near(py,y)) setDragging("tl");
    else if(near(px,x+w)&&near(py,y)) setDragging("tr");
    else if(near(px,x)&&near(py,y+h)) setDragging("bl");
    else if(near(px,x+w)&&near(py,y+h)) setDragging("br");
    else if(near(px,x+w/2)&&near(py,y)) setDragging("t");
    else if(near(px,x+w/2)&&near(py,y+h)) setDragging("b");
    else if(near(py,y+h/2)&&near(px,x)) setDragging("l");
    else if(near(py,y+h/2)&&near(px,x+w)) setDragging("r");
    else if(px>x&&px<x+w&&py>y&&py<y+h) setDragging({type:"move",ox:px-x,oy:py-y});
    else setPanDrag({ox:px,oy:py,panX:panOffset.x,panY:panOffset.y});
    e.preventDefault();
  };

  const onMouseMove = e => {
    if (panDrag) {
      const {px,py}=getPos(e); const dx=(px-panDrag.ox)*zoom*0.6; const dy=(py-panDrag.oy)*zoom*0.6;
      const clamp=(v,mn,mx)=>Math.max(mn,Math.min(mx,v)); const maxPan=100-100/zoom;
      setPanOffset({x:clamp(panDrag.panX-dx,0,maxPan),y:clamp(panDrag.panY-dy,0,maxPan)}); e.preventDefault(); return;
    }
    if (!dragging) return;
    const {px,py}=getPos(e);
    setCrop(c => {
      let {x,y,w,h}=c; const clamp=(v,mn,mx)=>Math.max(mn,Math.min(mx,v)); const minSz=8;
      if(dragging.type==="move"){x=clamp(px-dragging.ox,0,100-w);y=clamp(py-dragging.oy,0,100-h);}
      else {
        if(dragging==="tl"||dragging==="l"||dragging==="bl"){const nx=clamp(px,0,x+w-minSz);w+=x-nx;x=nx;}
        if(dragging==="tr"||dragging==="r"||dragging==="br"){w=clamp(px-x,minSz,100-x);}
        if(dragging==="tl"||dragging==="t"||dragging==="tr"){const ny=clamp(py,0,y+h-minSz);h+=y-ny;y=ny;}
        if(dragging==="bl"||dragging==="b"||dragging==="br"){h=clamp(py-y,minSz,100-y);}
        const ratios={"1:1":1,"9:16":9/16,"3:4":3/4,"16:9":16/9,"4:3":4/3,"2:1":2,"3:1":3,"4:1":4};
        if(aspect in ratios){const r=ratios[aspect];h=w/r;}
        x=clamp(x,0,100);y=clamp(y,0,100);w=clamp(w,minSz,100-x);h=clamp(h,minSz,100-y);
      }
      return {x,y,w,h};
    });
    e.preventDefault();
  };

  const stopDrag = () => { setDragging(null); setPanDrag(null); };

  const doRotate = () => setRotation(r => (r+90)%360);
  const doMirrorH = () => setFlipH(f => !f);
  const doMirrorV = () => setFlipV(f => !f);

  const applyCrop = () => {
    // FIX: Canvas display size use karo (jo user screen par dekhta hai)
    // taake crop frame EXACTLY wahi area crop kare jo selected hai — koi shift nahi
    const canvas = canvasRef.current;
    const CW = canvas.width;   // 600
    const CH = canvas.height;  // 600

    // Step 1: rotated + flipped image ek temp canvas par banao (natural resolution mein)
    const natW = img.naturalWidth, natH = img.naturalHeight;
    const tmp = document.createElement("canvas");
    const rad = rotation * Math.PI / 180;
    const rotW = Math.round(Math.abs(natW * Math.cos(rad)) + Math.abs(natH * Math.sin(rad)));
    const rotH = Math.round(Math.abs(natW * Math.sin(rad)) + Math.abs(natH * Math.cos(rad)));
    tmp.width = rotW; tmp.height = rotH;
    const tc = tmp.getContext("2d");
    tc.translate(rotW / 2, rotH / 2);
    if (flipH) tc.scale(-1, 1);
    if (flipV) tc.scale(1, -1);
    tc.rotate(rad);
    tc.drawImage(img, -natW / 2, -natH / 2, natW, natH);

    // Step 2: crop frame ke pixel coordinates nikalo — SAME logic jo canvas draw mein use hota hai
    // Canvas draw: image CW*zoom size par centered, panOffset se shift hoti hai
    const iw = CW * zoom, ih = CH * zoom;
    const ix = -iw * panOffset.x / 100;
    const iy = -ih * panOffset.y / 100;

    // Crop frame canvas coordinates (pixels, 0-600 range)
    const cropPxX = crop.x / 100 * CW;
    const cropPxY = crop.y / 100 * CH;
    const cropPxW = crop.w / 100 * CW;
    const cropPxH = crop.h / 100 * CH;

    // Step 3: canvas coordinates ko tmp (rotated natural image) coordinates mein convert karo
    // Canvas center = (CW/2, CH/2), image center wahan draw hota hai
    // Image pixel at canvas point (px, py):
    //   imgX = (px - CW/2 - ix) / zoom * (rotW / CW)
    //   imgY = (py - CH/2 - iy) / zoom * (rotH / CH)
    const scaleX = rotW / CW;
    const scaleY = rotH / CH;

    const srcX = ((cropPxX - CW / 2) - ix) / zoom * scaleX + rotW / 2;
    const srcY = ((cropPxY - CH / 2) - iy) / zoom * scaleY + rotH / 2;
    const srcW = cropPxW / zoom * scaleX;
    const srcH = cropPxH / zoom * scaleY;

    // Step 4: output canvas — crop ke exact aspect ratio ka, max 1200px wide
    const outW = Math.max(50, Math.min(1200, Math.round(srcW)));
    const outH = Math.max(50, Math.round(outW * (srcH / srcW)));
    const out = document.createElement("canvas");
    out.width = outW; out.height = outH;
    out.getContext("2d").drawImage(
      tmp,
      Math.max(0, srcX), Math.max(0, srcY),
      Math.min(rotW - Math.max(0, srcX), srcW),
      Math.min(rotH - Math.max(0, srcY), srcH),
      0, 0, outW, outH
    );

    // Step 5: compress karke save — adaptive quality (max mumkin, sirf zaroorat par kam)
    onDone(adaptiveCanvasExport(out, 1500 * 1024)); // ab image Cloudinary par jati hai, Firestore limit ka masla nahi
  };

  // Aspect ratio rows
  const ASPECTS_ROW1 = [["free","Free",null],["1:1","1:1",1],["9:16","9:16",9/16],["3:4","3:4",3/4],["16:9","16:9",16/9],["4:3","4:3",4/3],["2:1","2:1",2],["3:1","3:1",3],["4:1","4:1",4]];

  const AspectIcon = ({ratio, size=28}) => {
    if (!ratio) return <svg width={size} height={size} viewBox="0 0 28 28" fill="none"><rect x="3" y="3" width="22" height="22" rx="2" stroke="currentColor" strokeWidth="2"/><line x1="9" y1="3" x2="9" y2="25" stroke="currentColor" strokeWidth="1.5"/><line x1="19" y1="3" x2="19" y2="25" stroke="currentColor" strokeWidth="1.5"/><line x1="3" y1="9" x2="25" y2="9" stroke="currentColor" strokeWidth="1.5"/><line x1="3" y1="19" x2="25" y2="19" stroke="currentColor" strokeWidth="1.5"/></svg>;
    const pw = ratio >= 1 ? 22 : Math.round(22*ratio);
    const ph = ratio >= 1 ? Math.round(22/ratio) : 22;
    const ox = (24-pw)/2+2, oy = (24-ph)/2+2;
    return <svg width={size} height={size} viewBox="0 0 28 28" fill="none"><rect x={ox} y={oy} width={pw} height={ph} rx="2" stroke="currentColor" strokeWidth="2"/></svg>;
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"#000", zIndex:9999, display:"flex", flexDirection:"column", userSelect:"none" }}>
      {/* Top bar */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 18px 10px", flexShrink:0 }}>
        <button onClick={onCancel} style={{ background:"none", border:"none", color:"#fff", cursor:"pointer", lineHeight:1, padding:"2px 6px", display:"flex", alignItems:"center" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        <div style={{ textAlign:"center" }}>
          <div style={{ color:"#fff", fontWeight:800, fontSize:16, letterSpacing:0.3 }}>Edit Photo</div>
          {defaultAspect !== "free" && <div style={{ color:"#ffffff", fontSize:10, fontWeight:700, marginTop:2 }}>{label}: {defaultAspect}</div>}
        </div>
        <button onClick={applyCrop} style={{ background:"none", border:"none", color:"#ffffff", cursor:"pointer", lineHeight:1, padding:"2px 6px", display:"flex", alignItems:"center" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="4 12 10 18 20 6"/></svg></button>
      </div>

      {/* Canvas — fills remaining space */}
      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden", background:"#111", padding:"0 4px" }}>
        <canvas ref={canvasRef} width={600} height={600}
          onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={stopDrag} onMouseLeave={stopDrag}
          onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}
          style={{ width:"100%", maxWidth:500, maxHeight:"calc(100vw - 8px)", aspectRatio:"1/1", display:"block", touchAction:"none", cursor: dragging ? "crosshair" : panDrag ? "grabbing" : "default" }}
        />
      </div>

      {/* Zoom bar */}
      <div style={{ padding:"10px 18px 4px", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <button onClick={()=>{const nz=Math.max(1,parseFloat((zoom-0.25).toFixed(2)));setZoom(nz);setPanOffset(p=>({x:Math.max(0,Math.min(100-100/nz,p.x)),y:Math.max(0,Math.min(100-100/nz,p.y))}));}} style={{ width:32,height:32,borderRadius:"50%",background:"rgba(255,255,255,.15)",border:"none",color:"#fff",cursor:"pointer",fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
          <input type="range" min="100" max="500" step="5" value={Math.round(zoom*100)} onChange={e=>{const nz=+e.target.value/100;setZoom(nz);setPanOffset(p=>({x:Math.max(0,Math.min(100-100/nz,p.x)),y:Math.max(0,Math.min(100-100/nz,p.y))}));}} style={{ flex:1,accentColor:"#ffffff",cursor:"pointer" }} />
          <button onClick={()=>{const nz=Math.min(5,parseFloat((zoom+0.25).toFixed(2)));setZoom(nz);setPanOffset(p=>({x:Math.max(0,Math.min(100-100/nz,p.x)),y:Math.max(0,Math.min(100-100/nz,p.y))}));}} style={{ width:32,height:32,borderRadius:"50%",background:"rgba(255,255,255,.15)",border:"none",color:"#fff",cursor:"pointer",fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
          <span style={{ fontSize:12,color:"#ffffff",fontWeight:900,minWidth:36,textAlign:"right" }}>{Math.round(zoom*100)}%</span>
          {zoom>1&&<button onClick={()=>{setZoom(1);setPanOffset({x:0,y:0});}} style={{ fontSize:11,color:"#aaa",background:"rgba(255,255,255,.12)",border:"none",borderRadius:12,padding:"4px 10px",cursor:"pointer",fontFamily:"inherit",fontWeight:700,whiteSpace:"nowrap",display:"inline-flex",alignItems:"center",gap:5 }}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.51"/></svg> Reset</button>}
        </div>
      </div>

      {/* Tab switcher */}
      <div style={{ display:"flex", borderBottom:"1px solid rgba(255,255,255,.1)", flexShrink:0, marginTop:4 }}>
        {[["crop","Crop"],["rotate","Rotate"]].map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)} style={{ flex:1, padding:"10px 0", background:"none", border:"none", color: tab===t ? "#ffffff" : "#888", fontWeight:800, fontSize:13, cursor:"pointer", fontFamily:"inherit", borderBottom: tab===t ? "2px solid #ffffff" : "2px solid transparent", transition:"color .15s" }}>{l}</button>
        ))}
      </div>

      {/* CROP TAB — aspect ratios */}
      {tab==="crop" && (
        <div style={{ flexShrink:0, padding:"12px 0 8px", overflowX:"auto", scrollbarWidth:"none" }}>
          <div style={{ display:"flex", gap:6, padding:"0 16px", minWidth:"max-content" }}>
            {ASPECTS_ROW1.map(([k,l,r])=>(
              <button key={k} onClick={()=>setAspectAndCrop(k)} style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:5,background:"none",border:"none",cursor:"pointer",padding:"6px 8px",borderRadius:10,transition:"background .15s", WebkitTapHighlightColor:"transparent" }}>
                <div style={{ color: aspect===k ? "#ffffff" : "#aaa", transition:"color .15s" }}>
                  <AspectIcon ratio={r} size={30} />
                </div>
                <span style={{ fontSize:10,fontWeight:800,color: aspect===k ? "#ffffff" : "#888", whiteSpace:"nowrap" }}>{l}</span>
                {aspect===k && <div style={{ width:20,height:2,background:"#ffffff",borderRadius:1 }} />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ROTATE TAB */}
      {tab==="rotate" && (
        <div style={{ flexShrink:0, padding:"12px 16px 8px" }}>
          <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
            {[
              { label:"Rotate", icon:<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.51"/></svg>, action:doRotate },
              { label:"Mirror", icon:<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="2" x2="12" y2="22"/><path d="M5 7l-3 5 3 5"/><path d="M19 7l3 5-3 5"/></svg>, action:doMirrorH },
              { label:"Flip", icon:<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="2" y1="12" x2="22" y2="12"/><path d="M7 5l5-3 5 3"/><path d="M7 19l5 3 5-3"/></svg>, action:doMirrorV },
              { label:"Reset", icon:<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.51"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>, action:resetAll },
            ].map(({label,icon,action})=>(
              <button key={label} onClick={action} style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:6,background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.12)",borderRadius:14,padding:"12px 16px",cursor:"pointer",color:"#ddd",minWidth:70,fontFamily:"inherit",WebkitTapHighlightColor:"transparent" }}>
                {icon}
                <span style={{ fontSize:11,fontWeight:700,color:"#bbb" }}>{label}</span>
              </button>
            ))}
          </div>
          {(rotation!==0||flipH||flipV) && (
            <div style={{ textAlign:"center",marginTop:10,fontSize:11,color:"#ffffff",fontWeight:700 }}>
              {rotation!==0&&`${rotation}° rotated`}{flipH&&" · H-flipped"}{flipV&&" · V-flipped"}
            </div>
          )}
        </div>
      )}

      {/* Safe area spacer */}
      <div style={{ height:8, flexShrink:0 }} />
    </div>
  );
}

function ImgUpload({ value, onChange, showVideoOption = false, onVideoChange = null, videoValue = "" }) {
  const D = useD();
  const [cropSrc, setCropSrc] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [videoUploading, setVideoUploading] = useState(false);
  const [videoPct, setVideoPct] = useState(0);

  const handleChange = async e => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 50 * 1024 * 1024) { alert("Select an image smaller than 50MB"); return; }
    setUploading(true);
    try {
      setCropSrc(await prepareImageForCrop(file));
    } catch (err) {
      alert(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleVideoChange = async e => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!isVidFile(file)) { alert("Please select a video file"); return; }
    if (file.size > 50 * 1024 * 1024) { alert("Video must be smaller than 50MB"); return; }
    setVideoUploading(true); setVideoPct(0);
    try {
      const url = await uploadToCloudinary(file, "video", setVideoPct);
      onVideoChange && onVideoChange(url);
    } catch (err) {
      console.warn("Cloudinary video upload failed:", err);
      alert("Video upload fail hui — " + err.message);
    } finally {
      setVideoUploading(false);
    }
  };

  if (cropSrc) return (
    <ImgCropper
      src={cropSrc}
      defaultAspect="1:1"
      onDone={async v => {
        setCropSrc(null);
        setUploading(true);
        try {
          const url = await uploadToCloudinary(v);
          onChange(url);
        } catch (err) {
          console.warn("Cloudinary upload failed:", err);
          alert("Image upload failed — check your internet and try again.");
        } finally {
          setUploading(false);
        }
      }}
      onCancel={() => setCropSrc(null)}
    />
  );

  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: "block", marginBottom: 8, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>
        Product Image
      </label>

      {/* ── Gallery + Camera buttons — mobile friendly ── */}
      <div style={{ background: D.roseL, border: `2px dashed ${D.rose}66`, borderRadius: 12, padding: "16px", marginBottom: 10 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: D.roseD, marginBottom: 10, textAlign: "center" }}>
          {uploading ? "Processing..." : "Select Photo (max 50MB)"}
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: uploading ? 10 : 0 }}>
          {/* Gallery */}
          <label style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "11px 10px", background: "#fff", border: `1.5px solid ${D.roseB}`, borderRadius: 9, cursor: uploading ? "wait" : "pointer", fontWeight: 700, fontSize: 13, color: D.roseD, fontFamily: "inherit" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            Gallery
            <input type="file" accept="image/*" onChange={handleChange} disabled={uploading} style={{ display: "none" }} />
          </label>
          {/* Camera — direct camera open */}
          <label style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "11px 10px", background: "#fff", border: `1.5px solid #86efac`, borderRadius: 9, cursor: uploading ? "wait" : "pointer", fontWeight: 700, fontSize: 13, color: "#166534", fontFamily: "inherit" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            Camera
            <input type="file" accept="image/*" capture="environment" onChange={handleChange} disabled={uploading} style={{ display: "none" }} />
          </label>
        </div>
        {uploading && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={D.rose} strokeWidth="2.5" style={{ animation: "spin 0.9s linear infinite", flexShrink: 0 }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            <span style={{ fontSize: 12, color: D.rose, fontWeight: 700 }}>Processing...</span>
          </div>
        )}
      </div>

      {/* Video upload — optional */}
      {showVideoOption && onVideoChange && (
        <div style={{ background: "#0f0a05", border: `1.5px dashed #3a2a10`, borderRadius: 12, padding: "14px 16px", marginBottom: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#ffffff", marginBottom: 8, textAlign: "center" }}>
            Product Video (direct from gallery — optional, max 50MB)
          </div>
          <input
            type="file"
            accept={VID_ACCEPT}
            onChange={handleVideoChange}
            disabled={videoUploading}
            style={{ display: "block", width: "100%", padding: "11px 10px", background: "#111111", border: "1.5px solid #3a2a10", borderRadius: 9, fontSize: 13, color: "#c4a870", cursor: videoUploading ? "wait" : "pointer", fontFamily: "inherit", boxSizing: "border-box" }}
          />
          {videoUploading && <div style={{ fontSize: 11, color: "#ffffff", textAlign: "center", marginTop: 8, fontWeight: 700 }}>Uploading video... {videoPct}%</div>}
          <div style={{ fontSize: 11, color: "#f59e0b", marginTop: 6, lineHeight: 1.5, padding: "6px 10px", background: "#1a1200", borderRadius: 7, border: "1px solid #3a2a00" }}>
            <strong>Note:</strong> Any video format (MP4, MOV, MKV, AVI, 3GP...) up to 50MB. It plays on every device.
          </div>
          {videoValue && /^(data:|https?:)/.test(videoValue) && isCl(videoValue) && (
            <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: "#111111", borderRadius: 8, border: "1px solid #2a1800" }}>
              <video src={clVid(videoValue)} style={{ height: 50, borderRadius: 6, background: "#000" }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: "#22c55e", fontWeight: 700 }}>Video ready</div>
                <button type="button" onClick={() => onVideoChange("")} style={{ fontSize: 10, padding: "4px 8px", background: "#200810", color: "#f87171", border: "1px solid #450a0a", borderRadius: 6, cursor: "pointer", fontWeight: 700, fontFamily: "inherit", marginTop: 4 }}>Remove</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* URL option */}
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: D.subtle, fontWeight: 600, textAlign: "center", marginBottom: 8 }}>— Or paste a URL —</div>
        <input
          type="url"
          value={value && !value.startsWith("data:") ? value : ""}
          onChange={e => onChange(e.target.value)}
          placeholder="https://example.com/image.jpg"
          style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${D.border}`, borderRadius: 9, fontSize: 13, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }}
        />
      </div>

      {/* Preview */}
      {value && (
        <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 12px", background: D.bg, borderRadius: 10, border: `1px solid ${D.border}` }}>
          <img
            src={value} alt="preview"
            style={{ height: 64, width: 86, objectFit: "cover", borderRadius: 8, border: `1px solid ${D.border}`, flexShrink: 0 }}
            onError={e => e.target.style.display = "none"}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: D.green, marginBottom: 6 }}>Image ready</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {value.startsWith("data:") && (
                <button type="button" onClick={() => setCropSrc(value)}
                  style={{ fontSize: 11, padding: "5px 10px", background: D.roseL, color: D.roseD, border: `1px solid ${D.roseB}`, borderRadius: 7, cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}>
                  Crop
                </button>
              )}
              <button type="button" onClick={() => onChange("")}
                style={{ fontSize: 11, padding: "5px 10px", background: "#fff1f2", color: D.red, border: "1px solid #fecdd3", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}>
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Flash Sale Countdown Timer ────────────────────────────────
function FlashSaleBanner() {
  const { active, storeInfo } = useApp();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const si = storeInfo || getStoreInfo();
  const now = new Date();

  // ── IMPORTANT: hooks must run on every render, BEFORE any early return ──
  // (otherwise hook count changes once storeInfo loads from Firebase → React error #310)
  const endTime = si.flashSaleEndTime ? new Date(si.flashSaleEndTime).getTime() : null;
  const showCountdown = si.flashSaleShowCountdown !== false;
  const [left, setLeft] = useState(endTime ? Math.max(0, endTime - Date.now()) : 0);
  useEffect(() => {
    if (!endTime || !showCountdown) return;
    const t = setInterval(() => setLeft(Math.max(0, endTime - Date.now())), 1000);
    return () => clearInterval(t);
  }, [endTime, showCountdown]);

  // Must be active
  if (!si.flashSaleActive) return null;
  // Start time check
  if (si.flashSaleStartTime && new Date(si.flashSaleStartTime) > now) return null;
  // End time check
  if (si.flashSaleEndTime && new Date(si.flashSaleEndTime) <= now) return null;

  const saleProducts = active.filter(p => p.salePrice && p.salePrice < p.price && p.quantity > 0);

  const hh = String(Math.floor(left / 3600000)).padStart(2, "0");
  const mm = String(Math.floor((left % 3600000) / 60000)).padStart(2, "0");
  const ss = String(Math.floor((left % 60000) / 1000)).padStart(2, "0");

  const title = si.flashSaleTitle || "Flash Sale";
  const subtitle = si.flashSaleSubtitle || (saleProducts.length > 0 ? `Special discounts on ${saleProducts.length} products` : "Limited time offer — order now!");
  const bg = si.flashSaleBg || "#7f1d1d";
  const txtColor = si.flashSaleTextColor || "#ffffff";

  // Auto gradient: if bg is a hex, make a nice gradient
  const bgStyle = bg.startsWith("#") ? `linear-gradient(135deg, ${bg}dd, ${bg}, ${bg}bb)` : bg;

  return (
    <div style={{ background: bgStyle, padding: isMobile ? "10px 14px" : "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <svg width={isMobile ? 16 : 20} height={isMobile ? 16 : 20} viewBox="0 0 24 24" fill={txtColor} stroke="none"><path d="M13 2 3 14h7l-1 8 10-12h-7z"/></svg>
        <div>
          <div style={{ color: txtColor, fontWeight: 900, fontSize: isMobile ? 12 : 14, letterSpacing: 0.5 }}>{title.toUpperCase()} IS LIVE!</div>
          <div style={{ color: `${txtColor}bb`, fontSize: 10, fontWeight: 600 }}>{subtitle}</div>
        </div>
      </div>
      {showCountdown && endTime && (
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {[[hh, "Hours"], [mm, "Minute"], [ss, "Second"]].map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: "center" }}>
              <div style={{ background: "rgba(0,0,0,.35)", color: txtColor, fontWeight: 900, fontSize: isMobile ? 16 : 20, padding: isMobile ? "4px 8px" : "6px 12px", borderRadius: 8, minWidth: isMobile ? 32 : 44, fontFamily: "monospace", letterSpacing: 1 }}>{val}</div>
              <div style={{ color: `${txtColor}99`, fontSize: 8, fontWeight: 700, marginTop: 2, textTransform: "uppercase" }}>{lbl}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Hero Banner ───────────────────────────────────────────────
// ── Ad Banner Display ─────────────────────────────────────────
// ── Single ad inline render (for afterNProducts) ─────────────
function AdBannerInline({ ad, isMobile }) {
  const D = useD();
  if (!ad) return null;
  const handleClick = () => { if (ad.link) window.open(ad.link, "_blank"); };
  return (
    <div onClick={ad.link ? handleClick : undefined}
      style={{ margin: "8px 0 16px", borderRadius: 12, overflow: "hidden", cursor: ad.link ? "pointer" : "default", boxShadow: "0 2px 12px rgba(0,0,0,.10)" }}>
      {ad.type === "image-upload" && ad.imageUrl
        ? <img src={ad.imageUrl} alt={ad.title || "Ad"} style={{ width: "100%", display: "block", maxHeight: isMobile ? 200 : 280, objectFit: "cover" }} />
        : ad.type === "marquee"
        ? <div style={{ background: ad.marqueeBg || "#fff7ed", padding: "12px 0", overflow: "hidden" }}>
            <div style={{ display: "inline-block", whiteSpace: "nowrap", animation: `marquee ${ad.marqueeSpeed === "fast" ? 8 : ad.marqueeSpeed === "slow" ? 22 : 14}s linear infinite`, color: ad.marqueeColor || "#111111", fontWeight: 800, fontSize: 15 }}>
              {ad.marqueeText}&nbsp;&nbsp;&nbsp;&nbsp;{ad.marqueeText}&nbsp;&nbsp;&nbsp;&nbsp;{ad.marqueeText}
            </div>
          </div>
        : ad.type === "html" && ad.adCode
        ? <div dangerouslySetInnerHTML={{ __html: ad.adCode }} />
        : <div style={{ padding: "14px 18px", background: D.roseL, borderRadius: 12, textAlign: "center", fontWeight: 700, color: D.rose }}>{ad.title || "Ad"}</div>
      }
      {ad.title && ad.type !== "marquee" && (
        <div style={{ padding: "8px 14px", background: D.white, borderTop: `1px solid ${D.border}`, fontSize: 12, fontWeight: 700, color: D.dark }}>
          {ad.title}{ad.link && <span style={{ color: D.rose, marginLeft: 8, fontSize: 11 }}>→ View</span>}
        </div>
      )}
    </div>
  );
}

function AdBanner({ position }) {
  const D = useD();
  const { ads } = useApp();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const [clickCount, setClickCount] = React.useState(() => {
    try { return parseInt(sessionStorage.getItem("bl5_adClickCount") || "0"); } catch { return 0; }
  });
  const [clickTriggeredAds, setClickTriggeredAds] = React.useState([]);
  const [currentAdIdx, setCurrentAdIdx] = React.useState(0);
  const [slideIdx, setSlideIdx] = React.useState(0);
  const sliderRef = React.useRef(null);

  // Track clicks globally for click-trigger ads
  React.useEffect(() => {
    const handler = () => {
      const newCount = clickCount + 1;
      setClickCount(newCount);
      try { sessionStorage.setItem("bl5_adClickCount", newCount.toString()); } catch {}
    };
    document.addEventListener("click", handler, true);
    return () => document.removeEventListener("click", handler, true);
  }, [clickCount]);

  const now = new Date();
  const activeAds = (ads || []).filter(a => {
    if (!a.active) return false;
    // afterNProducts wale ads AdBannerInline se handle hote hain — yahan skip
    if (a.afterNProducts && a.afterNProducts > 0) return false;
    if (a.clickTrigger) return false; // click-trigger ads ClickAdGate popup se dikhte hain
    // Saare ads EK HI jagah (top slider, hero-below) par dikhte hain — sirf floating-bottom bar alag rehti hai
    if (position === "floating-bottom") { if (a.position !== "floating-bottom") return false; }
    else if (position === "after-order") { if (a.position !== "after-order") return false; }
    else if (position !== "hero-below" || a.position === "floating-bottom" || a.position === "after-order") return false;
    if (a.saleActive) {
      if (a.saleStart && new Date(a.saleStart) > now) return false;
      if (a.saleEnd && new Date(a.saleEnd) < now) return false;
    }
    // Click trigger: only show if enough clicks happened
    if (a.clickTrigger && a.clickTriggerCount > 0) {
      return clickCount >= (a.clickTriggerCount || 3);
    }
    // maxShowCount check
    if (a.maxShowCount && a.maxShowCount > 0) {
      const shown = parseInt(sessionStorage.getItem(`bl5_adshown_${a._id}`) || "0");
      if (shown >= a.maxShowCount) return false;
    }
    return true;
  // Sort by displayOrder (ascending)
  }).sort((a, b) => (a.displayOrder || 1) - (b.displayOrder || 1));

  // ── IMPORTANT: hooks below must ALWAYS run, even when activeAds is empty ──
  // (the early "return null" must come AFTER every hook call, otherwise the
  // number of hooks changes between renders → React error #310 / app crash)

  // Track show counts for maxShowCount
  React.useEffect(() => {
    if (activeAds.length === 0) return;
    activeAds.forEach(a => {
      if (a.maxShowCount && a.maxShowCount > 0) {
        const curr = parseInt(sessionStorage.getItem(`bl5_adshown_${a._id}`) || "0");
        sessionStorage.setItem(`bl5_adshown_${a._id}`, (curr + 1).toString());
      }
    });
  }, [activeAds.map(a => a._id).join(",")]);

  // Carousel rotation: agar kisi ad mein showForSeconds > 0 hai
  const hasRotation = false;
  const autoplay = activeAds.length > 1 && position !== "floating-bottom";
  const adKey = activeAds.map(a => a._id).join(",");
  React.useEffect(() => {
    if (!autoplay) return;
    let paused = false, resume = null;
    const el0 = sliderRef.current;
    const pause = () => { paused = true; clearTimeout(resume); resume = setTimeout(() => { paused = false; }, 6000); };
    if (el0) { el0.addEventListener("touchstart", pause, { passive: true }); el0.addEventListener("mousedown", pause); }
    const first = activeAds[0];
    const ms = ((first && first.showForSeconds > 0) ? first.showForSeconds : 4) * 1000;
    const t = setInterval(() => {
      const el = sliderRef.current;
      if (!el || paused || el.children.length < 2) return;
      const base = el.children[0].offsetLeft;
      const step = el.children[0].offsetWidth + 10;
      const idx = Math.round(el.scrollLeft / step);
      const next = (idx + 1) % el.children.length;
      el.scrollTo({ left: el.children[next].offsetLeft - base, behavior: "smooth" });
    }, ms);
    return () => { clearInterval(t); clearTimeout(resume); if (el0) { el0.removeEventListener("touchstart", pause); el0.removeEventListener("mousedown", pause); } };
  }, [autoplay, adKey]);

  if (activeAds.length === 0) return null;

  // If rotation, show only current ad; otherwise show all
  const displayAds = hasRotation ? [activeAds[currentAdIdx]].filter(Boolean) : activeAds;
  const slider = displayAds.length > 1;

  // Floating bottom bar — fixed position
  if (position === "floating-bottom") {
    return (
      <div style={{ position: "fixed", bottom: isMobile ? 56 : 0, left: 0, right: 0, zIndex: 9980, boxShadow: "0 -4px 20px rgba(0,0,0,.18)", background: "#fff" }}>
       <div className="bl-adslider" style={displayAds.length > 1 ? { display: "flex", overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none", WebkitOverflowScrolling: "touch" } : undefined}>
        {displayAds.map(a => (
          <div key={a._id} style={displayAds.length > 1 ? { flex: "0 0 100%", minWidth: 0, scrollSnapAlign: "start" } : undefined}>
            {a.type === "marquee" && a.marqueeText
              ? <div style={{ background: a.marqueeBg || "#fff7ed", padding: "10px 0", overflow: "hidden" }}>
                  <marquee scrollamount={a.marqueeSpeed === "fast" ? 8 : a.marqueeSpeed === "slow" ? 2 : 5} style={{ fontWeight: 800, fontSize: 14, color: a.marqueeColor || "#111111" }}>{a.marqueeText}</marquee>
                </div>
              : (a.type === "image-upload" || a.type === "image") && a.imageUrl
              ? <a href={a.link || "#"} target="_blank" rel="noreferrer" style={{ display: "block" }}>
                  <img src={a.imageUrl} alt={a.title} style={{ width: "100%", maxHeight: 80, objectFit: "cover", display: "block" }} />
                </a>
              : a.type === "video-upload" && a.videoData
              ? <video src={clVid(a.videoData)} style={{ width:"100%", maxHeight:80, objectFit:"cover", display:"block" }} autoPlay muted loop playsInline />
              : a.type === "code" && a.adCode
              ? <div dangerouslySetInnerHTML={{ __html: a.adCode }} style={{ textAlign: "center", background: "#fff" }} />
              : null}
          </div>
        ))}
       </div>
      </div>
    );
  }

  const toYTEmbed = url => {
    try {
      const u = new URL(url);
      const id = u.searchParams.get("v") || u.pathname.split("/").pop().split("?")[0];
      return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&controls=1`;
    } catch { return url; }
  };

  const wrapLink = (content, href) => href
    ? <a href={href} target="_blank" rel="noreferrer" style={{ display: "block", borderRadius: 16, overflow: "hidden", boxShadow: D.shadowM }}>{content}</a>
    : <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: D.shadowM }}>{content}</div>;

  const SaleBadge = ({ a }) => {
    if (!a.saleActive) return null;
    const label = a.saleLabel || "Sale";
    const pct = a.salePercent ? `${a.salePercent}% OFF` : "";
    return (
      <div style={{ position:"absolute", top:10, left:10, zIndex:2, display:"flex", gap:6, flexWrap:"wrap" }}>
        <span style={{ background:"#f43f5e", color:"#fff", fontWeight:900, fontSize:isMobile?11:13, padding:"4px 12px", borderRadius:20, boxShadow:"0 2px 8px rgba(244,63,94,.4)", letterSpacing:0.5 }}>{label}</span>
        {pct && <span style={{ background:"#fff", color:"#f43f5e", fontWeight:900, fontSize:isMobile?11:13, padding:"4px 12px", borderRadius:20, border:"2px solid #f43f5e", boxShadow:"0 2px 8px rgba(244,63,94,.3)" }}>{pct}</span>}
      </div>
    );
  };

  return (
    <div style={{ maxWidth: position === "products-middle" ? "100%" : 1300, margin: "0 auto", padding: position === "products-middle" ? 0 : isMobile ? "10px 12px" : "14px 20px" }}>
      {/* Rotation dots indicator */}
      {hasRotation && activeAds.length > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: 5, marginBottom: 8 }}>
          {activeAds.map((_, i) => (
            <button key={i} onClick={() => setCurrentAdIdx(i)} style={{ width: i === currentAdIdx ? 20 : 8, height: 8, borderRadius: 4, background: i === currentAdIdx ? D.rose : D.border, border: "none", cursor: "pointer", transition: "all .3s", padding: 0 }} />
          ))}
        </div>
      )}
      <div ref={sliderRef} className="bl-adslider"
        onScroll={slider ? (e => { const el = e.currentTarget; const first = el.children[0]; if (!first) return; const step = first.offsetWidth + 10; const idx = Math.round(el.scrollLeft / step); if (idx !== slideIdx) setSlideIdx(idx); }) : undefined}
        style={slider ? { display: "flex", gap: 10, overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none", WebkitOverflowScrolling: "touch", overscrollBehaviorX: "contain", paddingBottom: 2 } : undefined}>
      {displayAds.map(a => (
        <div key={a._id} style={slider ? { flex: isMobile ? "0 0 88%" : "0 0 100%", minWidth: 0, scrollSnapAlign: "start", position: "relative" } : { marginBottom: 10, position:"relative" }}>
          <SaleBadge a={a} />
          {/* Image (uploaded base64 or URL) */}
          {(a.type === "image-upload" || a.type === "image") && a.imageUrl
            ? wrapLink(<img src={a.imageUrl} alt={a.title} style={{ width: "100%", display: "block", aspectRatio: isMobile ? "2 / 1" : "6 / 1", objectFit: "cover" }} onError={e => e.target.style.display = "none"} />, a.link)

          /* Video Upload (base64) */
          : a.type === "video-upload" && a.videoData
            ? <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: D.shadowM, background: "#000", maxHeight: isMobile ? 160 : 240 }}>
                <video src={clVid(a.videoData)} style={{ width: "100%", maxHeight: isMobile ? 160 : 240, objectFit: "cover", display:"block" }} autoPlay muted loop playsInline controls />
              </div>

          /* Video — YouTube embed or direct MP4 */
          : a.type === "video" && a.videoUrl
            ? <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: D.shadowM, background: "#000", aspectRatio: "16/7", maxHeight: isMobile ? 160 : 240 }}>
                {a.videoUrl.includes("youtube") || a.videoUrl.includes("youtu.be")
                  ? <iframe src={toYTEmbed(a.videoUrl)} style={{ width: "100%", height: "100%", border: "none" }} allowFullScreen title={a.title} />
                  : <video src={clVid(a.videoUrl)} style={{ width: "100%", height: "100%", objectFit: "cover" }} autoPlay muted loop playsInline />
                }
              </div>

          /* TikTok embed — sirf video, description/hashtags nahi */
          : a.type === "tiktok" && a.tiktokUrl
            ? (() => {
                // Support karta hai: full URL, vm.tiktok.com short URL, mobile share URL
                let videoId = null;
                const raw = a.tiktokUrl.trim();
                // Full URL: tiktok.com/@user/video/12345
                const fullMatch = raw.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/);
                if (fullMatch) videoId = fullMatch[1];
                // vm.tiktok.com short URL ya koi aur format — embed directly
                const isShortUrl = !videoId && (raw.includes("vm.tiktok.com") || raw.includes("vt.tiktok.com") || raw.includes("m.tiktok.com"));
                return videoId
                  ? <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: D.shadowM, background: "#010101", display: "flex", justifyContent: "center", minHeight: isMobile ? 400 : 500 }}>
                      <iframe
                        src={`https://www.tiktok.com/embed/v2/${videoId}?lang=en&music_info=0&description=0&hashtags=0`}
                        style={{ width: "100%", maxWidth: 340, border: "none", minHeight: isMobile ? 400 : 500 }}
                        allowFullScreen allow="encrypted-media" title={a.title}
                      />
                    </div>
                  : isShortUrl
                  ? <div style={{ padding: 16, background: "#010101", color: "#fff", borderRadius: 12, fontSize: 13, textAlign: "center" }}>
                      Short TikTok share URLs cannot be embedded directly.<br/>
                      <span style={{ color: "#aaa", fontSize: 11, marginTop: 6, display: "block" }}>
                        TikTok app → open the video → ⋯ More → Copy Link → paste a URL that contains <b>@username/video/</b>
                      </span>
                    </div>
                  : <div style={{ padding: 16, background: "#010101", color: "#fff", borderRadius: 12, fontSize: 13, textAlign: "center" }}>Invalid TikTok URL — paste a URL in the @username/video/ID format</div>;
              })()

          /* Facebook Post/Page embed */
          : a.type === "facebook-post" && a.facebookUrl
            ? (() => {
                const raw = a.facebookUrl.trim();
                // Story URLs embed nahi hoti
                const isStory = /facebook\.com\/stories\//.test(raw) || /facebook\.com\/reel\//.test(raw);
                if (isStory) return (
                  <div style={{ padding: 16, background: "#1877f2", color: "#fff", borderRadius: 12, fontSize: 13, textAlign: "center" }}>
                    Facebook Stories and Reels cannot be embedded.<br/>
                    <span style={{ color: "#ddd", fontSize: 11, marginTop: 6, display: "block" }}>
                      Paste the URL of a <b>Post</b>. Open the post → Share → Copy Link → paste that URL
                    </span>
                  </div>
                );
                return (
                  <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: D.shadowM, background: "#fff", height: parseInt(a.iframeHeight) || 500 }}>
                    <iframe
                      src={`https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(raw)}&show_text=true&width=500`}
                      style={{ width: "100%", height: "100%", border: "none", overflow: "hidden" }}
                      scrolling="no" allowFullScreen allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      title={a.title}
                    />
                  </div>
                );
              })()

          /* Instagram Post embed */
          : a.type === "instagram" && a.instagramUrl
            ? (() => {
                const raw = a.instagramUrl.trim();
                // ?igsh= ya baaki query params hata do, trailing slash bhi
                const cleanUrl = raw.replace(/\?.*/, "").replace(/\/$/, "");
                // Story URLs embed nahi hoti
                const isStory = /instagram\.com\/stories\//.test(cleanUrl);
                // Reel ya Post — dono embed hoti hain
                const isEmbeddable = /instagram\.com\/(p|reel|tv)\//.test(cleanUrl);
                if (isStory) return (
                  <div style={{ padding: 16, background: "#833ab4", color: "#fff", borderRadius: 12, fontSize: 13, textAlign: "center" }}>
                    Instagram Stories cannot be embedded.<br/>
                    <span style={{ color: "#eee", fontSize: 11, marginTop: 6, display: "block" }}>
                      Paste the URL of a <b>Post or Reel</b> — the URL contains <b>/p/</b> or <b>/reel/</b>
                    </span>
                  </div>
                );
                return (
                  <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: D.shadowM, background: "#fff", display: "flex", justifyContent: "center" }}>
                    <iframe
                      src={`${cleanUrl}/embed/`}
                      style={{ width: "100%", maxWidth: 400, minHeight: 480, border: "none" }}
                      scrolling="no" allowFullScreen title={a.title}
                    />
                  </div>
                );
              })()

          /* Marquee / scrolling text */
          : a.type === "marquee" && a.marqueeText
            ? <div style={{ background: a.marqueeBg || "#fff7ed", borderRadius: 10, padding: "10px 0", overflow: "hidden", border: `1px solid ${(a.marqueeColor || "#111111")}33`, boxShadow: D.shadowM }}>
                <marquee
                  scrollamount={a.marqueeSpeed === "fast" ? 8 : a.marqueeSpeed === "slow" ? 2 : 5}
                  style={{ fontWeight: 800, fontSize: isMobile ? 13 : 15, color: a.marqueeColor || "#111111", letterSpacing: 0.3, padding: "2px 0" }}
                >
                  {a.marqueeText}
                </marquee>
              </div>

          /* Iframe / embed */
          : a.type === "iframe" && a.iframeUrl
            ? <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: D.shadowM, height: parseInt(a.iframeHeight) || 200 }}>
                <iframe src={a.iframeUrl} style={{ width: "100%", height: "100%", border: "none" }} title={a.title} sandbox="allow-scripts allow-same-origin allow-popups" />
              </div>

          /* HTML / script ad code */
          : a.type === "code" && a.adCode
            ? <div style={{ borderRadius: 12, overflow: "hidden", textAlign: "center", background: D.bgAlt, border: `1px solid ${D.border}`, padding: "4px 0" }}
                dangerouslySetInnerHTML={{ __html: a.adCode }}
              />

          : null}
        </div>
      ))}
      </div>
      {/* Slider dots — ek hi jagah par 2+ ads hon to side mein slide hote hain */}
      {slider && (
        <div style={{ display: "flex", justifyContent: "center", gap: 5, marginTop: 4 }}>
          {displayAds.map((a, i) => (
            <button key={a._id} aria-label={`Ad ${i + 1}`} onClick={() => { const el = sliderRef.current; if (!el || !el.children[i]) return; el.scrollTo({ left: el.children[i].offsetLeft - el.children[0].offsetLeft, behavior: "smooth" }); }}
              style={{ width: i === slideIdx ? 18 : 7, height: 7, borderRadius: 4, background: i === slideIdx ? D.dark : D.border, border: "none", cursor: "pointer", transition: "all .25s", padding: 0 }} />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Click-trigger ad popup ("View a short ad") ─────────────────
// N clicks ke baad popup aata hai. Do option hain — ek tap karte hi dusra band ho jata hai.
function ClickAdGate({ page }) {
  const D = useD();
  const { ads } = useApp();
  const [ad, setAd] = useState(null);
  const [phase, setPhase] = useState("ask"); // ask | view
  const [choice, setChoice] = useState(null); // "view" | "later"
  const [left, setLeft] = useState(0);
  const [total, setTotal] = useState(5);
  const adsRef = useRef(ads); adsRef.current = ads;
  const busy = useRef(false); busy.current = !!ad;
  const rd = (k) => { try { return parseInt(sessionStorage.getItem(k) || "0") || 0; } catch { return 0; } };
  const wr = (k, v) => { try { sessionStorage.setItem(k, String(v)); } catch {} };

  useEffect(() => {
    if (page === "admin" || page === "admin-login") return;
    const onClick = (e) => {
      if (busy.current || (e.target && e.target.closest && e.target.closest("[data-adgate]"))) return;
      const clicks = rd("bl5_gateClicks") + 1; wr("bl5_gateClicks", clicks);
      const now = new Date();
      const hit = (adsRef.current || []).filter(a => a.active && a.clickTrigger).sort((a, b) => (a.displayOrder || 1) - (b.displayOrder || 1)).find(a => {
        if (a.saleActive) { if (a.saleStart && new Date(a.saleStart) > now) return false; if (a.saleEnd && new Date(a.saleEnd) < now) return false; }
        if (a.maxShowCount > 0 && rd("bl5_gshown_" + a._id) >= a.maxShowCount) return false;
        return clicks - rd("bl5_glast_" + a._id) >= (a.clickTriggerCount || 3);
      });
      if (hit) {
        wr("bl5_glast_" + hit._id, clicks); wr("bl5_gshown_" + hit._id, rd("bl5_gshown_" + hit._id) + 1);
        const secs = hit.showForSeconds > 0 ? hit.showForSeconds : 5;
        setTotal(secs); setLeft(secs); setChoice(null); setPhase("ask"); setAd(hit);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [page]);

  useEffect(() => {
    if (!ad || phase !== "view" || left <= 0) return;
    const t = setTimeout(() => setLeft(l => l - 1), 1000);
    return () => clearTimeout(t);
  }, [ad, phase, left]);

  if (!ad) return null;
  const close = () => { setAd(null); setPhase("ask"); setChoice(null); };
  const pick = (c) => { if (choice) return; setChoice(c); if (c === "later") setTimeout(close, 250); else setTimeout(() => setPhase("view"), 250); };
  const yt = ad.videoUrl && ad.videoUrl.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  const media = (() => {
    const box = { maxWidth: "100%", maxHeight: "62vh", borderRadius: 16, display: "block", margin: "0 auto", objectFit: "contain" };
    if ((ad.type === "image-upload" || ad.type === "image") && ad.imageUrl) return <img src={ad.imageUrl} alt={ad.title || "Ad"} style={box} />;
    if (ad.type === "video-upload" && ad.videoData) return <video src={clVid(ad.videoData)} autoPlay muted loop playsInline controls style={{ ...box, background: "#000" }} />;
    if (ad.type === "video" && ad.videoUrl) return yt ? <iframe src={`https://www.youtube.com/embed/${yt[1]}?autoplay=1&mute=1`} allow="autoplay; encrypted-media" allowFullScreen title={ad.title || "Ad"} style={{ width: "100%", height: "42vh", border: "none", borderRadius: 16 }} /> : <video src={clVid(ad.videoUrl)} autoPlay muted loop playsInline controls style={{ ...box, background: "#000" }} />;
    if (ad.type === "marquee" && ad.marqueeText) return <div style={{ background: ad.marqueeBg || "#fff7ed", color: ad.marqueeColor || "#111", borderRadius: 16, padding: "36px 20px", fontWeight: 800, fontSize: 22, textAlign: "center", lineHeight: 1.4 }}>{ad.marqueeText}</div>;
    if (ad.type === "iframe" && ad.iframeUrl) return <iframe src={ad.iframeUrl} title={ad.title || "Ad"} sandbox="allow-scripts allow-same-origin allow-popups" style={{ width: "100%", height: "55vh", border: "none", borderRadius: 16 }} />;
    if (ad.type === "code" && ad.adCode) return <div dangerouslySetInnerHTML={{ __html: ad.adCode }} />;
    return <div style={{ padding: "40px 20px", textAlign: "center", fontWeight: 800, fontSize: 22, color: D.dark }}>{ad.title || "Sponsored"}</div>;
  })();
  const optStyle = (me) => ({ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "14px 16px", background: D.white, border: `1.5px solid ${choice === me ? D.dark : D.border}`, borderRadius: 12, cursor: choice ? "default" : "pointer", fontFamily: "inherit", textAlign: "left", opacity: choice && choice !== me ? .4 : 1, transition: "opacity .2s, border-color .2s" });

  if (phase === "ask") return (
    <div data-adgate="1" style={{ position: "fixed", inset: 0, zIndex: 99990, background: "rgba(0,0,0,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 340, background: D.white, borderRadius: 18, padding: "26px 20px 20px", textAlign: "center", boxShadow: "0 12px 40px rgba(0,0,0,.35)" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}><BuylineLogo compact /></div>
        <div style={{ fontWeight: 800, fontSize: 20, color: D.dark, marginBottom: 8 }}>Special offer for you</div>
        <div style={{ fontSize: 14, color: D.muted, lineHeight: 1.5, marginBottom: 18 }}>Take a quick look at this sponsored ad to continue shopping</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button type="button" disabled={!!choice} onClick={() => pick("view")} style={optStyle("view")}>
            <span><span style={{ display: "block", fontWeight: 700, fontSize: 15, color: D.dark }}>View a short ad</span><span style={{ display: "block", fontSize: 12, color: D.muted, marginTop: 2 }}>Takes only a few seconds</span></span>
            <svg width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1a56db"/><polygon points="10 7.5 17 12 10 16.5" fill="#fff"/></svg>
          </button>
          <button type="button" disabled={!!choice} onClick={() => pick("later")} style={optStyle("later")}>
            <span style={{ fontWeight: 700, fontSize: 15, color: D.dark }}>Maybe later</span>
          </button>
        </div>
      </div>
    </div>
  );
  return (
    <div data-adgate="1" style={{ position: "fixed", inset: 0, zIndex: 99995, background: "#fff", display: "flex", flexDirection: "column" }}>
      <div style={{ height: 4, background: "#eee" }}><div style={{ height: "100%", width: `${Math.min(100, ((total - left) / total) * 100)}%`, background: "#f5b800", transition: "width 1s linear" }} /></div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", fontSize: 12, color: D.muted, fontWeight: 700 }}>
        <span>Sponsored</span>
        {left > 0 ? <span>Ad ends in {left}s</span> : <button type="button" onClick={close} style={{ background: D.dark, color: "#fff", border: "none", borderRadius: 20, padding: "6px 14px", fontWeight: 800, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Close ✕</button>}
      </div>
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", justifyContent: "center", padding: "10px 16px" }}>{media}</div>
      {ad.link && <div style={{ padding: "12px 16px 22px" }}><button type="button" onClick={() => window.open(ad.link, "_blank")} style={{ width: "100%", padding: "14px", background: "#0f7b4a", color: "#fff", border: "none", borderRadius: 30, fontWeight: 800, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}>Open</button></div>}
    </div>
  );
}


// ── Category Bar ──────────────────────────────────────────────
function CatBar({ active, onSelect, cats }) {
  const D = useD();
  return (
    <div style={{ background: D.white, borderBottom: `1px solid ${D.border}`, overflowX: "auto", scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
      <div style={{ display: "flex", gap: 24, padding: "0", whiteSpace: "nowrap", minWidth: "max-content" }}>
        {["All", ...cats].map(c => {
          const v = c === "All" ? "all" : c;
          const isA = active === v;
          return (
            <button key={c} onClick={() => onSelect(v)} style={{ background: "none", color: isA ? D.dark : D.muted, border: "none", borderBottom: `2px solid ${isA ? D.dark : "transparent"}`, padding: "12px 0", cursor: "pointer", fontWeight: isA ? 700 : 500, fontSize: 15, whiteSpace: "nowrap", transition: "all .15s", fontFamily: "inherit", WebkitTapHighlightColor: "transparent" }}>
              {c}
            </button>
          );
        })}
      </div>
    </div>
  );
}


// ── Share Bottom Sheet ────────────────────────────────────────
function ShareBottomSheet({ open, onClose, onPlatform }) {
  const D = useD();
  if (!open) return null;
  const platforms = [
    { id: "whatsapp",  label: "WhatsApp",  color: "#25d366", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.524 3.655 1.435 5.168L2 22l4.975-1.304A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.522 2 12 2h-.001z"/></svg> },
    { id: "facebook",  label: "Facebook",  color: "#1877f2", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
    { id: "twitter",   label: "X (Twitter)",color: "#000",   icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
    { id: "instagram", label: "Instagram", color: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg> },
    { id: "copy",      label: "Link Copy",  color: "#6366f1", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> },
  ];
  return (
    <>
      <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:10000, backdropFilter:"blur(2px)" }} />
      <div style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:10001, background: D.white, borderRadius:"20px 20px 0 0", padding:"18px 20px 32px", boxShadow:"0 -8px 40px rgba(0,0,0,.18)" }}>
        <div style={{ width:40, height:4, background:D.border, borderRadius:4, margin:"0 auto 18px" }} />
        <div style={{ fontWeight:800, fontSize:15, color:D.dark, marginBottom:16, textAlign:"center" }}>Share</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(5, minmax(0,1fr))", gap:10 }}>
          {platforms.map(pl => (
            <button key={pl.id} onClick={() => onPlatform(pl.id)}
              style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:7, background:"none", border:"none", cursor:"pointer", padding:"6px 2px", WebkitTapHighlightColor:"transparent", minWidth:0 }}>
              <div style={{ width:"clamp(36px, 11vw, 48px)", height:"clamp(36px, 11vw, 48px)", borderRadius:14, background:pl.color, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 2px 10px rgba(0,0,0,.15)" }}>
                {pl.icon}
              </div>
              <span style={{ fontSize:10, fontWeight:700, color:D.muted, textAlign:"center", lineHeight:1.3 }}>{pl.label}</span>
            </button>
          ))}
        </div>
        <button onClick={onClose} style={{ marginTop:18, width:"100%", padding:"12px", background:D.bgAlt, border:`1px solid ${D.border}`, borderRadius:10, fontWeight:700, fontSize:13, color:D.muted, cursor:"pointer", fontFamily:"inherit" }}>Cancel</button>
      </div>
    </>
  );
}

// ── Share with image helper ───────────────────────────────────
async function shareWithImage({ title, text, url, imageUrl }) {
  if (navigator.share) {
    if (imageUrl && navigator.canShare) {
      try {
        const res = await fetch(imageUrl);
        const blob = await res.blob();
        const ext = blob.type.includes("png") ? "png" : "jpg";
        const file = new File([blob], `product.${ext}`, { type: blob.type });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ title, text, url, files: [file] });
          return;
        }
      } catch(e) {}
    }
    try { await navigator.share({ title, text, url }); } catch(e) {}
  } else {
    navigator.clipboard?.writeText(url).then(() => alert("Link copied!")).catch(() => alert(url));
  }
}

// ── Product Compare Modal ─────────────────────────────────────
function CompareModal({ products: cmpProds, onClose, reviews, onView, onOrder }) {
  const D = useD();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  if (!cmpProds || cmpProds.length < 2) return null;
  const [a, b] = cmpProds;
  const avgA = (() => { const pr = reviews.filter(r => r.productId === a._id); return pr.length ? (pr.reduce((s,r)=>s+r.rating,0)/pr.length).toFixed(1) : "—"; })();
  const avgB = (() => { const pr = reviews.filter(r => r.productId === b._id); return pr.length ? (pr.reduce((s,r)=>s+r.rating,0)/pr.length).toFixed(1) : "—"; })();
  const dispA = a.salePrice && a.salePrice < a.price ? a.salePrice : a.price;
  const dispB = b.salePrice && b.salePrice < b.price ? b.salePrice : b.price;
  const rows = [
    { label:"Price", vA: `PKR ${(dispA || 0).toLocaleString()}`, vB: `PKR ${(dispB || 0).toLocaleString()}`, highlight: dispA < dispB ? "a" : dispA > dispB ? "b" : null },
    { label:"Original Price", vA: a.price ? `PKR ${(a.price || 0).toLocaleString()}` : "—", vB: b.price ? `PKR ${(b.price || 0).toLocaleString()}` : "—" },
    { label:"Sale Price", vA: a.salePrice ? `PKR ${(a.salePrice || 0).toLocaleString()}` : "No Sale", vB: b.salePrice ? `PKR ${(b.salePrice || 0).toLocaleString()}` : "No Sale" },
    { label:"Category", vA: a.category || "—", vB: b.category || "—" },
    { label:"Stock", vA: a.quantity > 0 ? `${a.quantity} units` : "Sold Out", vB: b.quantity > 0 ? `${b.quantity} units` : "Sold Out", highlight: a.quantity > b.quantity ? "a" : a.quantity < b.quantity ? "b" : null },
    { label:"Rating", vA: avgA !== "—" ? `★ ${avgA}` : "No reviews", vB: avgB !== "—" ? `★ ${avgB}` : "No reviews", highlight: parseFloat(avgA) > parseFloat(avgB) ? "a" : parseFloat(avgA) < parseFloat(avgB) ? "b" : null },
    { label:"Sizes", vA: a.sizes || "N/A", vB: b.sizes || "N/A" },
    { label:"Colors", vA: a.colors || "N/A", vB: b.colors || "N/A" },
    { label:"Delivery", vA: a.productDeliveryType === "free" ? "Free" : a.productDeliveryType === "custom" ? `PKR ${a.productDeliveryCharge || 0}` : "Store Setting", vB: b.productDeliveryType === "free" ? "Free" : b.productDeliveryType === "custom" ? `PKR ${b.productDeliveryCharge || 0}` : "Store Setting" },
    { label:"Product Code", vA: a.productCode || "—", vB: b.productCode || "—" },
  ];
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.7)", zIndex:2000, display:"flex", alignItems:isMobile?"flex-end":"center", justifyContent:"center", padding:isMobile?0:16, backdropFilter:"blur(6px)" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:D.white, borderRadius:isMobile?"20px 20px 0 0":18, width:"100%", maxWidth:700, maxHeight:isMobile?"92vh":"90vh", overflowY:"auto", boxShadow:D.shadowL }}>
        {isMobile && <div style={{ width:40, height:4, background:D.border, borderRadius:2, margin:"12px auto 0" }} />}
        <div style={{ padding:"18px 20px 0", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <h3 style={{ margin:0, fontSize:16, fontWeight:900, color:D.dark }}>Product Compare</h3>
          <button onClick={onClose} style={{ background:D.bgAlt, border:"none", width:32, height:32, borderRadius:8, cursor:"pointer", color:D.muted, fontSize:18, fontWeight:700 }}>×</button>
        </div>
        {/* Product headers */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, padding:"16px 20px 0" }}>
          {[a,b].map((pr,idx) => {
            const disp = pr.salePrice && pr.salePrice < pr.price ? pr.salePrice : pr.price;
            const disc = pr.salePrice && pr.salePrice < pr.price ? Math.round((1-pr.salePrice/pr.price)*100) : 0;
            return (
              <div key={pr._id} style={{ background:D.bgAlt, borderRadius:12, padding:12, border:`1.5px solid ${idx===0?"#3b82f6":"#10b981"}`, textAlign:"center" }}>
                <div style={{ position:"relative", marginBottom:8 }}>
                  <img src={pr.image} alt={pr.name} style={{ width:"100%", height:120, objectFit:"cover", borderRadius:9 }} onError={e=>e.target.src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80"} />
                  {disc > 0 && <div style={{ position:"absolute", top:6, right:6, background:"#ef4444", color:"#fff", fontSize:9, fontWeight:900, padding:"2px 7px", borderRadius:10 }}>{disc}% OFF</div>}
                </div>
                <div style={{ fontSize:12, fontWeight:800, color:D.dark, marginBottom:4, lineHeight:1.3 }}>{pr.name}</div>
                <div style={{ fontSize:15, fontWeight:900, background:D.goldShine, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:8 }}>PKR {(disp || 0).toLocaleString()}</div>
                <div style={{ display:"flex", gap:6 }}>
                  <button onClick={()=>{onClose();onView(pr);}} style={{ flex:1, padding:"7px 4px", background:D.white, border:`1px solid ${D.border}`, borderRadius:8, fontWeight:700, fontSize:11, cursor:"pointer", color:D.muted, fontFamily:"inherit" }}>Details</button>
                  {pr.quantity > 0 && <button onClick={()=>{onClose();onOrder(pr);}} style={{ flex:1, padding:"7px 4px", background:D.goldShine, border:"none", borderRadius:8, fontWeight:700, fontSize:11, cursor:"pointer", color:"#fff", fontFamily:"inherit" }}>Order</button>}
                </div>
              </div>
            );
          })}
        </div>
        {/* Comparison table */}
        <div style={{ padding:"14px 20px 24px" }}>
          <div style={{ borderRadius:12, overflow:"hidden", border:`1px solid ${D.border}` }}>
            {rows.map((row, i) => (
              <div key={row.label} style={{ display:"grid", gridTemplateColumns: isMobile ? "76px 1fr 1fr" : "120px 1fr 1fr", background:i%2===0?D.bgAlt:D.white }}>
                <div style={{ padding:"10px 12px", fontWeight:700, fontSize:11, color:D.muted, borderRight:`1px solid ${D.border}`, display:"flex", alignItems:"center" }}>{row.label}</div>
                <div style={{ padding:"10px 12px", fontSize:12, fontWeight:row.highlight==="a"?800:600, color:row.highlight==="a"?D.green:D.text, borderRight:`1px solid ${D.border}`, display:"flex", alignItems:"center", background:row.highlight==="a"?"#f0fdf4":undefined }}>{row.vA}{row.highlight==="a" && <span style={{ marginLeft:4, fontSize:9, background:"#22c55e", color:"#fff", padding:"1px 5px", borderRadius:10, fontWeight:900 }}>BETTER</span>}</div>
                <div style={{ padding:"10px 12px", fontSize:12, fontWeight:row.highlight==="b"?800:600, color:row.highlight==="b"?D.green:D.text, display:"flex", alignItems:"center", background:row.highlight==="b"?"#f0fdf4":undefined }}>{row.vB}{row.highlight==="b" && <span style={{ marginLeft:4, fontSize:9, background:"#22c55e", color:"#fff", padding:"1px 5px", borderRadius:10, fontWeight:900 }}>BETTER</span>}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Product Card ──────────────────────────────────────────────
function PCard({ p, onView, onOrder, onMsg, onCompare }) {
  const D = useD();
  const { reviews, wishlist, toggleWL, addToCart, cart, updateCartQty, removeFromCart } = useApp();
  const bp = useBreakpoint();
  const pr = reviews.filter(r => r.productId === p._id);
  const avg = pr.length ? pr.reduce((s, r) => s + r.rating, 0) / pr.length : 0;
  const [hov, sH] = useState(false);
  const sold = p.quantity === 0;
  const liked = wishlist.includes(p._id);
  const isNew = (Date.now() - new Date(p.createdAt)) < 30 * 24 * 60 * 60 * 1000;
  const isMobile = bp === "mobile";
  const hasSale = p.salePrice && p.salePrice < p.price;
  const displayPrice = hasSale ? p.salePrice : p.price;
  const discPct = hasSale ? Math.round((1 - p.salePrice / p.price) * 100) : 0;

  // Cart state for this product
  const cartItem = cart.find(i => i._id === p._id);
  const inCart = !!cartItem;
  const [shareOpen, setShareOpen] = useState(false);

  const buildShareText = () => {
    const base = (() => { const saved = localStorage.getItem("bl5_shareUrl"); if (saved && saved.startsWith("http")) return saved.replace(/\/+$/, ""); return (window.location.origin + window.location.pathname).replace(/\/+$/, ""); })();
    const productUrl = `${base}?product=${p._id}`;
    const discLine = (p.salePrice && p.salePrice < p.price)
      ? ` _(Was: PKR ${(p.price || 0).toLocaleString()} — ${discPct}% OFF!)_`
      : "";
    return {
      url: productUrl,
      text:
        `*${p.name}*\n` +
        (p.productCode ? `Code: ${p.productCode}\n` : "") +
        `Price: PKR ${(displayPrice || 0).toLocaleString()}${discLine}\n` +
        (p.category ? `Category: ${p.category}\n` : "") +
        (p.description ? `\n${p.description.slice(0, 180)}${p.description.length > 180 ? "…" : ""}\n` : "") +
        `\nProduct Link: ${productUrl}\n\nMore products: ${base}`
    };
  };

  const shareProduct = async (e) => {
    e.stopPropagation();
    const { url, text } = buildShareText();
    const imageUrl = p.images?.[0] || prodImg(p) || null;
    await shareWithImage({ title: p.name, text, url, imageUrl });
  };

  const doShare = (platform) => {
    const { url, text } = buildShareText();
    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`, "_blank");
    } else if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
    } else if (platform === "instagram") {
      navigator.clipboard?.writeText(text).then(() => {
        alert("Text copied! Open Instagram and paste it");
        window.open("https://www.instagram.com/", "_blank");
      }).catch(() => {});
    } else if (platform === "copy") {
      navigator.clipboard?.writeText(text).then(() => alert("Product details and link copied!")).catch(() => alert(text));
    }
    setShareOpen(false);
  };

  const tag = sold ? "Sold Out" : p.bestSeller ? "Best Seller" : isNew ? "Just In" : hasSale ? "Sale" : "";
  const circBtn = { position: "absolute", right: 8, background: "#fff", border: "none", borderRadius: "50%", width: 34, height: 34, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2, WebkitTapHighlightColor: "transparent" };
  const pillBtn = { flex: 1, padding: "10px 6px", borderRadius: 30, fontWeight: 500, fontSize: 13, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, WebkitTapHighlightColor: "transparent", whiteSpace: "nowrap" };
  let prevPrice = null;
  try {
    const key = `bl5_ph_${p._id}`;
    const hist = JSON.parse(localStorage.getItem(key) || "[]");
    const lastEntry = hist[hist.length - 1];
    if (!lastEntry || lastEntry.p !== displayPrice) localStorage.setItem(key, JSON.stringify([...hist, { p: displayPrice, t: Date.now() }].slice(-10)));
    prevPrice = hist.length >= 2 ? hist[hist.length - 2]?.p : null;
  } catch {}
  const priceDrop = prevPrice && prevPrice > displayPrice;

  return (
    <div style={{ display: "flex", flexDirection: "column", minWidth: 0, width: "100%", background: "transparent" }}>
      <div className="bl-shimmer" onClick={() => onView(p)} style={{ aspectRatio: "1 / 1", overflow: "hidden", cursor: "pointer", position: "relative", background: "#f5f5f5" }}>
        <img src={prodImg(p)} alt={p.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", filter: sold ? "grayscale(60%) opacity(.75)" : "none", position: "relative" }} onError={e => e.target.src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=85"} />
        <button onClick={e => { e.stopPropagation(); toggleWL(p._id); }} aria-label="Favourite" style={{ ...circBtn, top: 8 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill={liked ? "#111" : "none"} stroke="#111" strokeWidth="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <button onClick={shareProduct} aria-label="Share" style={{ ...circBtn, top: 48 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
        </button>
        {hasSale && !sold && <div style={{ position: "absolute", bottom: 8, left: 8, background: "#fff", color: "#111", fontSize: 12, fontWeight: 500, padding: "4px 10px", borderRadius: 30 }}>{discPct}% off</div>}
        {inCart && !sold && <div style={{ position: "absolute", bottom: 8, right: 8, background: "#111", color: "#fff", fontSize: 12, fontWeight: 500, padding: "4px 10px", borderRadius: 30 }}>In Cart: {cartItem.qty}</div>}
      </div>
      <div style={{ padding: "12px 2px 0", display: "flex", flexDirection: "column", gap: 2, cursor: "pointer" }} onClick={() => onView(p)}>
        {tag && <div style={{ fontSize: 14, fontWeight: 500, color: sold ? D.red : "#9e3500" }}>{tag}</div>}
        <h3 style={{ margin: 0, fontSize: isMobile ? 15 : 16, fontWeight: 500, color: D.dark, lineHeight: 1.3 }}>{p.name}</h3>
        <div style={{ fontSize: isMobile ? 14 : 15, color: D.muted, lineHeight: 1.35 }}>{p.category}{p.productCode ? ` · ${p.productCode}` : ""}</div>
        {pr.length > 0 && <div style={{ fontSize: 13, color: D.muted }}>★ {avg.toFixed(1)} ({pr.length})</div>}
        {p.quantity > 0 && p.quantity <= 5 && <div style={{ fontSize: 13, color: D.red }}>Only {p.quantity} left</div>}
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
          <span style={{ fontSize: isMobile ? 15 : 16, fontWeight: 500, color: D.dark }}>PKR {(displayPrice || 0).toLocaleString()}</span>
          {hasSale && <span style={{ fontSize: 14, color: D.subtle, textDecoration: "line-through" }}>PKR {(p.price || 0).toLocaleString()}</span>}
          {hasSale && <span style={{ fontSize: 14, color: D.green }}>{discPct}% off</span>}
          {priceDrop && <span style={{ fontSize: 12, color: D.green }}>▼ Price drop</span>}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        {sold ? (
          <button onClick={() => {
            try {
              const alerts = JSON.parse(localStorage.getItem("bl5_alerts") || "[]");
              if (!alerts.includes(p._id)) {
                localStorage.setItem("bl5_alerts", JSON.stringify([...alerts, p._id]));
                alert("Alert set! We'll let you know when it's back in stock.");
              } else {
                alert("You already have an alert set for this product.");
              }
            } catch {}
          }} style={{ ...pillBtn, background: D.white, border: `1px solid ${D.borderD}`, color: D.dark }}>
            Notify Me
          </button>
        ) : (
          <>
            {inCart ? (
              <div onClick={e => e.stopPropagation()} style={{ ...pillBtn, padding: 0, cursor: "default", background: D.white, border: `1px solid ${D.borderD}`, color: D.dark, justifyContent: "space-between", overflow: "hidden" }}>
                <button onClick={() => { if (cartItem.qty <= 1) removeFromCart(p._id); else updateCartQty(p._id, cartItem.qty - 1); }}
                  style={{ width: 36, height: 38, background: "none", border: "none", cursor: "pointer", fontSize: 18, color: D.dark, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "inherit" }}>
                  {cartItem.qty === 1 ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                  ) : "−"}
                </button>
                <span style={{ fontWeight: 500, fontSize: 14 }}>{cartItem.qty}</span>
                <button onClick={() => { if (cartItem.qty < p.quantity) updateCartQty(p._id, cartItem.qty + 1); }} disabled={cartItem.qty >= p.quantity}
                  style={{ width: 36, height: 38, background: "none", border: "none", cursor: cartItem.qty >= p.quantity ? "not-allowed" : "pointer", fontSize: 18, color: cartItem.qty >= p.quantity ? D.subtle : D.dark, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "inherit" }}>+</button>
              </div>
            ) : (
              <button onClick={e => { e.stopPropagation(); addToCart(p); }} style={{ ...pillBtn, background: D.white, border: `1px solid ${D.borderD}`, color: D.dark }}>Add to Cart</button>
            )}
            <button onClick={e => { e.stopPropagation(); onOrder(p); }} style={{ ...pillBtn, background: D.rose, border: "1px solid " + D.rose, color: D.white }}>Order Now</button>
          </>
        )}
      </div>
      <div style={{ display: "flex", gap: isMobile ? 10 : 16, marginTop: 10, padding: "0 2px", flexWrap: "wrap" }}>
        <button onClick={e => { e.stopPropagation(); onView(p); }} style={{ background: "none", border: "none", padding: 0, fontSize: 13, color: D.muted, textDecoration: "underline", cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>Details</button>
        <button onClick={e => { e.stopPropagation(); onMsg && onMsg(p); }} style={{ background: "none", border: "none", padding: 0, fontSize: 13, color: D.muted, textDecoration: "underline", cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>Message</button>
        {onCompare && <button onClick={e => { e.stopPropagation(); onCompare(p); }} style={{ background: "none", border: "none", padding: 0, fontSize: 13, color: D.muted, textDecoration: "underline", cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>Compare</button>}
      </div>
    </div>
  );
}

// ── Product Details (description hamesha bullet points mein, paragraph nahi) ──
function parseProductDesc(text) {
  const raw = String(text || "").replace(/\r/g, "").trim();
  if (!raw) return [];
  let parts;
  if ((raw.match(/[•●▪■◆]/g) || []).length >= 1) parts = raw.split(/[•●▪■◆]/);
  else if (raw.includes("\n")) parts = raw.split(/\n+/);
  else parts = raw.split(/(?<=[.!?۔])\s+/); // ek paragraph ho to jumlon mein tod do
  return parts.map(x => x.replace(/^[\s\-–*✓✔]+/, "").replace(/\s+/g, " ").trim()).filter(Boolean);
}

function ProductDetails({ text }) {
  const D = useD();
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const items = parseProductDesc(text);
  if (!items.length) return null;
  const copy = () => {
    const t = items.map(x => "• " + x).join("\n");
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done).catch(() => alert(t));
    else alert(t);
  };
  return (
    <div style={{ borderTop: `1px solid ${D.border}`, paddingTop: 14, marginBottom: 20 }}>
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open}
        style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", padding: "6px 0", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={D.dark} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>
        <span style={{ flex: 1, fontWeight: 800, fontSize: 15, color: D.dark }}>Product Details</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      {open && (
        <div style={{ marginTop: 10 }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
            {items.map((t, i) => (
              <li key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 14, color: D.text, lineHeight: 1.6 }}>
                <span style={{ flexShrink: 0, color: D.dark, lineHeight: 1.6 }}>•</span>
                <span style={{ minWidth: 0, wordBreak: "break-word" }}>{t}</span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={copy}
            style={{ width: "100%", marginTop: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px", background: D.white, border: `1.5px solid ${D.dark}`, borderRadius: 12, fontWeight: 700, fontSize: 14, color: D.dark, cursor: "pointer", fontFamily: "inherit" }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            {copied ? "Copied!" : "Copy Details"}
          </button>
        </div>
      )}
    </div>
  );
}

// ── Product Detail Modal ──────────────────────────────────────
function ProductDetail({ p, onClose, onOrder, onMsg }) {
  const D = useD();
  const { reviews, addReview, deleteReview, updateReview, addToCart, active, notifyList, addNotifyMe, removeNotifyMe } = useApp();
  const { list, add } = useToast();
  const { confirm, ConfirmModal } = useConfirm();
  const bp = useBreakpoint();
  const mySession = getSessionId();
  const pr = reviews.filter(r => r.productId === p._id);
  const avg = pr.length ? pr.reduce((s, r) => s + r.rating, 0) / pr.length : 0;
  const [rf, setRf] = useState({ userName: "", rating: 5, comment: "" });
  const [showR, setShowR] = useState(false);
  // Review media (photos + video) — Cloudinary par upload
  const [rvMedia, setRvMedia] = useState([]); // { id, type, preview, url, pct, status: "up"|"ok"|"err", name }
  const [viewer, setViewer] = useState(null); // { items, index }
  const [showAllRv, setShowAllRv] = useState(false);
  const rvBusy = rvMedia.some(m => m.status === "up");
  const rvFileRef = useRef(null);
  const addRvFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    let imgCount = rvMedia.filter(m => m.type === "image").length;
    let hasVid = rvMedia.some(m => m.type === "video");
    for (const file of files) {
      const vid = isVidFile(file), img = !vid && isImgFile(file);
      if (!vid && !img) { add(`"${file.name}" is not a photo or video`, "err"); continue; }
      if (file.size > 50 * 1024 * 1024) { add(`"${file.name}" is larger than 50MB`, "err"); continue; }
      if (img && imgCount >= 6) { add("Maximum 6 photos", "err"); continue; }
      if (vid && hasVid) { add("Only 1 video per review", "err"); continue; }
      if (img) imgCount++; else hasVid = true;
      const id = DB.id();
      let preview = "";
      try { preview = URL.createObjectURL(file); } catch {}
      setRvMedia(prev => [...prev, { id, type: vid ? "video" : "image", preview, url: "", pct: 0, status: "up", name: file.name }]);
      const setPct = pct => setRvMedia(prev => prev.map(m => m.id === id ? { ...m, pct } : m));
      (async () => {
        try {
          const body = vid ? file : await prepareReviewImage(file);
          const url = await uploadToCloudinary(body, vid ? "video" : "image", setPct);
          setRvMedia(prev => prev.map(m => m.id === id ? { ...m, url, pct: 100, status: "ok" } : m));
        } catch (err) {
          setRvMedia(prev => prev.map(m => m.id === id ? { ...m, status: "err" } : m));
          add("Upload failed: " + (err && err.message ? err.message : "please try again"), "err");
        }
      })();
    }
  };
  const removeRvMedia = id => setRvMedia(prev => prev.filter(m => m.id !== id));
  const [mainLoaded, setMainLoaded] = useState(false);
  const [editRvId, setEditRvId] = useState(null);
  const [editRvComment, setEditRvComment] = useState("");
  const [editRvRating, setEditRvRating] = useState(5);
  const [imgZoom, setImgZoom] = useState(false);
  const [selSize, setSelSize] = useState("");
  const [selColor, setSelColor] = useState("");
  const [sharePlatformModal, setSharePlatformModal] = useState(false);
  const [notifyContact, setNotifyContact] = useState(() => localStorage.getItem("bl5_userName") || "");
  const [showNotify, setShowNotify] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const myNotify = notifyList.find(x => x.productId === p._id && x.contact === notifyContact.trim());
  const isMobile = bp === "mobile";

  const sizeOptions = parseVariants(p.sizes);
  const colorOptions = parseVariants(p.colors);

  // Multi-image support: use images array if available, else fall back to single image
  // Fix: empty strings filter karo — sirf valid URLs/base64 rakho
  const galleryImages = (p.images || []).filter(u => u && u.trim());
  // Main image ko bhi shaamil karo agar gallery mein nahi hai
  const allImages = (() => {
    const mainImg = (p.image && p.image !== "__local__") ? p.image : null;
    if (galleryImages.length === 0) return mainImg ? [mainImg] : [];
    // Agar main image gallery mein pehle se nahi hai toh pehle add karo
    if (mainImg && !galleryImages.includes(mainImg)) return [mainImg, ...galleryImages];
    return galleryImages;
  })();
  const [activeImg, setActiveImg] = useState(0);
  const currentImg = allImages[activeImg] || p.image;
  const noPhoto = allImages.length === 0 && !!p.videoUrl; // sirf video wala product
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const handleTouchStart = e => { touchStartX.current = e.touches[0].clientX; touchStartY.current = e.touches[0].clientY; };
  const handleTouchEnd = e => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = Math.abs(e.changedTouches[0].clientY - touchStartY.current);
    if (Math.abs(dx) > 40 && dy < 60) {
      if (dx < 0) setActiveImg(i => Math.min(i + 1, allImages.length - 1));
      else setActiveImg(i => Math.max(i - 1, 0));
    }
    touchStartX.current = null; touchStartY.current = null;
  };

  // Related products (same category, different product)
  const related = active.filter(r => r.category === p.category && r._id !== p._id && r.quantity > 0).slice(0, 4);

  useEffect(() => {
    try {
      const rv = JSON.parse(localStorage.getItem("bl5_rv") || "[]");
      const updated = [p._id, ...rv.filter(id => id !== p._id)].slice(0, 8);
      localStorage.setItem("bl5_rv", JSON.stringify(updated));
    } catch {}
  }, [p._id]);

  const hasSaleD = p.salePrice && p.salePrice < p.price;
  const displayPriceD = hasSaleD ? p.salePrice : p.price;
  const discPctD = hasSaleD ? Math.round((1 - p.salePrice / p.price) * 100) : 0;

  const buildDetailShareText = () => {
    const base = (() => { const saved = localStorage.getItem("bl5_shareUrl"); if (saved && saved.startsWith("http")) return saved.replace(/\/+$/, ""); return (window.location.origin + window.location.pathname).replace(/\/+$/, ""); })();
    const productUrl = `${base}?product=${p._id}`;
    const discLine = hasSaleD ? ` _(Was: PKR ${(p.price || 0).toLocaleString()} — ${discPctD}% OFF!)_` : "";
    return {
      url: productUrl,
      text:
        `*${p.name}*\n` +
        (p.productCode ? `Code: ${p.productCode}\n` : "") +
        `Price: PKR ${(displayPriceD || 0).toLocaleString()}${discLine}\n` +
        (p.category ? `Category: ${p.category}\n` : "") +
        (p.description ? `\n${p.description.slice(0, 200)}${p.description.length > 200 ? "…" : ""}\n` : "") +
        `\nProduct Link: ${productUrl}\n\nMore products: ${base}`
    };
  };

  const shareOnWA = async () => {
    const { url, text } = buildDetailShareText();
    if (navigator.share) {
      try {
        await navigator.share({ title: p.name, text, url });
      } catch(err) {}
    } else {
      setSharePlatformModal(true);
    }
  };

  const doDetailShare = (platform) => {
    const { url, text } = buildDetailShareText();
    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`, "_blank");
    } else if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
    } else if (platform === "instagram") {
      navigator.clipboard?.writeText(text).then(() => {
        add("Text copied! Open Instagram and paste it", "ok");
        setTimeout(() => window.open("https://www.instagram.com/", "_blank"), 800);
      }).catch(() => {});
    } else if (platform === "copy") {
      navigator.clipboard?.writeText(text).then(() => add("Product details and link copied!", "ok")).catch(() => {});
    }
    setSharePlatformModal(false);
  };

  const submitReview = () => {
    if (!rf.userName.trim() || !rf.comment.trim()) return add("Please enter your name and review", "err");
    if (rvBusy) return add("Photo/video is uploading — please wait a moment", "warn");
    const okMedia = rvMedia.filter(m => m.status === "ok" && m.url);
    const images = okMedia.filter(m => m.type === "image").map(m => m.url);
    const video = (okMedia.find(m => m.type === "video") || {}).url || "";
    addReview({ ...rf, productId: p._id, ...(images.length ? { images } : {}), ...(video ? { video } : {}) });
    setRf({ userName: "", rating: 5, comment: "" }); setRvMedia([]); setShowR(false); add("Review submitted! Thank you");
  };

  return (
    <Modal open={true} close={onClose} title={p.name} mw={680}>
      <Toasts list={list} />
      <ConfirmModal />
      {/* Image Zoom Overlay — poori image + Order / Cart options */}
      {imgZoom && (
        <div onClick={() => setImgZoom(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.94)", zIndex: 9999, display: "flex", flexDirection: "column", cursor: "zoom-out" }}>
          <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} style={{ flex: 1, minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "64px 8px 8px", position: "relative" }}>
            <img src={currentImg} alt={p.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", borderRadius: 8 }} />
            {allImages.length > 1 && activeImg > 0 && <button onClick={e => { e.stopPropagation(); setActiveImg(i => i - 1); }} style={{ position: "absolute", left: 10, top: "50%", background: "rgba(255,255,255,.18)", border: "none", width: 38, height: 38, borderRadius: "50%", cursor: "pointer", color: "#fff", fontSize: 20 }}>‹</button>}
            {allImages.length > 1 && activeImg < allImages.length - 1 && <button onClick={e => { e.stopPropagation(); setActiveImg(i => i + 1); }} style={{ position: "absolute", right: 10, top: "50%", background: "rgba(255,255,255,.18)", border: "none", width: 38, height: 38, borderRadius: "50%", cursor: "pointer", color: "#fff", fontSize: 20 }}>›</button>}
          </div>
          <button onClick={() => setImgZoom(false)} style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,.18)", border: "none", color: "#fff", width: 42, height: 42, borderRadius: "50%", cursor: "pointer", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          {allImages.length > 1 && <div style={{ position: "absolute", top: 26, left: 0, right: 0, textAlign: "center", color: "#fff", fontSize: 12, fontWeight: 700, pointerEvents: "none" }}>{activeImg + 1} / {allImages.length}</div>}
          <div onClick={e => e.stopPropagation()} style={{ padding: "12px 14px calc(14px + env(safe-area-inset-bottom))", background: "rgba(0,0,0,.55)", cursor: "default" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, marginBottom: 10, color: "#fff" }}>
              <div style={{ fontWeight: 700, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
              <div style={{ fontWeight: 900, fontSize: 15, flexShrink: 0 }}>PKR {(displayPriceD || 0).toLocaleString()}</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button disabled={p.quantity === 0} onClick={() => { setImgZoom(false); onClose(); onOrder(p); }} style={{ flex: 1, padding: "13px", background: p.quantity === 0 ? "#555" : "#fff", color: "#111", border: "none", borderRadius: 30, fontWeight: 800, fontSize: 14, cursor: p.quantity === 0 ? "not-allowed" : "pointer", fontFamily: "inherit" }}>{p.quantity === 0 ? "Out of Stock" : "Order Now"}</button>
              {p.quantity > 0 && <button onClick={() => { addToCart(p); add("Added to cart!"); }} style={{ flex: 1, padding: "13px", background: "transparent", color: "#fff", border: "1.5px solid rgba(255,255,255,.7)", borderRadius: 30, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>Add to Cart</button>}
            </div>
          </div>
        </div>
      )}
      {viewer && <MediaViewer items={viewer.items} index={viewer.index} onClose={() => setViewer(null)} setIndex={fn => setViewer(v => v ? { ...v, index: typeof fn === "function" ? fn(v.index) : fn } : v)} />}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 14 : 20, marginBottom: 20 }}>
        <div style={{ position: "relative" }}>
          {/* ── Swipeable Gallery ── */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ position: "relative", userSelect: "none" }}
          >
            {noPhoto ? (
              <div style={{ position: "relative", width: "100%", height: isMobile ? 340 : 380, borderRadius: 12, border: `1px solid ${D.border}`, overflow: "hidden", background: "#000" }}>
                {(p.videoUrl.includes("youtube") || p.videoUrl.includes("youtu.be"))
                  ? <iframe src={(() => { const m = p.videoUrl.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/); return m ? `https://www.youtube.com/embed/${m[1]}` : p.videoUrl; })()} style={{ width: "100%", height: "100%", border: "none", display: "block" }} allowFullScreen title="Product video" />
                  : <video src={clVid(p.videoUrl)} poster={vidThumb(p.videoUrl) || undefined} controls playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block", background: "#000" }} />}
              </div>
            ) : (
            <div className={mainLoaded ? "" : "bl-shimmer"} onClick={() => setImgZoom(true)}
              style={{ position: "relative", width: "100%", height: isMobile ? 340 : 380, borderRadius: 12, border: `1px solid ${D.border}`, cursor: "zoom-in", overflow: "hidden", background: "#f3f3f3" }}>
              {/* Peeche blur wali wohi image — taake poori image dikhe aur khali jagah bhi achi lage */}
              <img src={currentImg} alt="" aria-hidden="true" style={{ position: "absolute", inset: -20, width: "calc(100% + 40px)", height: "calc(100% + 40px)", objectFit: "cover", filter: "blur(22px) saturate(1.15)", opacity: .55 }} />
              <img key={currentImg} ref={el => { if (el && el.complete && el.naturalWidth) setMainLoaded(true); }} src={currentImg} alt={p.name} onLoad={() => setMainLoaded(true)}
                style={{ position: "relative", width: "100%", height: "100%", objectFit: "contain", display: "block", opacity: mainLoaded ? 1 : 0, transition: "opacity .25s" }}
                onError={e => { setMainLoaded(true); e.target.src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=85"; }} />
            </div>
            )}
            {/* Prev / Next arrows — multiple images hon to */}
            {allImages.length > 1 && activeImg > 0 && (
              <button onClick={() => setActiveImg(i => i - 1)} style={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,.45)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
            )}
            {allImages.length > 1 && activeImg < allImages.length - 1 && (
              <button onClick={() => setActiveImg(i => i + 1)} style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,.45)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            )}
            {/* Chhota share button — image ke upar */}
            <button onClick={e => { e.stopPropagation(); shareOnWA(); }} aria-label="Share" title="Share"
              style={{ position: "absolute", top: 10, right: 10, zIndex: 3, width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,.92)", border: "1px solid rgba(0,0,0,.08)", boxShadow: "0 2px 8px rgba(0,0,0,.18)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", WebkitTapHighlightColor: "transparent" }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            </button>
            {/* Tap to Zoom badge */}
            <div style={{ position: "absolute", bottom: allImages.length > 1 ? 34 : 8, right: 8, background: "rgba(0,0,0,.55)", color: "#fff", fontSize: 10, padding: "3px 8px", borderRadius: 6, fontWeight: 700, pointerEvents: "none" }}>Tap to Zoom</div>
            {/* Dots indicator */}
            {allImages.length > 1 && (
              <div style={{ position: "absolute", bottom: 10, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 5, pointerEvents: "none" }}>
                {allImages.map((_, i) => (
                  <div key={i} style={{ width: i === activeImg ? 18 : 7, height: 7, borderRadius: 4, background: i === activeImg ? "#fff" : "rgba(255,255,255,.5)", transition: "all .2s" }} />
                ))}
              </div>
            )}
          </div>
          {/* Thumbnails row */}
          {allImages.length > 1 && (
            <div style={{ display: "flex", gap: 6, marginTop: 8, overflowX: "auto", paddingBottom: 4 }}>
              {allImages.map((img, i) => (
                <img key={i} src={img} alt={`${p.name} ${i+1}`}
                  onClick={() => setActiveImg(i)}
                  style={{ width: 56, height: 56, objectFit: "cover", background: "#f3f3f3", borderRadius: 9, border: `2.5px solid ${i === activeImg ? D.rose : D.border}`, cursor: "pointer", flexShrink: 0, transition: "border-color .15s", opacity: i === activeImg ? 1 : 0.7 }}
                  onError={e => e.target.style.display = "none"} />
              ))}
            </div>
          )}
          {/* Product Video */}
          {p.videoUrl && !noPhoto && (() => {
            const isYT = p.videoUrl.includes("youtube") || p.videoUrl.includes("youtu.be");
            const getYTEmbed = url => {
              const m = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
              return m ? `https://www.youtube.com/embed/${m[1]}` : url;
            };
            return (
              <div style={{ marginTop: 10, borderRadius: 10, overflow: "hidden", border: `1px solid ${D.border}`, background: "#000" }}>
                <div style={{ fontSize: 11, color: D.muted, fontWeight: 700, padding: "6px 10px", background: D.bgAlt, display: "flex", alignItems: "center", gap: 6 }}>
                  Product Video
                </div>
                {isYT
                  ? <iframe src={getYTEmbed(p.videoUrl)} style={{ width: "100%", height: 200, border: "none", display: "block" }} allowFullScreen title="Product video" />
                  : <video src={clVid(p.videoUrl)} style={{ width: "100%", height: 200, objectFit: "cover", display: "block" }} controls playsInline />
                }
              </div>
            );
          })()}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap", alignItems:"center" }}>
            <div style={{ background: `${D.rose}12`, color: D.rose, display: "inline-block", padding: "3px 12px", borderRadius: 20, fontSize: 11, fontWeight: 800 }}>{p.category}</div>
            {p.bestSeller && <div style={{ background:"#fee2e2", color:"#dc2626", display:"inline-block", padding:"3px 12px", borderRadius:20, fontSize:11, fontWeight:800 }}>Best Seller</div>}
          </div>
          {p.productCode && <div style={{ fontSize: 12, color: D.muted, fontWeight: 700, fontFamily: "monospace" }}>Product Code: <span style={{ color: D.rose, background: D.roseL, padding: "2px 8px", borderRadius: 8 }}>{p.productCode}</span></div>}
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
            <div style={{ fontSize: isMobile ? 22 : 26, fontWeight: 900, color: D.rose }}>PKR {(displayPriceD || 0).toLocaleString()}</div>
            {hasSaleD && <>
              <div style={{ fontSize: 14, color: D.subtle, textDecoration: "line-through" }}>PKR {(p.price || 0).toLocaleString()}</div>
              <div style={{ fontSize: 12, background: "#ef4444", color: "#fff", padding: "2px 8px", borderRadius: 10, fontWeight: 800 }}>{discPctD}% OFF</div>
            </>}
          </div>
          <StockPill qty={p.quantity} />
          <ProductDeliveryBadge p={p} orderTotal={displayPriceD} />
          {pr.length > 0 && <div style={{ display: "flex", alignItems: "center", gap: 7 }}><Stars v={avg} /><span style={{ fontSize: 13, color: D.muted, fontWeight: 600 }}>{avg.toFixed(1)} ({pr.length} reviews)</span></div>}
          {/* Size & Color Variants */}
          {sizeOptions.length > 0 && (
            <VariantSelector label="Size" options={sizeOptions} selected={selSize} onSelect={setSelSize} />
          )}
          {colorOptions.length > 0 && (
            <VariantSelector label="Color" options={colorOptions} selected={selColor} onSelect={setSelColor} colorMode={true} />
          )}
          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
            {!isMobile && <Btn c="Order Now" v="rose" full onClick={() => { onClose(); onOrder(p); }} disabled={p.quantity === 0} />}
            {p.quantity === 0 && (
              <div>
                {!showNotify ? (
                  <button onClick={() => setShowNotify(true)} style={{ width: "100%", padding: "11px", background: "#eff6ff", border: "1.5px solid #bfdbfe", borderRadius: 9, fontWeight: 800, fontSize: 13, cursor: "pointer", color: "#1d4ed8", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    Notify Me When In Stock
                  </button>
                ) : (
                  <div style={{ background: "#eff6ff", border: "1.5px solid #bfdbfe", borderRadius: 10, padding: "12px 14px" }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: "#1d4ed8", marginBottom: 8 }}>Enter your name or WhatsApp number:</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input value={notifyContact} onChange={e => setNotifyContact(e.target.value)} placeholder="Name or 03XX number..." style={{ flex: 1, padding: "9px 12px", border: "1.5px solid #bfdbfe", borderRadius: 8, fontSize: 13, outline: "none", fontFamily: "inherit", background: "#fff" }} />
                      {!myNotify
                        ? <button onClick={() => { if (notifyContact.trim()) { addNotifyMe(p._id, notifyContact); add("We'll notify you when it's back in stock!", "ok"); setShowNotify(false); } else { add("Enter your contact", "err"); } }} style={{ padding: "9px 14px", background: "#1d4ed8", color: "#fff", border: "none", borderRadius: 8, fontWeight: 800, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Set</button>
                        : <button onClick={() => { removeNotifyMe(p._id, notifyContact); add("Notification removed", "warn"); setShowNotify(false); }} style={{ padding: "9px 14px", background: "#ef4444", color: "#fff", border: "none", borderRadius: 8, fontWeight: 800, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Remove</button>
                      }
                    </div>
                    {myNotify && <div style={{ fontSize: 11, color: "#1d4ed8", marginTop: 6, fontWeight: 700 }}>Registered! We'll notify you when it's back in stock.</div>}
                  </div>
                )}
              </div>
            )}
            {/* Size Guide */}
            {(p.sizes || "").trim() && (
              <button onClick={() => setShowSizeGuide(true)} style={{ width: "100%", padding: "9px", background: "none", border: `1px dashed ${D.border}`, borderRadius: 8, fontWeight: 700, fontSize: 12, cursor: "pointer", color: D.muted, fontFamily: "inherit" }}>
                View Size Guide
              </button>
            )}
            {showSizeGuide && (
              <div style={{ background: D.bgAlt, border: `1px solid ${D.border}`, borderRadius: 10, padding: "12px 14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div style={{ fontWeight: 800, fontSize: 13, color: D.dark }}>Size Guide</div>
                  <button onClick={() => setShowSizeGuide(false)} style={{ background: "none", border: "none", cursor: "pointer", color: D.muted, fontSize: 18, fontWeight: 700, lineHeight: 1, padding: 2 }}>×</button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0,1fr))", gap: 4, fontSize: 11, textAlign: "center" }}>
                  <div style={{ fontWeight: 800, color: D.muted, padding: "4px", borderBottom: `2px solid ${D.rose}` }}>Size</div>
                  <div style={{ fontWeight: 800, color: D.muted, padding: "4px", borderBottom: `2px solid ${D.rose}` }}>Chest</div>
                  <div style={{ fontWeight: 800, color: D.muted, padding: "4px", borderBottom: `2px solid ${D.rose}` }}>Waist</div>
                  <div style={{ fontWeight: 800, color: D.muted, padding: "4px", borderBottom: `2px solid ${D.rose}` }}>Length</div>
                  {[["S","36\"","30\"","26\""],["M","38\"","32\"","27\""],["L","40\"","34\"","27.5\""],["XL","42\"","36\"","28\""],["XXL","44\"","38\"","29\""]].map(([s,c,w,l]) => (
                    <React.Fragment key={s}>
                      <div style={{ padding: "5px 4px", fontWeight: 800, color: D.rose, background: `${D.rose}08`, borderRadius: 4 }}>{s}</div>
                      <div style={{ padding: "5px 4px", color: D.dark }}>{c}</div>
                      <div style={{ padding: "5px 4px", color: D.dark }}>{w}</div>
                      <div style={{ padding: "5px 4px", color: D.dark }}>{l}</div>
                    </React.Fragment>
                  ))}
                </div>
                <div style={{ fontSize: 10, color: D.subtle, marginTop: 8 }}>* Sizes are approximate. Please confirm on WhatsApp before ordering.</div>
              </div>
            )}
            {p.quantity > 0 && !isMobile && (
              <button onClick={() => { addToCart(p); add("Added to cart!"); }} style={{ width: "100%", padding: "14px", background: D.white, border: `1px solid ${D.borderD}`, borderRadius: 30, fontWeight: 500, fontSize: 15, cursor: "pointer", color: D.dark, fontFamily: "inherit" }}>
                Add to Cart
              </button>
            )}
            {onMsg && !isMobile && (
              <button onClick={() => { onClose(); onMsg(p); }} aria-label="Message Us" title="Message Us" style={{ alignSelf: "flex-start", width: 44, height: 44, borderRadius: "50%", background: D.white, border: `1px solid ${D.borderD}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </button>
            )}
          </div>
        </div>
      </div>
      {/* Product Details — alag section, variants/buttons ke beech mein nahi */}
      <ProductDetails text={p.description} />
      {/* Reviews */}
      <div style={{ borderTop: `1px solid ${D.border}`, paddingTop: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: D.dark }}>Customer Reviews ({pr.length})</div>
          <Btn c={showR ? "Cancel" : "Write Review"} v={showR ? "white" : "ghost"} sz="sm" onClick={() => setShowR(x => !x)} />
        </div>
        {showR && (
          <Card style={{ padding: 16, marginBottom: 16, background: D.roseL }}>
            <Inp label="Your Name" value={rf.userName} onChange={e => setRf(x => ({ ...x, userName: e.target.value }))} placeholder="Enter your name" />
            <div style={{ marginBottom: 12 }}><label style={{ display: "block", marginBottom: 6, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Rating</label><Stars v={rf.rating} set={v => setRf(x => ({ ...x, rating: v }))} sz={22} /></div>
            <Inp tag="textarea" label="Review" value={rf.comment} onChange={e => setRf(x => ({ ...x, comment: e.target.value }))} placeholder="Share your experience..." />
            {/* Photo / Video upload — har format (jpg, png, webp, heic, gif, mp4, mov...) */}
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: "block", marginBottom: 6, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Photos / Video (optional)</label>
              <input ref={rvFileRef} type="file" multiple accept="image/*,video/*,.heic,.heif,.avif,.tif,.tiff,.bmp,.gif,.webp,.jfif,.mov,.mkv,.3gp,.avi,.m4v" onChange={e => { addRvFiles(e.target.files); e.target.value = ""; }} style={{ display: "none" }} />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {rvMedia.map(m => (
                  <div key={m.id} style={{ position: "relative", width: 76, height: 76, borderRadius: 12, overflow: "hidden", background: "#111", border: m.status === "err" ? "2px solid #ef4444" : `1px solid ${D.border}` }}>
                    {m.type === "image"
                      ? <img src={m.preview} alt="" onError={e => { e.target.style.display = "none"; }} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: m.status === "up" ? .45 : 1 }} />
                      : <video src={m.preview} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: m.status === "up" ? .45 : 1 }} />}
                    {m.type === "video" && m.status !== "up" && <div style={{ position: "absolute", left: 4, bottom: 4, background: "rgba(0,0,0,.65)", color: "#fff", fontSize: 9, fontWeight: 800, padding: "1px 6px", borderRadius: 10 }}>VIDEO</div>}
                    {m.status === "up" && (
                      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 5, background: "rgba(0,0,0,.35)" }}>
                        <div style={{ width: 22, height: 22, border: "2.5px solid #fff", borderTopColor: "transparent", borderRadius: "50%", animation: "spin .7s linear infinite" }} />
                        <div style={{ color: "#fff", fontSize: 11, fontWeight: 800 }}>{m.pct}%</div>
                        <div style={{ position: "absolute", left: 0, bottom: 0, height: 4, width: m.pct + "%", background: "#22c55e", transition: "width .2s" }} />
                      </div>
                    )}
                    {m.status === "err" && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(239,68,68,.55)", color: "#fff", fontSize: 11, fontWeight: 800, textAlign: "center", padding: 4 }}>Fail</div>}
                    <button onClick={() => removeRvMedia(m.id)} aria-label="Remove" style={{ position: "absolute", top: 3, right: 3, width: 20, height: 20, borderRadius: "50%", background: "rgba(0,0,0,.7)", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                  </div>
                ))}
                <button type="button" onClick={() => rvFileRef.current && rvFileRef.current.click()} style={{ width: 76, height: 76, borderRadius: 12, border: `2px dashed ${D.borderD}`, background: D.white, color: D.muted, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, fontFamily: "inherit", fontSize: 10, fontWeight: 800 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="9" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>
                  Add
                </button>
              </div>
              <div style={{ fontSize: 10, color: D.subtle, marginTop: 6 }}>Up to 6 photos + 1 video · max 50MB each</div>
            </div>
            <Btn c={rvBusy ? "Uploading..." : "Submit Review"} v="rose" onClick={submitReview} disabled={rvBusy} />
          </Card>
        )}
        {pr.length === 0 ? <p style={{ color: D.subtle, fontSize: 13, textAlign: "center", padding: "20px 0" }}>No reviews yet. Be the first to write one!</p> : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {(showAllRv ? pr : pr.slice(0, 5)).map(r => {
              const isMyReview = r.sessionId && r.sessionId === mySession;
              const isEditing = editRvId === r._id;
              return (
                <div key={r._id} style={{ padding: "12px 14px", background: D.bg, borderRadius: 10, border: isEditing ? `2px solid #111111` : isMyReview ? `1.5px solid #bbf7d0` : `1px solid ${D.border}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 5 }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ fontWeight: 800, fontSize: 13, color: D.dark }}>{r.userName}</span>
                        {isMyReview && <span style={{ fontSize: 9, fontWeight: 800, background: "#f0fdf4", color: "#166534", border: "1px solid #bbf7d0", padding: "1px 6px", borderRadius: 20 }}>Meri Review</span>}
                      </div>
                      {isEditing ? (
                        <div style={{ display: "flex", gap: 3, marginTop: 2 }}>
                          {[1,2,3,4,5].map(s => (
                            <span key={s} onClick={() => setEditRvRating(s)} style={{ color: s <= editRvRating ? "#f59e0b" : "#e2e8f0", cursor: "pointer", display: "inline-flex" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></span>
                          ))}
                        </div>
                      ) : (
                        <Stars v={r.rating} sz={13} />
                      )}
                    </div>
                    {isMyReview && (
                      <div style={{ display: "flex", gap: 5, flexShrink: 0 }}>
                        {isEditing ? (
                          <>
                            <button onClick={() => {
                              if (!editRvComment.trim()) return add("Review cannot be empty", "err");
                              updateReview(r._id, { comment: editRvComment.trim(), rating: editRvRating });
                              setEditRvId(null); setEditRvComment(""); setEditRvRating(5);
                              add("Review updated");
                            }} style={{ background: "#166534", border: "none", color: "#fff", padding: "4px 10px", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 11, fontFamily: "inherit" }}>Save</button>
                            <button onClick={() => { setEditRvId(null); setEditRvComment(""); setEditRvRating(5); }} style={{ background: D.bgAlt, border: `1px solid ${D.border}`, color: D.muted, padding: "4px 10px", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 11, fontFamily: "inherit" }}>Cancel</button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => { setEditRvId(r._id); setEditRvComment(r.comment || ""); setEditRvRating(r.rating || 5); }} style={{ background: "#eff6ff", border: "1px solid #bfdbfe", color: "#1d4ed8", padding: "4px 10px", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 11, fontFamily: "inherit" }}>Edit</button>
                            <button onClick={async () => { if (await confirm("Delete your review?")) { deleteReview(r._id); add("Review deleted", "warn"); } }} style={{ background: D.roseL, border: `1px solid ${D.roseB}`, color: D.roseD, padding: "4px 10px", borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", fontFamily: "inherit" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                  {isEditing ? (
                    <textarea
                      value={editRvComment}
                      onChange={e => setEditRvComment(e.target.value)}
                      rows={3}
                      style={{ width: "100%", padding: "9px 12px", border: `1.5px solid #111111`, borderRadius: 8, fontSize: 13, fontFamily: "inherit", resize: "vertical", outline: "none", background: D.white, color: D.dark, lineHeight: 1.6, marginTop: 4 }}
                    />
                  ) : (
                    <p style={{ margin: 0, fontSize: 13, color: D.muted, lineHeight: 1.6 }}>{r.comment}</p>
                  )}
                  <ReviewMediaStrip r={r} onOpen={(items, index) => setViewer({ items, index })} />
                </div>
              );
            })}
            {pr.length > 5 && (
              <button onClick={() => setShowAllRv(v => !v)} style={{ width: "100%", padding: "11px", background: D.white, border: `1px solid ${D.borderD}`, borderRadius: 30, fontWeight: 700, fontSize: 13, cursor: "pointer", color: D.dark, fontFamily: "inherit" }}>
                {showAllRv ? "Show fewer reviews" : `View all ${pr.length} reviews`}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div style={{ borderTop: `1px solid ${D.border}`, paddingTop: 18, marginTop: 4 }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: D.dark, marginBottom: 12 }}>You May Also Like</div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)", gap: isMobile ? 8 : 12 }}>
            {related.map(r => {
              const rSale = r.salePrice && r.salePrice < r.price;
              const rPrice = rSale ? r.salePrice : r.price;
              return (
                <div key={r._id} onClick={() => { onClose(); setTimeout(() => onOrder && onOrder(r), 0); }}
                  style={{ cursor: "pointer", borderRadius: 10, border: `1px solid ${D.border}`, overflow: "hidden", background: D.white, transition: "box-shadow .2s" }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = D.shadowM}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
                  <img src={r.image} alt={r.name}
                    style={{ width: "100%", height: isMobile ? 90 : 110, objectFit: "cover" }}
                    onError={e => e.target.src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80"} />
                  <div style={{ padding: "8px 8px 10px" }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: D.dark, lineHeight: 1.35, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", marginBottom: 4 }}>{r.name}</div>
                    <div style={{ fontSize: 13, fontWeight: 900, color: D.rose }}>PKR {(rPrice || 0).toLocaleString()}</div>
                    {rSale && <div style={{ fontSize: 10, color: D.subtle, textDecoration: "line-through" }}>PKR {(r.price || 0).toLocaleString()}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {/* Recently Viewed Bar */}
      {(() => {
        try {
          const rvIds = JSON.parse(localStorage.getItem("bl5_rv") || "[]");
          const rvItems = rvIds.map(id => ({ id })).filter(x => x.id !== p._id);
          return null; // RecentlyViewedBar handled in Shop
        } catch { return null; }
      })()}
      {/* Sticky Order / Cart bar — scroll karne par bhi hamesha nazar aaye (mobile) */}
      {isMobile && (
        <div style={{ position: "sticky", bottom: 0, margin: "18px -20px -28px", padding: "10px 16px calc(12px + env(safe-area-inset-bottom))", background: D.white, borderTop: `1px solid ${D.border}`, boxShadow: "0 -6px 18px rgba(0,0,0,.08)", display: "flex", gap: 8, zIndex: 5 }}>
          <button onClick={() => { onClose(); onOrder(p); }} disabled={p.quantity === 0} style={{ flex: 1.2, padding: "14px", background: p.quantity === 0 ? "#bbb" : "#111", color: "#fff", border: "none", borderRadius: 30, fontWeight: 800, fontSize: 15, cursor: p.quantity === 0 ? "not-allowed" : "pointer", fontFamily: "inherit" }}>{p.quantity === 0 ? "Out of Stock" : "Order Now"}</button>
          {p.quantity > 0 && <button onClick={() => { addToCart(p); add("Added to cart!"); }} style={{ flex: 1, padding: "14px", background: D.white, color: D.dark, border: `1.5px solid ${D.borderD}`, borderRadius: 30, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>Add to Cart</button>}
          {onMsg && <button onClick={() => { onClose(); onMsg(p); }} aria-label="Message Us" style={{ width: 50, flexShrink: 0, background: D.white, border: `1.5px solid ${D.borderD}`, borderRadius: 30, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </button>}
        </div>
      )}
      {/* Share Platform Modal */}
      <ShareBottomSheet open={sharePlatformModal} onClose={() => setSharePlatformModal(false)} onPlatform={doDetailShare} />
    </Modal>
  );
}

// ── Variant Selector (Size / Color) ──────────────────────────
function VariantSelector({ label, options, selected, onSelect, colorMode = false }) {
  const D = useD();
  if (!options || options.length === 0) return null;
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: "block", marginBottom: 6, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>
        {label} {selected && <span style={{ color: D.rose, fontWeight: 800, textTransform: "none", letterSpacing: 0 }}>— {selected}</span>}
      </label>
      <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
        {options.map(opt => {
          const isActive = selected === opt;
          if (colorMode) {
            // Color swatch style
            const colorMap = {
              red:"#ef4444", blue:"#3b82f6", green:"#22c55e", black:"#111111", white:"#f8fafc",
              pink:"#ec4899", yellow:"#f59e0b", purple:"#a855f7", grey:"#9ca3af", gray:"#9ca3af",
              orange:"#f97316", brown:"#92400e", navy:"#1e3a5f", maroon:"#9f1239", "off-white":"#faf5ef",
              cream:"#fef3c7", beige:"#d4b896", teal:"#14b8a6", cyan:"#06b6d4", sky:"#0ea5e9"
            };
            const bg = colorMap[opt.toLowerCase()] || D.rose;
            return (
              <button key={opt} title={opt} onClick={() => onSelect(isActive ? "" : opt)}
                style={{ width: 32, height: 32, borderRadius: "50%", background: bg, border: isActive ? `3px solid ${D.dark}` : `2px solid ${D.border}`, cursor: "pointer", boxShadow: isActive ? `0 0 0 3px ${D.roseB}` : "none", transition: "all .15s", WebkitTapHighlightColor: "transparent", flexShrink: 0, position: "relative" }}>
                {isActive && <svg style={{ position:"absolute", inset:0, margin:"auto" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={opt.toLowerCase() === "white" || opt.toLowerCase() === "off-white" || opt.toLowerCase() === "cream" || opt.toLowerCase() === "beige" ? "#333" : "#fff"} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
              </button>
            );
          }
          // Text pill style (for sizes)
          return (
            <button key={opt} onClick={() => onSelect(isActive ? "" : opt)}
              style={{ padding: "6px 14px", borderRadius: 8, fontWeight: 800, fontSize: 12, cursor: "pointer", background: isActive ? D.rose : D.white, color: isActive ? "#fff" : D.muted, border: `1.5px solid ${isActive ? D.rose : D.border}`, transition: "all .15s", fontFamily: "inherit", WebkitTapHighlightColor: "transparent" }}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function parseVariants(str) {
  if (!str) return [];
  return str.split(",").map(s => s.trim()).filter(Boolean);
}

// ── Order Modal ───────────────────────────────────────────────
function OrderModal({ p, onClose }) {
  const D = useD();
  const { placeOrder, verifyCoupon } = useApp();
  const { list, add } = useToast();
  const [f, setF] = useState({ userName: "", phone: "", address: "", city: "", quantity: p.minOrderQty || 1, paymentMethod: "Cash on Delivery" });
  const [couponCode, setCouponCode] = useState("");
  const [couponResult, setCouponResult] = useState(null);
  const [done, setDone] = useState(null);
  const [selSize, setSelSize] = useState("");
  const [selColor, setSelColor] = useState("");

  const sizeOptions = parseVariants(p.sizes);
  const colorOptions = parseVariants(p.colors);

  // ── City Delivery Charges ──
  const cityCharges = (() => { try { return JSON.parse(localStorage.getItem("bl5_cityCharges") || "[]"); } catch { return []; } })();
  const cityDelivery = f.city ? cityCharges.find(c => c.city.toLowerCase() === f.city.toLowerCase())?.charge : null;

  const effectivePrice = (p.salePrice && p.salePrice < p.price) ? p.salePrice : p.price;
  const baseTotal = effectivePrice * f.quantity;
  const discount = couponResult?.ok ? couponResult.discount : 0;
  // Product-specific delivery charge override, then city-specific, then store default
  const deliveryCharge = (() => {
    if (p.productDeliveryType === 'free') return 0;
    if (p.productDeliveryType === 'custom') return Number(p.productDeliveryCharge) || 0;
    if (cityDelivery !== null && cityDelivery !== undefined) return cityDelivery;
    return calcDelivery(baseTotal - discount);
  })();
  const finalTotal = Math.max(0, baseTotal - discount + deliveryCharge);

  const applyCoupon = () => {
    if (!couponCode.trim()) return;
    const res = verifyCoupon(couponCode, baseTotal);
    setCouponResult(res);
    if (res.ok) add(res.msg, "ok");
    else add(res.msg, "err");
  };

  const submit = () => {
    if (!f.userName.trim() || !f.phone.trim() || !f.address.trim()) return add("Please fill all required details", "err");
    if (!/^[0-9]{10,11}$/.test(f.phone.replace(/-/g, ""))) return add("Please enter a valid phone number", "err");
    if (sizeOptions.length > 0 && !selSize) return add("Please select a size", "err");
    if (colorOptions.length > 0 && !selColor) return add("Please select a color", "err");
    try {
      const variantNote = [selSize && `Size: ${selSize}`, selColor && `Color: ${selColor}`].filter(Boolean).join(" | ");
      const o = placeOrder({ ...f, productId: p._id, quantity: +f.quantity, discount, deliveryCharge, couponCode: couponResult?.ok ? couponCode : "", variant: variantNote || "", notes: [variantNote, f.notes].filter(Boolean).join(" | ") || "" });
      setDone(o);
      // Auto WhatsApp message — food panda style, seedha message chala jata hai
      const si2 = (() => { try { return JSON.parse(localStorage.getItem("bl5_storeInfo") || "null") || {}; } catch { return {}; } })();
      const waNum = si2.whatsapp || "923034491474";
      const trackCode = o.buyingCode || o._id.slice(-6).toUpperCase();
      const discLine2 = (o.discount > 0) ? `
*Discount:* -PKR ${(o.discount || 0).toLocaleString()}` : "";
      const varLine2 = variantNote ? `
*Variant:* ${variantNote}` : "";
      const autoMsg = `*New Order — ${si2.name || "Buyline"}*

*Tracking Code:* \`${trackCode}\`
*Product:* ${o.productName}${varLine2}
*Quantity:* ${o.quantity}
*Customer:* ${o.userName}
*Phone:* ${o.phone}
*Address:* ${o.address}
*Payment:* ${o.paymentMethod}${discLine2}
*Delivery:* ${o.deliveryCharge > 0 ? "PKR " + (o.deliveryCharge || 0).toLocaleString() : "Free"}
*Total:* PKR ${(o.totalPrice || 0).toLocaleString()}

Thank you!`;
      setTimeout(() => window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(autoMsg)}`, "_blank"), 300);
    } catch (e) { add(e.message, "err"); }
  };

  if (done) return (
    <Modal open={true} close={onClose} title="Order Placed!" mw={460}>
      <div style={{ textAlign: "center", padding: "10px 0" }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#f0fdf4", border: "3px solid #bbf7d0", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", animation: "blFadeIn .4s ease" }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 style={{ margin: "0 0 6px", color: D.dark, fontWeight: 900, fontSize: 20 }}>Thank you, {done.userName}!</h3>
        <p style={{ color: D.muted, fontSize: 13, margin: "0 0 4px" }}>Your order has been received successfully!</p>
        <div style={{ background: D.roseL, border: `1px solid ${D.roseB}`, borderRadius: 12, padding: "14px 18px", margin: "16px 0", fontSize: 13, textAlign: "left" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontWeight: 800, color: D.rose, fontSize: 15 }}>
              Order #{done._id.slice(-6).toUpperCase()}
              {done.buyingCode && <span style={{ marginLeft: 8, fontSize: 12, background: "#fffbeb", color: "#92400e", border: "1px solid #fde68a", padding: "2px 8px", borderRadius: 10, fontFamily: "monospace", fontWeight: 900 }}>{done.buyingCode}</span>}
            </span>
            <span style={{ background: "#fef3c7", color: "#92400e", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 20 }}>Pending</span>
          </div>
          <div style={{ color: D.muted, marginBottom: 4 }}>{done.productName}</div>
          {done.discount > 0 && <div style={{ color: D.green, fontWeight: 700, fontSize: 12, marginBottom: 2 }}>Discount: -PKR {(done.discount || 0).toLocaleString()}</div>}
          <div style={{ fontSize: 12, color: D.muted, marginBottom: 4 }}>Delivery: {done.deliveryCharge > 0 ? `PKR ${(done.deliveryCharge || 0).toLocaleString()}` : "Free"}</div>
          <div style={{ height: 1, background: D.border, margin: "8px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 700, color: D.muted }}>Total Amount</span>
            <span style={{ fontWeight: 900, color: D.rose, fontSize: 16 }}>PKR {(done.totalPrice || 0).toLocaleString()}</span>
          </div>
        </div>
        <AdBanner position="after-order" />
        {/* Notification Permission Button */}
        {typeof Notification !== "undefined" && Notification.permission === "default" && (
          <button onClick={() => { try { Notification.requestPermission().then(p => { if (p === "granted") new Notification("Notifications On!", { body: "You'll now receive every order update — Buyline", icon: "/buyline-icon-192.png" }); }); } catch(e) {} }} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "11px 18px", background: "#eff6ff", border: "1.5px solid #bfdbfe", borderRadius: 10, cursor: "pointer", marginBottom: 10, fontFamily: "inherit", fontSize: 13, fontWeight: 700, color: "#1d4ed8", justifyContent: "center", WebkitTapHighlightColor: "transparent" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            Turn On Order Notifications
          </button>
        )}
        {typeof Notification !== "undefined" && Notification.permission === "granted" && (
          <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center", color: "#15803d", fontSize: 12, fontWeight: 700, marginBottom: 10 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            Notifications On
          </div>
        )}
        {/* WhatsApp Message Button */}
        <a href={`${WA}?text=${encodeURIComponent(`*Please Confirm My Order — Buyline*

Hello! I have placed an order, please confirm:

*Order ID:* #${done._id.slice(-6).toUpperCase()}
*Product:* ${done.productName}
*Qty:* ${done.quantity}
*Payment:* ${done.paymentMethod}
${done.discount > 0 ? `*Discount:* -PKR ${(done.discount || 0).toLocaleString()}
` : ""}*Delivery:* ${done.deliveryCharge > 0 ? `PKR ${(done.deliveryCharge || 0).toLocaleString()}` : "Free"}
*Total:* PKR ${(done.totalPrice || 0).toLocaleString()}

*Delivery Address:* ${done.address}

Thank you!`)}`} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "14px 26px", background: "#25d366", color: "#fff", borderRadius: 12, fontWeight: 800, fontSize: 15, textDecoration: "none", width: "100%", boxSizing: "border-box", boxShadow: "0 4px 15px rgba(37,211,102,.35)", marginBottom: 10 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.524 3.655 1.435 5.168L2 22l4.975-1.304A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.522 2 12 2h-.001z"/></svg>
          Message Us on WhatsApp
        </a>
        {/* Website Message Button — Feature 11 */}
        <button onClick={() => { onClose(); setTimeout(() => window.dispatchEvent(new CustomEvent("bl-open-messenger")), 200); }} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "13px 26px", background: "#eff6ff", border: "1.5px solid #1877f2", color: "#1877f2", borderRadius: 12, fontWeight: 800, fontSize: 14, width: "100%", boxSizing: "border-box", cursor: "pointer", fontFamily: "inherit", marginBottom: 10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877f2"><path d="M12 2C6.477 2 2 6.145 2 11.259c0 2.775 1.293 5.257 3.33 6.978V22l3.95-2.167a11.04 11.04 0 0 0 2.72.34c5.523 0 10-4.145 10-9.274C22 6.145 17.523 2 12 2z"/></svg>
          Chat With Us on the Website
        </button>
        <p style={{ color: D.subtle, fontSize: 11, marginTop: 0, marginBottom: 0 }}>Save your Order ID: <strong style={{ color: D.rose }}>#{done._id.slice(-6).toUpperCase()}</strong></p>
      </div>
    </Modal>
  );

  return (
    <Modal open={true} close={onClose} title={`Order: ${p.name}`} mw={500}>
      <Toasts list={list} />
      <div style={{ background: D.roseL, border: `1px solid ${D.roseB}`, borderRadius: 10, padding: "12px 16px", marginBottom: 18, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: D.dark, flex: 1 }}>{p.name}</span>
        <div style={{ flexShrink: 0, textAlign: "right" }}>
          <span style={{ fontSize: 18, fontWeight: 900, color: D.rose }}>PKR {(effectivePrice || 0).toLocaleString()}</span>
          {(p.salePrice && p.salePrice < p.price) && <div style={{ fontSize: 11, color: D.subtle, textDecoration: "line-through" }}>PKR {(p.price || 0).toLocaleString()}</div>}
        </div>
      </div>
      <Inp label="Full Name *" value={f.userName} onChange={e => setF(x => ({ ...x, userName: e.target.value }))} placeholder="Enter your full name" />
      <Inp label="Phone Number *" value={f.phone} onChange={e => setF(x => ({ ...x, phone: e.target.value }))} placeholder="03XX-XXXXXXX" type="tel" />
      <Inp label="Delivery Address *" tag="textarea" value={f.address} onChange={e => setF(x => ({ ...x, address: e.target.value }))} placeholder="Street, area, city — complete delivery address" style={{ minHeight: 70 }} />
      {/* City Selection with city-wise delivery */}
      {cityCharges.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          <label style={{ display:"block", marginBottom:6, fontWeight:700, fontSize:12, color:D.muted, textTransform:"uppercase", letterSpacing:.7 }}>City *</label>
          <select value={f.city} onChange={e => setF(x => ({ ...x, city: e.target.value }))}
            style={{ width:"100%", padding:"11px 13px", border:`1.5px solid ${D.border}`, borderRadius:9, fontSize:13, outline:"none", fontFamily:"inherit", background:D.white, boxSizing:"border-box", cursor:"pointer" }}>
            <option value="">— Select city —</option>
            {cityCharges.map(c => (
              <option key={c.city} value={c.city}>{c.city} — PKR {c.charge} delivery</option>
            ))}
            <option value="other">Other City (store default)</option>
          </select>
          {f.city && cityDelivery !== null && (
            <div style={{ fontSize:11, color:D.rose, fontWeight:700, marginTop:4 }}>{f.city} delivery: PKR {cityDelivery}</div>
          )}
        </div>
      )}
      {/* Size & Color Variants */}
      {sizeOptions.length > 0 && (
        <VariantSelector label="Select Size *" options={sizeOptions} selected={selSize} onSelect={setSelSize} />
      )}
      {colorOptions.length > 0 && (
        <VariantSelector label="Select Color *" options={colorOptions} selected={selColor} onSelect={setSelColor} colorMode={true} />
      )}
      <Inp label="Special Instructions (Optional)" tag="textarea" value={f.notes || ""} onChange={e => setF(x => ({ ...x, notes: e.target.value }))} placeholder="Any special notes or instructions..." style={{ minHeight: 55 }} />
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: 12 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 5, color: "inherit" }}>Quantity</div>
          <div style={{ display: "flex", alignItems: "center", gap: 0, border: `1.5px solid #d1d5db`, borderRadius: 10, overflow: "hidden", height: 44 }}>
            <button type="button" onClick={() => { const min = p.minOrderQty || 1; setF(x => ({ ...x, quantity: Math.max(min, x.quantity - 1) })); setCouponResult(null); }}
              style={{ width: 44, height: "100%", background: "#f3f4f6", border: "none", fontSize: 22, fontWeight: 700, cursor: "pointer", color: "#374151", flexShrink: 0 }}>−</button>
            <div style={{ flex: 1, textAlign: "center", fontWeight: 800, fontSize: 16 }}>{f.quantity}</div>
            <button type="button" onClick={() => { setF(x => ({ ...x, quantity: Math.min(p.quantity, x.quantity + 1) })); setCouponResult(null); }}
              style={{ width: 44, height: "100%", background: "#f3f4f6", border: "none", fontSize: 22, fontWeight: 700, cursor: "pointer", color: "#374151", flexShrink: 0 }}>+</button>
          </div>
          <div style={{ fontSize: 10, color: "#6b7280", marginTop: 3 }}>Max: {p.quantity} available</div>
        </div>
        <Inp label="Payment Method" tag="select" value={f.paymentMethod} onChange={e => setF(x => ({ ...x, paymentMethod: e.target.value }))}>
          <option>Cash on Delivery</option>
          <option>EasyPaisa</option>
          <option>JazzCash</option>
          <option>Bank Transfer</option>
        </Inp>
      </div>
      {/* Coupon */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ display: "block", marginBottom: 5, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Coupon Code (Optional)</label>
        <div style={{ display: "flex", gap: 8 }}>
          <input value={couponCode} onChange={e => { setCouponCode(e.target.value.toUpperCase()); setCouponResult(null); }} placeholder="BUYLINE10" style={{ flex: 1, padding: "12px 14px", border: `1.5px solid ${couponResult ? (couponResult.ok ? D.green : D.red) : D.border}`, borderRadius: 9, fontSize: 14, outline: "none", fontFamily: "inherit", background: D.white, color: D.text }} />
          <Btn c="Apply" v={couponResult?.ok ? "green" : "ghost"} onClick={applyCoupon} />
        </div>
        {couponResult && <div style={{ fontSize: 12, marginTop: 5, color: couponResult.ok ? D.green : D.red, fontWeight: 700 }}>{couponResult.msg}</div>}
      </div>
      <div style={{ background: D.bgAlt, borderRadius: 10, padding: "12px 16px", marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: D.muted, marginBottom: 5 }}>
          <span>Subtotal:</span><span>PKR {(baseTotal || 0).toLocaleString()}</span>
        </div>
        {discount > 0 && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: D.green, fontWeight: 700, marginBottom: 5 }}>
          <span>Discount:</span><span>-PKR {(discount || 0).toLocaleString()}</span>
        </div>}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: D.muted, marginBottom: 5 }}>
          <span>Delivery:</span>
          <span style={{ fontWeight: 700, color: deliveryCharge === 0 ? D.green : D.dark }}>
            {deliveryCharge === 0 ? "Free" : `PKR ${(deliveryCharge || 0).toLocaleString()}`}
          </span>
        </div>
        <div style={{ height: 1, background: D.border, margin: "6px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 800 }}>
          <span style={{ color: D.muted }}>Total Amount:</span>
          <span style={{ color: D.rose }}>PKR {(finalTotal || 0).toLocaleString()}</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Btn c="Cancel" v="white" style={{ flex: 1 }} onClick={onClose} />
        <Btn c="Place Order" v="rose" style={{ flex: 2 }} onClick={submit} />
      </div>
    </Modal>
  );
}

// ── Buyline Logo SVG ──────────────────────────────────────────
// Same B mark as the PWA icon (buyline-icon-*.png) so the brand matches everywhere.
const BL_MARK = "M24 30L38 16H56A16 16 0 0 1 56 48H60A17.5 17.5 0 0 1 60 83H24Z M40 30H53A5 5 0 0 1 53 40H40Z M40 56H55A6 6 0 0 1 55 68H40Z";
function BuylineLogo({ compact = false }) {
  const D = useD();
  const iconH = compact ? 46 : 64;
  const iconW = compact ? 38 : 52;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: compact ? 10 : 14 }}>
      <svg width={iconW} height={iconH} viewBox="20 12 62 75" xmlns="http://www.w3.org/2000/svg">
        <path d={BL_MARK} fill="#111111" fillRule="evenodd"/>
      </svg>

      {/* Wordmark */}
      <div style={{ lineHeight: 1.2 }}>
        <div style={{
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          fontWeight: 900,
          fontSize: compact ? 17 : 23,
          letterSpacing: compact ? 3.5 : 5,
          background: "linear-gradient(135deg,#555555 0%,#111111 45%,#000000 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textTransform: "uppercase",
        }}>BUYLINE</div>
        <div style={{
          fontSize: compact ? 7 : 9,
          letterSpacing: compact ? 1.5 : 2.2,
          color: "#707072",
          fontWeight: 600,
          textTransform: "uppercase",
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          marginTop: 1,
        }}>Shop · Style · Simplify</div>
      </div>
    </div>
  );
}

// ── Notification Drawer (OLX-style) ──────────────────────────
function NotifDrawer({ open, onClose, storeWhatsapp }) {
  const D = useD();
  const { admin, notifs, unread, readAll, deleteNotif } = useApp();
  const mySession = getSessionId();

  // When admin opens, mark all as read
  useEffect(() => {
    if (open && admin) readAll();
  }, [open]);

  const wa = storeWhatsapp || "923034491474";

  if (!open) return null;

  // Admin: order + status notifications (sab dikhein). Customer: sirf apni session ke status notifications
  const adminNotifs = notifs.filter(n => n.type === "order" || n.type === "status");
  const customerNotifs = notifs.filter(n => n.type === "status" && n.sessionId && n.sessionId === mySession);
  const displayNotifs = admin ? adminNotifs : customerNotifs;

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", zIndex: 900, backdropFilter: "blur(2px)" }} />
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: "min(420px, 100vw)", background: D.white, zIndex: 901, display: "flex", flexDirection: "column", boxShadow: "-8px 0 40px rgba(0,0,0,.18)", animation: "slideInR .25s ease" }}>

        {/* Header */}
        <div style={{ padding: "14px 18px", borderBottom: `1px solid ${D.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", background: D.bg }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: 17, color: D.dark }}>Notifications</div>
            <div style={{ fontSize: 11, color: D.muted }}>
              {unread > 0 ? `${unread} new notifications` : "All notifications"}
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: `1px solid ${D.border}`, width: 36, height: 36, borderRadius: 9, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Notifications List */}
        <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>
          {displayNotifs.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: D.roseL, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={D.rose} strokeWidth="1.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              </div>
              <div style={{ fontWeight: 700, color: D.muted, fontSize: 14, marginBottom: 6 }}>No notifications</div>
              <div style={{ fontSize: 12, color: D.subtle }}>Order updates will appear here</div>
            </div>
          ) : displayNotifs.map(n => {
            const isOrder = n.type === "order";
            const waAdminMsg = encodeURIComponent(`*Buyline Alert*\n\n${n.msg}`);
            const emoji = isOrder ? "" : n.msg?.includes("Delivered") ? "" : n.msg?.includes("Shipped") ? "" : n.msg?.includes("Approved") || n.msg?.includes("Confirmed") ? "" : n.msg?.includes("Cancelled") || n.msg?.includes("Rejected") ? "" : "";
            return (
              <div key={n._id} style={{ background: n.read ? D.white : "#fff8ee", border: `1px solid ${n.read ? D.border : "#cfcfcf"}`, borderRadius: 12, padding: "12px 14px", marginBottom: 8 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: isOrder ? "#fef3c7" : "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 17 }}>
                    {emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 12, color: D.dark, lineHeight: 1.5 }}>{n.msg}</div>
                    <div style={{ fontSize: 10, color: D.subtle, marginTop: 3 }}>{new Date(n.at).toLocaleString("en-PK")}</div>
                    <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                      {admin && (
                        <a href={`https://wa.me/${wa}?text=${waAdminMsg}`} target="_blank" rel="noreferrer"
                          style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "#25d366", color: "#fff", borderRadius: 8, fontWeight: 700, fontSize: 11, textDecoration: "none" }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.524 3.655 1.435 5.168L2 22l4.975-1.304A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.522 2 12 2h-.001z"/></svg>
                          WhatsApp Us
                        </a>
                      )}
                      <button onClick={() => deleteNotif(n._id)} style={{ padding: "6px 12px", background: D.roseL || "#fee2e2", border: `1px solid ${D.roseB || "#fecaca"}`, color: D.roseD || "#dc2626", borderRadius: 8, fontWeight: 700, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                        Delete
                      </button>
                    </div>
                  </div>
                  {!n.read && <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444", flexShrink: 0, marginTop: 4 }} />}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{ padding: "10px 18px", borderTop: `1px solid ${D.border}`, background: D.bg, display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={D.subtle} strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span style={{ fontSize: 11, color: D.subtle }}>Message us on WhatsApp for order status</span>
        </div>
      </div>
    </>
  );
}

// ── Navbar (Fully Responsive) ─────────────────────────────────
// ── Cart Drawer ───────────────────────────────────────────────
function CartDrawer({ open, onClose, go, onProductView }) {
  const D = useD();
  const { cart, removeFromCart, updateCartQty, clearCart, cartTotal, storeInfo, placeCartOrder } = useApp();
  const { list: toastList, add: addToast } = useToast();
  const { confirm, ConfirmModal } = useConfirm();

  // Active tab: "cart" | "orders"
  const [tab, setTab] = useState("cart");

  // My Orders — localStorage se
  const [myOrders, setMyOrders] = useState(() => {
    try { return JSON.parse(localStorage.getItem("bl5_myOrders") || "[]"); } catch { return []; }
  });

  // Single product order place hone par refresh karo
  useEffect(() => {
    const refresh = () => {
      try { setMyOrders(JSON.parse(localStorage.getItem("bl5_myOrders") || "[]")); } catch {}
    };
    window.addEventListener("bl-order-placed", refresh);
    window.addEventListener("bl-orders-updated", refresh);
    return () => { window.removeEventListener("bl-order-placed", refresh); window.removeEventListener("bl-orders-updated", refresh); };
  }, []);

  const si = storeInfo || getStoreInfo();
  const dType = si.deliveryType || "free";
  const dCharge = Number(si.deliveryCharge) || 0;
  const dThreshold = Number(si.freeDeliveryThreshold) || 5000;

  let deliveryCost = 0;
  let progressPct = 0;
  let progressMsg = "";

  if (dType === "free") {
    deliveryCost = 0; progressPct = 100;
    progressMsg = "Delivery is completely free!";
  } else if (dType === "charges") {
    deliveryCost = cart.length > 0 ? dCharge : 0; progressPct = 100;
    progressMsg = cart.length > 0 ? `Delivery charges: PKR ${(dCharge || 0).toLocaleString()}` : "";
  } else {
    if (cartTotal >= dThreshold) {
      deliveryCost = 0; progressPct = 100;
      progressMsg = "You qualify for free delivery!";
    } else {
      deliveryCost = dCharge;
      progressPct = Math.min((cartTotal / dThreshold) * 100, 100);
      progressMsg = `Add PKR ${(dThreshold - cartTotal).toLocaleString()} more for free delivery!`;
    }
  }

  const grandTotal = cartTotal + deliveryCost;

  // Checkout state
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [orderDone, setOrderDone] = useState(null);
  const [cf, setCf] = useState({ name: "", phone: "", address: "", payment: "Cash on Delivery", notes: "" });
  const [cfErr, setCfErr] = useState({});
  const [notifPerm, setNotifPerm] = useState(() => { try { return Notification.permission; } catch { return "denied"; } });

  const requestNotif = () => {
    try {
      Notification.requestPermission().then(p => {
        setNotifPerm(p);
        if (p === "granted") new Notification("Notifications On!", { body: "You'll now receive all Buyline updates!", icon: "/buyline-icon-192.png" });
      });
    } catch(e) {}
  };

  const validateCheckout = () => {
    const errs = {};
    if (!cf.name.trim()) errs.name = "Please enter your name";
    if (!cf.phone.trim() || !/^[0-9]{10,11}$/.test(cf.phone.replace(/-/g, ""))) errs.phone = "Please enter a valid phone number";
    if (!cf.address.trim()) errs.address = "Please enter your address";
    setCfErr(errs);
    return Object.keys(errs).length === 0;
  };

  const orderViaWA = () => {
    if (!validateCheckout()) return;
    const orderId = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const shortId = orderId.slice(-6).toUpperCase();
    const cartSnapshot = [...cart];
    const cartOrderData = {
      _id: orderId,
      orderType: "cart",
      userName: cf.name,
      phone: cf.phone,
      address: cf.address,
      paymentMethod: cf.payment,
      notes: cf.notes || "",
      cartItems: cartSnapshot.map(i => ({ productId: i._id, productName: i.name, productCode: i.productCode || "", price: i.price, qty: i.qty })),
      productName: cartSnapshot.length === 1 ? cartSnapshot[0].name : `${cartSnapshot.length} items (Cart Order)`,
      productId: cartSnapshot[0]?._id || "",
      quantity: cartSnapshot.reduce((s, i) => s + i.qty, 0),
      totalPrice: grandTotal,
      discount: 0,
      deliveryCharge: deliveryCost,
    };
    try { placeCartOrder(cartOrderData); } catch(e) {}

    // Save to localStorage "My Orders"
    const newOrder = {
      _id: orderId,
      shortId,
      userName: cf.name,
      phone: cf.phone,
      address: cf.address,
      paymentMethod: cf.payment,
      notes: cf.notes || "",
      items: cartSnapshot.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
      totalPrice: grandTotal,
      deliveryCharge: deliveryCost,
      status: "Pending",
      placedAt: new Date().toISOString(),
    };
    const prev = JSON.parse(localStorage.getItem("bl5_myOrders") || "[]");
    const updated = [newOrder, ...prev];
    localStorage.setItem("bl5_myOrders", JSON.stringify(updated));
    setMyOrders(updated);

    // Browser notification
    try {
      if (Notification.permission === "granted") {
        new Notification("Order Placed!", { body: `Order #${shortId} received. Our team will confirm it shortly!`, icon: "/buyline-icon-192.png", tag: "bl-cart-order" });
      } else if (Notification.permission === "default") {
        Notification.requestPermission().then(p => { setNotifPerm(p); if (p === "granted") new Notification("Order Placed!", { body: `Order #${shortId} received!`, icon: "/buyline-icon-192.png" }); });
      }
    } catch(e) {}

    const cartBuyingCode = newOrder.buyingCode || shortId;
    let msg = `*Cart Order — Buyline*\n*Tracking Code: ${cartBuyingCode}*\n*Order ID: #${shortId}*\n\n`;
    msg += `*Name:* ${cf.name}\n*Phone:* ${cf.phone}\n*Delivery Address:* ${cf.address}\n*Payment Method:* ${cf.payment}\n`;
    if (cf.notes) msg += `*Note:* ${cf.notes}\n`;
    msg += `\n*Products:*\n`;
    cartSnapshot.forEach((item, i) => {
      msg += `${i + 1}. ${item.name}`;
      if (item.productCode) msg += ` (${item.productCode})`;
      msg += `\n   Qty: ${item.qty} × PKR ${(item.price || 0).toLocaleString()} = PKR ${(item.qty * item.price).toLocaleString()}\n`;
    });
    msg += `\nSubtotal: PKR ${(cartTotal || 0).toLocaleString()}`;
    msg += deliveryCost > 0 ? `\nDelivery: PKR ${(deliveryCost || 0).toLocaleString()}` : `\nDelivery: Free`;
    msg += `\n*Total: PKR ${(grandTotal || 0).toLocaleString()}*`;
    msg += `\n\n_Save Order ID #${shortId} to track your order_\n\nThank you!`;

    clearCart();
    setOrderDone(newOrder);
    setCheckoutMode(false);
    // Auto WhatsApp open — food panda style
    window.open(`https://wa.me/${si.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  // Reset when drawer closes
  useEffect(() => {
    if (!open) { setCheckoutMode(false); setOrderDone(null); }
  }, [open]);

  if (!open) return null;

  // ── Order Done Screen ──
  if (orderDone) return (
    <>
      <div onClick={() => { setOrderDone(null); onClose(); }} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", zIndex: 900, backdropFilter: "blur(2px)" }} />
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: "min(400px, 100vw)", background: D.white, zIndex: 901, display: "flex", flexDirection: "column", boxShadow: "-8px 0 40px rgba(0,0,0,.18)", animation: "slideInR .25s ease", overflowY: "auto" }}>
        <div style={{ padding: "16px 18px", borderBottom: `1px solid ${D.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", background: D.bg }}>
          <div style={{ fontWeight: 900, fontSize: 16, color: D.dark }}>Order Placed!</div>
          <button onClick={() => { setOrderDone(null); onClose(); }} style={{ background: "none", border: `1px solid ${D.border}`, width: 34, height: 34, borderRadius: 9, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div style={{ flex: 1, padding: "24px 18px", textAlign: "center" }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#f0fdf4", border: "3px solid #bbf7d0", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h3 style={{ margin: "0 0 6px", color: D.dark, fontWeight: 900, fontSize: 18 }}>Thank you, {orderDone.userName}!</h3>
          <p style={{ color: D.muted, fontSize: 13, margin: "0 0 16px" }}>Your order has been received successfully!</p>
          <div style={{ background: D.roseL, border: `1px solid ${D.roseB}`, borderRadius: 12, padding: "14px 16px", marginBottom: 14, textAlign: "left" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontWeight: 800, color: D.rose, fontSize: 15 }}>Order #{orderDone.shortId}</span>
              <span style={{ background: "#fef3c7", color: "#92400e", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 20 }}>Pending</span>
            </div>
            {orderDone.items.map((it, i) => (
              <div key={i} style={{ fontSize: 12, color: D.muted, marginBottom: 2 }}>• {it.name} ×{it.qty} — PKR {(it.price * it.qty).toLocaleString()}</div>
            ))}
            <div style={{ height: 1, background: D.border, margin: "8px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontWeight: 700, color: D.muted, fontSize: 13 }}>Total</span>
              <span style={{ fontWeight: 900, color: D.rose, fontSize: 15 }}>PKR {(orderDone.totalPrice || 0).toLocaleString()}</span>
            </div>
          </div>
          <AdBanner position="after-order" />
          {/* Notification button */}
          {notifPerm === "default" && (
            <button onClick={requestNotif} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "11px 18px", background: "#eff6ff", border: "1.5px solid #bfdbfe", borderRadius: 10, cursor: "pointer", marginBottom: 10, fontFamily: "inherit", fontSize: 13, fontWeight: 700, color: "#1d4ed8", justifyContent: "center", WebkitTapHighlightColor: "transparent" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              Turn On Order Notifications
            </button>
          )}
          {notifPerm === "granted" && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center", color: "#15803d", fontSize: 12, fontWeight: 700, marginBottom: 10 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              Notifications On
            </div>
          )}
          {/* WhatsApp message button */}
          <a href={`https://wa.me/${si.whatsapp}?text=${encodeURIComponent(`*Please Confirm My Order — Buyline*\n\nHello! I have placed an order:\n\n*Order ID:* #${orderDone.shortId}\n*Name:* ${orderDone.userName}\n*Phone:* ${orderDone.phone}\n*Payment:* ${orderDone.paymentMethod}\n*Delivery:* ${orderDone.deliveryCharge > 0 ? `PKR ${(orderDone.deliveryCharge || 0).toLocaleString()}` : "Free"}\n*Total:* PKR ${(orderDone.totalPrice || 0).toLocaleString()}\n\n*Address:* ${orderDone.address}\n\nThank you!`)}`} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "14px", background: "#25d366", color: "#fff", borderRadius: 12, fontWeight: 800, fontSize: 15, textDecoration: "none", width: "100%", boxSizing: "border-box", boxShadow: "0 4px 15px rgba(37,211,102,.3)", marginBottom: 10 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.524 3.655 1.435 5.168L2 22l4.975-1.304A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.522 2 12 2h-.001z"/></svg>
            Message Us on WhatsApp
          </a>
          <button onClick={() => { setOrderDone(null); setTab("orders"); }} style={{ width: "100%", padding: "10px", background: D.bgAlt, border: `1px solid ${D.border}`, borderRadius: 10, fontWeight: 700, fontSize: 13, cursor: "pointer", color: D.muted, fontFamily: "inherit" }}>
            View My Orders
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      <ConfirmModal />
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", zIndex: 900, backdropFilter: "blur(2px)" }} />
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: "min(400px, 100vw)", background: D.white, zIndex: 901, display: "flex", flexDirection: "column", boxShadow: "-8px 0 40px rgba(0,0,0,.18)", animation: "slideInR .25s ease" }}>

        {/* Header */}
        <div style={{ padding: "12px 18px", borderBottom: `1px solid ${D.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", background: D.bg }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: 16, color: D.dark }}>Shopping</div>
            <div style={{ fontSize: 11, color: D.muted }}>{cart.reduce((s, i) => s + i.qty, 0)} {cart.reduce((s, i) => s + i.qty, 0) === 1 ? "item" : "items"} in cart</div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {/* Notification bell button */}
            <button onClick={requestNotif} title={notifPerm === "granted" ? "Notifications On" : "Turn On Notifications"} style={{ background: notifPerm === "granted" ? "#f0fdf4" : D.bgAlt, border: `1px solid ${notifPerm === "granted" ? "#bbf7d0" : D.border}`, width: 34, height: 34, borderRadius: 9, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", WebkitTapHighlightColor: "transparent" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={notifPerm === "granted" ? "#15803d" : D.muted} strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              {notifPerm === "default" && <span style={{ position: "absolute", top: 6, right: 6, width: 7, height: 7, background: D.rose, borderRadius: "50%", border: "1.5px solid #fff" }} />}
            </button>
            <button onClick={onClose} style={{ background: "none", border: `1px solid ${D.border}`, width: 34, height: 34, borderRadius: 9, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", WebkitTapHighlightColor: "transparent" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: `1px solid ${D.border}`, background: D.bg }}>
          {[
            { key: "cart", label: "Cart", badge: cart.reduce((s, i) => s + i.qty, 0) },
            { key: "orders", label: "My Orders", badge: myOrders.length },
          ].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{ flex: 1, padding: "11px 6px", background: "none", border: "none", borderBottom: tab === t.key ? `2.5px solid ${D.rose}` : "2.5px solid transparent", fontWeight: tab === t.key ? 800 : 600, fontSize: 13, color: tab === t.key ? D.rose : D.muted, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 5, transition: "all .15s", WebkitTapHighlightColor: "transparent" }}>
              {t.label}
              {t.badge > 0 && <span style={{ background: tab === t.key ? D.rose : D.border, color: tab === t.key ? "#fff" : D.muted, fontSize: 10, fontWeight: 800, padding: "1px 6px", borderRadius: 10 }}>{t.badge}</span>}
            </button>
          ))}
        </div>

        {/* ── TAB: CART ── */}
        {tab === "cart" && (
          <>
            {cart.length > 0 && progressMsg && (
              <div style={{ padding: "9px 18px", background: deliveryCost === 0 ? "#f0fdf4" : D.roseL, borderBottom: `1px solid ${D.border}` }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: deliveryCost === 0 ? "#15803d" : D.roseD, marginBottom: dType === "threshold" ? 6 : 0 }}>{progressMsg}</div>
                {dType === "threshold" && (
                  <div style={{ height: 5, background: D.border, borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${progressPct}%`, background: progressPct >= 100 ? "#22c55e" : D.goldShine, borderRadius: 3, transition: "width .4s" }} />
                  </div>
                )}
              </div>
            )}
            <div style={{ flex: 1, overflowY: "auto", padding: "12px 18px" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 20px" }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={D.border} strokeWidth="1.5" style={{ display: "block", margin: "0 auto 16px" }}><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                  <div style={{ fontWeight: 700, color: D.muted, fontSize: 14 }}>Your cart is empty</div>
                  <button onClick={onClose} style={{ marginTop: 16, padding: "9px 22px", background: D.goldShine, color: "#fff", border: "none", borderRadius: 9, fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>Start Shopping</button>
                </div>
              ) : cart.map(item => (
                <div key={item._id} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: `1px solid ${D.border}` }}>
                  <img src={item.image} alt={item.name} onClick={() => { if (onProductView) { onProductView(item._id); onClose(); } }} style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 9, border: `1px solid ${D.border}`, flexShrink: 0, cursor: onProductView ? "pointer" : "default" }} onError={e => e.target.src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=200&q=80"} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div onClick={() => { if (onProductView) { onProductView(item._id); onClose(); } }} style={{ fontWeight: 700, fontSize: 13, color: D.dark, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", cursor: onProductView ? "pointer" : "default", textDecoration: onProductView ? "underline" : "none", textDecorationColor: D.rose }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: D.muted }}>{item.productCode}</div>
                    <div style={{ fontWeight: 900, fontSize: 14, color: D.rose, marginTop: 4 }}>PKR {(item.price * item.qty).toLocaleString()}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", border: `1px solid ${D.border}`, borderRadius: 8, overflow: "hidden" }}>
                        <button onClick={() => updateCartQty(item._id, item.qty - 1)} style={{ width: 28, height: 28, background: D.bg, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 16, color: D.dark, display: "flex", alignItems: "center", justifyContent: "center", WebkitTapHighlightColor: "transparent" }}>-</button>
                        <span style={{ padding: "0 10px", fontSize: 13, fontWeight: 700 }}>{item.qty}</span>
                        <button onClick={() => updateCartQty(item._id, item.qty + 1)} disabled={item.qty >= item.maxQty} style={{ width: 28, height: 28, background: D.bg, border: "none", cursor: item.qty >= item.maxQty ? "not-allowed" : "pointer", fontWeight: 700, fontSize: 16, color: item.qty >= item.maxQty ? D.subtle : D.dark, display: "flex", alignItems: "center", justifyContent: "center", WebkitTapHighlightColor: "transparent" }}>+</button>
                      </div>
                      <button onClick={() => removeFromCart(item._id)} style={{ background: "none", border: "none", cursor: "pointer", color: D.red, padding: 4 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div style={{ padding: "14px 18px", borderTop: `1px solid ${D.border}`, background: D.bg }}>
                {!checkoutMode ? (
                  <>
                    <div style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: D.muted, marginBottom: 5 }}>
                        <span>Subtotal</span><span>PKR {(cartTotal || 0).toLocaleString()}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8 }}>
                        <span style={{ color: deliveryCost === 0 ? "#15803d" : D.muted }}>Delivery</span>
                        <span style={{ fontWeight: 700, color: deliveryCost === 0 ? "#15803d" : D.dark }}>{deliveryCost === 0 ? "Free" : `PKR ${(deliveryCost || 0).toLocaleString()}`}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${D.border}`, paddingTop: 8 }}>
                        <span style={{ fontWeight: 800, fontSize: 15 }}>Total</span>
                        <span style={{ fontWeight: 900, fontSize: 18, color: D.rose }}>PKR {(grandTotal || 0).toLocaleString()}</span>
                      </div>
                    </div>
                    <button onClick={() => setCheckoutMode(true)} style={{ width: "100%", padding: "13px", background: `linear-gradient(135deg,#111111,#000000)`, color: "#fff", border: "none", borderRadius: 10, fontWeight: 800, fontSize: 14, cursor: "pointer", fontFamily: "inherit", marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                      Checkout
                    </button>
                    <button onClick={clearCart} style={{ width: "100%", padding: "9px", background: "none", color: D.muted, border: `1px solid ${D.border}`, borderRadius: 9, fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>Clear Cart</button>
                  </>
                ) : (
                  <div style={{ overflowY: "auto", maxHeight: "55vh" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                      <button onClick={() => setCheckoutMode(false)} style={{ background: D.bgAlt, border: `1px solid ${D.border}`, borderRadius: 8, width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
                      </button>
                      <div style={{ fontWeight: 800, fontSize: 14, color: D.dark }}>Delivery Details</div>
                    </div>
                    <div style={{ background: D.roseL, border: `1px solid ${D.roseB}`, borderRadius: 9, padding: "10px 12px", marginBottom: 12, fontSize: 12 }}>
                      <div style={{ fontWeight: 800, color: D.roseD, marginBottom: 3 }}>{cart.length} items · PKR {(grandTotal || 0).toLocaleString()}</div>
                      <div style={{ color: D.muted, lineHeight: 1.5 }}>{cart.map(i => `${i.name} ×${i.qty}`).join(", ")}</div>
                    </div>
                    {[
                      { key: "name", label: "Your Name *", placeholder: "Enter your full name", type: "text" },
                      { key: "phone", label: "Phone Number *", placeholder: "03XX-XXXXXXX", type: "tel" },
                      { key: "address", label: "Delivery Address *", placeholder: "House no., street, city", type: "text" },
                    ].map(({ key, label, placeholder, type }) => (
                      <div key={key} style={{ marginBottom: 10 }}>
                        <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: D.muted, textTransform: "uppercase", letterSpacing: .7, marginBottom: 4 }}>{label}</label>
                        <input value={cf[key]} onChange={e => setCf(x => ({ ...x, [key]: e.target.value }))} placeholder={placeholder} type={type}
                          style={{ width: "100%", padding: "10px 12px", border: `1.5px solid ${cfErr[key] ? D.red : D.border}`, borderRadius: 8, fontSize: 13, outline: "none", fontFamily: "inherit", background: D.white, color: D.text, boxSizing: "border-box" }} />
                        {cfErr[key] && <div style={{ fontSize: 11, color: D.red, marginTop: 2, fontWeight: 700 }}>{cfErr[key]}</div>}
                      </div>
                    ))}
                    <div style={{ marginBottom: 10 }}>
                      <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: D.muted, textTransform: "uppercase", letterSpacing: .7, marginBottom: 4 }}>Payment Method</label>
                      <select value={cf.payment} onChange={e => setCf(x => ({ ...x, payment: e.target.value }))} style={{ width: "100%", padding: "10px 12px", border: `1.5px solid ${D.border}`, borderRadius: 8, fontSize: 13, fontFamily: "inherit", background: D.white, color: D.text, outline: "none" }}>
                        <option>Cash on Delivery</option><option>EasyPaisa</option><option>JazzCash</option><option>Bank Transfer</option>
                      </select>
                    </div>
                    <div style={{ marginBottom: 12 }}>
                      <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: D.muted, textTransform: "uppercase", letterSpacing: .7, marginBottom: 4 }}>Special Note (Optional)</label>
                      <textarea value={cf.notes} onChange={e => setCf(x => ({ ...x, notes: e.target.value }))} placeholder="Any special instructions..." rows={2} style={{ width: "100%", padding: "10px 12px", border: `1.5px solid ${D.border}`, borderRadius: 8, fontSize: 13, fontFamily: "inherit", background: D.white, color: D.text, outline: "none", resize: "none", boxSizing: "border-box" }} />
                    </div>
                    <button onClick={orderViaWA} style={{ width: "100%", padding: "13px", background: "#25d366", color: "#fff", border: "none", borderRadius: 10, fontWeight: 800, fontSize: 14, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.524 3.655 1.435 5.168L2 22l4.975-1.304A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.522 2 12 2h-.001z"/></svg>
                      Send Order on WhatsApp — PKR {(grandTotal || 0).toLocaleString()}
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* ── TAB: MY ORDERS ── */}
        {tab === "orders" && (
          <div style={{ flex: 1, overflowY: "auto", padding: "14px 18px" }}>
            {myOrders.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px" }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={D.border} strokeWidth="1.5" style={{ display: "block", margin: "0 auto 16px" }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                <div style={{ fontWeight: 700, color: D.muted, fontSize: 14, marginBottom: 6 }}>No orders found</div>
                <div style={{ fontSize: 12, color: D.subtle }}>No orders have been placed on this device yet</div>
              </div>
            ) : myOrders.map(ord => (
              <div key={ord._id} style={{ background: D.white, border: `1px solid ${D.border}`, borderRadius: 12, padding: "14px", marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontWeight: 800, color: D.rose, fontSize: 14 }}>Order #{ord.shortId}</div>
                    <div style={{ fontSize: 11, color: D.subtle, marginTop: 1 }}>{new Date(ord.placedAt).toLocaleDateString("ur-PK", { day: "numeric", month: "short", year: "numeric" })}</div>
                  </div>
                  <span style={{ background: ord.status === "Delivered" ? "#f0fdf4" : ord.status === "Rejected" ? "#fff1f2" : "#fef3c7", color: ord.status === "Delivered" ? "#15803d" : ord.status === "Rejected" ? "#9f1239" : "#92400e", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 20, flexShrink: 0 }}>
                    {ord.status}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: D.muted, marginBottom: 8, lineHeight: 1.6 }}>
                  {ord.items.map((it, i) => <div key={i}>• {it.name} ×{it.qty} — PKR {(it.price * it.qty).toLocaleString()}</div>)}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${D.border}`, paddingTop: 8 }}>
                  <span style={{ fontSize: 12, color: D.muted }}>{ord.paymentMethod}</span>
                  <span style={{ fontWeight: 900, color: D.rose, fontSize: 14 }}>PKR {(ord.totalPrice || 0).toLocaleString()}</span>
                </div>
                {/* Cancel — Pending ke liye | Delete — Delivered/Cancelled/Rejected ke liye */}
                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  {ord.status === "Pending" && (
                    <button onClick={async () => {
                      if (await confirm("Do you want to cancel this order?")) {
                        try {
                          const prev = JSON.parse(localStorage.getItem("bl5_myOrders") || "[]");
                          const updated = prev.map(x => x._id === ord._id ? { ...x, status: "Cancelled" } : x);
                          localStorage.setItem("bl5_myOrders", JSON.stringify(updated));
                          setMyOrders(updated);
                        } catch(e) {}
                      }
                    }} style={{ flex: 1, padding: "7px", background: "#fff1f2", border: "1.5px solid #fecdd3", borderRadius: 8, color: "#9f1239", fontWeight: 800, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
                      Cancel Order
                    </button>
                  )}
                  {(ord.status === "Delivered" || ord.status === "Cancelled" || ord.status === "Rejected") && (
                    <button onClick={async () => {
                      if (await confirm("Remove this order from the list?")) {
                        try {
                          const prev = JSON.parse(localStorage.getItem("bl5_myOrders") || "[]");
                          const updated = prev.filter(x => x._id !== ord._id);
                          localStorage.setItem("bl5_myOrders", JSON.stringify(updated));
                          setMyOrders(updated);
                        } catch(e) {}
                      }
                    }} style={{ flex: 1, padding: "7px", background: "#f0fdf4", border: "1.5px solid #bbf7d0", borderRadius: 8, color: "#166534", fontWeight: 800, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
                      Remove From List
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}


// ── Featured Section Search Bar ───────────────────────────────
function FeaturedSearchBar({ onSearch, D, isMobile, allProducts }) {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const inputRef = React.useRef(null);

  const doSearch = (term) => {
    if (!term.trim()) return;
    onSearch(term.trim());
    setQ("");
    setOpen(false);
  };

  React.useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 60);
  }, [open]);

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{ display: "flex", alignItems: "center", gap: 7, padding: isMobile ? "8px 14px" : "9px 18px", background: "#fff", border: `1.5px solid ${D.rose}`, borderRadius: 24, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: isMobile ? 12 : 13, color: D.rose, boxShadow: "0 2px 10px rgba(17,17,17,.12)", transition: "all .15s", WebkitTapHighlightColor: "transparent" }}
        onMouseEnter={e => { e.currentTarget.style.background = D.roseL; }}
        onMouseLeave={e => { e.currentTarget.style.background = "#fff"; }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={D.rose} strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        {isMobile ? "Search" : "Search Products"}
      </button>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff", border: `2px solid ${D.rose}`, borderRadius: 24, padding: "6px 6px 6px 14px", boxShadow: "0 4px 16px rgba(17,17,17,.15)", flex: isMobile ? 1 : "none", minWidth: isMobile ? 0 : 240, maxWidth: isMobile ? "100%" : 320 }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={D.rose} strokeWidth="2.5" style={{ flexShrink: 0 }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input
        ref={inputRef}
        value={q}
        onChange={e => setQ(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter") doSearch(q); if (e.key === "Escape") { setOpen(false); setQ(""); } }}
        placeholder="Search products..."
        style={{ flex: 1, border: "none", outline: "none", fontSize: 13, fontFamily: "inherit", color: "#111111", fontWeight: 600, minWidth: 0, background: "transparent" }}
      />
      {q && (
        <button onClick={() => setQ("")} style={{ background: "none", border: "none", cursor: "pointer", color: "#aaa", padding: "2px 4px", display: "flex", flexShrink: 0 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      )}
      <button onClick={() => doSearch(q)} style={{ background: D.goldShine, border: "none", borderRadius: 18, padding: "6px 14px", cursor: "pointer", fontWeight: 800, fontSize: 12, color: "#fff", fontFamily: "inherit", flexShrink: 0 }}>
        GO
      </button>
      <button onClick={() => { setOpen(false); setQ(""); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#aaa", padding: "2px 4px", display: "flex", flexShrink: 0 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
  );
}

// ── Search Overlay (Full-screen, with Voice Search) ──────────
function SearchOverlay({ onClose, onSearch, allProducts }) {
  const D = useD();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const [q, setQ] = React.useState("");
  const [listening, setListening] = React.useState(false);
  const [recentSearches, setRecentSearches] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem("bl5_recentSearches") || "[]"); } catch { return []; }
  });
  const inputRef = React.useRef(null);
  const recogRef = React.useRef(null);

  React.useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 80);
    return () => { if (recogRef.current) recogRef.current.abort(); };
  }, []);

  // Filtered suggestions
  const cats = [...new Set((allProducts || []).map(p => p.category).filter(Boolean))].sort();
  const suggestions = q.trim().length > 0
    ? (allProducts || []).filter(p =>
        p.name?.toLowerCase().includes(q.toLowerCase()) ||
        p.category?.toLowerCase().includes(q.toLowerCase()) ||
        p.description?.toLowerCase().includes(q.toLowerCase()) ||
        (p.productCode && p.productCode.toLowerCase().includes(q.toLowerCase()))
      ).slice(0, 6)
    : [];

  const saveSearch = (term) => {
    if (!term.trim()) return;
    const updated = [term, ...recentSearches.filter(s => s !== term)].slice(0, 6);
    setRecentSearches(updated);
    localStorage.setItem("bl5_recentSearches", JSON.stringify(updated));
  };

  const doSearch = (term) => {
    if (!term.trim()) return;
    saveSearch(term.trim());
    onSearch(term.trim());
    onClose();
  };

  const startVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Your browser does not support voice search. Please use Chrome."); return; }
    const recog = new SR();
    recog.lang = "ur-PK";
    recog.continuous = false;
    recog.interimResults = false;
    recogRef.current = recog;
    recog.onstart = () => setListening(true);
    recog.onresult = (e) => {
      const spoken = e.results[0][0].transcript;
      setQ(spoken);
      setListening(false);
      setTimeout(() => doSearch(spoken), 300);
    };
    recog.onerror = () => setListening(false);
    recog.onend = () => setListening(false);
    recog.start();
  };

  const stopVoice = () => {
    if (recogRef.current) recogRef.current.abort();
    setListening(false);
  };

  const clearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem("bl5_recentSearches");
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: D.white, display: "flex", flexDirection: "column", animation: "blFadeIn .15s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: isMobile ? "10px 12px" : "14px max(20px, calc((100vw - 900px) / 2))", borderBottom: `1px solid ${D.border}`, background: D.white, flexShrink: 0 }}>
        <button onClick={onClose} style={{ width: 38, height: 38, borderRadius: 10, background: D.bgAlt, border: `1px solid ${D.border}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        {/* Search Input */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", background: D.bgAlt, border: `2px solid ${D.rose}`, borderRadius: 12, padding: "0 12px", gap: 8, height: 46 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={D.rose} strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input
            ref={inputRef}
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") doSearch(q); if (e.key === "Escape") onClose(); }}
            placeholder="Search products or categories..."
            style={{ flex: 1, border: "none", background: "transparent", outline: "none", fontSize: 15, fontFamily: "inherit", color: D.text, fontWeight: 600 }}
          />
          {q && (
            <button onClick={() => setQ("")} style={{ background: "none", border: "none", cursor: "pointer", color: D.subtle, padding: 2, display: "flex" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          )}
        </div>
        {/* Voice Search Button */}
        <button
          onClick={listening ? stopVoice : startVoice}
          title={listening ? "Stop" : "Search by voice"}
          style={{ width: 46, height: 46, borderRadius: 12, background: listening ? "#fef2f2" : D.bgAlt, border: `2px solid ${listening ? "#ef4444" : D.border}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all .2s" }}>
          {listening
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="#ef4444" style={{ animation: "blPulse 1s infinite" }}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2" fill="none" stroke="#ef4444" strokeWidth="2"/><line x1="12" y1="19" x2="12" y2="23" stroke="#ef4444" strokeWidth="2"/><line x1="8" y1="23" x2="16" y2="23" stroke="#ef4444" strokeWidth="2"/></svg>
            : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
          }
        </button>
      </div>

      {/* Voice Listening Indicator */}
      {listening && (
        <div style={{ background: "#fef2f2", borderBottom: `1px solid #fecdd3`, padding: "10px 20px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
            {[0, 1, 2, 3].map(i => (
              <div key={i} style={{ width: 4, background: "#ef4444", borderRadius: 2, animation: `blPulse .8s ${i * 0.15}s infinite`, height: [12, 20, 16, 10][i] }} />
            ))}
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#dc2626" }}>Listening... speak now</span>
        </div>
      )}

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", padding: isMobile ? "14px 12px" : "24px max(24px, calc((100vw - 900px) / 2))" }}>

        {/* Live Suggestions */}
        {suggestions.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: D.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Products Found</div>
            {suggestions.map(p => {
              const hasSale = p.salePrice && p.salePrice < p.price;
              const dispPrice = hasSale ? p.salePrice : p.price;
              const discPct = hasSale ? Math.round((1 - p.salePrice / p.price) * 100) : 0;
              return (
                <button key={p._id} onClick={() => doSearch(p.name)}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", background: D.white, border: `1px solid ${D.border}`, borderRadius: 10, cursor: "pointer", marginBottom: 8, fontFamily: "inherit", textAlign: "left", transition: "all .12s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = D.rose; e.currentTarget.style.background = D.roseL; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = D.border; e.currentTarget.style.background = D.white; }}>
                  <img src={prodImg(p)} alt={p.name} style={{ width: 44, height: 44, objectFit: "cover", borderRadius: 8, border: `1px solid ${D.border}`, flexShrink: 0 }} onError={e => e.target.src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=60&q=80"} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: D.dark, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: D.muted }}>{p.category}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontWeight: 900, fontSize: 14, color: D.rose }}>PKR {dispPrice?.toLocaleString()}</div>
                    {hasSale && <div style={{ fontSize: 10, background: "#ef4444", color: "#fff", padding: "1px 6px", borderRadius: 10, fontWeight: 800 }}>{discPct}% OFF</div>}
                  </div>
                </button>
              );
            })}
            <button onClick={() => doSearch(q)}
              style={{ width: "100%", padding: "11px", background: D.goldShine, color: "#fff", border: "none", borderRadius: 10, fontWeight: 800, fontSize: 13, cursor: "pointer", fontFamily: "inherit", marginTop: 4 }}>
              "{q}" — view all results →
            </button>
          </div>
        )}

        {/* No results */}
        {q.trim().length > 0 && suggestions.length === 0 && (
          <div style={{ textAlign: "center", padding: "30px 20px", color: D.subtle }}>
            <div style={{ marginBottom: 10, color: "#9e9ea0" }}><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
            <div style={{ fontWeight: 700, color: D.dark, fontSize: 15 }}>No products found</div>
            <div style={{ fontSize: 13, marginTop: 4 }}>"{q}" — no matches found</div>
          </div>
        )}

        {/* Recent Searches */}
        {!q && recentSearches.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: D.muted, textTransform: "uppercase", letterSpacing: 1 }}>Recent Searches</div>
              <button onClick={clearRecent} style={{ fontSize: 11, color: D.subtle, background: "none", border: "none", cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}>Clear</button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {recentSearches.map((s, i) => (
                <button key={i} onClick={() => doSearch(s)}
                  style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: D.bgAlt, border: `1px solid ${D.border}`, borderRadius: 22, fontSize: 13, fontWeight: 700, color: D.dark, cursor: "pointer", fontFamily: "inherit" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-5"/></svg>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Popular Categories */}
        {!q && cats.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: D.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Categories</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {cats.map(c => (
                <button key={c} onClick={() => doSearch(c)}
                  style={{ padding: "9px 16px", background: D.roseL, border: `1.5px solid ${D.roseB}`, borderRadius: 22, fontSize: 13, fontWeight: 700, color: D.roseD, cursor: "pointer", fontFamily: "inherit", transition: "all .12s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = D.rose; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = D.roseL; e.currentTarget.style.color = D.roseD; }}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick Tips */}
        {!q && (
          <div style={{ background: D.bgAlt, borderRadius: 12, padding: "14px 16px", border: `1px solid ${D.border}` }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: D.dark, marginBottom: 8 }}>Search Tips</div>
            <div style={{ fontSize: 12, color: D.muted, lineHeight: 1.8 }}>
              • Type a product name (e.g. "Lawn Suit")<br/>
              • Search by category (e.g. "Electronics")<br/>
              • Search by product code (e.g. "BL-1013")<br/>
              • Use the mic button for voice search
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Nav({ page, go, onProductView }) {
  const D = useD();
  const { unread, admin, wishlist, cartCount, storeInfo, active } = useApp();
  const navSi = storeInfo || getStoreInfo();
  const bp = useBreakpoint();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [messengerOpen, setMessengerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const isMobile = bp === "mobile";
  const isTablet = bp === "tablet";
  const [vw, setVw] = useState(typeof window !== "undefined" ? window.innerWidth : 1280);
  useEffect(() => {
    const f = () => setVw(window.innerWidth);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  // Wide enough for the centered search bar in the header
  const showSearchBar = !isMobile && vw >= 900;
  // Small tablet (640-760px) par buttons 34px, bari screens par 38px
  const btnSz = isTablet ? 34 : 38;
  const navGap = isMobile ? 6 : (isTablet ? 5 : 8);

  // Customer myOrders count for badge — ab sirf unread notifications count
  const [myOrdCount, setMyOrdCount] = useState(0);
  useEffect(() => {
    const refresh = () => {
      try {
        const total = JSON.parse(localStorage.getItem("bl5_myOrders") || "[]").length;
        const seen = parseInt(localStorage.getItem("bl5_myOrders_seen") || "0");
        setMyOrdCount(Math.max(0, total - seen));
      } catch {}
    };
    refresh();
    window.addEventListener("bl-order-placed", refresh);
    return () => window.removeEventListener("bl-order-placed", refresh);
  }, []);
  // Bell kholte hi customer ka badge clear ho jaye — "dekh liya" mark ho jaye
  const openNotif = () => {
    setNotifOpen(true);
    if (!admin) {
      try {
        const total = JSON.parse(localStorage.getItem("bl5_myOrders") || "[]").length;
        localStorage.setItem("bl5_myOrders_seen", total.toString());
      } catch {}
      setMyOrdCount(0);
    }
  };

  useEffect(() => { setMenuOpen(false); }, [page]);

  // Mobile bottom nav "Cart" button se open karne ka support
  useEffect(() => {
    const handler = () => setCartOpen(true);
    window.addEventListener("bl-open-cart", handler);
    return () => window.removeEventListener("bl-open-cart", handler);
  }, []);

  // Notification click se messenger open ho
  useEffect(() => {
    const handler = () => { setMessengerOpen(true); localStorage.setItem("bl5_msg_unread", "0"); window.dispatchEvent(new CustomEvent("bl-msg-read")); };
    window.addEventListener("bl-open-messenger", handler);
    return () => window.removeEventListener("bl-open-messenger", handler);
  }, []);

  return (
    <>
      {/* ── Nav bar ── */}
      <nav style={{ background: "#ffffff", borderBottom: isMobile ? "none" : "1px solid #ececec", position: "sticky", top: 0, zIndex: 200, boxShadow: isMobile ? "none" : "0 8px 20px -16px rgba(0,0,0,.22)", transition: "background .25s", width: "100%" }}>
        <div style={{ width: "100%", maxWidth: isMobile ? "none" : 1300, margin: "0 auto", padding: isMobile ? "0 10px 0 6px" : "0 20px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", gap: isMobile ? 0 : 20, height: isMobile ? 58 : 72 }}>
          <button onClick={() => go("home")} aria-label="Buyline home" style={{ background: "none", border: "none", cursor: "pointer", padding: 0, marginLeft: 0, flexShrink: 0 }}>
            <BuylineLogo compact={true} />
          </button>

          {/* Centered search bar — desktop / large tablet */}
          {showSearchBar && (
            <button onClick={() => setSearchOpen(true)} aria-label="Search products"
              style={{ flex: "0 1 440px", minWidth: 150, margin: "0 auto", height: 42, display: "flex", alignItems: "center", gap: 10, padding: "0 18px", background: "#f5f5f5", border: "1px solid transparent", borderRadius: 30, cursor: "pointer", color: "#707072", fontSize: 14, fontFamily: "inherit", textAlign: "left", transition: "background .15s, border-color .15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#ececec"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#f5f5f5"; }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#707072" strokeWidth="2.2" style={{ flexShrink: 0 }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Search products, categories...</span>
            </button>
          )}

          {/* Desktop nav links — visible on larger screens */}
          {!isMobile && (
            <div style={{ display: "flex", alignItems: "center", gap: 2, flexShrink: 0, whiteSpace: "nowrap" }}>
              {[["home", "Shop"], ["track", "Track Order"]].map(([k, l]) => (
                <button key={k} onClick={() => go(k)}
                  style={{ background: "none", border: "none", color: "#111111", padding: showSearchBar && vw < 1100 ? "8px 10px" : "8px 16px", cursor: "pointer", fontWeight: page === k ? 700 : 500, fontSize: showSearchBar && vw < 1100 ? 14 : 15, whiteSpace: "nowrap", borderBottom: page === k ? "2px solid #111111" : "2px solid transparent", transition: "all .15s", fontFamily: "inherit", letterSpacing: 0.3 }}>
                  {l}
                </button>
              ))}
              {/* Professional Favorites Button */}
              <button onClick={() => go("favorites")}
                style={{ display: "flex", alignItems: "center", gap: 6, background: page === "favorites" ? "transparent" : (wishlist.length > 0 ? "transparent" : "none"), border: "none", borderBottom: page === "favorites" ? "2px solid #111111" : "2px solid transparent", color: page === "favorites" || wishlist.length > 0 ? "#111111" : "#707072", padding: "8px 16px", cursor: "pointer", fontWeight: page === "favorites" || wishlist.length > 0 ? 800 : 600, fontSize: 13, transition: "all .15s", fontFamily: "inherit", letterSpacing: 0.3, position: "relative" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill={wishlist.length > 0 ? "#111111" : "none"} stroke={page === "favorites" || wishlist.length > 0 ? "#111111" : "#707072"} strokeWidth="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                Favorites
                {wishlist.length > 0 && (
                  <span style={{ background: "#111111", color: "#fff", borderRadius: 20, fontSize: 10, fontWeight: 800, padding: "1px 6px", lineHeight: 1.5 }}>{wishlist.length}</span>
                )}
              </button>
            </div>
          )}

          <div style={{ display: "flex", gap: navGap, alignItems: "center", marginRight: 0 }}>

            {/* Search Button — Nav mein (icon only when the search bar is hidden) */}
            {!showSearchBar && <button onClick={() => setSearchOpen(true)} title="Search Products"
              style={{ background: "transparent", border: `0px solid #e5e5e5`, width: btnSz, height: btnSz, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", WebkitTapHighlightColor: "transparent", transition: "all .2s" }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#707072" strokeWidth="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>}

            {/* Notification Bell — OLX-style, laptop + mobile dono par */}
            <button onClick={openNotif} title="Notifications"
              style={{ position: "relative", background: (admin && unread > 0) || myOrdCount > 0 ? "transparent" : "transparent", border: `0px solid ${(admin && unread > 0) || myOrdCount > 0 ? "#111111" : "#e5e5e5"}`, width: btnSz, height: btnSz, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", WebkitTapHighlightColor: "transparent", transition: "all .2s" }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={(admin && unread > 0) || myOrdCount > 0 ? "#111111" : "#707072"} strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              {/* Admin unread badge */}
              {admin && unread > 0 && (
                <span style={{ position: "absolute", bottom: -6, right: -6, background: "#ef4444", color: "#fff", borderRadius: "50%", minWidth: 18, height: 18, fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, padding: "0 3px" }}>{unread > 99 ? "99+" : unread}</span>
              )}
              {/* Customer orders badge */}
              {!admin && myOrdCount > 0 && (
                <span style={{ position: "absolute", bottom: -6, right: -6, background: "#111111", color: "#fff", borderRadius: "50%", minWidth: 18, height: 18, fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, padding: "0 3px" }}>{myOrdCount > 99 ? "99+" : myOrdCount}</span>
              )}
            </button>

            {/* Message Button — unread count badge ke saath */}
            {(() => {
              const [msgUnread, setMsgUnread] = React.useState(() => {
                try { return parseInt(localStorage.getItem("bl5_msg_unread") || "0"); } catch { return 0; }
              });
              React.useEffect(() => {
                const refresh = () => { try { setMsgUnread(parseInt(localStorage.getItem("bl5_msg_unread") || "0")); } catch {} };
                window.addEventListener("bl-new-message", refresh);
                window.addEventListener("bl-msg-read", refresh);
                return () => { window.removeEventListener("bl-new-message", refresh); window.removeEventListener("bl-msg-read", refresh); };
              }, []);
              const openMsg = () => {
                setMessengerOpen(o => !o);
                if (!messengerOpen) {
                  // Mark as read
                  localStorage.setItem("bl5_msg_unread", "0");
                  setMsgUnread(0);
                  window.dispatchEvent(new CustomEvent("bl-msg-read"));
                }
              };
              return (
                <button onClick={openMsg} title="Message Us"
                  style={{ position: "relative", background: messengerOpen ? "#111111" : (msgUnread > 0 ? "transparent" : "transparent"), border: `0px solid ${messengerOpen ? "#111111" : (msgUnread > 0 ? "#ef4444" : "#e5e5e5")}`, width: btnSz, height: btnSz, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", WebkitTapHighlightColor: "transparent", transition: "all .2s" }}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill={messengerOpen ? "#fff" : (msgUnread > 0 ? "#ef4444" : "#707072")}>
                    <path d="M12 2C6.477 2 2 6.145 2 11.259c0 2.775 1.293 5.257 3.33 6.978V22l3.95-2.167a11.04 11.04 0 0 0 2.72.34c5.523 0 10-4.145 10-9.274C22 6.145 17.523 2 12 2zm1.045 12.49-2.55-2.719-4.974 2.719 5.473-5.808 2.613 2.719 4.912-2.719-5.474 5.808z"/>
                  </svg>
                  {msgUnread > 0 && (
                    <span style={{ position: "absolute", top: -6, right: -6, background: "#ef4444", color: "#fff", borderRadius: "50%", minWidth: 18, height: 18, fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, padding: "0 3px", animation: "blPulse 1.5s infinite" }}>{msgUnread > 9 ? "9+" : msgUnread}</span>
                  )}
                </button>
              );
            })()}
            {messengerOpen && <GeneralChatWindow onClose={() => { setMessengerOpen(false); localStorage.setItem("bl5_msg_unread","0"); window.dispatchEvent(new CustomEvent("bl-msg-read")); }} />}



            {/* Cart — desktop / tablet header (mobile uses the bottom nav) */}
            {!isMobile && (
              <button onClick={() => setCartOpen(true)} title="Cart" aria-label="Cart"
                style={{ position: "relative", background: "transparent", border: "0", width: btnSz, height: btnSz, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", WebkitTapHighlightColor: "transparent" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={cartCount > 0 ? "#111111" : "#707072"} strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                {cartCount > 0 && (
                  <span style={{ position: "absolute", top: -2, right: -2, background: "#111111", color: "#fff", borderRadius: "50%", minWidth: 17, height: 17, fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, padding: "0 3px" }}>{cartCount > 99 ? "99+" : cartCount}</span>
                )}
              </button>
            )}

            {/* Hamburger menu — shown on ALL screen sizes */}
            <button onClick={() => setMenuOpen(o => !o)} aria-label="Menu" aria-expanded={menuOpen}
              style={{ background: "transparent", border: `0px solid #e5e5e5`, width: btnSz, height: btnSz, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 5, WebkitTapHighlightColor: "transparent", transition: "all .2s" }}>
              <span style={{ width: 18, height: 2, background: "#111111", borderRadius: 2, transition: "all .2s", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
              <span style={{ width: 18, height: 2, background: "#111111", borderRadius: 2, transition: "all .2s", opacity: menuOpen ? 0 : 1 }} />
              <span style={{ width: 18, height: 2, background: "#111111", borderRadius: 2, transition: "all .2s", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
            </button>
          </div>
        </div>

        {/* Dropdown menu — works on mobile AND desktop */}
        {menuOpen && (
          <div style={{ background: "#ffffff", borderTop: `1px solid #e5e5e5`, padding: "12px 14px 16px", position: !isMobile ? "absolute" : "relative", right: !isMobile ? "max(16px, calc((100vw - 1300px) / 2 + 20px))" : "auto", top: !isMobile ? "100%" : "auto", width: !isMobile ? 280 : "auto", boxShadow: !isMobile ? "0 8px 32px rgba(0,0,0,.18)" : "none", zIndex: 300, borderRadius: !isMobile ? 14 : 0, marginTop: !isMobile ? 4 : 0, border: !isMobile ? "1px solid #e5e5e5" : undefined }}>
            <a href={WA} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", background: "#f0fdf4", borderRadius: 9, color: "#15803d", fontWeight: 700, fontSize: 13, textDecoration: "none", marginBottom: 10 }}>
              WhatsApp: {PHONE}
            </a>
            {(isMobile ? [["home", "Shop"], ["track", "Track Order"]] : []).map(([k, l]) => (
              <button key={k} onClick={() => { go(k); setMenuOpen(false); }}
                style={{ display: "block", width: "100%", textAlign: "left", background: page === k ? "transparent" : "none", border: `1px solid ${page === k ? "#111111" : "transparent"}`, color: page === k ? "#111111" : "#111111", padding: "11px 14px", cursor: "pointer", fontWeight: 700, fontSize: 14, borderRadius: 9, fontFamily: "inherit", marginBottom: 6 }}>
                {l}
              </button>
            ))}
            {/* Cart Button in Menu — mobile only (desktop header has the cart icon) */}
            {isMobile && <button onClick={() => { setCartOpen(true); setMenuOpen(false); }}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", textAlign: "left", background: cartCount > 0 ? "transparent" : "transparent", border: `1px solid ${cartCount > 0 ? "#111111" : "#e5e5e5"}`, color: cartCount > 0 ? "#111111" : "#707072", padding: "11px 14px", cursor: "pointer", fontWeight: 700, fontSize: 13, borderRadius: 9, fontFamily: "inherit", marginBottom: 6 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                Cart
              </span>
              {cartCount > 0 && <span style={{ background: "#111111", color: "#fff", borderRadius: 20, fontSize: 11, fontWeight: 800, padding: "2px 8px" }}>{cartCount}</span>}
            </button>}
            <button onClick={() => { go(admin ? "admin" : "admin-login"); setMenuOpen(false); }}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", textAlign: "left", background: "transparent", border: `1px solid #e5e5e5`, color: "#707072", padding: "11px 14px", cursor: "pointer", fontWeight: 700, fontSize: 13, borderRadius: 9, fontFamily: "inherit", marginTop: 4 }}>
              <span>{admin ? "Dashboard" : "Admin Login"}</span>
              {admin && unread > 0 && <span style={{ background: "#ef4444", color: "#fff", borderRadius: 20, fontSize: 11, fontWeight: 800, padding: "2px 8px" }}>{unread}</span>}
            </button>
            <button onClick={() => {
              const base = (() => { const saved = localStorage.getItem("bl5_shareUrl"); if (saved && saved.startsWith("http")) return saved.replace(/\/+$/, ""); return (window.location.origin + window.location.pathname).replace(/\/+$/, ""); })();
              const shareData = {
                title: "Buyline — Pakistan's #1 Online Store",
                text: "Buyline — Pakistan's Online Shopping Store\nBuy quality products at affordable prices from the comfort of your home.\n\nGenuine Products\nDelivery All Over Pakistan\nCash on Delivery Available\nFashion, Electronics, Beauty, Home & More\n\nWe aim to provide a simple and reliable shopping experience with quality products and fast delivery.\n\nShop Now:\n" + base + "\n\nBuyline — Everything You Need in One Place.",
                url: base
              };
              if (navigator.share) {
                navigator.share(shareData).catch(() => {});
              } else {
                navigator.clipboard?.writeText(base).then(() => alert("Website link copied!")).catch(() => alert(base));
              }
              setMenuOpen(false);
            }}
              style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", textAlign: "left", background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#15803d", padding: "11px 14px", cursor: "pointer", fontWeight: 700, fontSize: 13, borderRadius: 9, fontFamily: "inherit", marginTop: 4 }}>
              Share Website
            </button>
          </div>
        )}
      </nav>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} go={go} onProductView={onProductView} />
      <NotifDrawer open={notifOpen} onClose={() => setNotifOpen(false)} storeWhatsapp={navSi.whatsapp} />
      {searchOpen && (
        <SearchOverlay
          allProducts={active || []}
          onClose={() => setSearchOpen(false)}
          onSearch={(term) => {
            setSearchOpen(false);
            // Shop pe jaao aur search term set karo via event
            go("home");
            setTimeout(() => {
              window.dispatchEvent(new CustomEvent("bl-nav-search", { detail: { q: term } }));
            }, 100);
          }}
        />
      )}
    </>
  );
}

// ── Desktop / tablet hero banner ──────────────────────────────
function DesktopHero({ go }) {
  const { storeInfo } = useApp();
  const si = storeInfo || getStoreInfo();
  const tablet = useBreakpoint() === "tablet";
  const iconProps = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "#ffffff", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
  const features = [
    { t: "Genuine Products", d: "Quality items at fair prices", i: <svg {...iconProps}><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg> },
    { t: "Nationwide Delivery", d: "Delivery all over Pakistan", i: <svg {...iconProps}><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/></svg> },
    { t: "Cash on Delivery", d: "Pay when your order arrives", i: <svg {...iconProps}><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg> },
    { t: "Order Tracking", d: "Track your order anytime", i: <svg {...iconProps}><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> },
  ];
  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: tablet ? "16px 20px 0" : "24px 20px 0", boxSizing: "border-box", width: "100%" }}>
      <div style={{ background: "radial-gradient(900px 380px at 92% -10%, #333333 0%, #151515 55%, #0d0d0d 100%)", borderRadius: 24, padding: tablet ? "30px 30px" : "44px 52px", display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: tablet ? 26 : 56, alignItems: "center", color: "#ffffff", position: "relative", overflow: "hidden" }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,.6)", marginBottom: 14 }}>Buyline · Online Store</div>
          <h1 style={{ margin: 0, fontSize: tablet ? 32 : 44, lineHeight: 1.05, fontWeight: 900, letterSpacing: -1, fontFamily: "'Arial Narrow','Helvetica Neue',Arial,sans-serif", textTransform: "uppercase" }}>
            Shop Your Style.<br />Delivered To Your Door.
          </h1>
          <p style={{ margin: "16px 0 26px", fontSize: tablet ? 14 : 16, lineHeight: 1.6, color: "rgba(255,255,255,.72)", maxWidth: 460 }}>{si.tagline || "Pakistan's Premier Online Shopping Destination — Fashion, Electronics & More"}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => { const el = document.getElementById("shop-section"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }}
              style={{ background: "#ffffff", color: "#111111", border: "none", borderRadius: 30, padding: "14px 32px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>Shop Now</button>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {features.map(f => (
            <div key={f.t} style={{ background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 16, padding: tablet ? "14px 14px" : "18px 18px" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>{f.i}</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 3 }}>{f.t}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,.62)", lineHeight: 1.45 }}>{f.d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Product Grid with afterNProducts ad injection ─────────────
function ProductGrid({ filtered, visibleCount, setVisibleCount, gridCols, isMobile, bp, onView, onOrder, onMsg, onCompare }) {
  const D = useD();
  const { ads } = useApp();
  const visible = filtered.slice(0, visibleCount);
  // afterNProducts > 0 wale koi bhi active ad chunking ke liye use karo
  const now = new Date();
  const chunkAds = (ads || []).filter(a => {
    if (!a.active || !a.afterNProducts || a.afterNProducts <= 0) return false;
    if (a.saleActive) {
      if (a.saleStart && new Date(a.saleStart) > now) return false;
      if (a.saleEnd && new Date(a.saleEnd) < now) return false;
    }
    return true;
  }).sort((a, b) => (a.displayOrder || 1) - (b.displayOrder || 1));

  // Sabse chota afterNProducts use karo (agar multiple hain)
  const n = chunkAds.length > 0 ? Math.max(1, chunkAds[0].afterNProducts) : 0;

  // Build chunks
  const chunks = [];
  if (n > 0) {
    for (let i = 0; i < visible.length; i += n) {
      chunks.push({ items: visible.slice(i, i + n), adAfter: chunkAds[Math.floor(i / n) % chunkAds.length] });
    }
  } else {
    chunks.push({ items: visible, adAfter: null });
  }

  return (
    <>
      {chunks.map(({ items, adAfter }, ri) => (
        <React.Fragment key={ri}>
          <div style={{ display: "grid", gridTemplateColumns: gridCols, gap: isMobile ? "26px 6px" : "40px 20px", marginBottom: isMobile ? 26 : 40 }}>
            {items.map(p => <PCard key={p._id} p={p} onView={onView} onOrder={onOrder} onMsg={onMsg} onCompare={onCompare} />)}
          </div>
          {/* Har chunk ke baad us chunk ka ad show karo (last chunk ke baad nahi) */}
          {adAfter && ri < chunks.length - 1 && <AdBannerInline ad={adAfter} isMobile={isMobile} />}
          {/* Agar koi afterN ad nahi to products-middle position wale dikhao */}
          {n === 0 && ri === 0 && <AdBanner position="products-middle" />}
        </React.Fragment>
      ))}
      {visibleCount < filtered.length && (
        <div style={{ textAlign: "center", marginTop: 32, marginBottom: 8 }}>
          <div style={{ fontSize: 12, color: D.subtle, marginBottom: 10, fontWeight: 600 }}>
            {Math.min(visibleCount, filtered.length)} / {filtered.length} products shown
          </div>
          <button onClick={() => setVisibleCount(v => v + 12)}
            style={{ padding: "14px 40px", background: D.white, color: D.dark, border: `1px solid ${D.borderD}`, borderRadius: 30, fontWeight: 500, fontSize: 15, cursor: "pointer", fontFamily: "inherit", display: "inline-flex", alignItems: "center", gap: 10, transition: "all .2s", WebkitTapHighlightColor: "transparent" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = D.rose}
            onMouseLeave={e => e.currentTarget.style.borderColor = D.borderD}
          >
            {filtered.length - visibleCount} more products
          </button>
        </div>
      )}
      {visibleCount >= filtered.length && filtered.length > 12 && (
        <div style={{ textAlign: "center", marginTop: 24, padding: "16px", borderTop: `1px solid ${D.border}` }}>
          <div style={{ fontSize: 12, color: D.subtle, fontWeight: 600 }}>Showing all {filtered.length} products</div>
        </div>
      )}
    </>
  );
}

// ── Shop Page ─────────────────────────────────────────────────
// Products load hone tak grey skeleton cards (Nike style) — agar 4 seconds se
// zyada lag jaye to "network slow lag raha hai" wala reassurance message bhi
// dikha do, taake user ko lage site hang nahi hui, sirf connection dheema hai.
function SlowLoadSpinner() {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(t);
  }, []);
  const sh = { borderRadius: 6 };
  return (
    <div style={{ padding: "8px 0 40px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 14 }}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
          <div key={i} style={{ background: "#fff", border: "1px solid #eee", borderRadius: 14, overflow: "hidden", animation: `blFadeUp .4s ease ${i * 0.05}s both` }}>
            <div className="bl-shimmer" style={{ aspectRatio: "1 / 1", position: "relative" }}>
              <div style={{ position: "absolute", top: 8, right: 8, width: 30, height: 30, borderRadius: "50%", background: "rgba(255,255,255,.7)" }} />
            </div>
            <div style={{ padding: "12px 12px 14px" }}>
              <div className="bl-shimmer" style={{ ...sh, height: 12, width: "78%" }} />
              <div className="bl-shimmer" style={{ ...sh, height: 12, width: "52%", marginTop: 8 }} />
              <div className="bl-shimmer" style={{ ...sh, height: 16, width: "40%", marginTop: 12 }} />
              <div className="bl-shimmer" style={{ height: 34, width: "100%", marginTop: 12, borderRadius: 30 }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 22, fontSize: 12, color: "#707072", fontWeight: 600 }}>
        <span style={{ width: 14, height: 14, border: "2px solid #111", borderTopColor: "transparent", borderRadius: "50%", display: "inline-block", animation: "spin .7s linear infinite" }} />
        {slow ? "Slow network — please wait a moment" : "Loading products..."}
      </div>
    </div>
  );
}

function Shop({ autoViewProductId, onAutoViewDone, go }) {
  const [vwS, setVwS] = useState(typeof window !== "undefined" ? window.innerWidth : 1280);
  const [qFocus, setQFocus] = useState(false);
  useEffect(() => {
    const f = () => setVwS(window.innerWidth);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  const D = useD();
  const { active, wishlist, productsLoaded, reviews, orders } = useApp();
  const bp = useBreakpoint();
  const [q, sQ] = useState(""); const [cat, sCat] = useState("all"); const [stk, sStk] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12); // Pagination
  const [view, sView] = useState(null); const [ord, sOrd] = useState(null); const [msgProduct, sMsgProduct] = useState(null);
  const sMsg = p => sMsgProduct(p);
  // Compare state: max 2 products
  const [compareList, setCompareList] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const handleCompare = (p) => {
    setCompareList(prev => {
      if (prev.find(x => x._id === p._id)) return prev.filter(x => x._id !== p._id);
      if (prev.length >= 2) return [prev[1], p]; // replace oldest
      return [...prev, p];
    });
  };
  const [sort, sSort] = useState("featured");
  const [showWL, sShowWL] = useState(false);
  useEffect(() => {
    const handler = () => sShowWL(true);
    window.addEventListener("openFavorites", handler);
    return () => window.removeEventListener("openFavorites", handler);
  }, []);
  // Footer "Divisions" links se category select karo
  useEffect(() => {
    const h = (e) => { if (e.detail) sCat(e.detail); };
    window.addEventListener("blSelectCategory", h);
    return () => window.removeEventListener("blSelectCategory", h);
  }, []);
  const [priceMin, sPriceMin] = useState("");
  const [priceMax, sPriceMax] = useState("");
  const [showPriceFilter, sShowPriceFilter] = useState(false);
  const [minRating, sMinRating] = useState(0); // 0 = all, 1-5 = min stars
  const isMobile = bp === "mobile";
  const cats = [...new Set(active.map(p => p.category))].sort();

  // Nav search button se search term receive karo
  useEffect(() => {
    const handler = (e) => {
      if (e.detail?.q) {
        sQ(e.detail.q);
        // Shop section par scroll karo
        setTimeout(() => {
          const el = document.getElementById("shop-section");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 200);
      }
    };
    window.addEventListener("bl-nav-search", handler);
    return () => window.removeEventListener("bl-nav-search", handler);
  }, []);

  // Reset visibleCount when filters change
  useEffect(() => { setVisibleCount(12); }, [q, cat, stk, sort, showWL, priceMin, priceMax, minRating]);

  // Auto-open product detail when coming from cart click OR URL ?product= param
  useEffect(() => {
    if (autoViewProductId && active.length > 0) {
      const found = active.find(p => p._id === autoViewProductId);
      if (found) {
        sView(found);
        if (onAutoViewDone) onAutoViewDone();
        // Clean the URL parameter without reloading
        try {
          const url = new URL(window.location.href);
          if (url.searchParams.has("product")) {
            url.searchParams.delete("product");
            window.history.replaceState({}, "", url.toString());
          }
        } catch {}
      }
    }
  }, [autoViewProductId, active]);

  // Recently viewed
  const recentIds = (() => { try { return JSON.parse(localStorage.getItem("bl5_rv") || "[]"); } catch { return []; } })();
  const recentProducts = recentIds.map(id => active.find(p => p._id === id)).filter(Boolean).slice(0, 6);

  let filtered = active.filter(p => {
    const displayPrice = (p.salePrice && p.salePrice < p.price) ? p.salePrice : p.price;
    const minOk = !priceMin || displayPrice >= +priceMin;
    const maxOk = !priceMax || displayPrice <= +priceMax;
    // Rating filter
    let ratingOk = true;
    if (minRating > 0) {
      const pr = reviews.filter(r => r.productId === p._id);
      const avg = pr.length ? pr.reduce((s, r) => s + r.rating, 0) / pr.length : 0;
      ratingOk = avg >= minRating;
    }
    return (
      (cat === "all" || p.category === cat) &&
      (!stk || p.quantity > 0) &&
      minOk && maxOk && ratingOk &&
      (!q || p.name.toLowerCase().includes(q.toLowerCase()) || p.description.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase()) || (p.productCode && p.productCode.toLowerCase().includes(q.toLowerCase())))
    );
  });
  if (showWL) filtered = filtered.filter(p => wishlist.includes(p._id));
  if (sort === "priceLow")      filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === "priceHigh") filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === "newest")    filtered = [...filtered].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  else if (sort === "topRated")  filtered = [...filtered].sort((a, b) => {
    const avgA = (() => { const pr = reviews.filter(r => r.productId === a._id); return pr.length ? pr.reduce((s,r) => s+r.rating,0)/pr.length : 0; })();
    const avgB = (() => { const pr = reviews.filter(r => r.productId === b._id); return pr.length ? pr.reduce((s,r) => s+r.rating,0)/pr.length : 0; })();
    return avgB - avgA;
  });
  else if (sort === "nameAZ")    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "nameZA")    filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name));
  else if (sort === "inStock")   filtered = [...filtered].sort((a, b) => (b.quantity > 0 ? 1 : 0) - (a.quantity > 0 ? 1 : 0));
  else if (sort === "discount")  filtered = [...filtered].sort((a, b) => {
    const discA = a.originalPrice ? ((a.originalPrice - a.price) / a.originalPrice) : 0;
    const discB = b.originalPrice ? ((b.originalPrice - b.price) / b.originalPrice) : 0;
    return discB - discA;
  });
  else if (sort === "mostOrdered") filtered = [...filtered].sort((a, b) => {
    const cntA = orders ? orders.filter(o => o.productId === a._id || (o.items && o.items.some(i => i.productId === a._id))).length : 0;
    const cntB = orders ? orders.filter(o => o.productId === b._id || (o.items && o.items.some(i => i.productId === b._id))).length : 0;
    return cntB - cntA;
  });
  else filtered = [...filtered].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  const featured = active.filter(p => p.featured && p.quantity > 0);

  // Grid columns based on breakpoint — minmax(0,1fr) prevents overflow on mobile
  const gridCols = isMobile ? "repeat(2, minmax(0, 1fr))" : "repeat(auto-fill, minmax(215px, 1fr))";

  return (
    <div style={{ minHeight: "100vh", background: D.bg, paddingBottom: isMobile ? 64 : 0 }}>
      {view && <ProductDetail p={view} onClose={() => sView(null)} onOrder={p => { sView(null); sOrd(p); }} onMsg={p => { sView(null); sMsgProduct(p); }} />}
      {ord && <OrderModal p={ord} onClose={() => sOrd(null)} />}
      {msgProduct && <MessageChat product={msgProduct} onClose={() => sMsgProduct(null)} />}
      {showCompare && compareList.length === 2 && <CompareModal products={compareList} reviews={reviews} onClose={() => setShowCompare(false)} onView={p => { setShowCompare(false); sView(p); }} onOrder={p => { setShowCompare(false); sOrd(p); }} />}
      {/* Compare floating bar */}
      {compareList.length > 0 && !showCompare && (
        <div style={{ position:"fixed", bottom: isMobile ? 72 : 24, left:"50%", transform:"translateX(-50%)", zIndex:800, background:D.dark, borderRadius:16, padding:"10px 16px", display:"flex", alignItems:"center", gap:12, boxShadow:"0 8px 32px rgba(0,0,0,.4)", minWidth:280, maxWidth:"calc(100vw - 32px)", backdropFilter:"blur(10px)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><rect x="2" y="3" width="9" height="18" rx="2"/><rect x="13" y="3" width="9" height="18" rx="2"/></svg>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:11, color:"#ffffff", fontWeight:800 }}>Compare Mode</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,.6)", marginTop:1 }}>{compareList.map(p=>p.name).join(" vs ")}</div>
          </div>
          {compareList.length === 2 && (
            <button onClick={() => setShowCompare(true)} style={{ padding:"7px 14px", background:D.goldShine, border:"none", borderRadius:10, fontWeight:800, fontSize:12, cursor:"pointer", color:"#fff", fontFamily:"inherit", flexShrink:0 }}>Compare →</button>
          )}
          {compareList.length < 2 && <span style={{ fontSize:11, color:"rgba(255,255,255,.5)", fontStyle:"italic" }}>Select 1 more</span>}
          <button onClick={() => setCompareList([])} style={{ background:"rgba(255,255,255,.1)", border:"none", width:28, height:28, borderRadius:8, cursor:"pointer", color:"rgba(255,255,255,.7)", fontSize:16, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
        </div>
      )}

      <FlashSaleBanner />
      {!isMobile && !showWL && <DesktopHero go={go} />}
      {/* Ad — Below Hero */}
      <AdBanner position="hero-below" />

      {/* Shop Section */}
      <div id="shop-section" style={{ maxWidth: 1300, margin: "0 auto", padding: isMobile ? "20px 8px 48px" : "36px 20px 60px", width: "100%", boxSizing: "border-box" }}>

        {/* Ad — Above Shop Section */}
        <AdBanner position="shop-top" />

        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: isMobile ? 24 : 32, fontWeight: 900, color: D.dark, textTransform: "uppercase", letterSpacing: -0.5, lineHeight: 1.1, fontFamily: "'Arial Narrow','Helvetica Neue',Arial,sans-serif" }}>
            {showWL ? "Wishlist" : "All Products"} <span style={{ fontSize: isMobile ? 14 : 16, fontWeight: 500, color: D.muted, textTransform: "none", letterSpacing: 0, fontFamily: "inherit" }}>({filtered.length})</span>
          </h2>
          {(isMobile || showWL) && <button onClick={() => sShowWL(x => !x)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 30, border: `1px solid ${showWL ? D.rose : D.borderD}`, background: showWL ? D.rose : D.white, color: showWL ? D.white : D.dark, cursor: "pointer", fontWeight: 500, fontSize: 13, fontFamily: "inherit", WebkitTapHighlightColor: "transparent" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill={showWL ? D.white : "none"} stroke={showWL ? D.white : D.dark} strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            Favourites {wishlist.length > 0 && `(${wishlist.length})`}
          </button>}
        </div>

        {/* Search & Filter — responsive layout */}
        <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: isMobile ? "wrap" : "nowrap" }}>
          {(isMobile || vwS < 900 || qFocus || q.trim().length > 0) && <div style={{ position: "relative", flex: 1, minWidth: isMobile ? "100%" : 200 }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={D.subtle} strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </span>
            <input value={q} onChange={e => sQ(e.target.value)} placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 40px", border: "1.5px solid transparent", borderRadius: 30, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: D.bgAlt, color: D.text }} onFocus={e => { e.target.style.borderColor = D.rose; setQFocus(true); }} onBlur={e => { e.target.style.borderColor = "transparent"; setQFocus(false); }} />
          </div>}
          <div style={{ display: "flex", gap: 8, flex: isMobile ? "1 0 100%" : "none", overflowX: "auto", paddingBottom: 2, WebkitOverflowScrolling: "touch", scrollbarWidth: "none", msOverflowStyle: "none" }}>
            <select value={sort} onChange={e => sSort(e.target.value)} aria-label="Sort By"
              style={{ flexShrink: 0, padding: "9px 34px 9px 16px", border: `1px solid ${D.borderD}`, borderRadius: 30, background: D.white, color: D.dark, cursor: "pointer", fontWeight: 500, fontSize: 13, fontFamily: "inherit", outline: "none" }}>
              {[
                { v: "featured",   l: "Sort By: Featured" },
                { v: "newest",     l: "Newest" },
                { v: "topRated",   l: "Top Rated" },
                { v: "priceLow",   l: "Price: Low-High" },
                { v: "priceHigh",  l: "Price: High-Low" },
                { v: "mostOrdered",l: "Most Ordered" },
                { v: "nameAZ",     l: "Name A–Z" },
                { v: "nameZA",     l: "Name Z–A" },
                { v: "inStock",    l: "In Stock First" },
                { v: "discount",   l: "Biggest Discount" },
              ].map(({ v, l }) => <option key={v} value={v}>{l}</option>)}
            </select>
            <button onClick={() => sShowPriceFilter(x => x === true ? false : true)}
              style={{ flexShrink: 0, padding: "9px 14px", border: `1px solid ${(priceMin || priceMax) ? D.rose : D.borderD}`, borderRadius: 30, background: (priceMin || priceMax) ? D.rose : D.white, color: (priceMin || priceMax) ? D.white : D.dark, cursor: "pointer", fontWeight: 500, fontSize: 12, fontFamily: "inherit", WebkitTapHighlightColor: "transparent", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 5 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>
              Price
            </button>
            <button onClick={() => sShowPriceFilter(x => !x ? "rating" : x === "rating" ? false : "rating")}
              style={{ flexShrink: 0, padding: "9px 14px", border: `1px solid ${minRating > 0 ? D.rose : D.borderD}`, borderRadius: 30, background: minRating > 0 ? D.rose : D.white, color: minRating > 0 ? D.white : D.dark, cursor: "pointer", fontWeight: 500, fontSize: 12, fontFamily: "inherit", WebkitTapHighlightColor: "transparent", whiteSpace: "nowrap" }}>
              {minRating > 0 ? `${minRating}+ Stars` : "Rating"}
            </button>
            <button onClick={() => sStk(x => !x)}
              style={{ flexShrink: 0, padding: "9px 14px", border: `1px solid ${stk ? D.rose : D.borderD}`, borderRadius: 30, background: stk ? D.rose : D.white, color: stk ? D.white : D.dark, cursor: "pointer", fontWeight: 500, fontSize: 12, fontFamily: "inherit", WebkitTapHighlightColor: "transparent", whiteSpace: "nowrap" }}>
              In Stock
            </button>
          </div>
        </div>
        {/* Price Range Panel */}
        {showPriceFilter === true && (
          <div style={{ background: D.white, border: `1.5px solid ${D.roseB}`, borderRadius: 10, padding: "14px 16px", marginBottom: 12, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: D.muted, flexShrink: 0 }}>Price Range (PKR):</div>
            <input type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" value={priceMin} onChange={e => sPriceMin(e.target.value.replace(/\D/g,""))} placeholder="Min" style={{ width: 100, padding: "8px 12px", border: `1.5px solid ${D.border}`, borderRadius: 8, fontSize: 13, outline: "none", fontFamily: "inherit", background: D.white, color: D.text }} />
            <span style={{ color: D.subtle, fontWeight: 700 }}>—</span>
            <input type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" value={priceMax} onChange={e => sPriceMax(e.target.value.replace(/\D/g,""))} placeholder="Max" style={{ width: 100, padding: "8px 12px", border: `1.5px solid ${D.border}`, borderRadius: 8, fontSize: 13, outline: "none", fontFamily: "inherit", background: D.white, color: D.text }} />
            {(priceMin || priceMax) && (
              <button onClick={() => { sPriceMin(""); sPriceMax(""); }} style={{ padding: "8px 12px", background: "#fff1f2", border: "1px solid #fecdd3", color: "#ef4444", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 11, fontFamily: "inherit" }}>Clear</button>
            )}
            <div style={{ fontSize: 11, color: D.subtle, marginLeft: "auto" }}>{filtered.length} products</div>
          </div>
        )}
        {/* Rating Filter Panel */}
        {showPriceFilter === "rating" && (
          <div style={{ background: D.white, border: "1.5px solid #fde68a", borderRadius: 10, padding: "14px 16px", marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: D.muted, marginBottom: 10 }}>Minimum Rating:</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[0, 1, 2, 3, 4, 5].map(r => (
                <button key={r} onClick={() => sMinRating(r)}
                  style={{ padding: "8px 14px", border: `1.5px solid ${minRating === r ? "#f59e0b" : D.border}`, borderRadius: 22, background: minRating === r ? "#fffbeb" : D.white, color: minRating === r ? "#b45309" : D.muted, cursor: "pointer", fontWeight: 800, fontSize: 13, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 4, transition: "all .15s" }}>
                  {r === 0 ? "All" : <>{r}★ & up</>}
                </button>
              ))}
            </div>
            <div style={{ fontSize: 11, color: D.subtle, marginTop: 8 }}>{filtered.length} products found</div>
          </div>
        )}

        <CatBar active={cat} onSelect={sCat} cats={cats} />

        {/* Results count */}
        {(q || cat !== "all" || stk || minRating > 0) && (
          <div style={{ marginTop: 10, marginBottom: -4, fontSize: 12, color: D.muted, fontWeight: 600, display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
            <span>{filtered.length} product{filtered.length !== 1 ? "s" : ""} found</span>
            {q && <span style={{ background: D.roseL, color: D.roseD, borderRadius: 6, padding: "2px 8px" }}>"{q}"</span>}
            {cat !== "all" && <span style={{ background: "#f0fdf4", color: "#166534", borderRadius: 6, padding: "2px 8px" }}>{cat}</span>}
            {minRating > 0 && <span style={{ background: "#fffbeb", color: "#b45309", borderRadius: 6, padding: "2px 8px" }}>★ {minRating}+ Stars</span>}
            {stk && <span style={{ background: "#eff6ff", color: "#1d4ed8", borderRadius: 6, padding: "2px 8px" }}>In Stock</span>}
            {(q || cat !== "all" || stk || minRating > 0) && (
              <button onClick={() => { sQ(""); sCat("all"); sStk(false); sMinRating(0); sPriceMin(""); sPriceMax(""); sShowPriceFilter(false); }}
                style={{ background: "none", border: "none", color: "#ef4444", fontWeight: 700, fontSize: 11, cursor: "pointer", fontFamily: "inherit", padding: "2px 6px" }}>
                × Clear All
              </button>
            )}
          </div>
        )}

        <div style={{ marginTop: 16 }}>
          {/* Firebase loading — products aane tak spinner */}
          {!productsLoaded && active.length === 0 ? (
            <SlowLoadSpinner />
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: D.subtle }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.5" style={{ marginBottom: 16, display: "block", margin: "0 auto 16px" }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <h3 style={{ color: D.dark, margin: "0 0 8px" }}>{showWL ? "Wishlist is empty" : "No products found"}</h3>
              <p style={{ margin: 0, fontSize: 13 }}>{showWL ? "Tap the heart on products to save them" : "Try a different search or filter"}</p>
            </div>
          ) : (
            <ProductGrid
              filtered={filtered}
              visibleCount={visibleCount}
              setVisibleCount={setVisibleCount}
              gridCols={gridCols}
              isMobile={isMobile}
              bp={bp}
              onView={sView}
              onOrder={sOrd}
              onMsg={sMsg}
              onCompare={handleCompare}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Track Order ───────────────────────────────────────────────

// ── Favorites Page ─────────────────────────────────────────────
function FavoritesPage({ go }) {
  const D = useD();
  const { active, wishlist, toggleWL, reviews, addToCart, cart } = useApp();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const [view, sView] = useState(null);
  const [ord, sOrd] = useState(null);

  const favProducts = active.filter(p => wishlist.includes(p._id));

  return (
    <>
      {/* Product detail modal */}
      {view && <ProductView p={view} onClose={() => sView(null)} onOrder={p => { sView(null); sOrd(p); }} onMsg={() => {}} />}
      {ord && <OrderModal p={ord} onClose={() => sOrd(null)} />}

      <div style={{ minHeight: "100vh", background: D.bg, paddingBottom: 80 }}>
        {/* Header */}
        <div style={{ background: D.white, borderBottom: `1px solid ${D.border}`, padding: isMobile ? "16px 16px 12px" : "20px 32px 14px", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 8px rgba(0,0,0,.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, maxWidth: 900, margin: "0 auto" }}>
            <button onClick={() => go("home")} style={{ background: D.bgAlt, border: `1px solid ${D.border}`, borderRadius: 10, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <div>
              <h1 style={{ margin: 0, fontSize: isMobile ? 20 : 24, fontWeight: 900, color: D.dark, display: "flex", alignItems: "center", gap: 8 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill={D.rose} stroke={D.rose} strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                Favorites
              </h1>
              <div style={{ fontSize: 12, color: D.muted, marginTop: 2 }}>{favProducts.length} saved {favProducts.length === 1 ? "product" : "products"}</div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", padding: isMobile ? "16px 12px" : "24px 32px" }}>
          {favProducts.length === 0 ? (
            /* Empty state */
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke={D.border} strokeWidth="1.2" style={{ display: "block", margin: "0 auto 20px" }}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <h3 style={{ margin: "0 0 8px", color: D.dark, fontSize: 18, fontWeight: 800 }}>No Favorites Yet</h3>
              <p style={{ margin: "0 0 24px", color: D.muted, fontSize: 13 }}>Tap the heart on any product to save it here</p>
              <button onClick={() => go("home")} style={{ padding: "11px 28px", background: D.rose, color: "#fff", border: "none", borderRadius: 22, fontWeight: 800, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
                Browse Products
              </button>
            </div>
          ) : (
            <>
              {/* Clear all button */}
              <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
                <button onClick={async () => {
                  if (await confirm("Remove all favorites?")) {
                    favProducts.forEach(p => toggleWL(p._id));
                  }
                }} style={{ padding: "7px 14px", background: "none", border: `1.5px solid ${D.border}`, borderRadius: 20, color: D.muted, fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
                  Remove All
                </button>
              </div>

              {/* Products grid */}
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)", gap: isMobile ? 10 : 16 }}>
                {favProducts.map(p => (
                  <div key={p._id} style={{ position: "relative" }}>
                    <PCard p={p} onView={sView} onOrder={sOrd} onMsg={() => {}} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function Track() {
  const D = useD();
  const { orders } = useApp();
  const [ph, sPh] = useState("");
  const [res, sRes] = useState(null);
  const [returnForm, setReturnForm] = useState(null); // { orderId, productName, phone, customerName }
  const [returnReason, setReturnReason] = useState("");
  const [returnDone, setReturnDone] = useState({});
  const STEPS = ["Pending", "Approved", "Delivered"];

  const search = () => {
    const q = ph.trim();
    if (!q) return;
    const qUp = q.toUpperCase().replace(/-/g, "");
    const qPh = q.replace(/-/g, "");

    // Firebase/admin orders — phone, shortId, buyingCode se match
    const fromAdmin = orders.filter(o =>
      o.phone?.replace(/-/g, "").includes(qPh) ||
      o._id?.slice(-6).toUpperCase() === qUp ||
      (o.buyingCode && o.buyingCode.toUpperCase() === qUp) ||
      (o.buyingCode && o.buyingCode.toUpperCase().includes(qUp))
    );

    // Customer ke apne saved orders (bl5_myOrders localStorage)
    let fromMy = [];
    try {
      const myOrders = JSON.parse(localStorage.getItem("bl5_myOrders") || "[]");
      fromMy = myOrders.filter(o =>
        o.phone?.replace(/-/g, "").includes(qPh) ||
        (o.shortId && o.shortId.toUpperCase() === qUp) ||
        (o.buyingCode && o.buyingCode.toUpperCase() === qUp) ||
        (o.buyingCode && o.buyingCode.toUpperCase().includes(qUp)) ||
        o._id?.slice(-6).toUpperCase() === qUp
      );
    } catch(e) {}

    // Merge — admin orders ko prefer karo (unki status latest hogi)
    const adminIds = new Set(fromAdmin.map(o => o._id));
    const merged = [
      ...fromAdmin,
      ...fromMy
        .filter(o => !adminIds.has(o._id))
        .map(o => ({
          ...o,
          productName: o.items?.[0]?.name || o.productName || "Order",
          quantity: o.items?.[0]?.qty || o.quantity || 1,
          paymentMethod: o.paymentMethod || "Cash on Delivery",
          userName: o.userName || "",
        }))
    ];
    sRes(merged);
  };

  const submitReturn = () => {
    if (!returnReason.trim()) return;
    const entry = {
      _id: `ret_${Date.now()}`, orderId: returnForm.orderId,
      productName: returnForm.productName, phone: returnForm.phone,
      customerName: returnForm.customerName, reason: returnReason.trim(),
      status: "Pending", createdAt: new Date().toISOString()
    };
    const prev = JSON.parse(localStorage.getItem("bl5_returns")||"[]");
    localStorage.setItem("bl5_returns", JSON.stringify([entry, ...prev]));
    setReturnDone(x => ({ ...x, [returnForm.orderId]: true }));
    setReturnForm(null); setReturnReason("");
  };

  return (
    <div style={{ minHeight:"100vh", background:D.bg, padding:"32px 16px 60px" }}>
      <div style={{ maxWidth:560, margin:"0 auto" }}>
        <h2 style={{ textAlign:"center", color:D.dark, fontSize:22, fontWeight:900, margin:"0 0 12px" }}>Track Your Order</h2>
        <div style={{ background:"#fffbeb", border:"1px solid #fde68a", borderRadius:10, padding:"10px 14px", marginBottom:16, fontSize:12, color:"#92400e", lineHeight:1.7, textAlign:"center" }}>
          Search by <strong>Tracking Code</strong> (e.g. <code style={{fontFamily:"monospace",background:"#fef3c7",padding:"1px 5px",borderRadius:4}}>BL-XXXX</code>), <strong>Phone Number</strong> or <strong>Order ID</strong>
        </div>
        <Card style={{ padding:16, marginBottom:16 }}>
          <div style={{ display:"flex", gap:8, alignItems:"stretch", width:"100%", boxSizing:"border-box" }}>
            <input value={ph} onChange={e=>sPh(e.target.value)} onKeyDown={e=>e.key==="Enter"&&search()} placeholder="Enter phone, order ID or tracking code (BL...)" style={{ flex:1, minWidth:0, padding:"11px 13px", border:`1.5px solid ${D.border}`, borderRadius:9, fontSize:14, outline:"none", fontFamily:"inherit", boxSizing:"border-box" }} onFocus={e=>e.target.style.borderColor=D.rose} onBlur={e=>e.target.style.borderColor=D.border} />
            <Btn c="Search" v="rose" sz="md" onClick={search} style={{ flexShrink:0, whiteSpace:"nowrap" }} />
          </div>
        </Card>
        {res !== null && (res.length === 0
          ? <Card style={{ padding:28, textAlign:"center", color:D.muted }}>Order not found — <a href={WA} target="_blank" rel="noreferrer" style={{ color:"#25d366", fontWeight:700 }}>Message us on WhatsApp</a></Card>
          : res.map(o => {
            const idx = STEPS.indexOf(o.status);
            const canReturn = o.status === "Delivered" && !returnDone[o._id];
            const alreadyReturned = returnDone[o._id];
            return (
              <Card key={o._id} style={{ padding:16, marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                  <div><div style={{ fontWeight:800, color:D.dark }}>#{o._id.slice(-6).toUpperCase()}</div><div style={{ fontSize:11, color:D.subtle }}>{new Date(o.createdAt).toLocaleDateString("en-PK")}</div></div>
                  <StatusBadge s={o.status} />
                </div>
                {o.status !== "Rejected" && o.status !== "Cancelled" && (
                  <OrderTimeline status={
                    o.status === "Approved" ? "confirmed" :
                    o.status === "Delivered" ? "delivered" :
                    o.status === "Shipped" ? "shipped" : "pending"
                  } />
                )}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3px 12px", fontSize:13, color:D.muted, marginBottom:10 }}>
                  <div>Product: <strong style={{ color:D.dark }}>{o.productName}</strong></div>
                  <div>Qty: <strong style={{ color:D.dark }}>{o.quantity}</strong></div>
                  <div>Total: <strong style={{ color:D.rose }}>PKR {o.totalPrice?.toLocaleString()}</strong></div>
                  <div>Payment: <strong style={{ color:D.dark }}>{o.paymentMethod}</strong></div>
                </div>
                {o.adminNote && <div style={{ padding:"7px 11px", background:"#f0fdf4", borderRadius:8, fontSize:12, color:"#166534", fontWeight:600, border:"1px solid #bbf7d0", marginBottom:10 }}>{o.adminNote}</div>}
                {o.status === "Rejected" && (
                  <div style={{ padding:"8px 12px", background:"#fff1f2", borderRadius:8, fontSize:12, color:"#9f1239", fontWeight:700, border:"1px solid #fecdd3", marginBottom: 10 }}>Reject — <a href={WA} target="_blank" rel="noreferrer" style={{ color:"#25d366" }}>Message us on WhatsApp</a></div>
                )}

                {/* Return / Refund Request */}
                {alreadyReturned && (
                  <div style={{ padding:"10px 14px", background:"#f0fdf4", border:"1px solid #bbf7d0", borderRadius:9, fontSize:12, color:"#166534", fontWeight:700 }}>
                    Return request submitted. We will contact you shortly.
                  </div>
                )}
                {canReturn && returnForm?.orderId !== o._id && (
                  <button onClick={() => setReturnForm({ orderId:o._id, productName:o.productName, phone:o.phone, customerName:o.userName })}
                    style={{ width:"100%", padding:"9px", background:"#fff7ed", border:"1.5px solid #fed7aa", borderRadius:9, color:"#c2410c", fontWeight:800, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>
                    Request Return / Refund
                  </button>
                )}
                {canReturn && returnForm?.orderId === o._id && (
                  <div style={{ background:"#fff7ed", border:"1.5px solid #fed7aa", borderRadius:10, padding:"12px 14px" }}>
                    <div style={{ fontWeight:800, fontSize:13, color:"#c2410c", marginBottom:8 }}>Return Request</div>
                    <textarea value={returnReason} onChange={e=>setReturnReason(e.target.value)} rows={3} placeholder="Reason for return (e.g. wrong size, damaged product, wrong item received...)"
                      style={{ width:"100%", padding:"9px 12px", border:`1.5px solid #fed7aa`, borderRadius:8, fontSize:12, fontFamily:"inherit", outline:"none", resize:"none", boxSizing:"border-box", background:"#fff" }} />
                    <div style={{ display:"flex", gap:8, marginTop:8 }}>
                      <button onClick={()=>setReturnForm(null)} style={{ flex:1, padding:"8px", background:"#fff", border:"1px solid #e2e8f0", borderRadius:8, fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>Cancel</button>
                      <button onClick={submitReturn} style={{ flex:2, padding:"8px", background:"#c2410c", color:"#fff", border:"none", borderRadius:8, fontWeight:800, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>Submit Request</button>
                    </div>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}

// ── EmailJS Config ────────────────────────────────────────────
const EMAILJS_SERVICE      = "service_adg5v2o";
const EMAILJS_OTP_TEMPLATE = "template_0vqpn5j";   // OTP bhejne ka template
const EMAILJS_PW_TEMPLATE  = "template_ctibrqe";   // Naya password bhejne ka template
const EMAILJS_PUBKEY       = "pWBSkOptHsBgaf8R1";

async function loadEmailJS() {
  if (!window.emailjs) {
    await new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
      s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
    window.emailjs.init({ publicKey: EMAILJS_PUBKEY });
  }
}

// OTP generate karo (6 digits)
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// OTP email bhejo
async function sendOTPEmail({ otpCode }) {
  await loadEmailJS();
  return window.emailjs.send(EMAILJS_SERVICE, EMAILJS_OTP_TEMPLATE, {
    otp_code: otpCode,
  });
}

// Naya password email bhejo
async function sendNewPasswordEmail({ toName, newPassword }) {
  await loadEmailJS();
  return window.emailjs.send(EMAILJS_SERVICE, EMAILJS_PW_TEMPLATE, {
    to_name:  toName || "Admin",
    password: newPassword,
  });
}

// ── Admin Login ───────────────────────────────────────────────
// ── Admin: Reviews Moderation ──────────────────────────────────
function AReviews() {
  const D = useD();
  const { list, add } = useToast();
  const { confirm, ConfirmModal } = useConfirm();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const { reviews, products, deleteReview, updateReview } = useApp();
  const [admViewer, setAdmViewer] = useState(null);
  const [q, sQ] = useState("");
  const [selRating, sRating] = useState("all");
  const [editId, setEditId] = useState(null);
  const [editComment, setEditComment] = useState("");
  const [editRating, setEditRating] = useState(5);

  const getProductName = pid => (products || []).find(x => x._id === pid)?.name || "Unknown";

  const filtered = reviews.filter(r => {
    const mQ = !q || r.userName.toLowerCase().includes(q.toLowerCase()) || (r.comment||"").toLowerCase().includes(q.toLowerCase());
    const mR = selRating === "all" || r.rating === +selRating;
    return mQ && mR;
  }).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));

  const avgRating = reviews.length ? (reviews.reduce((s,r) => s+r.rating, 0)/reviews.length).toFixed(1) : "0.0";
  const starCounts = [5,4,3,2,1].map(s => ({ star:s, count:reviews.filter(r => r.rating===s).length }));

  const startEdit = (r) => { setEditId(r._id); setEditComment(r.comment || ""); setEditRating(r.rating || 5); };
  const cancelEdit = () => { setEditId(null); setEditComment(""); setEditRating(5); };
  const saveEdit = (id) => {
    if (!editComment.trim()) return add("Comment cannot be empty", "err");
    updateReview(id, { comment: editComment.trim(), rating: editRating });
    add("Review updated");
    cancelEdit();
  };

  return (
    <div>
      <Toasts list={list} />
      <ConfirmModal />
      {admViewer && <MediaViewer items={admViewer.items} index={admViewer.index} onClose={() => setAdmViewer(null)} setIndex={fn => setAdmViewer(v => v ? { ...v, index: typeof fn === "function" ? fn(v.index) : fn } : v)} />}
      <SectionHeader title="Reviews" sub={`${reviews.length} total · Avg: ${avgRating}★`} />
      <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr":"1fr 2fr", gap:14, marginBottom:20 }}>
        <Card style={{ padding:18, textAlign:"center" }}>
          <div style={{ fontSize:44, fontWeight:900, color:D.rose }}>{avgRating}</div>
          <div style={{ display:"flex", justifyContent:"center", gap:3, margin:"6px 0" }}>
            {[1,2,3,4,5].map(s => <span key={s} style={{ color:s<=Math.round(+avgRating)?"#f59e0b":"#e2e8f0", display:"inline-flex" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></span>)}
          </div>
          <div style={{ fontSize:12, color:D.muted }}>Based on {reviews.length} reviews</div>
        </Card>
        <Card style={{ padding:16 }}>
          {starCounts.map(({ star, count }) => (
            <div key={star} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
              <span style={{ fontSize:11, fontWeight:700, color:D.dark, width:20 }}>{star}</span>
              <div style={{ flex:1, height:7, background:D.border, borderRadius:4, overflow:"hidden" }}>
                <div style={{ height:"100%", width:reviews.length?`${(count/reviews.length)*100}%`:"0%", background:"#f59e0b", borderRadius:4, transition:"width .5s" }} />
              </div>
              <span style={{ fontSize:11, color:D.muted, width:20, textAlign:"right" }}>{count}</span>
            </div>
          ))}
        </Card>
      </div>
      <div style={{ display:"flex", gap:8, marginBottom:14, flexWrap:"wrap" }}>
        <input value={q} onChange={e=>sQ(e.target.value)} placeholder="Search reviews..." style={{ flex:1, minWidth:160, padding:"10px 14px", border:`1.5px solid ${D.border}`, borderRadius:9, fontSize:13, outline:"none", fontFamily:"inherit", background:D.white }} />
        <select value={selRating} onChange={e=>sRating(e.target.value)} style={{ padding:"10px 12px", border:`1.5px solid ${D.border}`, borderRadius:9, fontSize:12, fontWeight:700, background:D.white, color:D.text, cursor:"pointer", fontFamily:"inherit", outline:"none" }}>
          <option value="all">All Stars</option>
          {[5,4,3,2,1].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {filtered.length===0 ? (
        <Card style={{ padding:50, textAlign:"center" }}><p style={{ color:D.subtle, margin:0, fontWeight:700 }}>No reviews found</p></Card>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {filtered.map(r => (
            <Card key={r._id} style={{ padding:"14px 18px", border: editId===r._id ? `2px solid ${D.gold}` : `1px solid ${D.border}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10 }}>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:5 }}>
                    <div style={{ width:32, height:32, borderRadius:"50%", background:D.goldShine, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:13, color:"#fff", flexShrink:0 }}>{(r.userName || "?").charAt(0).toUpperCase()}</div>
                    <div>
                      <div style={{ fontWeight:800, fontSize:13, color:D.dark }}>{r.userName}</div>
                      <div style={{ fontSize:10, color:D.subtle }}>{r.createdAt?new Date(r.createdAt).toLocaleDateString("en-PK"):""}</div>
                    </div>
                    {editId === r._id ? (
                      <div style={{ display:"flex", gap:3 }}>
                        {[1,2,3,4,5].map(s => (
                          <span key={s} onClick={() => setEditRating(s)} style={{ color:s<=editRating?"#f59e0b":"#e2e8f0", cursor:"pointer", transition:"transform .1s", display:"inline-flex" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></span>
                        ))}
                      </div>
                    ) : (
                      <div style={{ display:"flex", gap:2 }}>{[1,2,3,4,5].map(s => <span key={s} style={{ color:s<=r.rating?"#f59e0b":"#e2e8f0", display:"inline-flex" }}><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></span>)}</div>
                    )}
                  </div>
                  <div style={{ fontSize:11, color:D.muted, fontWeight:700, marginBottom:6 }}>{getProductName(r.productId)}</div>
                  {editId === r._id ? (
                    <textarea
                      value={editComment}
                      onChange={e => setEditComment(e.target.value)}
                      rows={3}
                      style={{ width:"100%", padding:"10px 12px", border:`1.5px solid ${D.gold}`, borderRadius:8, fontSize:13, fontFamily:"inherit", resize:"vertical", outline:"none", background:D.white, color:D.dark, lineHeight:1.6 }}
                    />
                  ) : (
                    <div style={{ fontSize:13, color:D.dark, lineHeight:1.6 }}>{r.comment}</div>
                  )}
                  <ReviewMediaStrip r={r} onOpen={(items, index) => setAdmViewer({ items, index })} />
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:6, flexShrink:0 }}>
                  {editId === r._id ? (
                    <>
                      <button onClick={() => saveEdit(r._id)} style={{ background:"#166534", border:"none", color:"#fff", padding:"6px 12px", borderRadius:8, cursor:"pointer", fontWeight:700, fontSize:12, fontFamily:"inherit" }}>Save</button>
                      <button onClick={cancelEdit} style={{ background:D.bg, border:`1px solid ${D.border}`, color:D.muted, padding:"6px 12px", borderRadius:8, cursor:"pointer", fontWeight:700, fontSize:12, fontFamily:"inherit" }}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(r)} style={{ background:"#eff6ff", border:"1px solid #bfdbfe", color:"#1d4ed8", padding:"6px 12px", borderRadius:8, cursor:"pointer", fontWeight:700, fontSize:12, fontFamily:"inherit" }}>Edit</button>
                      <button onClick={async () => { if(await confirm("Delete this review?")) { deleteReview(r._id); add("Review deleted","warn"); } }} style={{ background:D.roseL, border:`1px solid ${D.roseB}`, color:D.roseD, padding:"6px 12px", borderRadius:8, cursor:"pointer", fontWeight:700, fontSize:12, fontFamily:"inherit" }}>Delete</button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Admin: Returns & Refunds ───────────────────────────────────
function AReturns() {
  const D = useD();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const [returns, setReturns] = useState(() => { try { return JSON.parse(localStorage.getItem("bl5_returns")||"[]"); } catch { return []; } });

  const updateReturn = (id, status) => {
    const updated = returns.map(r => r._id===id ? { ...r, status, updatedAt:new Date().toISOString() } : r);
    setReturns(updated);
    localStorage.setItem("bl5_returns", JSON.stringify(updated));
  };

  const pending = returns.filter(r => r.status==="Pending").length;

  return (
    <div>
      <SectionHeader title={`Returns & Refunds${pending>0?` (${pending} pending)`:""}`} sub="Customer return and refund requests" />
      {returns.length===0 ? (
        <Card style={{ padding:60, textAlign:"center" }}>
          <div style={{ fontWeight:800, fontSize:16, color:D.dark, marginBottom:6 }}>No Return Requests</div>
          <div style={{ fontSize:13, color:D.muted, lineHeight:1.6 }}>Return requests submitted from the Track Order page will appear here.<br/>You can also message the customer on WhatsApp.</div>
        </Card>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {returns.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).map(ret => (
            <Card key={ret._id} style={{ padding:"16px 18px", border:ret.status==="Pending"?`1.5px solid ${D.roseB}`:`1px solid ${D.border}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", gap:10, flexWrap:"wrap", marginBottom:10 }}>
                <div>
                  <div style={{ fontWeight:900, fontSize:14, color:D.dark, marginBottom:3 }}>#{ret.orderId?.slice(-6).toUpperCase()||ret._id.slice(-6).toUpperCase()} — {ret.productName}</div>
                  <div style={{ fontSize:12, color:D.muted }}>{ret.customerName} · {ret.phone}</div>
                  <div style={{ fontSize:11, color:D.subtle, marginTop:2 }}>{ret.createdAt?new Date(ret.createdAt).toLocaleDateString("en-PK"):""}</div>
                </div>
                <span style={{ padding:"3px 12px", borderRadius:20, fontSize:11, fontWeight:800, background:ret.status==="Pending"?"#fff7ed":ret.status==="Approved"?"#f0fdf4":"#fef2f2", color:ret.status==="Pending"?"#c2410c":ret.status==="Approved"?"#166534":"#9f1239" }}>
                  {ret.status}
                </span>
              </div>
              <div style={{ fontSize:12, color:D.dark, background:D.bgAlt, padding:"8px 12px", borderRadius:8, marginBottom:ret.status==="Pending"?10:0 }}>
                <strong>Reason:</strong> {ret.reason}
              </div>
              {ret.status==="Pending" && (
                <div style={{ display:"flex", gap:8 }}>
                  <button onClick={()=>updateReturn(ret._id,"Approved")} style={{ flex:1, padding:"8px", background:"#f0fdf4", border:"1.5px solid #bbf7d0", color:"#166534", borderRadius:8, fontWeight:800, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>Approve</button>
                  <button onClick={()=>updateReturn(ret._id,"Rejected")} style={{ flex:1, padding:"8px", background:"#fef2f2", border:"1.5px solid #fecaca", color:"#9f1239", borderRadius:8, fontWeight:800, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>Reject</button>
                  <a href={`https://wa.me/${ret.phone?.replace(/[^0-9]/g,"")}?text=${encodeURIComponent(`Hello ${ret.customerName}! We have received your return request and will process it shortly.`)}`} target="_blank" rel="noreferrer" style={{ padding:"8px 14px", background:"#25d366", color:"#fff", borderRadius:8, fontWeight:800, fontSize:12, textDecoration:"none", display:"flex", alignItems:"center" }}>WA</a>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Admin: WhatsApp Broadcast ──────────────────────────────────
function ABroadcast() {
  const D = useD();
  const { orders, newsletterList } = useApp();
  const { list, add } = useToast();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";

  const customerMap = {};
  orders.forEach(o => {
    if (!o.phone) return;
    const key = o.phone.replace(/[^0-9]/g,"");
    if (!customerMap[key]) customerMap[key] = { phone:key, name:o.userName, orderCount:0 };
    customerMap[key].orderCount++;
  });
  const customers = Object.values(customerMap);

  const [msg, setMsg] = useState(`Hello! A special offer from Buyline!\n\nVisit us now and order your favorite products.\n\nThank you for shopping with Buyline!`);
  const [sel, setSel] = useState("all");

  const targets = sel==="repeat" ? customers.filter(c=>c.orderCount>1) : customers;

  return (
    <div>
      <Toasts list={list} />
      <SectionHeader title="WhatsApp Broadcast" sub={`${customers.length} customers available`} />

      {/* Newsletter List */}
      {newsletterList.length > 0 && (
        <Card style={{ padding:"14px 18px", marginBottom:14, border:`1px solid ${D.border}` }}>
          <div style={{ fontWeight:800, fontSize:13, color:D.dark, marginBottom:8 }}>Newsletter Subscribers ({newsletterList.length})</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
            {newsletterList.map(n => (
              <span key={n._id} style={{ fontSize:11, fontWeight:600, background:D.bgAlt, color:D.muted, padding:"3px 10px", borderRadius:20, border:`1px solid ${D.border}` }}>{n.email}</span>
            ))}
          </div>
        </Card>
      )}

      <Card style={{ padding:20, marginBottom:14 }}>
        <div style={{ fontWeight:800, fontSize:13, color:D.dark, marginBottom:10 }}>Message</div>
        <textarea value={msg} onChange={e=>setMsg(e.target.value)} rows={5}
          style={{ width:"100%", padding:"12px 14px", border:`1.5px solid ${D.border}`, borderRadius:10, fontSize:13, fontFamily:"inherit", outline:"none", resize:"vertical", boxSizing:"border-box", background:D.white, color:D.text }} />
        <div style={{ fontSize:11, color:D.subtle, marginTop:4 }}>{msg.length} characters</div>
      </Card>

      <Card style={{ padding:18, marginBottom:14 }}>
        <div style={{ fontWeight:800, fontSize:13, color:D.dark, marginBottom:10 }}>Target Customers</div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:12 }}>
          {[{v:"all",l:`All Customers (${customers.length})`},{v:"repeat",l:`Repeat Customers (${customers.filter(c=>c.orderCount>1).length})`}].map(({ v, l }) => (
            <button key={v} onClick={()=>setSel(v)}
              style={{ padding:"8px 16px", background:sel===v?D.goldShine:D.bgAlt, color:sel===v?"#fff":D.muted, border:`1.5px solid ${sel===v?D.rose:D.border}`, borderRadius:9, fontWeight:800, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>
              {l}
            </button>
          ))}
        </div>
        <div style={{ fontSize:12, color:D.muted, lineHeight:1.6 }}>
          A browser can only open one WhatsApp tab at a time. Links cannot open for all customers at once — click each WA button in the customer list one by one.
        </div>
      </Card>

      <div style={{ display:"flex", flexDirection:"column", gap:8, maxHeight:340, overflowY:"auto", background:D.white, borderRadius:12, border:`1px solid ${D.border}`, padding:12, marginBottom:14 }}>
        {targets.map(c => (
          <div key={c.phone} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 4px", borderBottom:`1px solid ${D.border}` }}>
            <div>
              <div style={{ fontWeight:700, fontSize:13, color:D.dark }}>{c.name}</div>
              <div style={{ fontSize:11, color:D.muted }}>0{c.phone.slice(-10)} · {c.orderCount} orders</div>
            </div>
            <a href={`https://wa.me/${c.phone}?text=${encodeURIComponent(msg||"Hello!")}`} target="_blank" rel="noreferrer"
              style={{ padding:"6px 14px", background:"#25d366", color:"#fff", borderRadius:8, fontSize:12, fontWeight:800, textDecoration:"none", flexShrink:0 }}>
              WhatsApp →
            </a>
          </div>
        ))}
        {targets.length===0 && <div style={{ textAlign:"center", padding:20, color:D.subtle, fontSize:13 }}>No customers found</div>}
      </div>
    </div>
  );
}

// ── Admin: Newsletter Subscribers ─────────────────────────────
function ANewsletter() {
  const D = useD();
  const { newsletterList } = useApp();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";

  const exportCSV = () => {
    const csv = ["Email,Joined Date",...newsletterList.map(n=>`${n.email},${new Date(n.at).toLocaleDateString("en-PK")}`)].join("\n");
    const blob = new Blob([csv],{type:"text/csv"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download=`newsletter-subscribers-${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <SectionHeader title={`Newsletter (${newsletterList.length})`} sub="Customers who subscribed from the footer" action={newsletterList.length>0?<Btn c="Export CSV" v="rose" sz="sm" onClick={exportCSV}/>:null} />
      {newsletterList.length===0 ? (
        <Card style={{ padding:50, textAlign:"center" }}>
          <div style={{ marginBottom:12, color:D.subtle }}><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg></div>
          <div style={{ fontWeight:800, fontSize:15, color:D.dark, marginBottom:6 }}>No Subscribers Yet</div>
          <div style={{ fontSize:13, color:D.muted }}>Emails subscribed from the footer will appear here</div>
        </Card>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr":"1fr 1fr", gap:10 }}>
          {newsletterList.map(n => (
            <Card key={n._id} style={{ padding:"12px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontWeight:700, fontSize:13, color:D.dark }}>{n.email}</div>
                <div style={{ fontSize:11, color:D.subtle, marginTop:2 }}>{new Date(n.at).toLocaleDateString("en-PK")}</div>
              </div>
              <a href={`mailto:${n.email}`} style={{ padding:"5px 12px", background:D.bgAlt, border:`1px solid ${D.border}`, color:D.muted, borderRadius:8, fontSize:11, fontWeight:700, textDecoration:"none" }}>Email</a>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminLogin({ go }) {
  const D = useD();
  const { login, admin, changePw } = useApp();
  const [un, sUn] = useState(""); const [pw, sPw] = useState(""); const [err, sErr] = useState(""); const [loading, sL] = useState(false);
  const [showPw, sShowPw] = useState(false);

  // Forgot password steps: "login" | "otp" | "newpw"
  const [step, setStep] = useState("login");

  // OTP step state
  const [otpSending, setOtpSending] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState(""); // generated OTP
  const [otpExpiry, setOtpExpiry] = useState(null); // timestamp
  const [otpInput, setOtpInput] = useState("");
  const [otpErr, setOtpErr] = useState("");
  const [otpMsg, setOtpMsg] = useState("");

  // New password step state
  const [newPw, setNewPw] = useState("");
  const [newPw2, setNewPw2] = useState("");
  const [newPwErr, setNewPwErr] = useState("");
  const [newPwLoading, setNewPwLoading] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);

  useEffect(() => { if (admin) go("admin"); }, [admin, go]);

  const sub = () => {
    if (!un) return sErr("Please enter your username."); if (!pw) return sErr("Please enter your password.");
    // Security: lockout check
    if (window.__blSecLocked && window.__blSecLocked()) return sErr("Too many failed attempts — try again in 30 minutes.");
    sL(true);
    setTimeout(() => {
      if (login(pw, un)) { go("admin"); sessionStorage.removeItem("bl5_fail"); }
      else {
        sErr("Incorrect username or password.");
        if (window.__blSecFail) window.__blSecFail(1);
        const fails = parseInt(sessionStorage.getItem("bl5_fail") || "0");
        if (fails >= 3) sErr(`${fails + 1} failed attempts — ${5 - fails} more failed attempts will lock login for 30 minutes.`);
      }
      sL(false);
    }, 400);
  };

  // Step 1: OTP bhejo
  const handleSendOTP = async () => {
    setOtpSending(true); setOtpMsg(""); setOtpErr("");
    try {
      const code = generateOTP();
      const expiry = Date.now() + 15 * 60 * 1000; // 15 min
      await sendOTPEmail({ otpCode: code });
      setOtpCode(code);
      setOtpExpiry(expiry);
      setOtpSent(true);
      setOtpMsg("OTP sent to buylinepakistan@gmail.com! Please check your spam folder too.");
    } catch(e) {
      setOtpErr("OTP could not be sent. Check your internet or try again later.\n" + (e?.text || e?.message || ""));
    }
    setOtpSending(false);
  };

  // Step 2: OTP verify karo
  const handleVerifyOTP = () => {
    setOtpErr("");
    if (!otpInput.trim()) return setOtpErr("Please enter the OTP.");
    if (Date.now() > otpExpiry) return setOtpErr("OTP expired. Please request a new one.");
    if (otpInput.trim() !== otpCode) return setOtpErr("Incorrect OTP. Please check and try again.");
    setStep("newpw");
  };

  // Step 3: Naya password set karo
  const handleSetNewPassword = async () => {
    setNewPwErr("");
    if (!newPw) return setNewPwErr("Please enter a new password.");
    if (newPw.length < 6) return setNewPwErr("Password must be at least 6 characters.");
    if (newPw !== newPw2) return setNewPwErr("The passwords do not match.");
    setNewPwLoading(true);
    try {
      const a = JSON.parse(localStorage.getItem("bl5_admin") || "null") || {};
      await sendNewPasswordEmail({ toName: a.username || "Admin", newPassword: newPw });
      changePw(newPw);
      setStep("done");
    } catch(e) {
      // Even if email fails, password change ho jaye
      changePw(newPw);
      setStep("done");
    }
    setNewPwLoading(false);
  };

  const resetForgot = () => {
    setStep("login"); setOtpSent(false); setOtpCode(""); setOtpExpiry(null);
    setOtpInput(""); setOtpErr(""); setOtpMsg(""); setNewPw(""); setNewPw2(""); setNewPwErr("");
  };

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg,${D.dark} 0%,${D.purple} 100%)`, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ background: D.white, borderRadius: 18, padding: "36px 28px", width: "100%", maxWidth: 380, boxShadow: D.shadowL }}>

        {/* ── STEP: LOGIN ── */}
        {step === "login" && (<>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ width: 60, height: 60, borderRadius: 16, background: D.goldShine, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </div>
            <h2 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 900, color: D.dark }}>Admin Login</h2>
            <p style={{ color: D.muted, margin: 0, fontSize: 13 }}>Secure Admin Dashboard</p>
          </div>
          <div style={{ height: 1, background: D.border, margin: "0 0 20px" }} />
          <Inp label="Username" value={un} onChange={e => { sUn(e.target.value); sErr(""); }} placeholder="Enter username" />
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", marginBottom: 5, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Password</label>
            <div style={{ position: "relative" }}>
              <input type={showPw ? "text" : "password"} value={pw} onChange={e => { sPw(e.target.value); sErr(""); }} onKeyDown={e => e.key === "Enter" && sub()} placeholder="Enter password"
                style={{ width: "100%", padding: "12px 44px 12px 14px", border: `1.5px solid ${err ? D.red : D.border}`, borderRadius: 9, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: D.white, color: D.text }} />
              <button onClick={() => sShowPw(x => !x)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: D.muted, padding: 2 }}>
                {showPw ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
              </button>
            </div>
          </div>
          {err && <p style={{ color: D.red, fontSize: 12, margin: "-8px 0 10px", fontWeight: 700 }}>{err}</p>}
          <button onClick={() => setStep("otp")} style={{ background: "none", border: "none", color: D.rose, fontSize: 12, fontWeight: 700, cursor: "pointer", padding: "0 0 12px", fontFamily: "inherit", textDecoration: "underline" }}>
            Forgot password?
          </button>
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <Btn c="Back" v="white" style={{ flex: 1 }} onClick={() => go("home")} />
            <Btn c={loading ? "..." : "Sign In"} v="rose" style={{ flex: 2 }} onClick={sub} disabled={loading} />
          </div>
        </>)}

        {/* ── STEP: OTP ── */}
        {step === "otp" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "#fef3c7", border: "2px solid #fde68a", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,4 12,13 2,4"/></svg>
              </div>
              <div style={{ fontWeight: 900, fontSize: 17, color: D.dark }}>OTP Verification</div>
              <div style={{ fontSize: 12, color: D.muted, marginTop: 5, lineHeight: 1.5 }}>
                Click the button below to send the OTP.<br/>
                <span style={{ fontWeight: 700, color: D.rose }}>buylinepakistan@gmail.com</span>.
              </div>
            </div>

            {!otpSent ? (
              <>
                {otpErr && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: "10px 12px", marginBottom: 12, fontSize: 12, color: D.red, fontWeight: 700, whiteSpace: "pre-wrap" }}>{otpErr}</div>}
                <button onClick={handleSendOTP} disabled={otpSending}
                  style={{ width: "100%", padding: "13px", background: otpSending ? "#d1d5db" : D.goldShine, border: "none", borderRadius: 9, fontWeight: 800, fontSize: 14, cursor: otpSending ? "not-allowed" : "pointer", color: "#fff", fontFamily: "inherit", marginBottom: 10 }}>
                  {otpSending ? "Sending OTP..." : "Send OTP"}
                </button>
              </>
            ) : (
              <>
                {otpMsg && <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 8, padding: "10px 12px", marginBottom: 12, fontSize: 12, color: "#166534", fontWeight: 700 }}>{otpMsg}</div>}
                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: "block", marginBottom: 5, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>6-Digit OTP Code</label>
                  <input type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="one-time-code" value={otpInput} onChange={e => { setOtpInput(e.target.value.replace(/\D/g,"").slice(0,6)); setOtpErr(""); }}
                    onKeyDown={e => e.key === "Enter" && handleVerifyOTP()}
                    placeholder="000000" maxLength={6}
                    style={{ width: "100%", padding: "13px 14px", border: `1.5px solid ${otpErr ? D.red : D.border}`, borderRadius: 9, fontSize: 18, outline: "none", boxSizing: "border-box", fontFamily: "inherit", letterSpacing: 6, textAlign: "center", background: D.white, color: D.dark }} />
                </div>
                {otpErr && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: "10px 12px", marginBottom: 12, fontSize: 12, color: D.red, fontWeight: 700 }}>{otpErr}</div>}
                <button onClick={handleVerifyOTP}
                  style={{ width: "100%", padding: "13px", background: D.goldShine, border: "none", borderRadius: 9, fontWeight: 800, fontSize: 14, cursor: "pointer", color: "#fff", fontFamily: "inherit", marginBottom: 8 }}>
                  Verify OTP
                </button>
                <button onClick={() => { setOtpSent(false); setOtpInput(""); setOtpErr(""); setOtpMsg(""); }}
                  style={{ width: "100%", padding: "10px", background: "none", border: `1px solid ${D.border}`, borderRadius: 9, fontWeight: 700, fontSize: 13, cursor: "pointer", color: D.muted, fontFamily: "inherit", marginBottom: 8 }}>
                  Resend OTP
                </button>
              </>
            )}
            <Btn c="← Back to Login" v="white" full onClick={resetForgot} />
          </div>
        )}

        {/* ── STEP: NEW PASSWORD ── */}
        {step === "newpw" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "#f0fdf4", border: "2px solid #bbf7d0", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
              <div style={{ fontWeight: 900, fontSize: 17, color: D.dark }}>Set New Password</div>
              <div style={{ fontSize: 12, color: D.muted, marginTop: 5 }}>OTP verified — enter your new password</div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: "block", marginBottom: 5, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>New Password</label>
              <div style={{ position: "relative" }}>
                <input type={showNewPw ? "text" : "password"} value={newPw} onChange={e => { setNewPw(e.target.value); setNewPwErr(""); }} placeholder="Enter new password"
                  style={{ width: "100%", padding: "12px 44px 12px 14px", border: `1.5px solid ${newPwErr ? D.red : D.border}`, borderRadius: 9, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: D.white, color: D.text }} />
                <button onClick={() => setShowNewPw(x => !x)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: D.muted, padding: 2 }}>
                  {showNewPw ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
                </button>
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", marginBottom: 5, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Confirm Password</label>
              <input type="password" value={newPw2} onChange={e => { setNewPw2(e.target.value); setNewPwErr(""); }} placeholder="Re-enter password"
                style={{ width: "100%", padding: "12px 14px", border: `1.5px solid ${newPwErr ? D.red : D.border}`, borderRadius: 9, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: D.white, color: D.text }} />
            </div>
            {newPwErr && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: "10px 12px", marginBottom: 12, fontSize: 12, color: D.red, fontWeight: 700 }}>{newPwErr}</div>}
            <button onClick={handleSetNewPassword} disabled={newPwLoading}
              style={{ width: "100%", padding: "13px", background: newPwLoading ? "#d1d5db" : "#16a34a", border: "none", borderRadius: 9, fontWeight: 800, fontSize: 14, cursor: newPwLoading ? "not-allowed" : "pointer", color: "#fff", fontFamily: "inherit", marginBottom: 10 }}>
              {newPwLoading ? "Saving..." : "Update Password"}
            </button>
            <Btn c="← Back" v="white" full onClick={() => setStep("otp")} />
          </div>
        )}

        {/* ── STEP: DONE ── */}
        {step === "done" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ marginBottom: 12, color: "#16a34a" }}><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9.5"/><polyline points="7.5 12.5 10.5 15.5 16.5 8.5"/></svg></div>
            <div style={{ fontWeight: 900, fontSize: 18, color: D.dark, marginBottom: 8 }}>Password Updated!</div>
            <div style={{ fontSize: 13, color: D.muted, marginBottom: 20, lineHeight: 1.6 }}>
              Your new password has been set.<br/>
              You can now log in with your new password.
            </div>
            <Btn c="Log In →" v="rose" full onClick={resetForgot} />
          </div>
        )}

      </div>
    </div>
  );
}

// ── Admin Dashboard (Responsive) ─────────────────────────────
function AdminDash({ go }) {
  const D = useD();
  const { admin, logout, orders, active, products, notifs, unread, readAll } = useApp();
  const bp = useBreakpoint();
  const [tab, sTab] = useState("overview");
  const [sideOpen, setSideOpen] = useState(false);
  const [deskSideOpen, setDeskSideOpen] = useState(true);
  const [generalUnread, setGeneralUnread] = React.useState(0);
  const [msgUnread, setMsgUnread] = React.useState(0);
  const pend = orders.filter(o => o.status === "Pending").length;
  const isMobile = bp === "mobile";
  const isTablet = bp === "tablet";

  // ── Track unread counts for General Chat & Product Messages ──
  useEffect(() => {
    if (!admin) return;
    const load = () => {
      const { collection, query, onSnapshot, db } = window.__FB || {};
      if (!db) return;
      // General chat unread (messages from users not read by admin)
      const qG = query(collection(db, "general_messages"));
      const unsubG = onSnapshot(qG, snap => {
        const count = snap.docs.filter(d => {
          const m = d.data();
          return m.senderType === "user" && !m.readByAdmin;
        }).length;
        setGeneralUnread(count);
      }, () => {});
      // Product chat unread
      const qM = query(collection(db, "messages"));
      const unsubM = onSnapshot(qM, snap => {
        const count = snap.docs.filter(d => {
          const m = d.data();
          return m.senderType === "user" && !m.readByAdmin;
        }).length;
        setMsgUnread(count);
      }, () => {});
      return () => { unsubG(); unsubM(); };
    };
    let cleanup = null;
    if (window.__FB) { cleanup = load(); }
    else { onFbReady(() => { cleanup = load(); }); }
    return () => { if (cleanup) cleanup(); };
  }, [admin]);

  useEffect(() => { if (!admin) go("admin-login"); }, [admin]);
  if (!admin) return null;

  const TABS = [
    { k: "overview",     l: "Overview",         icon: "" },
    { k: "products",     l: "Products",          icon: "" },
    { k: "orders",       l: `Orders${pend ? ` (${pend})` : ""}`, icon: "" },
    { k: "customers",    l: "Customers",          icon: "" },
    { k: "reviews",      l: "Reviews",            icon: "" },
    { k: "returns",      l: "Returns",            icon: "" },
    { k: "coupons",      l: "Coupons",            icon: "" },
    { k: "broadcast",    l: "Broadcast",          icon: "" },
    { k: "newsletter",   l: "Newsletter",         icon: "" },
    { k: "ads",          l: "Ads",               icon: "" },
    { k: "messages",     l: `Messages${msgUnread > 0 ? ` (${msgUnread})` : ""}`, icon: "" },
    { k: "general",      l: `General Chat${generalUnread > 0 ? ` (${generalUnread})` : ""}`, icon: "" },
    { k: "notifs",       l: `Alerts${unread ? ` (${unread})` : ""}`, icon: "" },
    { k: "settings",     l: "Settings",           icon: "" },
  ];

  const handleTab = k => { sTab(k); if (k === "notifs") readAll(); setSideOpen(false); };

  // Mobile — hamburger sidebar
  if (isMobile) {
    return (
      <div style={{ minHeight: "100vh", background: D.bgAlt }}>
        {/* Mobile Header with hamburger */}
        <div style={{ background: `linear-gradient(135deg,${D.dark},#1a0530)`, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 200 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Hamburger */}
            <button onClick={() => setSideOpen(true)} style={{ background: "rgba(255,255,255,.1)", border: "none", width: 38, height: 38, borderRadius: 9, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 5, padding: "9px 8px" }}>
              <span style={{ display: "block", width: 18, height: 2, background: "#ffffff", borderRadius: 2 }} />
              <span style={{ display: "block", width: 18, height: 2, background: "#ffffff", borderRadius: 2 }} />
              <span style={{ display: "block", width: 18, height: 2, background: "#ffffff", borderRadius: 2 }} />
            </button>
            <div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: 14 }}>Buyline Admin</div>
              <div style={{ color: "#8a6840", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" }}>{TABS.find(t => t.k === tab)?.l.split(" ").slice(1).join(" ") || tab}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => go("home")} style={{ background: "rgba(255,255,255,.1)", border: "none", color: "#94a3b8", padding: "7px 12px", cursor: "pointer", fontWeight: 700, fontSize: 11, borderRadius: 7, fontFamily: "inherit" }}>Store</button>
            <button onClick={() => { logout(); go("home"); }} style={{ background: "rgba(244,63,94,.15)", border: "none", color: "#f43f5e", padding: "7px 12px", cursor: "pointer", fontWeight: 700, fontSize: 11, borderRadius: 7, fontFamily: "inherit" }}>Logout</button>
          </div>
        </div>

        {/* Slide-in Sidebar Drawer */}
        {sideOpen && (
          <>
            <div onClick={() => setSideOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", zIndex: 300, backdropFilter: "blur(4px)" }} />
            <div style={{ position: "fixed", top: 0, left: 0, bottom: 0, width: 260, background: `linear-gradient(180deg,#1a0d00,#111111)`, zIndex: 400, display: "flex", flexDirection: "column", boxShadow: "4px 0 32px rgba(0,0,0,.5)", animation: "slideInFromLeft .22s ease" }}>
              <style>{`@keyframes slideInFromLeft { from { transform: translateX(-100%) } to { transform: translateX(0) } }`}</style>
              {/* Drawer Header */}
              <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid rgba(255,255,255,.08)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: D.goldShine, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 18 }}>B</div>
                  <div>
                    <div style={{ color: "#ffffff", fontWeight: 900, fontSize: 15 }}>Buyline</div>
                    <div style={{ color: "#8a6840", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700 }}>Admin Panel</div>
                  </div>
                </div>
                <button onClick={() => setSideOpen(false)} style={{ background: "rgba(255,255,255,.1)", border: "none", width: 32, height: 32, borderRadius: 8, cursor: "pointer", color: "#8a7060", fontSize: 18, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
              </div>
              {/* Drawer Nav */}
              <nav style={{ flex: 1, overflowY: "auto", padding: "10px 10px" }}>
                {TABS.map(({ k, l }) => (
                  <button key={k} onClick={() => handleTab(k)}
                    style={{ display: "flex", width: "100%", alignItems: "center", gap: 10, background: tab === k ? "rgba(17,17,17,.2)" : "none", border: tab === k ? "1px solid rgba(17,17,17,.35)" : "1px solid transparent", color: tab === k ? "#ffffff" : "#9a8060", padding: "12px 14px", borderRadius: 9, cursor: "pointer", fontWeight: tab === k ? 800 : 600, fontSize: 14, marginBottom: 3, transition: "all .15s", fontFamily: "inherit", textAlign: "left" }}>
                    {l}
                    {tab === k && <span style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "#ffffff", flexShrink: 0 }} />}
                  </button>
                ))}
              </nav>
              {/* Store Link + Social at bottom */}
              <div style={{ padding: "12px 10px", borderTop: "1px solid rgba(255,255,255,.07)" }}>
                <button onClick={() => { setSideOpen(false); go("home"); }} style={{ display: "flex", width: "100%", alignItems: "center", gap: 9, background: "rgba(255,255,255,.06)", border: "none", color: "#94a3b8", padding: "11px 14px", cursor: "pointer", fontWeight: 700, fontSize: 13, marginBottom: 6, borderRadius: 9, fontFamily: "inherit" }}>
                  View Store
                </button>
                <button onClick={() => { logout(); go("home"); }} style={{ display: "flex", width: "100%", alignItems: "center", gap: 9, background: "rgba(244,63,94,.1)", border: "none", color: "#f43f5e", padding: "11px 14px", cursor: "pointer", fontWeight: 700, fontSize: 13, borderRadius: 9, fontFamily: "inherit" }}>
                  Logout
                </button>
              </div>
            </div>
          </>
        )}

        {/* Content */}
        <div style={{ padding: "18px 14px 30px" }}>
          {tab === "overview"   && <AOverview orders={orders} products={active} />}
          {tab === "products"   && <AProducts />}
          {tab === "orders"     && <AOrd />}
          {tab === "customers"  && <ACustomers />}
          {tab === "reviews"    && <AReviews />}
          {tab === "returns"    && <AReturns />}
          {tab === "coupons"    && <ACoupons />}
          {tab === "broadcast"  && <ABroadcast />}
          {tab === "newsletter" && <ANewsletter />}
          {tab === "ads"        && <AAds />}
          {tab === "messages"   && <AMessages />}
          {tab === "general"    && <AGeneralMessages />}
          {tab === "notifs"     && <ANotifs />}
          {tab === "settings"   && <ASet />}
        </div>
      </div>
    );
  }

  // Tablet — collapsible sidebar with hamburger overlay
  if (isTablet) {
    return (
      <div style={{ height: "100vh", background: D.bgAlt, display: "flex", overflow: "hidden", flexDirection: "column" }}>
        {/* Tablet Header */}
        <div style={{ background: `linear-gradient(135deg,${D.dark},#1a0530)`, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button onClick={() => setSideOpen(x => !x)} style={{ background: "rgba(255,255,255,.1)", border: "none", width: 36, height: 36, borderRadius: 8, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, padding: "8px" }}>
              <span style={{ display: "block", width: 16, height: 2, background: "#ffffff", borderRadius: 2 }} />
              <span style={{ display: "block", width: 16, height: 2, background: "#ffffff", borderRadius: 2 }} />
              <span style={{ display: "block", width: 16, height: 2, background: "#ffffff", borderRadius: 2 }} />
            </button>
            <div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: 14 }}>Buyline Admin</div>
              <div style={{ color: "#8a6840", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" }}>{TABS.find(t => t.k === tab)?.l.split(" ").slice(1).join(" ") || tab}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => go("home")} style={{ background: "rgba(255,255,255,.1)", border: "none", color: "#94a3b8", padding: "7px 12px", cursor: "pointer", fontWeight: 700, fontSize: 11, borderRadius: 7, fontFamily: "inherit" }}>Store</button>
            <button onClick={() => { logout(); go("home"); }} style={{ background: "rgba(244,63,94,.15)", border: "none", color: "#f43f5e", padding: "7px 12px", cursor: "pointer", fontWeight: 700, fontSize: 11, borderRadius: 7, fontFamily: "inherit" }}>Logout</button>
          </div>
        </div>
        {/* Sidebar Overlay */}
        {sideOpen && (
          <div style={{ position: "fixed", inset: 0, zIndex: 300 }}>
            <div onClick={() => setSideOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.6)", backdropFilter: "blur(4px)" }} />
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 240, background: "linear-gradient(180deg,#111111,#1a0d00)", display: "flex", flexDirection: "column", overflowY: "auto" }}>
              <div style={{ padding: "20px 16px 14px", borderBottom: "1px solid rgba(255,255,255,.07)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#ffffff", fontWeight: 900, fontSize: 16 }}>Buyline Admin</div>
                <button onClick={() => setSideOpen(false)} style={{ background: "rgba(255,255,255,.1)", border: "none", width: 28, height: 28, borderRadius: 7, cursor: "pointer", color: "#8a7060", fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
              </div>
              <nav style={{ padding: "10px 8px", flex: 1 }}>
                {TABS.map(({ k, l }) => (
                  <button key={k} onClick={() => handleTab(k)}
                    style={{ display: "flex", width: "100%", alignItems: "center", gap: 9, background: tab === k ? "rgba(17,17,17,.2)" : "none", border: tab === k ? "1px solid rgba(17,17,17,.4)" : "1px solid transparent", color: tab === k ? "#ffffff" : "#8a7060", padding: "11px 14px", borderRadius: 9, cursor: "pointer", fontWeight: tab === k ? 800 : 500, fontSize: 13, marginBottom: 2, textAlign: "left", fontFamily: "inherit" }}>
                    {l}
                  </button>
                ))}
              </nav>
              <div style={{ padding: "10px 8px", borderTop: "1px solid rgba(255,255,255,.07)" }}>
                <button onClick={() => { setSideOpen(false); go("home"); }} style={{ display: "flex", width: "100%", alignItems: "center", gap: 8, background: "rgba(255,255,255,.06)", border: "none", color: "#94a3b8", padding: "9px 12px", cursor: "pointer", fontWeight: 700, fontSize: 12, marginBottom: 4, borderRadius: 7, fontFamily: "inherit" }}>View Store</button>
                <button onClick={() => { logout(); go("home"); }} style={{ display: "flex", width: "100%", alignItems: "center", gap: 8, background: "none", border: "none", color: "#f43f5e", padding: "9px 12px", cursor: "pointer", fontWeight: 700, fontSize: 12, borderRadius: 7, fontFamily: "inherit" }}>Logout</button>
              </div>
            </div>
          </div>
        )}
        {/* Content */}
        <div style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: "20px 20px 60px", background: D.bgAlt }}>
          {tab === "overview"   && <AOverview orders={orders} products={active} />}
          {tab === "products"   && <AProducts />}
          {tab === "orders"     && <AOrd />}
          {tab === "customers"  && <ACustomers />}
          {tab === "reviews"    && <AReviews />}
          {tab === "returns"    && <AReturns />}
          {tab === "coupons"    && <ACoupons />}
          {tab === "broadcast"  && <ABroadcast />}
          {tab === "newsletter" && <ANewsletter />}
          {tab === "ads"        && <AAds />}
          {tab === "messages"   && <AMessages />}
          {tab === "general"    && <AGeneralMessages />}
          {tab === "notifs"     && <ANotifs />}
          {tab === "settings"   && <ASet />}
        </div>
      </div>
    );
  }

  // Desktop — full sidebar (collapsible via hamburger toggle)
  return (
    <div style={{ height: "100vh", background: D.bgAlt, display: "flex", overflow: "hidden" }}>
      {/* Sidebar — fixed height, scrollable, collapsible */}
      {deskSideOpen !== false && (
        <div style={{
          width: isTablet ? 200 : 224,
          background: `linear-gradient(180deg,#111111,#1a0d00)`,
          display: "flex", flexDirection: "column", flexShrink: 0,
          height: "100vh", overflowY: "auto", position: "relative"
        }}>
          <div style={{ padding: "20px 14px 16px", borderBottom: "1px solid rgba(255,255,255,.07)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: D.goldShine, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 17, flexShrink: 0 }}>B</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: "#ffffff", fontWeight: 900, fontSize: 14 }}>Buyline</div>
                <div style={{ color: "#8a6840", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700 }}>Admin Panel</div>
              </div>
            </div>
            <button onClick={() => setDeskSideOpen(false)} title="Hide sidebar" style={{ background: "rgba(255,255,255,.08)", border: "none", width: 28, height: 28, borderRadius: 7, cursor: "pointer", color: "#8a7060", fontSize: 14, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
          </div>
          <nav style={{ padding: "10px 8px", flex: 1 }}>
            {TABS.map(({ k, l }) => (
              <button key={k} onClick={() => handleTab(k)}
                style={{ display: "flex", width: "100%", alignItems: "center", gap: 9, background: tab === k ? "rgba(17,17,17,.2)" : "none", border: tab === k ? "1px solid rgba(17,17,17,.4)" : "1px solid transparent", color: tab === k ? "#ffffff" : "#8a7060", padding: "10px 12px", borderRadius: 8, cursor: "pointer", fontWeight: tab === k ? 800 : 500, fontSize: 13, marginBottom: 2, transition: "all .15s", fontFamily: "inherit" }}>
                {l}
              </button>
            ))}
          </nav>
          <div style={{ padding: "10px 8px", borderTop: "1px solid rgba(255,255,255,.07)" }}>
            <button onClick={() => go("home")} style={{ display: "flex", width: "100%", alignItems: "center", gap: 8, background: "rgba(255,255,255,.06)", border: "none", color: "#94a3b8", padding: "9px 12px", cursor: "pointer", fontWeight: 700, fontSize: 12, marginBottom: 4, borderRadius: 7, fontFamily: "inherit" }}>View Store</button>
            <button onClick={() => { logout(); go("home"); }} style={{ display: "flex", width: "100%", alignItems: "center", gap: 8, background: "none", border: "none", color: "#f43f5e", padding: "9px 12px", cursor: "pointer", fontWeight: 700, fontSize: 12, borderRadius: 7, fontFamily: "inherit" }}>Logout</button>
          </div>
        </div>
      )}
      {/* Content — takes remaining width, fully scrollable */}
      <div style={{ flex: 1, minWidth: 0, height: "100vh", overflowY: "auto", background: D.bgAlt }}>
        {/* Collapsed-state top bar with hamburger to reopen sidebar */}
        {deskSideOpen === false && (
          <div style={{ position: "sticky", top: 0, zIndex: 50, background: `linear-gradient(135deg,${D.dark},#1a0530)`, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setDeskSideOpen(true)} title="Open menu" style={{ background: "rgba(255,255,255,.1)", border: "none", width: 38, height: 38, borderRadius: 9, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 5, padding: "9px 8px", flexShrink: 0 }}>
              <span style={{ display: "block", width: 18, height: 2, background: "#ffffff", borderRadius: 2 }} />
              <span style={{ display: "block", width: 18, height: 2, background: "#ffffff", borderRadius: 2 }} />
              <span style={{ display: "block", width: 18, height: 2, background: "#ffffff", borderRadius: 2 }} />
            </button>
            <div style={{ color: "#fff", fontWeight: 900, fontSize: 14 }}>{TABS.find(t => t.k === tab)?.l || tab}</div>
          </div>
        )}
        <div style={{ padding: "24px 28px 60px" }}>
          {tab === "overview"   && <AOverview orders={orders} products={active} />}
          {tab === "products"   && <AProducts />}
          {tab === "orders"     && <AOrd />}
          {tab === "customers"  && <ACustomers />}
          {tab === "reviews"    && <AReviews />}
          {tab === "returns"    && <AReturns />}
          {tab === "coupons"    && <ACoupons />}
          {tab === "broadcast"  && <ABroadcast />}
          {tab === "newsletter" && <ANewsletter />}
          {tab === "ads"        && <AAds />}
          {tab === "messages"   && <AMessages />}
          {tab === "general"    && <AGeneralMessages />}
          {tab === "notifs"     && <ANotifs />}
          {tab === "settings"   && <ASet />}
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title, sub, action }) {
  const D = useD();
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18, flexWrap: "wrap", gap: 10 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 900, color: D.dark }}>{title}</h2>
        {sub && <p style={{ margin: "3px 0 0", color: D.muted, fontSize: 13 }}>{sub}</p>}
      </div>
      {action}
    </div>
  );
}

function AOverview({ orders, products }) {
  const D = useD();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const [chartDays, setChartDays] = useState(7);

  const rev = orders.filter(o => o.status === "Delivered").reduce((s, o) => s + o.totalPrice, 0);
  const todayStr = new Date().toISOString().split("T")[0];
  const todayOrders = orders.filter(o => o.createdAt?.startsWith(todayStr)).length;
  const todayRev = orders.filter(o => o.status === "Delivered" && o.createdAt?.startsWith(todayStr)).reduce((s, o) => s + o.totalPrice, 0);
  const weekStart = new Date(); weekStart.setDate(weekStart.getDate() - 6);
  const weekRev = orders.filter(o => o.status === "Delivered" && new Date(o.createdAt) >= weekStart).reduce((s, o) => s + o.totalPrice, 0);
  const pendingOrders = orders.filter(o => o.status === "Pending").length;
  const deliveredOrders = orders.filter(o => o.status === "Delivered").length;
  const cancelledOrders = orders.filter(o => o.status === "Cancelled").length;

  const stats = [
    { label: "Total Revenue",    value: `PKR ${(rev || 0).toLocaleString()}`,       color: D.rose,  icon: "" },
    { label: "Today's Orders",    value: todayOrders,                          color: D.amber, icon: "" },
    { label: "Total Orders",     value: orders.length,                        color: D.blue,  icon: "" },
    { label: "Pending Orders",   value: pendingOrders,                        color: "#f59e0b", icon: "" },
    { label: "This Week's Revenue", value: `PKR ${(weekRev || 0).toLocaleString()}`,   color: D.green, icon: "" },
    { label: "Active Products",  value: products.length,                      color: "#8b5cf6", icon: "" },
    { label: "Delivered",        value: deliveredOrders,                      color: "#10b981", icon: "" },
    { label: "Cancelled",        value: cancelledOrders,                      color: "#ef4444", icon: "" },
  ];

  // Revenue chart — dynamic days
  const days = Array.from({ length: chartDays }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (chartDays - 1 - i));
    const label = chartDays <= 7
      ? d.toLocaleDateString("en-PK", { weekday: "short" })
      : chartDays <= 14
      ? d.toLocaleDateString("en-PK", { day: "numeric", month: "short" })
      : d.toLocaleDateString("en-PK", { day: "numeric", month: "short" });
    const dateStr = d.toISOString().split("T")[0];
    const dayRev = orders.filter(o => o.status === "Delivered" && o.createdAt?.startsWith(dateStr)).reduce((s, o) => s + o.totalPrice, 0);
    const dayOrders = orders.filter(o => o.createdAt?.startsWith(dateStr)).length;
    return { label, rev: dayRev, orders: dayOrders, dateStr };
  });
  const maxRev = Math.max(...days.map(d => d.rev), 1);

  // Export CSV
  const exportCSV = () => {
    const headers = ["Order ID", "Product", "Customer", "Phone", "Address", "Qty", "Payment", "Total", "Status", "Date", "Notes"];
    const rows = orders.map(o => [
      o._id.slice(-8).toUpperCase(),
      o.productName || "",
      o.userName || "",
      o.phone || "",
      (o.address || "").replace(/,/g, " "),
      o.quantity || 1,
      o.paymentMethod || "",
      o.totalPrice || 0,
      o.status || "",
      o.createdAt ? new Date(o.createdAt).toLocaleDateString("en-PK") : "",
      (o.notes || "").replace(/,/g, " "),
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `buyline-orders-${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const [notifPerm, setNotifPerm] = useState(() => { try { return Notification.permission; } catch { return "denied"; } });
  const reqNotif = async () => { try { const p = await Notification.requestPermission(); setNotifPerm(p); } catch(e) {} };

  // Order status breakdown pie-style bar
  const total = orders.length || 1;
  const statusBar = [
    { label: "Pending",   count: pendingOrders,    color: "#f59e0b" },
    { label: "Delivered", count: deliveredOrders,  color: "#10b981" },
    { label: "Cancelled", count: cancelledOrders,  color: "#ef4444" },
    { label: "Other",     count: orders.filter(o => !["Pending","Delivered","Cancelled"].includes(o.status)).length, color: "#6366f1" },
  ].filter(s => s.count > 0);

  return (
    <div>
      {notifPerm !== "granted" && (
        <div style={{ background:"#fff7ed", border:"1px solid #fed7aa", borderRadius:10, padding:"12px 16px", marginBottom:16, display:"flex", alignItems:"center", justifyContent:"space-between", gap:10, flexWrap:"wrap" }}>
          <div style={{ fontSize:13, color:"#c2410c", fontWeight:700 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ verticalAlign:"middle", marginRight:6 }}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            Enable new order notifications — get an alert on your phone when an order arrives
          </div>
          <button onClick={reqNotif} style={{ padding:"7px 16px", background:"#c2410c", color:"#fff", border:"none", borderRadius:8, cursor:"pointer", fontWeight:800, fontSize:12, fontFamily:"inherit", flexShrink:0 }}>
            Enable Notifications
          </button>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
        <SectionHeader title="Overview" sub="Buyline store summary" style={{ marginBottom: 0 }} />
        <button onClick={exportCSV} style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px", background: D.dark, color: "#ffffff", border: "none", borderRadius: 9, fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Orders Export (CSV)
        </button>
      </div>

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        {stats.map(s => (
          <Card key={s.label} style={{ padding: isMobile ? "14px 12px" : "18px 16px" }}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
            <div style={{ fontSize: isMobile ? 18 : 22, fontWeight: 900, color: s.color, marginBottom: 2 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: D.muted, fontWeight: 700 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Low Stock Alert Panel */}
      {(() => {
        const lowStock = products.filter(p => p.isActive && p.quantity > 0 && p.quantity <= 5);
        const outOfStock = products.filter(p => p.isActive && p.quantity === 0);
        if (lowStock.length === 0 && outOfStock.length === 0) return null;
        return (
          <Card style={{ padding: "16px 18px", marginBottom: 20, border: "1.5px solid #fecdd3", background: "#fff1f2" }}>
            <div style={{ fontWeight: 900, fontSize: 14, color: "#9f1239", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> Stock Alert
              {lowStock.length > 0 && <span style={{ background: "#f59e0b", color: "#fff", fontSize: 10, fontWeight: 800, padding: "2px 9px", borderRadius: 20 }}>{lowStock.length} Low Stock</span>}
              {outOfStock.length > 0 && <span style={{ background: "#ef4444", color: "#fff", fontSize: 10, fontWeight: 800, padding: "2px 9px", borderRadius: 20 }}>{outOfStock.length} Out of Stock</span>}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {[...outOfStock, ...lowStock].slice(0, 8).map(p => (
                <div key={p._id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", background: "rgba(255,255,255,.8)", borderRadius: 9, border: `1px solid ${p.quantity === 0 ? "#fecdd3" : "#fde68a"}` }}>
                  <img src={prodImg(p)} alt={p.name} style={{ width: 36, height: 36, objectFit: "cover", borderRadius: 7, flexShrink: 0, border: "1px solid #fecdd3" }} onError={e => e.target.style.display="none"} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 12, color: "#111111", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                    <div style={{ fontSize: 10, color: "#707072", fontFamily: "monospace" }}>{p.productCode}</div>
                  </div>
                  <div style={{ flexShrink: 0, textAlign: "right" }}>
                    {p.quantity === 0
                      ? <span style={{ background: "#ef4444", color: "#fff", fontSize: 10, fontWeight: 800, padding: "3px 9px", borderRadius: 20 }}>Out of Stock</span>
                      : <span style={{ background: "#f59e0b", color: "#fff", fontSize: 10, fontWeight: 800, padding: "3px 9px", borderRadius: 20 }}>Only {p.quantity} left</span>
                    }
                  </div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 11, color: "#9f1239", fontWeight: 600, marginTop: 10 }}>
              Go to the Products tab and use the "Restock" button to update stock
            </div>
          </Card>
        );
      })()}

      {/* Order Status Bar */}
      {orders.length > 0 && (
        <Card style={{ padding: "16px 18px", marginBottom: 20 }}>
          <div style={{ fontWeight: 800, fontSize: 13, color: D.dark, marginBottom: 10 }}>Orders Breakdown</div>
          <div style={{ display: "flex", height: 12, borderRadius: 8, overflow: "hidden", gap: 2, marginBottom: 10 }}>
            {statusBar.map(s => (
              <div key={s.label} style={{ flex: s.count, background: s.color, minWidth: s.count > 0 ? 6 : 0, transition: "flex .4s" }} />
            ))}
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {statusBar.map(s => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: s.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: D.muted }}>{s.label}: <span style={{ color: D.dark }}>{s.count}</span></span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Revenue Chart — working 7d/14d/30d tabs */}
      <Card style={{ padding: "18px 20px", marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontWeight: 800, fontSize: 14, color: D.dark }}>Revenue — Last {chartDays} Days</div>
          <div style={{ display: "flex", gap: 4 }}>
            {[7, 14, 30].map(n => (
              <button key={n} onClick={() => setChartDays(n)}
                style={{ padding: "4px 11px", background: chartDays === n ? D.rose : D.bgAlt, color: chartDays === n ? "#fff" : D.muted, border: `1px solid ${chartDays === n ? D.rose : D.border}`, borderRadius: 7, fontWeight: 800, fontSize: 11, cursor: "pointer", fontFamily: "inherit", transition: "all .15s" }}>
                {n}d
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: chartDays > 14 ? 3 : isMobile ? 4 : 8, height: 110 }}>
          {days.map((d, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, height: "100%" }}>
              <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "flex-end" }}>
                <div title={`${d.label}: PKR ${(d.rev || 0).toLocaleString()} · ${d.orders} orders`}
                  style={{ width: "100%", height: `${maxRev > 0 ? Math.max((d.rev / maxRev) * 100, d.rev > 0 ? 8 : 3) : 3}%`, background: d.dateStr === todayStr ? D.amber : d.rev > 0 ? D.goldShine : D.border, borderRadius: "4px 4px 0 0", transition: "height .4s ease", cursor: "default", minHeight: 3 }} />
              </div>
              {chartDays <= 14 && <div style={{ fontSize: 8, color: D.muted, fontWeight: 700, textAlign: "center", whiteSpace: "nowrap" }}>{d.label}</div>}
              {d.orders > 0 && chartDays <= 14 && <div style={{ fontSize: 8, color: D.rose, fontWeight: 800 }}>{d.orders}x</div>}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: D.subtle, marginTop: 8 }}>
          Today · Bar = Delivered revenue · Hover to see the amount
        </div>
      </Card>

      {/* Top Products by orders */}
      {orders.length > 0 && (() => {
        const countMap = {};
        orders.forEach(o => { if (o.productId) countMap[o.productId] = (countMap[o.productId] || 0) + o.quantity; });
        const top = Object.entries(countMap).sort((a,b) => b[1]-a[1]).slice(0,5);
        return top.length > 0 ? (
          <Card style={{ padding:"18px 20px", marginBottom:24 }}>
            <div style={{ fontWeight:800, fontSize:14, color:D.dark, marginBottom:14 }}>Top Selling Products</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {top.map(([pid, qty], idx) => {
                const pr = products.find(p => p._id === pid);
                if (!pr) return null;
                const maxQty = top[0][1];
                return (
                  <div key={pid} style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:24, height:24, borderRadius:"50%", background:idx===0?"#f59e0b":idx===1?"#94a3b8":idx===2?"#cd7f32":D.bgAlt, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:900, color:idx<3?"#fff":D.muted, flexShrink:0 }}>{idx+1}</div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:13, fontWeight:700, color:D.dark, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{pr.name}</div>
                      <div style={{ height:5, background:D.border, borderRadius:3, marginTop:4 }}>
                        <div style={{ height:"100%", width:`${(qty/maxQty)*100}%`, background:idx===0?D.goldShine:D.roseB, borderRadius:3, transition:"width .5s" }} />
                      </div>
                    </div>
                    <div style={{ fontSize:12, fontWeight:800, color:D.rose, flexShrink:0 }}>{qty} sold</div>
                  </div>
                );
              })}
            </div>
          </Card>
        ) : null;
      })()}

      {/* ── Category Revenue Breakdown ── */}
      {orders.length > 0 && (() => {
        const catRev = {};
        orders.filter(o => o.status === "Delivered").forEach(o => {
          const cat = o.category || (products.find(p => p._id === o.productId)?.category) || "Other";
          catRev[cat] = (catRev[cat] || 0) + (o.totalPrice || 0);
        });
        const catList = Object.entries(catRev).sort((a,b) => b[1]-a[1]).slice(0,7);
        const catMax = catList[0]?.[1] || 1;
        const catColors = ["#111111","#3b82f6","#10b981","#f59e0b","#8b5cf6","#ef4444","#06b6d4"];
        if (catList.length === 0) return null;
        return (
          <Card style={{ padding:"18px 20px", marginBottom:20 }}>
            <div style={{ fontWeight:800, fontSize:14, color:D.dark, marginBottom:14 }}>Revenue by Category</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {catList.map(([cat, rev], idx) => (
                <div key={cat} style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:10, height:10, borderRadius:"50%", background:catColors[idx%catColors.length], flexShrink:0 }} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                      <span style={{ fontSize:12, fontWeight:700, color:D.dark, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{cat}</span>
                      <span style={{ fontSize:12, fontWeight:800, color:D.rose, flexShrink:0, marginLeft:8 }}>PKR {(rev || 0).toLocaleString()}</span>
                    </div>
                    <div style={{ height:6, background:D.border, borderRadius:3, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${(rev/catMax)*100}%`, background:catColors[idx%catColors.length], borderRadius:3, transition:"width .5s" }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        );
      })()}

      {/* Recent Orders */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <SectionHeader title="Recent Orders" />
      </div>
      {orders.length === 0 ? (
        <Card style={{ padding: 40, textAlign: "center" }}><p style={{ color: D.subtle, margin: 0 }}>No orders yet.</p></Card>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {orders.slice(0, 8).map(o => (
            <Card key={o._id} style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 13, color: D.dark, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{o.productName}</div>
                <div style={{ fontSize: 12, color: D.muted }}>{o.userName} · {o.phone}</div>
                {o.address && <div style={{ fontSize: 11, color: D.subtle, marginTop: 1 }}>{o.address}</div>}
                {o.notes && <div style={{ fontSize: 11, color: D.blue, marginTop: 2, fontStyle: "italic" }}>Note: {o.notes}</div>}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 800, color: D.rose, fontSize: 13 }}>PKR {(o.totalPrice || 0).toLocaleString()}</div>
                  {o.createdAt && <div style={{ fontSize: 10, color: D.subtle }}>{new Date(o.createdAt).toLocaleDateString("en-PK")}</div>}
                </div>
                <StatusBadge s={o.status} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}


// ── Gallery Images Editor — Dynamic (jitni crop karo utni save) ─────────
function GalleryImagesEditor({ images, onChange, D }) {
  const [cropSrc, setCropSrc] = React.useState(null);
  const [cropIdx, setCropIdx] = React.useState(null);
  const [uploading, setUploading] = React.useState(false);

  const addSlot = () => {
    if (images.length >= 8) return;
    onChange([...images, ""]);
  };

  const removeSlot = idx => {
    const updated = images.filter((_, i) => i !== idx);
    onChange(updated);
  };

  const setImg = (idx, val) => {
    const updated = [...images];
    updated[idx] = val;
    onChange(updated);
  };

  const handleUpload = async (idx, file) => {
    if (!file) return;
    if (file.size > 50 * 1024 * 1024) { alert("Select an image smaller than 50MB"); return; }
    try {
      setCropSrc(await prepareImageForCrop(file));
      setCropIdx(idx);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <label style={{ fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>
          Gallery Photos ({images.filter(u => u && u.trim()).length} added)
        </label>
        <button type="button" onClick={addSlot}
          style={{ padding: "4px 12px", background: D.roseL, border: `1px solid ${D.roseB}`, color: D.roseD, borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 11, fontFamily: "inherit" }}>
          + Add Photo
        </button>
      </div>
      <div style={{ fontSize: 11, color: D.subtle, marginBottom: 10 }}>
        Max 8 photos.
      </div>
      {uploading && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center", padding: "8px", marginBottom: 8, background: D.roseL, borderRadius: 8 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={D.rose} strokeWidth="2.5" style={{ animation: "spin 0.9s linear infinite", flexShrink: 0 }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
          <span style={{ fontSize: 12, color: D.roseD, fontWeight: 700 }}>Uploading photo...</span>
        </div>
      )}

      {/* Crop Modal */}
      {cropSrc && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,.75)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }}>
          <div style={{ background: "#111111", borderRadius: 18, width: "100%", maxWidth: 480, maxHeight: "95vh", overflow: "hidden" }}>
            <ImgCropper
              src={cropSrc}
              onDone={async v => {
                const idx = cropIdx;
                setCropSrc(null); setCropIdx(null);
                if (idx === null) return;
                setUploading(true);
                try {
                  const url = await uploadToCloudinary(v);
                  if (idx >= images.length) onChange([...images, url]);
                  else setImg(idx, url);
                } catch (err) {
                  console.warn("Cloudinary upload failed:", err);
                  alert("Photo upload failed — check your internet and try again.");
                } finally {
                  setUploading(false);
                }
              }}
              onCancel={() => { setCropSrc(null); setCropIdx(null); }}
            />
          </div>
        </div>
      )}

      {/* Photo slots */}
      {images.length === 0 && (
        <div style={{ textAlign: "center", padding: "18px", background: D.bgAlt, borderRadius: 10, border: `1.5px dashed ${D.border}`, marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: D.subtle }}>No gallery photos yet — click "+ Add Photo"</div>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {images.map((val, idx) => (
          <div key={idx} style={{ background: D.bgAlt, borderRadius: 10, padding: "10px 12px", border: `1px solid ${val ? D.roseB : D.border}`, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: D.muted, minWidth: 18 }}>#{idx + 2}</span>
            {/* Gallery Upload & Crop */}
            <label style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 12px", background: D.white, border: `1.5px solid ${D.rose}55`, borderRadius: 7, cursor: "pointer", fontSize: 11, fontWeight: 700, color: D.roseD, flexShrink: 0 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              Gallery
              <input type="file" accept="image/*" style={{ display: "none" }} onChange={e => { handleUpload(idx, e.target.files?.[0]); e.target.value = ""; }} />
            </label>
            {/* Camera — direct */}
            <label style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: 7, cursor: "pointer", fontSize: 11, fontWeight: 700, color: "#166534", flexShrink: 0 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
              Camera
              <input type="file" accept="image/*" capture="environment" style={{ display: "none" }} onChange={e => { handleUpload(idx, e.target.files?.[0]); e.target.value = ""; }} />
            </label>
            {/* If uploaded, show re-crop */}
            {val && val.startsWith("data:") && (
              <button type="button" onClick={() => { setCropSrc(val); setCropIdx(idx); }}
                style={{ padding: "6px 10px", background: "#fffbeb", border: "1px solid #fde68a", color: "#92400e", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 11, fontFamily: "inherit" }}>
                Re-Crop
              </button>
            )}
            {/* URL input */}
            <input type="url" value={val && !val.startsWith("data:") ? val : ""} onChange={e => setImg(idx, e.target.value)}
              placeholder="or paste a URL..."
              style={{ flex: 1, minWidth: 100, padding: "7px 10px", border: `1.5px solid ${D.border}`, borderRadius: 7, fontSize: 12, outline: "none", fontFamily: "inherit", background: D.white, color: D.text }} />
            {/* Preview */}
            {val && (
              <img src={val} alt="" style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 7, border: `1.5px solid ${D.rose}`, flexShrink: 0 }} onError={e => e.target.style.display = "none"} />
            )}
            {/* Remove */}
            <button type="button" onClick={() => removeSlot(idx)}
              style={{ width: 28, height: 28, background: "#fff1f2", border: "1px solid #fecdd3", color: "#ef4444", borderRadius: 7, cursor: "pointer", fontWeight: 900, fontSize: 14, fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
             
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AProducts() {
  const D = useD();
  const { list, add } = useToast();
  const { confirm, ConfirmModal } = useConfirm();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const { products, orders, addProduct, updateProduct, deleteProduct } = useApp();
  const [show, sShow] = useState(false); const [edit, sEdit] = useState(null); const [q, sQ] = useState("");
  const blank = { name: "", price: "", quantity: "", category: "", description: "", image: "", featured: false, bestSeller: false, productCode: "", salePrice: "", productDeliveryType: "store", productDeliveryCharge: "", images: [], sizes: "", colors: "", minOrderQty: 1 };
  const [f, sF] = useState(blank);
  // ── Bulk Actions ──
  const [selIds, setSelIds] = useState([]);
  const [bulkMode, setBulkMode] = useState(false);
  const csvRef = React.useRef();

  const open = p => { sEdit(p ? p._id : null); sF(p ? { ...p, price: p.price, quantity: p.quantity, salePrice: p.salePrice || "", productDeliveryType: p.productDeliveryType || "store", productDeliveryCharge: p.productDeliveryCharge || "", bestSeller: p.bestSeller || false, images: (p.images || []).filter(u => u && u.trim()), sizes: p.sizes || "", colors: p.colors || "", minOrderQty: p.minOrderQty || 1 } : blank); sShow(true); };
  const save = () => {
    if (!f.name.trim() || !f.price || f.quantity === "") return add("Name, price and quantity are required", "err");
    const cleanImages = (f.images || []).filter(u => u && u.trim());
    if (edit) updateProduct(edit, { ...f, price: +f.price, quantity: +f.quantity, salePrice: f.salePrice ? +f.salePrice : null, bestSeller: f.bestSeller || false, productDeliveryCharge: f.productDeliveryCharge ? +f.productDeliveryCharge : null, images: cleanImages, sizes: f.sizes || "", colors: f.colors || "", minOrderQty: f.minOrderQty ? +f.minOrderQty : 1 });
    else addProduct({ ...f, price: +f.price, quantity: +f.quantity, salePrice: f.salePrice ? +f.salePrice : null, bestSeller: f.bestSeller || false, productDeliveryCharge: f.productDeliveryCharge ? +f.productDeliveryCharge : null, images: cleanImages, sizes: f.sizes || "", colors: f.colors || "", minOrderQty: f.minOrderQty ? +f.minOrderQty : 1 });
    add(edit ? "Product updated" : "Product added"); sShow(false);
  };
  const del = async id => { if (await confirm("Delete this product?")) deleteProduct(id); };
  const [lowStockOnly, sLowStock] = useState(false);
  const shown = products.filter(p => p.isActive && (!q || p.name.toLowerCase().includes(q.toLowerCase())) && (!lowStockOnly || p.quantity <= 5));
  const lowStockCount = products.filter(p => p.isActive && p.quantity <= 5).length;

  // ── CSV Export Products ──
  const exportProductsCSV = () => {
    const headers = ["Name","Category","Price","Sale Price","Quantity","Product Code","Description","Featured","Best Seller"];
    const rows = shown.map(p => [
      `"${(p.name||"").replace(/"/g,'""')}"`, p.category||"", p.price||0,
      p.salePrice||"", p.quantity||0, p.productCode||"",
      `"${(p.description||"").replace(/"/g,'""').replace(/\n/g," ")}"`,
      p.featured?"Yes":"No", p.bestSeller?"Yes":"No"
    ]);
    const csv = [headers,...rows].map(r=>r.join(",")).join("\n");
    const blob = new Blob([csv],{type:"text/csv"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download=`buyline-products-${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  // ── CSV Import Products ──
  const importCSV = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const lines = ev.target.result.split("\n").filter(l => l.trim());
        if (lines.length < 2) { add("No data found in the CSV","err"); return; }
        let imported = 0;
        lines.slice(1).forEach(line => {
          const cols = line.split(",");
          const name = cols[0]?.replace(/^"|"$/g,"").trim();
          const price = parseFloat(cols[2]);
          const qty = parseInt(cols[4]);
          if (!name || isNaN(price)) return;
          addProduct({
            name, category: cols[1]?.trim()||"General",
            price, salePrice: cols[3]?parseFloat(cols[3])||null:null,
            quantity: isNaN(qty)?0:qty,
            productCode: cols[5]?.trim()||"",
            description: cols[6]?.replace(/^"|"$/g,"").trim()||"",
            featured: cols[7]?.trim().toLowerCase()==="yes",
            bestSeller: cols[8]?.trim().toLowerCase()==="yes",
            image:"", images:[], sizes:"", colors:"", minOrderQty:1,
          });
          imported++;
        });
        add(`${imported} products imported!`);
      } catch(e) { add("Invalid CSV format. Please download the template","err"); }
    };
    reader.readAsText(file);
  };

  // ── CSV Template Download ──
  const downloadTemplate = () => {
    const csv = "Name,Category,Price,Sale Price,Quantity,Product Code,Description,Featured,Best Seller\n\"Lawn Suit\",\"Ladies Suits\",2500,,50,BL-1050,\"3 piece unstitched suit\",Yes,No";
    const blob = new Blob([csv],{type:"text/csv"});
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href=url; a.download="buyline-import-template.csv"; a.click(); URL.revokeObjectURL(url);
  };

  // ── Bulk Actions ──
  const toggleSel = id => setSelIds(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev,id]);
  const selAll = () => setSelIds(shown.map(p=>p._id));
  const clearSel = () => setSelIds([]);
  const bulkDelete = async () => {
    if (!(await confirm(`Delete ${selIds.length} products?`))) return;
    selIds.forEach(id => deleteProduct(id));
    setSelIds([]); setBulkMode(false);
    add(`${selIds.length} products deleted`,"warn");
  };
  const bulkFeature = (v) => {
    selIds.forEach(id => updateProduct(id, { featured: v }));
    add(`${selIds.length} products ${v?"featured":"unfeatured"}`);
    clearSel();
  };

  return (
    <div>
      <Toasts list={list} />
      <ConfirmModal />
      {/* Hidden CSV input */}
      <input ref={csvRef} type="file" accept=".csv" style={{ display:"none" }} onChange={e=>{ importCSV(e.target.files[0]); e.target.value=""; }} />

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16, flexWrap:"wrap", gap:10 }}>
        <div>
          <h2 style={{ margin:0, fontSize:20, fontWeight:900, color:D.dark }}>Products</h2>
          <p style={{ margin:"3px 0 0", color:D.muted, fontSize:13 }}>{shown.length} active products{lowStockCount > 0 && <span style={{ color:"#dc2626", fontWeight:800, marginLeft:8 }}>{lowStockCount} low stock</span>}</p>
        </div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {lowStockCount > 0 && (
            <button onClick={() => sLowStock(x => !x)} style={{ padding:"7px 14px", background: lowStockOnly ? "#fee2e2" : D.white, border:`1.5px solid ${lowStockOnly ? "#dc2626" : D.border}`, color: lowStockOnly ? "#dc2626" : D.muted, borderRadius:9, fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>
              {lowStockOnly ? "Show All" : `Low Stock (${lowStockCount})`}
            </button>
          )}
          <button onClick={()=>setBulkMode(x=>!x)} style={{ padding:"7px 14px", background:bulkMode?D.amber:D.bgAlt, border:`1.5px solid ${bulkMode?D.amber:D.border}`, color:bulkMode?"#fff":D.muted, borderRadius:9, fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>
            {bulkMode?"Bulk Off":"Bulk Select"}
          </button>
          <button onClick={()=>csvRef.current?.click()} style={{ padding:"7px 14px", background:D.bgAlt, border:`1px solid ${D.border}`, color:D.muted, borderRadius:9, fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>
            Import CSV
          </button>
          <button onClick={exportProductsCSV} style={{ padding:"7px 14px", background:D.bgAlt, border:`1px solid ${D.border}`, color:D.muted, borderRadius:9, fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>
            Export CSV
          </button>
          <Btn c="+ Add Product" v="rose" sz="sm" onClick={() => open()} />
        </div>
      </div>

      {/* Bulk Actions Bar */}
      {bulkMode && (
        <div style={{ background:"#fffbeb", border:"1.5px solid #fde68a", borderRadius:10, padding:"12px 16px", marginBottom:12, display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
          <span style={{ fontSize:12, fontWeight:800, color:"#92400e" }}>{selIds.length} selected</span>
          <button onClick={selAll} style={{ padding:"5px 12px", background:"#fff", border:"1px solid #fde68a", borderRadius:7, fontWeight:700, fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Select All</button>
          <button onClick={clearSel} style={{ padding:"5px 12px", background:"#fff", border:"1px solid #fde68a", borderRadius:7, fontWeight:700, fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Clear</button>
          {selIds.length > 0 && <>
            <button onClick={()=>bulkFeature(true)} style={{ padding:"5px 12px", background:"#fef9c3", border:"1px solid #f59e0b", color:"#92400e", borderRadius:7, fontWeight:700, fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Mark Featured</button>
            <button onClick={()=>bulkFeature(false)} style={{ padding:"5px 12px", background:"#f1f5f9", border:"1px solid #cbd5e1", color:"#475569", borderRadius:7, fontWeight:700, fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Remove Featured</button>
            <button onClick={bulkDelete} style={{ padding:"5px 12px", background:"#fee2e2", border:"1px solid #fca5a5", color:"#dc2626", borderRadius:7, fontWeight:700, fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Delete</button>
          </>}
          <button onClick={downloadTemplate} style={{ padding:"5px 12px", background:"#eff6ff", border:"1px solid #bfdbfe", color:"#1d4ed8", borderRadius:7, fontWeight:700, fontSize:11, cursor:"pointer", fontFamily:"inherit", marginLeft:"auto" }}>CSV Template</button>
        </div>
      )}

      <Card style={{ padding: 12, marginBottom: 14 }}>
        <input value={q} onChange={e => sQ(e.target.value)} placeholder="Search products..." style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${D.border}`, borderRadius: 9, fontSize: 13, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill,minmax(220px,1fr))", gap: 12 }}>
        {shown.map(p => (
          <Card key={p._id} style={{ position: "relative", overflow: "visible", outline: bulkMode && selIds.includes(p._id) ? `2.5px solid ${D.rose}` : "none", cursor: bulkMode ? "pointer" : "default" }} onClick={bulkMode ? ()=>toggleSel(p._id) : undefined}>
            {/* Bulk checkbox */}
            {bulkMode && (
              <div style={{ position:"absolute", top:8, left:8, zIndex:10, width:22, height:22, borderRadius:6, background:selIds.includes(p._id)?D.rose:"rgba(255,255,255,.9)", border:`2px solid ${selIds.includes(p._id)?D.rose:"#cbd5e1"}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                {selIds.includes(p._id) && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
              </div>
            )}
            <div style={{ height: isMobile ? 260 : 190, overflow: "hidden", position: "relative", background: D.bgAlt, borderRadius: "13px 13px 0 0" }}>
              {/* Peeche blur — taake poori image (contain) dikhe aur khali jagah achi lage */}
              <img src={prodImg(p) || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=85"} alt="" aria-hidden="true" style={{ position: "absolute", inset: -20, width: "calc(100% + 40px)", height: "calc(100% + 40px)", objectFit: "cover", filter: "blur(20px) saturate(1.1)", opacity: .5 }} />
              <img src={prodImg(p) || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=85"} alt={p.name} style={{ position: "relative", width: "100%", height: "100%", objectFit: "contain", display: "block" }} onError={e => e.target.src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=85"} />
              <div style={{ position: "absolute", bottom: 8, left: 8 }}><StockPill qty={p.quantity} /></div>
              {p.featured && <div style={{ position: "absolute", top: 8, left: 8, background: D.amber, color: "#fff", fontSize: 10, fontWeight: 800, padding: "2px 8px", borderRadius: 12 }}>Featured</div>}
              {p.quantity <= 5 && p.quantity > 0 && <div style={{ position: "absolute", top: 8, left: p.featured ? 70 : 8, background: "#dc2626", color: "#fff", fontSize: 10, fontWeight: 800, padding: "2px 8px", borderRadius: 12 }}>Only {p.quantity} Left</div>}
              {p.quantity === 0 && <div style={{ position: "absolute", top: 8, left: p.featured ? 70 : 8, background: "#7f1d1d", color: "#fff", fontSize: 10, fontWeight: 800, padding: "2px 8px", borderRadius: 12 }}>Out of Stock</div>}
              {(() => { const cnt = orders.filter(o => o.productId === p._id).length; return cnt > 0 ? <div style={{ position:"absolute", bottom:8, right:8, background:"rgba(0,0,0,.7)", color:"#ffffff", fontSize:10, fontWeight:800, padding:"2px 8px", borderRadius:10 }}>{cnt} orders</div> : null; })()}
            </div>
              {!bulkMode && <div style={{ position: "absolute", top: 8, right: 8, zIndex: 20 }}>
                <DotsMenu items={[
                  { label: "Edit Product",   action: () => open(p) },
                  { label: "Duplicate",       action: () => { const dup = { ...p, name: p.name + " (Copy)", productCode: "" }; delete dup._id; addProduct(dup); add("Product duplicated!"); } },
                  { label: p.isActive !== false ? "Deactivate (Hide)" : "Activate (Show)", action: () => { updateProduct(p._id, { isActive: p.isActive === false ? true : false }); add(p.isActive === false ? "Product activated" : "Product hidden"); } },
                  { label: (p.featured ? "Remove Featured" : "Mark Featured"), action: () => { updateProduct(p._id, { featured: !p.featured }); add(p.featured ? "Featured removed" : "Marked as featured"); } },
                  { label: "View Orders (" + orders.filter(o => o.productId === p._id).length + ")", action: () => { setTab("orders"); add("See the Orders tab"); } },
                  { label: "Share Product",   action: () => { const url = window.location.origin + window.location.pathname + "?pid=" + p._id; const text = p.name + " — PKR " + Number(p.price).toLocaleString() + "\n" + url; shareWithImage({ title: p.name, text, url, imageUrl: p.images?.[0] || p.image }); } },
                  { label: "Delete",          action: () => del(p._id), danger: true },
                ]} />
              </div>}
            <div style={{ padding: "10px 12px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 3 }}>
                <div style={{ fontSize: 10, color: D.muted, fontWeight: 800, textTransform: "uppercase", letterSpacing: .7 }}>{p.category}</div>
                {p.productCode && <div style={{ fontSize: 10, color: D.rose, fontWeight: 800, fontFamily: "monospace", background: D.roseL, padding: "1px 7px", borderRadius: 10 }}>{p.productCode}</div>}
              </div>
              <h4 style={{ margin: "0 0 6px", fontSize: 13, fontWeight: 800, color: D.dark, lineHeight: 1.35 }}>{p.name}</h4>
              <div style={{ fontSize: 17, fontWeight: 900, color: D.rose, marginBottom: 6 }}>PKR {Number(p.price).toLocaleString()}</div>
              {/* Variant preview in admin */}
              {(p.sizes || p.colors) && (
                <div style={{ marginBottom: 8, display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {p.sizes && p.sizes.split(",").map(s => s.trim()).filter(Boolean).slice(0,4).map(s => (
                    <span key={s} style={{ fontSize:9, padding:"1px 6px", background:D.roseL, border:`1px solid ${D.roseB}`, borderRadius:5, fontWeight:700, color:D.roseD }}>{s}</span>
                  ))}
                  {p.colors && p.colors.split(",").map(c => c.trim()).filter(Boolean).slice(0,4).map(c => {
                    const cm={red:"#ef4444",blue:"#3b82f6",green:"#22c55e",black:"#111111",white:"#f8fafc",pink:"#ec4899",yellow:"#f59e0b",purple:"#a855f7",grey:"#9ca3af",gray:"#9ca3af",orange:"#f97316",brown:"#92400e",navy:"#1e3a5f",maroon:"#9f1239"};
                    return <div key={c} title={c} style={{ width:14, height:14, borderRadius:"50%", background:cm[c.toLowerCase()]||D.rose, border:`1px solid ${D.border}`, display:"inline-block" }} />;
                  })}
                </div>
              )}
              {(p.minOrderQty || 1) > 1 && (
                <div style={{ fontSize:10, color:"#92400e", fontWeight:700, background:"#fffbeb", padding:"2px 8px", borderRadius:6, border:"1px solid #fde68a", marginBottom:8, display:"inline-block" }}>Min Order: {p.minOrderQty}</div>
              )}
              {!bulkMode && p.quantity <= 5 && <div style={{ display: "flex", gap: 6 }}>
                {p.quantity <= 5 && (
                  <button
                    title="Quick Restock"
                    onClick={() => {
                      const qty = prompt(`Enter the new quantity for "${p.name}" (current: ${p.quantity}):`);
                      if (qty !== null && !isNaN(qty) && +qty >= 0) { updateProduct(p._id, { quantity: +qty }); add(`Stock update: ${qty}`); }
                    }}
                    style={{ flex: 1, padding:"9px 10px", background:"#fffbeb", border:"1.5px solid #fde68a", borderRadius:8, cursor:"pointer", fontSize:12, fontWeight:800, color:"#92400e", fontFamily:"inherit" }}
                  >Restock</button>
                )}
              </div>}
            </div>
          </Card>
        ))}
      </div>
      <Modal open={show} close={() => sShow(false)} title={edit ? "Edit Product" : "Add New Product"}>
        <Inp label="Product Name" value={f.name} onChange={e => sF(x => ({ ...x, name: e.target.value }))} placeholder="e.g. Embroidered Lawn Suit" />
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
          <Inp label="Product Code" value={f.productCode} onChange={e => sF(x => ({ ...x, productCode: e.target.value }))} placeholder="e.g. BL-1013 (auto-generated)" />
          <Inp label="Category" value={f.category} onChange={e => sF(x => ({ ...x, category: e.target.value }))} placeholder="Ladies Suits..." />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
          <Inp label="Price (PKR)" type="number" value={f.price} onChange={e => sF(x => ({ ...x, price: e.target.value }))} placeholder="2500" />
          <Inp label="Stock Quantity" type="number" value={f.quantity} onChange={e => sF(x => ({ ...x, quantity: e.target.value }))} placeholder="50" />
        </div>
        <Inp label="Sale Price (PKR) — Optional" type="number" value={f.salePrice} onChange={e => sF(x => ({ ...x, salePrice: e.target.value }))} placeholder="Leave blank if no sale. Sale price must be lower than the original price." />
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Delivery Charge (PKR) — For This Product</label>
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 10, alignItems: "center" }}>
            <select
              value={f.productDeliveryType || "store"}
              onChange={e => sF(x => ({ ...x, productDeliveryType: e.target.value }))}
              style={{ padding: "10px 12px", border: `1.5px solid ${D.border}`, borderRadius: 9, fontSize: 13, outline: "none", fontFamily: "inherit", background: "#fff", cursor: "pointer" }}
            >
              <option value="store">Use Store Setting</option>
              <option value="free">Free Delivery</option>
              <option value="custom">Custom Charge</option>
            </select>
            {(f.productDeliveryType === "custom") && (
              <Inp label="" type="number" value={f.productDeliveryCharge || ""} onChange={e => sF(x => ({ ...x, productDeliveryCharge: e.target.value }))} placeholder="e.g. 200" style={{ marginBottom: 0 }} />
            )}
          </div>
          <div style={{ fontSize: 11, color: D.subtle, marginTop: 5 }}>
            {(!f.productDeliveryType || f.productDeliveryType === "store") && "Follows the store's global delivery setting"}
            {f.productDeliveryType === "free" && "This product always ships free"}
            {f.productDeliveryType === "custom" && "This delivery charge applies to this product"}
          </div>
        </div>
        <ImgUpload value={f.image} onChange={v => sF(x => ({ ...x, image: v }))} showVideoOption={true} videoValue={f.videoUrl || ""} onVideoChange={v => sF(x => ({ ...x, videoUrl: v }))} />
        {/* ── Variants: Sizes & Colors ── */}
        <div style={{ marginBottom: 14, padding: "14px", background: D.roseL, borderRadius: 10, border: `1px solid ${D.roseB}` }}>
          <div style={{ fontWeight: 800, fontSize: 12, color: D.roseD, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.7 }}>Product Variants (Optional)</div>
          <div style={{ fontSize: 11, color: D.muted, marginBottom: 10, lineHeight: 1.6 }}>
            Separate sizes and colors with commas. Example sizes: <strong>S, M, L, XL, XXL</strong> — Example colors: <strong>Red, Blue, Black, White</strong>
          </div>
          <Inp label="Sizes (comma-separated)" value={f.sizes || ""} onChange={e => sF(x => ({ ...x, sizes: e.target.value }))} placeholder="S, M, L, XL, XXL" />
          <Inp label="Colors (comma-separated)" value={f.colors || ""} onChange={e => sF(x => ({ ...x, colors: e.target.value }))} placeholder="Red, Blue, Black, White, Green" />
          {/* Preview */}
          {(f.sizes || f.colors) && (
            <div style={{ marginTop: 8 }}>
              {f.sizes && (
                <div style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: 11, color: D.muted, fontWeight: 700, marginBottom: 5 }}>Size Preview:</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {f.sizes.split(",").map(s => s.trim()).filter(Boolean).map(s => (
                      <span key={s} style={{ padding: "4px 12px", background: D.white, border: `1.5px solid ${D.roseB}`, borderRadius: 7, fontSize: 12, fontWeight: 700, color: D.roseD }}>{s}</span>
                    ))}
                  </div>
                </div>
              )}
              {f.colors && (
                <div>
                  <div style={{ fontSize: 11, color: D.muted, fontWeight: 700, marginBottom: 5 }}>Color Preview:</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                    {f.colors.split(",").map(c => c.trim()).filter(Boolean).map(c => {
                      const colorMap = { red:"#ef4444", blue:"#3b82f6", green:"#22c55e", black:"#111111", white:"#f8fafc", pink:"#ec4899", yellow:"#f59e0b", purple:"#a855f7", grey:"#9ca3af", gray:"#9ca3af", orange:"#f97316", brown:"#92400e", navy:"#1e3a5f", maroon:"#9f1239", "off-white":"#faf5ef", cream:"#fef3c7", beige:"#d4b896", teal:"#14b8a6", cyan:"#06b6d4" };
                      return <div key={c} title={c} style={{ width: 22, height: 22, borderRadius: "50%", background: colorMap[c.toLowerCase()] || D.rose, border: `2px solid ${D.border}` }} />;
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        <Inp label="Minimum Order Quantity" type="number" value={f.minOrderQty || 1} onChange={e => sF(x => ({ ...x, minOrderQty: Math.max(1, +e.target.value) }))} placeholder="1" />
        {/* Extra Gallery Images — Dynamic: jitni crop karo utni save hoti hain */}
        <GalleryImagesEditor images={f.images || []} onChange={imgs => sF(x => ({ ...x, images: imgs }))} D={D} />
        <Inp tag="textarea" label="Description" value={f.description} onChange={e => sF(x => ({ ...x, description: e.target.value }))} placeholder="Har point nayi line par likhein (ya • laga kar)..." style={{ minHeight: 80 }} />
        {/* ── Product Video ── */}
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Product Video (Optional)</label>
          <div style={{ fontSize: 11, color: D.subtle, marginBottom: 8, lineHeight: 1.6 }}>Enter a YouTube or direct MP4 video URL — it plays on the product page</div>
          <input
            type="url"
            value={f.videoUrl || ""}
            onChange={e => sF(x => ({ ...x, videoUrl: e.target.value }))}
            placeholder="https://youtube.com/watch?v=... or https://...mp4"
            style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${D.border}`, borderRadius: 9, fontSize: 13, outline: "none", fontFamily: "inherit", boxSizing: "border-box", background: D.white, color: D.text }}
          />
          {f.videoUrl && (
            <div style={{ marginTop: 8, padding: "8px 12px", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 8, fontSize: 12, color: "#15803d", fontWeight: 700 }}>
              Video URL saved — it will show on the product page
            </div>
          )}
        </div>
        <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:16 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, color: D.text }}>
            <input type="checkbox" checked={f.featured} onChange={e => sF(x => ({ ...x, featured: e.target.checked }))} /> Featured (show on homepage)
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, color: D.text }}>
            <input type="checkbox" checked={f.bestSeller || false} onChange={e => sF(x => ({ ...x, bestSeller: e.target.checked }))} /> Show Best Seller badge
          </label>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn c="Cancel" v="white" style={{ flex: 1 }} onClick={() => sShow(false)} />
          <Btn c={edit ? "Save Changes" : "Add Product"} v="rose" style={{ flex: 2 }} onClick={save} />
        </div>
      </Modal>
    </div>
  );
}

function AOrd() {
  const D = useD();
  const { list, add } = useToast();
  const { confirm, ConfirmModal } = useConfirm();
  const bp = useBreakpoint();
  const { orders, products, updateStatus, saveAdminNote, moveToHistory } = useApp();
  const [filt, sFilt] = useState("all"); const [q, sQ] = useState(""); const [sel, sSel] = useState(null); const [note, sNote] = useState("");
  const [showHistory, sShowHistory] = useState(false);
  const [history, sHistory] = useState(() => { try { return JSON.parse(localStorage.getItem("bl5_orderHistory") || "[]"); } catch { return []; } });
  const [histQ, sHistQ] = useState("");
  // Bulk status update
  const [bulkMode, setBulkMode] = useState(false);
  const [selIds, setSelIds] = useState([]);

  // Reload history when tab opens
  React.useEffect(() => {
    if (showHistory) {
      try { sHistory(JSON.parse(localStorage.getItem("bl5_orderHistory") || "[]")); } catch {}
    }
  }, [showHistory]);

  const shown = orders.filter(o => (filt === "all" || o.status === filt) && (!q || [o.userName, o.phone, o.productName].some(s => s?.toLowerCase().includes(q.toLowerCase())))).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const doSt = (id, s) => { updateStatus(id, s, note); add(`Order ${s}`); sSel(null); sNote(""); };
  const FL = ["all", "Pending", "Approved", "Rejected", "Delivered"];
  const CNT = FL.reduce((a, s) => ({ ...a, [s]: s === "all" ? orders.length : orders.filter(o => o.status === s).length }), {});
  const isMobile = bp === "mobile";

  const toggleSelO = id => setSelIds(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id]);
  const selAllO = () => setSelIds(shown.map(o=>o._id));
  const clearSelO = () => setSelIds([]);
  const bulkUpdateStatus = async (status) => {
    if (selIds.length === 0) return;
    if (!(await confirm(`Mark ${selIds.length} orders as "${status}"?`))) return;
    selIds.forEach(id => updateStatus(id, status));
    add(`${selIds.length} orders marked ${status}`);
    clearSelO(); setBulkMode(false);
  };

  const filteredHistory = history.filter(o => !histQ || [o.userName, o.phone, o.productName].some(s => s?.toLowerCase().includes(histQ.toLowerCase())));

  if (showHistory) return (
    <div>
      <Toasts list={list} />
      <ConfirmModal />
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
        <button onClick={() => sShowHistory(false)} style={{ background:D.bgAlt, border:`1px solid ${D.border}`, borderRadius:9, padding:"9px 14px", cursor:"pointer", fontWeight:700, fontSize:12, color:D.muted, display:"flex", alignItems:"center", gap:6, fontFamily:"inherit" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          Back to Orders
        </button>
        <div>
          <h2 style={{ margin:0, fontSize:18, fontWeight:900, color:D.dark }}>Order History</h2>
          <p style={{ margin:"2px 0 0", color:D.muted, fontSize:12 }}>{history.length} delivered orders archived</p>
        </div>
      </div>
      <Card style={{ padding:10, marginBottom:12 }}>
        <input value={histQ} onChange={e => sHistQ(e.target.value)} placeholder="Search history..." style={{ width:"100%", padding:"10px 12px", border:`1.5px solid ${D.border}`, borderRadius:9, fontSize:13, outline:"none", boxSizing:"border-box", fontFamily:"inherit" }} />
      </Card>
      {filteredHistory.length === 0 ? (
        <Card style={{ padding:60, textAlign:"center" }}>
          <div style={{ marginBottom:12, color:D.subtle }}><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></div>
          <p style={{ color:D.subtle, margin:0, fontWeight:700 }}>No history yet.</p>
          <p style={{ color:D.muted, fontSize:12, marginTop:6 }}>Delivered orders are archived here.</p>
        </Card>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {filteredHistory.map(o => (
            <Card key={o._id} style={{ padding: isMobile ? 14 : 18, opacity:0.85 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10 }}>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:6 }}>
                    <span style={{ fontWeight:800, color:D.dark, fontSize:12, fontFamily:"monospace" }}>#{o._id.slice(-6).toUpperCase()}</span>
                    <span style={{ background:"#eff6ff", color:"#1d4ed8", border:"1px solid #bfdbfe", padding:"2px 9px", borderRadius:20, fontSize:10, fontWeight:700 }}>● Delivered</span>
                    {o.archivedAt && <span style={{ fontSize:10, color:D.subtle }}>Archived: {new Date(o.archivedAt).toLocaleDateString("en-PK")}</span>}
                  </div>
                  <div style={{ fontSize:12, color:D.muted }}>Customer: <strong style={{ color:D.dark }}>{o.userName}</strong> · {o.phone}</div>
                  <div style={{ fontSize:12, color:D.muted }}>Product: <strong style={{ color:D.dark, fontSize:11 }}>{o.productName}</strong></div>
                  <div style={{ fontSize:12, color:D.muted }}>Total: <strong style={{ color:D.rose }}>PKR {o.totalPrice?.toLocaleString()}</strong></div>
                  {o.address && <div style={{ fontSize:11, color:D.subtle, marginTop:2 }}>{o.address}</div>}
                </div>
                <button onClick={async () => {
                  if (await confirm("Permanently delete this order from history?")) {
                    const h = JSON.parse(localStorage.getItem("bl5_orderHistory") || "[]").filter(x => x._id !== o._id);
                    localStorage.setItem("bl5_orderHistory", JSON.stringify(h));
                    sHistory(h);
                    add("Deleted from history");
                  }
                }} style={{ background:"#fff1f2", border:"1px solid #fecdd3", color:"#dc2626", borderRadius:8, padding:"6px 10px", cursor:"pointer", fontSize:11, fontWeight:700, fontFamily:"inherit", flexShrink:0 }}>
                  Delete
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div>
      <Toasts list={list} />
      <ConfirmModal />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16, flexWrap:"wrap", gap:10 }}>
        <SectionHeader title="Orders" sub={`${orders.length} active orders`} style={{ marginBottom:0 }} />
        <div style={{ display:"flex", gap:8 }}>
          <button onClick={() => { setBulkMode(x=>!x); clearSelO(); }} style={{ display:"flex", alignItems:"center", gap:6, padding:"9px 14px", background:bulkMode?"#fffbeb":D.bgAlt, border:`1.5px solid ${bulkMode?"#f59e0b":D.border}`, color:bulkMode?"#92400e":D.muted, borderRadius:9, fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="6" height="6"/><rect x="3" y="13" width="6" height="6"/><line x1="13" y1="6" x2="21" y2="6"/><line x1="13" y1="14" x2="21" y2="14"/><line x1="13" y1="10" x2="21" y2="10"/><line x1="13" y1="18" x2="21" y2="18"/></svg>
            {bulkMode ? "Bulk Off" : "Bulk Update"}
          </button>
          <button onClick={() => sShowHistory(true)} style={{ display:"flex", alignItems:"center", gap:7, padding:"9px 16px", background:D.bgAlt, border:`1px solid ${D.border}`, color:D.muted, borderRadius:9, fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>
            History ({history.length})
          </button>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {FL.map(s => <button key={s} onClick={() => sFilt(s)} style={{ padding: "6px 14px", borderRadius: 20, fontWeight: 700, fontSize: 11, cursor: "pointer", background: filt === s ? D.rose : D.white, color: filt === s ? "#fff" : D.muted, border: `1px solid ${filt === s ? D.rose : D.border}`, fontFamily: "inherit", WebkitTapHighlightColor: "transparent" }}>{s === "all" ? "All" : s} ({CNT[s]})</button>)}
      </div>
      {/* Bulk Mode Bar */}
      {bulkMode && (
        <div style={{ background:"#fffbeb", border:"1.5px solid #fde68a", borderRadius:10, padding:"12px 16px", marginBottom:12, display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
          <span style={{ fontSize:12, fontWeight:800, color:"#92400e" }}>{selIds.length} selected</span>
          <button onClick={selAllO} style={{ padding:"5px 12px", background:"#fff", border:"1px solid #fde68a", borderRadius:7, fontWeight:700, fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Select All ({shown.length})</button>
          <button onClick={clearSelO} style={{ padding:"5px 12px", background:"#fff", border:"1px solid #fde68a", borderRadius:7, fontWeight:700, fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Clear</button>
          {selIds.length > 0 && (
            <>
              <button onClick={()=>bulkUpdateStatus("Approved")} style={{ padding:"5px 12px", background:"#f0fdf4", border:"1.5px solid #bbf7d0", color:"#166534", borderRadius:7, fontWeight:800, fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Approve</button>
              <button onClick={()=>bulkUpdateStatus("Rejected")} style={{ padding:"5px 12px", background:"#fff1f2", border:"1.5px solid #fecdd3", color:"#9f1239", borderRadius:7, fontWeight:800, fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Reject</button>
              <button onClick={()=>bulkUpdateStatus("Delivered")} style={{ padding:"5px 12px", background:"#eff6ff", border:"1.5px solid #bfdbfe", color:"#1d4ed8", borderRadius:7, fontWeight:800, fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Mark Delivered</button>
            </>
          )}
        </div>
      )}
      <Card style={{ padding: 10, marginBottom: 12 }}>
        <input value={q} onChange={e => sQ(e.target.value)} placeholder="Search orders or customers..." style={{ width: "100%", padding: "10px 12px", border: `1.5px solid ${D.border}`, borderRadius: 9, fontSize: 13, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
      </Card>
      {shown.length === 0 ? <Card style={{ padding: 50, textAlign: "center" }}><p style={{ color: D.subtle, margin: 0 }}>No orders found.</p></Card> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {shown.map(o => (
            <Card key={o._id} style={{ padding: isMobile ? 14 : 18, border: bulkMode && selIds.includes(o._id) ? `2.5px solid ${D.rose}` : undefined, cursor: bulkMode ? "pointer" : undefined }} onClick={bulkMode ? ()=>toggleSelO(o._id) : undefined}>
              {bulkMode && (
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                  <div style={{ width:20, height:20, borderRadius:5, background:selIds.includes(o._id)?D.rose:"transparent", border:`2px solid ${selIds.includes(o._id)?D.rose:D.border}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    {selIds.includes(o._id) && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                  </div>
                  <span style={{ fontSize:11, color:D.muted, fontWeight:600 }}>Select for bulk update</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                    <span style={{ fontWeight: 800, color: D.dark, fontSize: 12, fontFamily: "monospace" }}>#{o._id.slice(-6).toUpperCase()}</span>
                    {o.buyingCode && <span style={{ background: "#fffbeb", color: "#92400e", border: "1px solid #fde68a", padding: "1px 7px", borderRadius: 10, fontSize: 10, fontWeight: 800, fontFamily: "monospace" }}>{o.buyingCode}</span>}
                    <StatusBadge s={o.status} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill,minmax(140px,1fr))", gap: "3px 12px", fontSize: 12, color: D.muted }}>
                    <div>Customer: <strong style={{ color: D.dark }}>{o.userName}</strong></div>
                    <div>Phone: <strong style={{ color: D.dark }}>{o.phone}</strong></div>
                    <div>Product: <strong style={{ color: D.dark, fontSize: 11 }}>{o.productName}</strong></div>
                    <div>Total: <strong style={{ color: D.rose }}>PKR {(o.totalPrice || 0).toLocaleString()}</strong></div>
                    {!isMobile && <div>Payment: <strong style={{ color: D.dark }}>{o.paymentMethod}</strong></div>}
                    <div style={{ gridColumn: isMobile ? "1" : "1/-1" }}>Address: <strong style={{ color: D.dark, fontSize: 11 }}>{o.address}</strong></div>
                    {o.variant && <div style={{ gridColumn: "1/-1", marginTop: 3, padding: "4px 8px", background: D.roseL, borderRadius: 6, border: `1px solid ${D.roseB}`, fontSize: 11, fontWeight: 700, color: D.roseD }}>Variant: {o.variant}</div>}
                    {o.notes && <div style={{ gridColumn: "1/-1", marginTop: 4, padding: "5px 8px", background: "#eff6ff", borderRadius: 6, border: "1px solid #bfdbfe" }}>Customer Note: <strong style={{ color: "#1d4ed8", fontSize: 11 }}>{o.notes}</strong></div>}
                    {/* Admin Note Display */}
                    {o.adminNote && (
                      <div style={{ gridColumn: "1/-1", marginTop: 5, padding: "6px 10px", background: "#fffbeb", borderRadius: 6, border: "1.5px solid #fde68a", display:"flex", alignItems:"flex-start", gap:7 }}>
                        <span style={{ color:"#92400e", display:"flex", alignItems:"center" }}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/></svg></span>
                        <div style={{ flex:1, minWidth:0 }}>
                          <div style={{ fontSize:10, fontWeight:800, color:"#92400e", marginBottom:2, textTransform:"uppercase", letterSpacing:.5 }}>Admin Note</div>
                          <div style={{ fontSize:12, color:"#78350f", fontWeight:600, lineHeight:1.4 }}>{o.adminNote}</div>
                        </div>
                        <button onClick={e=>{ e.stopPropagation(); sSel(o); sNote(o.adminNote||""); }} style={{ background:"none", border:"none", cursor:"pointer", color:"#92400e", fontSize:11, fontWeight:700, flexShrink:0, padding:"1px 4px", fontFamily:"inherit" }}>Edit</button>
                      </div>
                    )}
                  </div>
                </div>
                <DotsMenu items={[
                  { label: "Approve",        action: () => { updateStatus(o._id, "Approved"); add("Approved"); } },
                  { label: "Reject",         action: () => { updateStatus(o._id, "Rejected"); add("Rejected", "warn"); }, danger: true },
                  { label: "Mark Delivered", action: () => { updateStatus(o._id, "Delivered"); add("Delivered! Moved to History"); } },
                  { label: "Move to History", action: async () => { if (await confirm("Move this order to History?")) { moveToHistory(o._id); add("Moved to History"); } } },
                  { label: o.adminNote ? "Edit Note" : "Add Note", action: () => { sSel(o); sNote(o.adminNote || ""); } },
                  { label: "WhatsApp Contact", action: () => {
                    const msg = `Hello ${o.userName}! An update on your Buyline order #${o._id.slice(-6).toUpperCase()}:\n\nProduct: ${o.productName}\nQty: ${o.quantity}\nTotal: PKR ${(o.totalPrice || 0).toLocaleString()}\nStatus: ${o.status}\n\nPlease let us know if you have any questions. Thank you!`;
                    window.open(`https://wa.me/${o.phone.replace(/[^0-9]/g,"")}?text=${encodeURIComponent(msg)}`, "_blank");
                  }},
                  { label: "Print Receipt", action: () => {
                    const w = window.open("", "_blank", "width=400,height=600");
                    w.document.write(`<html><head><title>Order Receipt #${o._id.slice(-6).toUpperCase()}</title><style>body{font-family:Arial,sans-serif;padding:24px;max-width:360px;margin:0 auto}h2{text-align:center;color: "#111111";border-bottom:2px solid #111111;padding-bottom:8px}.row{display:flex;justify-content:space-between;margin:6px 0;font-size:14px}.label{color: "#707072";font-weight:bold}.val{text-align:right}.total{font-size:18px;font-weight:900;color: "#111111";border-top:2px solid #eee;padding-top:8px;margin-top:8px}.footer{text-align:center;margin-top:20px;color: "#aaa";font-size:12px}@media print{button{display:none}}</style></head><body>
                      <h2>BUYLINE</h2>
                      <p style="text-align:center;color:#666;font-size:12px;margin-top:-8px">Order Receipt</p>
                      <div class="row"><span class="label">Order ID:</span><span class="val">#${o._id.slice(-6).toUpperCase()}</span></div>
                      <div class="row"><span class="label">Date:</span><span class="val">${o.createdAt ? new Date(o.createdAt).toLocaleDateString("en-PK") : ""}</span></div>
                      <div class="row"><span class="label">Customer:</span><span class="val">${o.userName}</span></div>
                      <div class="row"><span class="label">Phone:</span><span class="val">${o.phone}</span></div>
                      <div class="row"><span class="label">Address:</span><span class="val" style="max-width:180px">${o.address}</span></div>
                      <div class="row"><span class="label">Product:</span><span class="val" style="max-width:180px">${o.productName}</span></div>
                      <div class="row"><span class="label">Qty:</span><span class="val">${o.quantity}</span></div>
                      <div class="row"><span class="label">Payment:</span><span class="val">${o.paymentMethod}</span></div>
                      ${o.discount > 0 ? `<div class="row"><span class="label" style="color:green">Discount:</span><span class="val" style="color:green">-PKR ${(o.discount || 0).toLocaleString()}</span></div>` : ""}
                      <div class="row"><span class="label">Delivery:</span><span class="val">${o.deliveryCharge > 0 ? "PKR "+(o.deliveryCharge || 0).toLocaleString() : "Free"}</span></div>
                      <div class="row total"><span>TOTAL:</span><span>PKR ${(o.totalPrice || 0).toLocaleString()}</span></div>
                      <div class="row"><span class="label">Status:</span><span class="val" style="color:${o.status==="Delivered"?"green":o.status==="Rejected"?"red":"orange"}">${o.status}</span></div>
                      <div class="footer">Thank you for shopping with Buyline!<br>Pakistan's trusted store for genuine products.</div>
                      <br><button onclick="window.print()" style="width:100%;padding:10px;background:#111111;color:#fff;border:none;border-radius:8px;font-size:14px;cursor:pointer;font-weight:bold">Print / Save PDF</button>
                    </body></html>`);
                    w.document.close();
                  }},
                ]} />
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal open={!!sel} close={() => { sSel(null); sNote(""); }} title={`Order — #${sel?._id.slice(-6).toUpperCase()}`}>
        {sel && (
          <div>
            <div style={{ background: D.bgAlt, borderRadius: 10, padding: 14, marginBottom: 16, border: `1px solid ${D.border}`, fontSize: 13 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                <strong style={{ color:D.dark }}>{sel.productName}</strong>
                <StatusBadge s={sel.status} />
              </div>
              <div style={{ color:D.muted, fontSize:12 }}>{sel.userName} · {sel.phone}</div>
              <div style={{ color:D.rose, fontWeight:800, marginTop:4 }}>PKR {(sel.totalPrice || 0).toLocaleString()}</div>
            </div>
            {/* Admin Note Section */}
            <div style={{ marginBottom:16 }}>
              <label style={{ display:"block", marginBottom:6, fontWeight:800, fontSize:12, color:D.muted, textTransform:"uppercase", letterSpacing:.7 }}>Admin Private Note</label>
              <div style={{ fontSize:11, color:D.subtle, marginBottom:8, lineHeight:1.5 }}>This note is only visible to admin — the customer cannot see it</div>
              <textarea value={note} onChange={e => sNote(e.target.value)} placeholder="e.g. Customer called, address confirmed, COD — etc." rows={3}
                style={{ width:"100%", padding:"11px 13px", border:`1.5px solid ${D.border}`, borderRadius:9, fontSize:13, outline:"none", fontFamily:"inherit", resize:"vertical", boxSizing:"border-box", background:D.white, color:D.text }} />
              <button onClick={() => {
                saveAdminNote(sel._id, note);
                add("Note saved");
                sSel(null); sNote("");
              }} style={{ marginTop:8, width:"100%", padding:"10px", background:"#fffbeb", border:"1.5px solid #fde68a", color:"#92400e", borderRadius:9, fontWeight:800, fontSize:13, cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                Save Note (Status Will Not Change)
              </button>
            </div>
            <div style={{ height:1, background:D.border, marginBottom:14 }} />
            <div style={{ fontSize:12, fontWeight:700, color:D.muted, marginBottom:10 }}>Status Update</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Btn c="Approve" v="green" disabled={sel.status === "Approved"} onClick={() => doSt(sel._id, "Approved")} />
              <Btn c="Reject"  v="danger" disabled={sel.status === "Rejected"} onClick={() => doSt(sel._id, "Rejected")} />
              <Btn c="Mark as Delivered" v="rose" disabled={sel.status === "Delivered"} onClick={() => doSt(sel._id, "Delivered")} style={{ gridColumn: "1/-1" }} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ── Customers Tab ─────────────────────────────────────────────
function ACustomers() {
  const D = useD();
  const { orders } = useApp();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const [q, sQ] = useState("");
  const [sort, sSort] = useState("orders");
  const [selC, setSelC] = useState(null);

  // Build customer database from orders
  const customerMap = {};
  orders.forEach(o => {
    if (!o.phone) return; // phone nahi hai to skip karo
    const key = o.phone.replace(/[^0-9]/g, "");
    if (!customerMap[key]) {
      customerMap[key] = { phone: o.phone, name: o.userName, address: o.address, orderCount: 0, totalSpent: 0, firstOrder: o.createdAt, lastOrder: o.createdAt, orders: [] };
    }
    const c = customerMap[key];
    c.orderCount++;
    c.totalSpent += o.totalPrice || 0;
    c.orders.push(o);
    if (new Date(o.createdAt) > new Date(c.lastOrder)) { c.lastOrder = o.createdAt; c.name = o.userName; }
    if (new Date(o.createdAt) < new Date(c.firstOrder)) c.firstOrder = o.createdAt;
  });

  let customers = Object.values(customerMap).filter(c =>
    !q || c.name.toLowerCase().includes(q.toLowerCase()) || c.phone.includes(q)
  );
  if (sort === "orders") customers.sort((a, b) => b.orderCount - a.orderCount);
  else if (sort === "spent") customers.sort((a, b) => b.totalSpent - a.totalSpent);
  else customers.sort((a, b) => new Date(b.lastOrder) - new Date(a.lastOrder));

  const totalCustomers = Object.keys(customerMap).length;
  const repeatCustomers = Object.values(customerMap).filter(c => c.orderCount > 1).length;
  const totalRevFromCustomers = Object.values(customerMap).reduce((s, c) => s + c.totalSpent, 0);

  return (
    <div>
      <SectionHeader title="Customers" sub={`${totalCustomers} unique customers (from orders)`} />
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3,1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Total Customers",  value: totalCustomers,  color: D.blue,  icon: "" },
          { label: "Repeat Customers", value: repeatCustomers, color: D.green, icon: "" },
          { label: "Total Revenue",    value: `PKR ${(totalRevFromCustomers || 0).toLocaleString()}`, color: D.rose, icon: "" },
        ].map(s => (
          <Card key={s.label} style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 22 }}>{s.icon}</span>
            <div>
              <div style={{ fontSize: isMobile ? 17 : 20, fontWeight: 900, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: D.subtle, fontWeight: 600 }}>{s.label}</div>
            </div>
          </Card>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 180, position: "relative" }}>
          <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={D.subtle} strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </span>
          <input value={q} onChange={e => sQ(e.target.value)} placeholder="Name or phone..." style={{ width:"100%", padding:"10px 12px 10px 32px", border:`1.5px solid ${D.border}`, borderRadius:9, fontSize:13, outline:"none", boxSizing:"border-box", fontFamily:"inherit", background:D.white }} />
        </div>
        <select value={sort} onChange={e => sSort(e.target.value)} style={{ padding:"10px 12px", border:`1.5px solid ${D.border}`, borderRadius:9, fontSize:12, fontWeight:700, background:D.white, color:D.text, cursor:"pointer", fontFamily:"inherit", outline:"none" }}>
          <option value="orders">Most Orders</option>
          <option value="spent">Most Spent</option>
          <option value="recent">Most Recent</option>
        </select>
      </div>
      {customers.length === 0
        ? <Card style={{ padding:50, textAlign:"center" }}><p style={{ color:D.subtle, margin:0 }}>No customers found.</p></Card>
        : <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {customers.map(c => (
            <Card key={c.phone} style={{ padding: isMobile ? 14 : 18, cursor:"pointer" }} onClick={() => setSelC(selC?.phone === c.phone ? null : c)}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10 }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, flex:1, minWidth:0 }}>
                  <div style={{ width:42, height:42, borderRadius:"50%", background:D.goldShine, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:17, color:"#fff", flexShrink:0 }}>
                    {c.name.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ minWidth:0 }}>
                    <div style={{ fontWeight:800, fontSize:14, color:D.dark, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.name}</div>
                    <div style={{ fontSize:12, color:D.muted, marginTop:1 }}>{c.phone}</div>
                    <div style={{ fontSize:11, color:D.subtle, marginTop:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.address}</div>
                  </div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:5, flexShrink:0 }}>
                  <div style={{ fontWeight:900, fontSize:14, color:D.rose }}>PKR {(c.totalSpent || 0).toLocaleString()}</div>
                  <div style={{ display:"flex", gap:5, flexWrap:"wrap", justifyContent:"flex-end" }}>
                    <span style={{ background:D.roseL, color:D.roseD, padding:"2px 9px", borderRadius:20, fontSize:11, fontWeight:800 }}>{c.orderCount} orders</span>
                    {c.orderCount > 1 && <span style={{ background:"#f0fdf4", color:"#166534", border:"1px solid #bbf7d0", padding:"2px 9px", borderRadius:20, fontSize:11, fontWeight:800 }}>Repeat</span>}
                  </div>
                  <a href={`https://wa.me/${c.phone.replace(/[^0-9]/g,"")}?text=${encodeURIComponent(`Hello ${c.name}! This is Buyline contacting you.`)}`} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                    style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"5px 10px", background:"#25d366", color:"#fff", borderRadius:8, fontSize:11, fontWeight:700, textDecoration:"none" }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.524 3.655 1.435 5.168L2 22l4.975-1.304A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.522 2 12 2h-.001z"/></svg>
                    WhatsApp
                  </a>
                </div>
              </div>
              {selC?.phone === c.phone && (
                <div style={{ marginTop:14, borderTop:`1px solid ${D.border}`, paddingTop:12 }}>
                  <div style={{ fontSize:11, fontWeight:800, color:D.muted, textTransform:"uppercase", letterSpacing:0.7, marginBottom:8 }}>Order History</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:6, maxHeight:200, overflowY:"auto" }}>
                    {c.orders.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).map(o => (
                      <div key={o._id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 12px", background:D.bgAlt, borderRadius:8, gap:8, flexWrap:"wrap" }}>
                        <div>
                          <div style={{ fontSize:12, fontWeight:800, color:D.dark }}>#{o._id.slice(-6).toUpperCase()} — {o.productName}</div>
                          <div style={{ fontSize:11, color:D.subtle }}>{o.createdAt ? new Date(o.createdAt).toLocaleDateString("en-PK") : ""} · {o.paymentMethod}</div>
                          {o.variant && <div style={{ fontSize:10, color:D.roseD, fontWeight:700 }}>{o.variant}</div>}
                        </div>
                        <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
                          <span style={{ fontWeight:800, color:D.rose, fontSize:13 }}>PKR {(o.totalPrice || 0).toLocaleString()}</span>
                          <StatusBadge s={o.status} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      }
    </div>
  );
}

function ACoupons() {
  const D = useD();
  const { list, add } = useToast();
  const { confirm, ConfirmModal } = useConfirm();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const { coupons, orders, addCoupon, deleteCoupon, toggleCoupon } = useApp();
  const [show, sShow] = useState(false);
  const blank = { code: "", type: "percent", value: "", minOrder: 0, active: true };
  const [f, sF] = useState(blank);
  const save = () => {
    if (!f.code.trim() || !f.value) return add("Code and value are required", "err");
    if (coupons.find(c => c.code.toUpperCase() === f.code.toUpperCase())) return add("This code already exists", "err");
    addCoupon({ ...f, code: f.code.toUpperCase(), value: +f.value, minOrder: +f.minOrder });
    add("Coupon added"); sF(blank); sShow(false);
  };

  // ── Coupon Usage Stats ──
  const couponStats = coupons.map(c => {
    const usedOrders = orders.filter(o => o.couponCode === c.code);
    const totalDiscount = usedOrders.reduce((sum, o) => sum + (o.discount || 0), 0);
    const totalRevenue = usedOrders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    return { ...c, usedCount: usedOrders.length, totalDiscount, totalRevenue };
  });
  const topCoupon = [...couponStats].sort((a,b) => b.usedCount - a.usedCount)[0];

  return (
    <div>
      <Toasts list={list} />
      <ConfirmModal />
      <SectionHeader title="Coupons" sub={`${coupons.length} coupons`} action={<Btn c="+ New Coupon" v="rose" sz="sm" onClick={() => sShow(true)} />} />

      {/* Usage Stats Summary */}
      {coupons.length > 0 && (
        <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, minmax(0,1fr))", gap:10, marginBottom:16 }}>
          <Card style={{ padding:"14px 16px", textAlign:"center" }}>
            <div style={{ fontSize:22, fontWeight:900, color:D.rose }}>{couponStats.reduce((s,c)=>s+c.usedCount,0)}</div>
            <div style={{ fontSize:11, color:D.muted, fontWeight:700, marginTop:3 }}>Total Uses</div>
          </Card>
          <Card style={{ padding:"14px 16px", textAlign:"center" }}>
            <div style={{ fontSize:16, fontWeight:900, color:"#16a34a" }}>PKR {couponStats.reduce((s,c)=>s+c.totalDiscount,0).toLocaleString()}</div>
            <div style={{ fontSize:11, color:D.muted, fontWeight:700, marginTop:3 }}>Total Discount</div>
          </Card>
          <Card style={{ padding:"14px 16px", textAlign:"center" }}>
            <div style={{ fontSize:13, fontWeight:900, color:D.dark }}>{topCoupon?.code || "—"}</div>
            <div style={{ fontSize:11, color:D.muted, fontWeight:700, marginTop:3 }}>Top Coupon</div>
          </Card>
        </div>
      )}

      {coupons.length === 0 ? (
        <Card style={{ padding: 50, textAlign: "center" }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: D.roseL, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={D.rose} strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg></div>
          <p style={{ color: D.subtle, margin: 0 }}>No coupons yet. Create your first coupon!</p>
        </Card>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {couponStats.map(c => (
            <Card key={c._id} style={{ padding: "14px 18px", opacity: c.active ? 1 : 0.55 }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10, marginBottom: c.usedCount>0 ? 10 : 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1, minWidth: 0 }}>
                  <div style={{ background: c.active ? D.roseL : D.bgAlt, border: `1.5px dashed ${c.active ? D.rose : D.border}`, borderRadius: 10, padding: "8px 18px", minWidth: 100, textAlign: "center" }}>
                    <div style={{ fontWeight: 900, fontSize: 16, color: c.active ? D.rose : D.muted, fontFamily: "monospace", letterSpacing: 1 }}>{c.code}</div>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, color: D.dark }}>
                      {c.type === "percent" ? `${c.value}% off` : `PKR ${c.value} off`}
                      {c.minOrder > 0 && <span style={{ color: D.muted, fontSize: 12, fontWeight: 600 }}> · Min: PKR {c.minOrder}</span>}
                    </div>
                    <div style={{ fontSize: 12, color: D.subtle, marginTop: 2 }}>
                      Uses: <strong style={{ color: c.usedCount>0 ? D.rose : D.muted }}>{c.usedCount}</strong>
                      {c.usedCount > 0 && <> · Discount: <strong style={{ color:"#16a34a" }}>PKR {(c.totalDiscount || 0).toLocaleString()}</strong></>}
                      {" · "}{c.active ? <span style={{ color: D.green, fontWeight: 700 }}>Active</span> : <span style={{ color: D.red, fontWeight: 700 }}>Inactive</span>}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                  <Btn c={c.active ? "Disable" : "Enable"} v={c.active ? "subtle" : "green"} sz="sm" onClick={() => toggleCoupon(c._id)} />
                  <Btn c="Delete" v="danger" sz="sm" onClick={async () => { if (await confirm("Delete this coupon?")) { deleteCoupon(c._id); add("Deleted"); } }} />
                </div>
              </div>
              {/* Usage bar */}
              {c.usedCount > 0 && (
                <div style={{ background:D.bgAlt, borderRadius:8, padding:"8px 12px", display:"flex", justifyContent:"space-between", fontSize:12, color:D.muted }}>
                  <span>{c.usedCount} orders used</span>
                  <span style={{ color:D.dark, fontWeight:700 }}>Revenue: PKR {(c.totalRevenue || 0).toLocaleString()}</span>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
      <Modal open={show} close={() => sShow(false)} title="Create New Coupon">
        <Inp label="Coupon Code" value={f.code} onChange={e => sF(x => ({ ...x, code: e.target.value.toUpperCase() }))} placeholder="e.g. SAVE20" />
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
          <Inp label="Type" tag="select" value={f.type} onChange={e => sF(x => ({ ...x, type: e.target.value }))}>
            <option value="percent">Percent (%)</option>
            <option value="flat">Flat (PKR)</option>
          </Inp>
          <Inp label={f.type === "percent" ? "Value (%)" : "Value (PKR)"} type="number" value={f.value} onChange={e => sF(x => ({ ...x, value: e.target.value }))} placeholder={f.type === "percent" ? "10" : "500"} />
        </div>
        <Inp label="Minimum Order (PKR)" type="number" value={f.minOrder} onChange={e => sF(x => ({ ...x, minOrder: e.target.value }))} placeholder="0 (no minimum)" />
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <Btn c="Cancel" v="white" style={{ flex: 1 }} onClick={() => sShow(false)} />
          <Btn c="Add Coupon" v="rose" style={{ flex: 2 }} onClick={save} />
        </div>
      </Modal>
    </div>
  );
}

// ── Admin Ads Manager ─────────────────────────────────────────
function AAds() {
  const D = useD();
  const { ads, addAd, updateAd, deleteAd, toggleAd } = useApp();
  const { list, add } = useToast();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const fileRef = React.useRef();
  const videoUploadRef = React.useRef();
  const [videoUploading, setVideoUploading] = useState(false);
  const [videoPct, setVideoPct] = useState(0);

  // Video Cloudinary par upload hoti hai (max 50 MB); Firestore mein sirf chhota HTTPS link save hota hai.
  // Link `videoData` field mein rakha hai taake purani base64 ads bhi pehle ki tarah chalti rahein.
  const handleVideoUpload = async e => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (!isVidFile(file)) return add("Please select a video file", "err");
    const MAX_VIDEO_BYTES = 50 * 1024 * 1024;
    if (file.size > MAX_VIDEO_BYTES) return add("Video must be smaller than 50MB", "err");
    setVideoUploading(true); setVideoPct(0);
    try {
      const url = await uploadToCloudinary(file, "video", setVideoPct);
      setF(x => ({ ...x, videoData: url }));
    } catch (err) {
      add("Video upload fail: " + err.message, "err");
    } finally {
      setVideoUploading(false);
    }
  };

  const emptyF = { title: "", type: "image-upload", imageUrl: "", adCode: "", videoUrl: "", videoData: "", iframeUrl: "", iframeHeight: "", tiktokUrl: "", facebookUrl: "", instagramUrl: "", marqueeText: "", marqueeSpeed: "normal", marqueeColor: "#111111", marqueeBg: "#fff7ed", link: "", position: "hero-below", active: true, saleActive: false, saleLabel: "", salePercent: "", saleStart: "", saleEnd: "", clickTrigger: false, clickTriggerCount: 3, afterNProducts: 0, displayOrder: 1, showForSeconds: 0, maxShowCount: 0 };
  const [f, setF] = useState(emptyF);
  const [show, sShow] = useState(false);
  const [editId, setEditId] = useState(null);
  const [uploading, setUploading] = useState(false);

  const POSITIONS = [
    { v: "hero-below",      l: "Top Slider (all ads in one place)" },
    { v: "after-order",     l: "After Order (Order Placed screen)" },
    { v: "floating-bottom", l: "Floating Bottom Bar" },
  ];

  const AD_TYPES = [
    { v: "image-upload",  l: "Image Upload",      sub: "Upload an image from phone or PC" },
    { v: "image",         l: "Image URL",          sub: "Paste an image link" },
    { v: "video-upload",  l: "Video Upload",       sub: "Upload a video directly from your gallery" },
    { v: "video",         l: "Video/YouTube",       sub: "Paste a YouTube / MP4 link" },
    { v: "tiktok",        l: "TikTok Video",        sub: "Embed a TikTok post" },
    { v: "facebook-post", l: "Facebook Post/Page",  sub: "Embed a Facebook post or page" },
    { v: "instagram",     l: "Instagram Post",      sub: "Embed an Instagram post" },
    { v: "iframe",        l: "Iframe / Embed",      sub: "Any website or embed URL" },
    { v: "marquee",       l: "Scrolling Text Ad",   sub: "Running text / ticker banner" },
    { v: "code",          l: "HTML Ad Code",        sub: "Google/Facebook/TikTok Pixel script" },
  ];

  const TYPE_ICON = { "image-upload": "", image: "", "video-upload": "", video: "", tiktok: "", "facebook-post": "", instagram: "", iframe: "", marquee: "", code: "" };

  const open = (a = null) => {
    if (a) {
      setF({
        title: a.title || "", type: a.type || "image-upload",
        imageUrl: a.imageUrl || "", adCode: a.adCode || "",
        videoUrl: a.videoUrl || "", videoData: a.videoData || "",
        iframeUrl: a.iframeUrl || "",
        iframeHeight: a.iframeHeight || "",
        tiktokUrl: a.tiktokUrl || "", facebookUrl: a.facebookUrl || "",
        instagramUrl: a.instagramUrl || "",
        marqueeText: a.marqueeText || "", marqueeSpeed: a.marqueeSpeed || "normal",
        marqueeColor: a.marqueeColor || "#111111", marqueeBg: a.marqueeBg || "#fff7ed",
        link: a.link || "", position: (a.position === "floating-bottom" || a.position === "after-order") ? a.position : "hero-below", active: a.active !== false,
        saleActive: a.saleActive || false, saleLabel: a.saleLabel || "",
        salePercent: a.salePercent || "", saleStart: a.saleStart || "", saleEnd: a.saleEnd || "",
        clickTrigger: a.clickTrigger || false, clickTriggerCount: a.clickTriggerCount || 3,
        afterNProducts: a.afterNProducts || 0,
        displayOrder: a.displayOrder || 1, showForSeconds: a.showForSeconds || 0, maxShowCount: a.maxShowCount || 0
      });
      setEditId(a._id);
    } else { setF(emptyF); setEditId(null); }
    sShow(true);
  };

  const [adCropSrc, setAdCropSrc] = React.useState(null);

  const handleFileUpload = e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 50 * 1024 * 1024) return add("Image must be smaller than 50MB", "err");
    setUploading(true);
    const reader = new FileReader();
    reader.onload = ev => {
      // Compress if > 2MB
      const dataUrl = ev.target.result;
      const img = new Image();
      img.onload = () => {
        const MAX = 1400;
        let w = img.width, h = img.height;
        if (w > MAX) { h = Math.round(h * MAX / w); w = MAX; }
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL("image/jpeg", 0.85);
        setAdCropSrc(compressed);
        setUploading(false);
      };
      img.onerror = () => { setF(x => ({ ...x, imageUrl: dataUrl })); setUploading(false); };
      img.src = dataUrl;
    };
    reader.onerror = () => { add("Could not read the file", "err"); setUploading(false); };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Convert YouTube watch URL to embed
  const toYTEmbed = url => {
    try {
      const u = new URL(url);
      const id = u.searchParams.get("v") || u.pathname.split("/").pop();
      return `https://www.youtube.com/embed/${id}?autoplay=0`;
    } catch { return url; }
  };

  const save = () => {
    if (!f.title.trim()) return add("Please enter an ad title", "err");
    if ((f.type === "image-upload" || f.type === "image") && !f.imageUrl.trim()) return add("Image is required", "err");
    if (f.type === "video-upload" && !f.videoData) return add("Please upload a video", "err");
    if (f.type === "video" && !f.videoUrl.trim()) return add("Please paste a video URL", "err");
    if (f.type === "tiktok" && !f.tiktokUrl.trim()) return add("Please paste a TikTok URL", "err");
    if (f.type === "facebook-post" && !f.facebookUrl.trim()) return add("Please paste a Facebook URL", "err");
    if (f.type === "instagram" && !f.instagramUrl.trim()) return add("Please paste an Instagram URL", "err");
    if (f.type === "iframe" && !f.iframeUrl.trim()) return add("Please paste an Iframe URL", "err");
    if (f.type === "marquee" && !f.marqueeText.trim()) return add("Please enter the scrolling text", "err");
    if (f.type === "code" && !f.adCode.trim()) return add("Please paste the ad code", "err");
    if (editId) updateAd(editId, f);
    else addAd(f);
    add(editId ? "Ad updated!" : "New ad added!", "ok");
    sShow(false);
  };

  const del = id => { if (confirm("Delete this ad?")) { deleteAd(id); add("Ad deleted", "warn"); } };
  const POS_LABEL = v => (POSITIONS.find(p => p.v === v) || POSITIONS[0]).l;

  const PreviewThumb = ({ a }) => {
    if (a.type === "image-upload" || a.type === "image") {
      return a.imageUrl
        ? <img src={a.imageUrl} alt={a.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => e.target.style.display = "none"} />
        : <span style={{ display:"flex" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg></span>;
    }
    if (a.type === "video-upload") return a.videoData
      ? <video src={clVid(a.videoData)} style={{ width:"100%", height:"100%", objectFit:"cover" }} muted />
      : <span style={{ display:"flex" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg></span>;
    if (a.type === "video") return <span style={{ display:"flex" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg></span>;
    if (a.type === "iframe") return <span style={{ display:"flex" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/><path d="M12 2.5a15 15 0 0 1 0 19 15 15 0 0 1 0-19z"/></svg></span>;
    return <span style={{ display:"flex" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg></span>;
  };

  return (
    <div>
      <Toasts list={list} />
      {/* ── Ad Image Crop Modal ── */}
      {adCropSrc && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ background: "#111111", borderRadius: 18, width: "100%", maxWidth: 480, maxHeight: "95vh", overflow: "hidden" }}>
            <ImgCropper
              src={adCropSrc}
              defaultAspect="2:1"
              label="Ad banner frame"
              onDone={async v => {
                setAdCropSrc(null); setUploading(true);
                try {
                  const url = await uploadToCloudinary(v);
                  setF(x => ({ ...x, imageUrl: url }));
                } catch (err) {
                  add("Image upload fail: " + err.message, "err");
                } finally {
                  setUploading(false);
                }
              }}
              onCancel={() => setAdCropSrc(null)}
            />
          </div>
        </div>
      )}
      <SectionHeader
        title="Ads Manager"
        sub="Run any kind of ad — image, video, embed or HTML code"
        action={<Btn c="+ New Ad" v="rose" onClick={() => open()} />}
      />

      {ads.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 20px", background: D.white, borderRadius: 14, border: `1.5px dashed ${D.border}` }}>
          <div style={{ marginBottom: 12, color: D.subtle }}><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 11v3a1 1 0 0 0 1 1h3l5 4V6l-5 4H4a1 1 0 0 0-1 1z"/><path d="M16 8a4 4 0 0 1 0 8"/><path d="M19 5a8 8 0 0 1 0 14"/></svg></div>
          <div style={{ fontWeight: 800, color: D.dark, fontSize: 16, marginBottom: 6 }}>No Ads Yet</div>
          <div style={{ color: D.muted, fontSize: 13, marginBottom: 18 }}>Upload an image, add a URL/video, or paste Google AdSense code</div>
          <Btn c="+ Add Your First Ad" v="rose" onClick={() => open()} />
        </div>
      )}

      <div style={{ display: "grid", gap: 12 }}>
        {ads.map(a => (
          <div key={a._id} style={{ background: D.white, borderRadius: 12, border: `1px solid ${a.active ? D.roseB : D.border}`, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14, flexWrap: isMobile ? "wrap" : "nowrap", opacity: a.active ? 1 : 0.6 }}>
            <div style={{ width: isMobile ? "100%" : 90, height: 56, borderRadius: 8, overflow: "hidden", background: D.bgAlt, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${D.border}` }}>
              <PreviewThumb a={a} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: D.dark, marginBottom: 4 }}>{a.title}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                <span style={{ fontSize: 11, fontWeight: 700, background: D.roseL, color: D.roseD, padding: "2px 9px", borderRadius: 20 }}>
                  {TYPE_ICON[a.type] || ""} {AD_TYPES.find(t => t.v === a.type)?.l?.split(" ").slice(1).join(" ") || a.type}
                </span>
                <span style={{ fontSize: 11, color: D.muted, fontWeight: 600 }}>{POS_LABEL(a.position)}</span>
                {a.link && <span style={{ fontSize: 10, color: D.subtle }}>Link</span>}
                {a.saleActive && (() => {
                  const now2 = new Date();
                  const started = !a.saleStart || new Date(a.saleStart) <= now2;
                  const notEnded = !a.saleEnd || new Date(a.saleEnd) > now2;
                  return (started && notEnded)
                    ? <span style={{ fontSize:10, fontWeight:800, background:"#fff1f2", color:"#9f1239", padding:"2px 8px", borderRadius:20, border:"1px solid #fecdd3" }}>{a.saleLabel || "Sale"}{a.salePercent ? ` ${a.salePercent}% OFF` : ""}</span>
                    : <span style={{ fontSize:10, fontWeight:800, background:"#f3f4f6", color:"#6b7280", padding:"2px 8px", borderRadius:20 }}>Sale Expired</span>;
                })()}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
              <button onClick={() => toggleAd(a._id)} style={{ padding: "6px 14px", background: a.active ? "#f0fdf4" : D.bgAlt, border: `1px solid ${a.active ? "#bbf7d0" : D.border}`, color: a.active ? "#15803d" : D.muted, borderRadius: 8, fontWeight: 800, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                {a.active ? "ON" : "OFF"}
              </button>
              <Btn c="Edit" v="white" sz="sm" onClick={() => open(a)} />
              <Btn c="Del" v="danger" sz="sm" onClick={() => del(a._id)} />
            </div>
          </div>
        ))}
      </div>

      {/* ── Add/Edit Modal ── */}
      <Modal open={show} close={() => sShow(false)} title={editId ? "Edit Ad" : "Add New Ad"} mw={560}>
        <Inp label="Ad Name (admin only)" value={f.title} onChange={e => setF(x => ({ ...x, title: e.target.value }))} placeholder="e.g. Eid Sale Banner, Google Ad" />

        {/* ── Type Selector ── */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", marginBottom: 8, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Ad Type</label>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr", gap: 8 }}>
            {AD_TYPES.map(({ v, l, sub }) => (
              <button key={v} onClick={() => setF(x => ({ ...x, type: v, imageUrl: v === "image" ? "" : x.imageUrl }))}
                style={{ padding: "10px 12px", background: f.type === v ? D.roseL : D.bgAlt, border: `2px solid ${f.type === v ? D.rose : D.border}`, borderRadius: 10, cursor: "pointer", textAlign: "left", fontFamily: "inherit", transition: "all .15s" }}>
                <div style={{ fontWeight: 800, fontSize: 12, color: f.type === v ? D.roseD : D.dark, marginBottom: 2 }}>{l}</div>
                <div style={{ fontSize: 10, color: D.subtle, lineHeight: 1.3 }}>{sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Image Upload ── */}
        {f.type === "image-upload" && (
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Upload Image</label>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFileUpload} style={{ display: "none" }} />
            <div onClick={() => fileRef.current?.click()}
              style={{ border: `2px dashed ${f.imageUrl ? D.rose : D.border}`, borderRadius: 12, padding: "20px 14px", textAlign: "center", cursor: "pointer", background: f.imageUrl ? D.roseL : D.bgAlt, transition: "all .2s" }}>
              {uploading ? (
                <div style={{ color: D.muted, fontSize: 13 }}>Uploading...</div>
              ) : f.imageUrl ? (
                <>
                  <img src={f.imageUrl} alt="preview" style={{ maxHeight: 140, maxWidth: "100%", borderRadius: 8, marginBottom: 8, display: "block", margin: "0 auto 8px" }} />
                  <div style={{ fontSize: 12, color: D.roseD, fontWeight: 700 }}>Image uploaded — click to change</div>
                  <button type="button" onClick={e => { e.stopPropagation(); setAdCropSrc(f.imageUrl); }}
                    style={{ marginTop: 6, padding: "5px 14px", background: D.roseL, border: `1px solid ${D.roseB}`, color: D.roseD, borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 11, fontFamily: "inherit" }}>
                    Crop
                  </button>
                </>
              ) : (
                <>
                  <div style={{ marginBottom: 8, color: D.subtle }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: D.dark, marginBottom: 4 }}>Click or drag to upload</div>
                  <div style={{ fontSize: 11, color: D.muted }}>JPG, PNG, GIF, WebP — max 50MB</div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ── Video Upload from Gallery ── */}
        {f.type === "video-upload" && (
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Upload Video From Gallery</label>
            <input ref={videoUploadRef} type="file" accept={VID_ACCEPT} onChange={handleVideoUpload} style={{ display: "none" }} />
            <div onClick={() => videoUploadRef.current?.click()}
              style={{ border: `2px dashed ${f.videoData ? D.rose : D.border}`, borderRadius: 12, padding: "20px 14px", textAlign: "center", cursor: "pointer", background: f.videoData ? D.roseL : D.bgAlt, transition: "all .2s" }}>
              {videoUploading ? (
                <div style={{ color: D.muted, fontSize: 13 }}>Uploading video... {videoPct}%</div>
              ) : f.videoData ? (
                <>
                  <video src={clVid(f.videoData)} controls playsInline style={{ maxHeight: 160, maxWidth: "100%", borderRadius: 8, marginBottom: 8, display: "block", margin: "0 auto 8px", background: "#000" }} />
                  <div style={{ fontSize: 12, color: D.roseD, fontWeight: 700 }}>Video uploaded — click to change</div>
                </>
              ) : (
                <>
                  <div style={{ marginBottom: 8, color: D.subtle }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg></div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: D.dark, marginBottom: 4 }}>Click to choose a video from your gallery</div>
                  <div style={{ fontSize: 11, color: D.muted }}>Any video (MP4, MOV, MKV, AVI, 3GP, WebM...) — max 50MB</div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ── Image URL ── */}
        {f.type === "image" && (
          <div style={{ marginBottom: 14 }}>
            <Inp label="Image URL (Link)" value={f.imageUrl} onChange={e => setF(x => ({ ...x, imageUrl: e.target.value }))} placeholder="https://example.com/banner.jpg" />
            {f.imageUrl && (
              <div style={{ borderRadius: 10, overflow: "hidden", border: `1px solid ${D.border}`, maxHeight: 140, marginTop: -6 }}>
                <img src={f.imageUrl} alt="preview" style={{ width: "100%", objectFit: "cover", display: "block", maxHeight: 140 }} onError={e => e.target.style.display = "none"} />
              </div>
            )}
          </div>
        )}

        {/* ── Video URL ── */}
        {f.type === "video" && (
          <div style={{ marginBottom: 14 }}>
            <Inp label="Video URL (YouTube or direct MP4)" value={f.videoUrl} onChange={e => setF(x => ({ ...x, videoUrl: e.target.value }))} placeholder="https://youtube.com/watch?v=... or https://example.com/ad.mp4" />
            {f.videoUrl && (
              <div style={{ borderRadius: 10, overflow: "hidden", border: `1px solid ${D.border}`, marginTop: -6, aspectRatio: "16/6", background: "#000" }}>
                {f.videoUrl.includes("youtube") || f.videoUrl.includes("youtu.be")
                  ? <iframe src={toYTEmbed(f.videoUrl)} style={{ width: "100%", height: "100%", border: "none" }} allowFullScreen title="ad preview" />
                  : <video src={clVid(f.videoUrl)} style={{ width: "100%", height: "100%", objectFit: "cover" }} controls />
                }
              </div>
            )}
          </div>
        )}

        {/* ── Iframe / Embed ── */}
        {f.type === "iframe" && (
          <div style={{ marginBottom: 14 }}>
            <Inp label="Iframe URL (Website or Embed Link)" value={f.iframeUrl} onChange={e => setF(x => ({ ...x, iframeUrl: e.target.value }))} placeholder="https://example.com/ad-page" />
            <Inp label="Height (pixels, default 200)" value={f.iframeHeight || ""} onChange={e => setF(x => ({ ...x, iframeHeight: e.target.value }))} placeholder="200" />
            {f.iframeUrl && (
              <div style={{ borderRadius: 10, overflow: "hidden", border: `1px solid ${D.border}`, marginTop: 4, height: 120 }}>
                <iframe src={f.iframeUrl} style={{ width: "100%", height: "100%", border: "none" }} title="iframe preview" sandbox="allow-scripts allow-same-origin" />
              </div>
            )}
          </div>
        )}

        {/* ── TikTok Embed ── */}
        {f.type === "tiktok" && (
          <div style={{ marginBottom: 14 }}>
            <Inp label="TikTok Video URL" value={f.tiktokUrl} onChange={e => setF(x => ({ ...x, tiktokUrl: e.target.value }))} placeholder="https://www.tiktok.com/@username/video/1234567890 (short share URLs do not work)" />
            <div style={{ fontSize: 11, color: "#6b7280", marginTop: 6, lineHeight: 1.5 }}>
              Open the TikTok video → Share → Copy Link → paste it here
            </div>
            {f.tiktokUrl && f.tiktokUrl.includes("tiktok.com") && (
              <div style={{ marginTop: 8, padding: "10px 12px", background: "#f0f9ff", borderRadius: 9, border: "1px solid #bae6fd", fontSize: 12, color: "#0369a1", fontWeight: 700 }}>
                TikTok link set — it will be embedded on the site
              </div>
            )}
          </div>
        )}

        {/* ── Facebook Post/Page ── */}
        {f.type === "facebook-post" && (
          <div style={{ marginBottom: 14 }}>
            <Inp label="Facebook Post or Page URL" value={f.facebookUrl} onChange={e => setF(x => ({ ...x, facebookUrl: e.target.value }))} placeholder="https://www.facebook.com/yourpage/posts/... (Story/Reel URLs do not work)" />
            <Inp label="Height (pixels, default 500)" value={f.iframeHeight || ""} onChange={e => setF(x => ({ ...x, iframeHeight: e.target.value }))} placeholder="500" />
            <div style={{ fontSize: 11, color: "#6b7280", marginTop: 6, lineHeight: 1.5 }}>
              Copy the URL of a Facebook post or page — posts, reels and pages all work
            </div>
            {f.facebookUrl && (
              <div style={{ marginTop: 8, padding: "10px 12px", background: "#eff6ff", borderRadius: 9, border: "1px solid #bfdbfe", fontSize: 12, color: "#1d4ed8", fontWeight: 700 }}>
                Facebook URL set — it will be embedded
              </div>
            )}
          </div>
        )}

        {/* ── Instagram Post ── */}
        {f.type === "instagram" && (
          <div style={{ marginBottom: 14 }}>
            <Inp label="Instagram Post URL" value={f.instagramUrl} onChange={e => setF(x => ({ ...x, instagramUrl: e.target.value }))} placeholder="https://www.instagram.com/p/XXXXXXXXXXX/ or /reel/XXXX/ (Story URLs do not work)" />
            <div style={{ fontSize: 11, color: "#6b7280", marginTop: 6, lineHeight: 1.5 }}>
              Open the Instagram post → ... (3 dots) → Copy Link → paste it here
            </div>
            {f.instagramUrl && f.instagramUrl.includes("instagram.com") && (
              <div style={{ marginTop: 8, padding: "10px 12px", background: "#fdf4ff", borderRadius: 9, border: "1px solid #e9d5ff", fontSize: 12, color: "#7e22ce", fontWeight: 700 }}>
                Instagram link set — it will be embedded
              </div>
            )}
          </div>
        )}

        {/* ── Marquee / Scrolling Text ── */}
        {f.type === "marquee" && (
          <div style={{ marginBottom: 14 }}>
            <Inp label="Scrolling Text (shown on the banner)" value={f.marqueeText} onChange={e => setF(x => ({ ...x, marqueeText: e.target.value }))} placeholder="Eid Sale — 50% Off! | Free Delivery on orders above Rs.2000 | WhatsApp: 0303-4491474" />
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 10, marginTop: 10 }}>
              <div>
                <label style={{ display: "block", marginBottom: 4, fontWeight: 700, fontSize: 11, color: D.muted, textTransform: "uppercase" }}>Text Color</label>
                <input type="color" value={f.marqueeColor || "#111111"} onChange={e => setF(x => ({ ...x, marqueeColor: e.target.value }))} style={{ width: "100%", height: 38, border: `1px solid ${D.border}`, borderRadius: 8, cursor: "pointer", padding: 3 }} />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: 4, fontWeight: 700, fontSize: 11, color: D.muted, textTransform: "uppercase" }}>Background Color</label>
                <input type="color" value={f.marqueeBg || "#fff7ed"} onChange={e => setF(x => ({ ...x, marqueeBg: e.target.value }))} style={{ width: "100%", height: 38, border: `1px solid ${D.border}`, borderRadius: 8, cursor: "pointer", padding: 3 }} />
              </div>
            </div>
            <div style={{ marginTop: 10 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 700, fontSize: 11, color: D.muted, textTransform: "uppercase" }}>Speed</label>
              <select value={f.marqueeSpeed || "normal"} onChange={e => setF(x => ({ ...x, marqueeSpeed: e.target.value }))} style={{ width: "100%", padding: "9px 12px", border: `1.5px solid ${D.border}`, borderRadius: 9, fontSize: 13, fontFamily: "inherit", background: D.white, color: D.text }}>
                <option value="slow">Slow</option>
                <option value="normal">Normal</option>
                <option value="fast">Fast</option>
              </select>
            </div>
            {f.marqueeText && (
              <div style={{ marginTop: 10, borderRadius: 9, overflow: "hidden", border: `1px solid ${D.border}`, background: f.marqueeBg || "#fff7ed", padding: "10px 0", whiteSpace: "nowrap" }}>
                <marquee style={{ fontWeight: 800, fontSize: 14, color: f.marqueeColor || "#111111" }}>{f.marqueeText}</marquee>
              </div>
            )}
          </div>
        )}

        {/* ── HTML Ad Code / Pixel ── */}
        {f.type === "code" && (
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>HTML / Script Code (Google, Facebook, TikTok Pixel)</label>
            <textarea
              value={f.adCode}
              onChange={e => setF(x => ({ ...x, adCode: e.target.value }))}
              placeholder={"Paste any ad or tracking script:\n\nFacebook Pixel:\n<script>!function(f,b,e,v,n,t,s)...</script>\n\nTikTok Pixel:\n<script>!function (w, d, t) {...}</script>\n\nGoogle AdSense:\n<script async src='https://pagead2.googlesyndication.com/...'></script>\n<ins class='adsbygoogle' ...></ins>"}
              rows={8}
              style={{ width: "100%", padding: "11px 14px", border: `1.5px solid ${D.border}`, borderRadius: 9, fontSize: 12, fontFamily: "monospace", resize: "vertical", outline: "none", background: D.white, color: D.text, boxSizing: "border-box", lineHeight: 1.5 }}
            />
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr", gap: 6, marginTop: 8 }}>
              {[["Facebook Pixel", "#1877f2"], ["TikTok Pixel", "#010101"], ["Google AdSense", "#ea4335"]].map(([label, color]) => (
                <div key={label} style={{ padding: "6px 8px", borderRadius: 7, border: `1px solid ${color}22`, background: `${color}0d`, fontSize: 10, fontWeight: 700, color, textAlign: "center" }}>{label}</div>
              ))}
            </div>
            <div style={{ fontSize: 11, color: "#f59e0b", marginTop: 6, fontWeight: 600 }}>Only paste code from an ad network you trust</div>
          </div>
        )}

        {/* ── Click Link (image/video/iframe ke liye) ── */}
        {["image-upload", "image", "video"].includes(f.type) && (
          <Inp label="Click Link — Optional (where the ad links to)" value={f.link} onChange={e => setF(x => ({ ...x, link: e.target.value }))} placeholder="https://... or WhatsApp link" />
        )}

        {/* ── Sale Settings ── */}
        <div style={{ marginBottom: 16, padding: "14px 14px", background: f.saleActive ? "#fff1f2" : D.bgAlt, borderRadius: 12, border: `1.5px solid ${f.saleActive ? "#f43f5e" : D.border}` }}>
          <label style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", marginBottom: f.saleActive ? 12 : 0 }}>
            <input type="checkbox" checked={f.saleActive || false} onChange={e => setF(x => ({ ...x, saleActive: e.target.checked }))} style={{ accentColor:"#f43f5e", width:16, height:16 }} />
            <span style={{ fontSize:13, fontWeight:800, color: f.saleActive ? "#9f1239" : D.muted }}>Sale Badge {f.saleActive ? "Active" : "Off"}</span>
          </label>
          {f.saleActive && (
            <div style={{ display:"grid", gap:10 }}>
              <Inp label="Sale Label (e.g. Eid Sale, Summer Sale)" value={f.saleLabel} onChange={e => setF(x => ({ ...x, saleLabel: e.target.value }))} placeholder="Flash Sale, Eid Sale, 50% Off..." />
              <Inp label="Discount % (optional)" value={f.salePercent} onChange={e => setF(x => ({ ...x, salePercent: e.target.value }))} placeholder="e.g. 30" />
              <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap:10 }}>
                <div>
                  <label style={{ display:"block", marginBottom:5, fontWeight:700, fontSize:11, color:D.muted, textTransform:"uppercase" }}>Sale Start</label>
                  <input type="datetime-local" value={f.saleStart || ""} onChange={e => setF(x => ({ ...x, saleStart: e.target.value }))}
                    style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${D.border}`, borderRadius:8, fontSize:12, fontFamily:"inherit", background:D.white, color:D.text, outline:"none", boxSizing:"border-box" }} />
                </div>
                <div>
                  <label style={{ display:"block", marginBottom:5, fontWeight:700, fontSize:11, color:D.muted, textTransform:"uppercase" }}>Sale Khatam (End)</label>
                  <input type="datetime-local" value={f.saleEnd || ""} onChange={e => setF(x => ({ ...x, saleEnd: e.target.value }))}
                    style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${D.border}`, borderRadius:8, fontSize:12, fontFamily:"inherit", background:D.white, color:D.text, outline:"none", boxSizing:"border-box" }} />
                </div>
              </div>
              {f.saleEnd && new Date(f.saleEnd) < new Date() && <div style={{ fontSize:11, color:"#dc2626", fontWeight:700 }}>End time has passed — the sale will expire</div>}
            </div>
          )}
        </div>

        {/* ── Ad Sequencing & Timing (Feature 14) ── */}
        <div style={{ marginBottom: 16, background: D.bgAlt, borderRadius: 10, padding: "12px 14px", border: `1px solid ${D.border}` }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: D.dark, marginBottom: 10 }}>Ad Sequence & Timing</div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 10 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: D.muted, marginBottom: 4 }}>Display Order (1 = first)</div>
              <input type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" autoCorrect="off" spellCheck="false"
                value={f._displayOrderStr !== undefined ? f._displayOrderStr : String(f.displayOrder ?? 1)}
                onChange={e => { const v = e.target.value.replace(/\D/g,""); setF(x => ({ ...x, _displayOrderStr: v, displayOrder: v === "" ? 1 : (parseInt(v) || 1) })); }}
                onBlur={e => { const v = e.target.value; setF(x => ({ ...x, _displayOrderStr: undefined, displayOrder: parseInt(v) || 1 })); }}
                style={{ width: "100%", padding: "8px 10px", border: `1.5px solid ${D.border}`, borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: D.muted, marginBottom: 4 }}>Show for how many seconds (0 = always)</div>
              <input type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" autoCorrect="off" spellCheck="false"
                value={f._showForSecondsStr !== undefined ? f._showForSecondsStr : String(f.showForSeconds ?? 0)}
                onChange={e => { const v = e.target.value.replace(/\D/g,""); setF(x => ({ ...x, _showForSecondsStr: v, showForSeconds: v === "" ? 0 : (parseInt(v) || 0) })); }}
                onBlur={e => { const v = e.target.value; setF(x => ({ ...x, _showForSecondsStr: undefined, showForSeconds: parseInt(v) || 0 })); }}
                style={{ width: "100%", padding: "8px 10px", border: `1.5px solid ${D.border}`, borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
            </div>
          </div>
          <div style={{ marginTop: 10 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: D.muted, marginBottom: 4 }}>Maximum times to show (0 = unlimited)</div>
            <input type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" autoCorrect="off" spellCheck="false"
              value={f._maxShowCountStr !== undefined ? f._maxShowCountStr : String(f.maxShowCount ?? 0)}
              onChange={e => { const v = e.target.value.replace(/\D/g,""); setF(x => ({ ...x, _maxShowCountStr: v, maxShowCount: v === "" ? 0 : (parseInt(v) || 0) })); }}
              onBlur={e => { const v = e.target.value; setF(x => ({ ...x, _maxShowCountStr: undefined, maxShowCount: parseInt(v) || 0 })); }}
              style={{ width: "100%", padding: "8px 10px", border: `1.5px solid ${D.border}`, borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
          </div>
          <div style={{ fontSize: 11, color: D.subtle, marginTop: 8 }}>Control multiple ads with an order: which runs first and for how long</div>
        </div>

        {/* ── Click Trigger ── */}
        <div style={{ marginBottom: 16, background: D.bgAlt, borderRadius: 10, padding: "12px 14px", border: `1px solid ${f.clickTrigger ? D.rose : D.border}`, opacity: f.afterNProducts > 0 ? .45 : 1, pointerEvents: f.afterNProducts > 0 ? "none" : "auto", transition: "opacity .2s" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: f.clickTrigger ? 10 : 0 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: D.dark }}>Click Trigger (On/Off)</div>
              <div style={{ fontSize: 11, color: D.subtle, marginTop: 2 }}>Popup "View a short ad" after N clicks (only one of Click Trigger / Every N Products can be on)</div>
            </div>
            <button type="button" onClick={() => setF(x => ({ ...x, clickTrigger: !x.clickTrigger, afterNProducts: !x.clickTrigger ? 0 : x.afterNProducts }))}
              style={{ width: 44, height: 24, borderRadius: 12, background: f.clickTrigger ? D.rose : D.border, border: "none", cursor: "pointer", position: "relative", transition: "background .2s", flexShrink: 0 }}>
              <span style={{ position: "absolute", top: 2, left: f.clickTrigger ? 22 : 2, width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left .2s", boxShadow: "0 1px 4px rgba(0,0,0,.2)" }} />
            </button>
          </div>
          {f.clickTrigger && (
            <div style={{ background: D.bgAlt, borderRadius: 10, padding: "12px 14px", border: `1.5px solid ${D.border}` }}>
              <label style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7, marginBottom: 10 }}>
                <span>After How Many Clicks</span>
                <span style={{ background: D.rose, color: "#fff", borderRadius: 20, padding: "2px 10px", fontSize: 13, fontWeight: 900 }}>{f.clickTriggerCount} clicks</span>
              </label>
              <input type="range" min="1" max="30" value={f.clickTriggerCount}
                onChange={e => setF(x => ({ ...x, clickTriggerCount: parseInt(e.target.value) }))}
                style={{ width: "100%", accentColor: D.rose, height: 6, cursor: "pointer" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: D.subtle, marginTop: 4 }}>
                <span>1</span><span>10</span><span>20</span><span>30</span>
              </div>
              <div style={{ marginTop: 8, fontSize: 11, color: D.subtle }}>This ad will show after the user clicks anywhere {f.clickTriggerCount} times</div>
            </div>
          )}
        </div>

        {/* ── After N Products ── */}
        <div style={{ marginBottom: 16, background: D.bgAlt, borderRadius: 12, padding: "14px 16px", border: `1.5px solid ${f.afterNProducts > 0 ? D.rose : D.border}`, opacity: f.clickTrigger ? .45 : 1, pointerEvents: f.clickTrigger ? "none" : "auto", transition: "opacity .2s" }}>
          <label style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7, marginBottom: 10 }}>
            <span>Show Ad After How Many Products</span>
            <span style={{ background: f.afterNProducts > 0 ? D.rose : D.border, color: f.afterNProducts > 0 ? "#fff" : D.muted, borderRadius: 20, padding: "2px 10px", fontSize: 13, fontWeight: 900 }}>
              {f.afterNProducts === 0 ? "Off" : `Every ${f.afterNProducts} Products`}
            </span>
          </label>
          <input type="range" min="0" max="20" value={f.afterNProducts}
            onChange={e => { const v = parseInt(e.target.value); setF(x => ({ ...x, afterNProducts: v, clickTrigger: v > 0 ? false : x.clickTrigger })); }}
            style={{ width: "100%", accentColor: D.rose, height: 6, cursor: "pointer" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: D.subtle, marginTop: 4 }}>
            <span>0 (Off)</span>
            <span>5</span><span>10</span><span>15</span><span>20</span>
          </div>
          {f.afterNProducts > 0 && (
            <div style={{ marginTop: 10, padding: "8px 12px", background: "#f0fdf4", borderRadius: 8, fontSize: 12, color: "#166534", fontWeight: 600 }}>
              This ad will show after every <b>{f.afterNProducts}</b> products (products-middle position, automatic)
            </div>
          )}
          {f.afterNProducts === 0 && (
            <div style={{ marginTop: 8, fontSize: 11, color: D.subtle }}>Move the slider above 0 to start showing ads between products</div>
          )}
        </div>

        {/* ── Position ── */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", marginBottom: 6, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Where To Show</label>
          <select value={f.position} onChange={e => setF(x => ({ ...x, position: e.target.value }))} style={{ width: "100%", padding: "11px 14px", border: `1.5px solid ${D.border}`, borderRadius: 9, fontSize: 13, fontFamily: "inherit", outline: "none", background: D.white, color: D.text, cursor: "pointer" }}>
            {POSITIONS.map(p => <option key={p.v} value={p.v}>{p.l}</option>)}
          </select>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <Btn c="Cancel" v="white" style={{ flex: 1 }} onClick={() => sShow(false)} />
          <Btn c={(uploading || videoUploading) ? "Wait..." : editId ? "Update" : "Add Ad"} v="rose" style={{ flex: 2 }} onClick={save} disabled={uploading || videoUploading} />
        </div>
      </Modal>
    </div>
  );
}

function ANotifs() {
  const D = useD();
  const { list, add } = useToast();
  const { confirm, ConfirmModal } = useConfirm();
  const { notifs, deleteNotif, updateNotif, readAll } = useApp();
  const [editId, setEditId] = useState(null);
  const [editMsg, setEditMsg] = useState("");

  const startEdit = (n) => { setEditId(n._id); setEditMsg(n.msg || ""); };
  const cancelEdit = () => { setEditId(null); setEditMsg(""); };
  const saveEdit = (id) => {
    if (!editMsg.trim()) return add("Message cannot be empty", "err");
    updateNotif(id, { msg: editMsg.trim() });
    add("Notification updated");
    cancelEdit();
  };

  return (
    <div>
      <Toasts list={list} />
      <SectionHeader title="Notifications" sub={`${notifs.filter(n => !n.read).length} unread`} action={<Btn c="Mark All Read" v="white" sz="sm" onClick={readAll} />} />
      <ConfirmModal />
      {notifs.length === 0 ? (
        <Card style={{ padding: 50, textAlign: "center" }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: D.roseL, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={D.rose} strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          </div>
          <p style={{ color: D.subtle, margin: 0 }}>No notifications yet.</p>
        </Card>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {notifs.map(n => (
            <Card key={n._id} style={{ padding: "12px 14px", background: n.read ? D.white : D.roseL, borderColor: editId===n._id ? D.gold : (n.read ? D.border : `${D.rose}33`), border: editId===n._id ? `2px solid ${D.gold}` : undefined }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  {editId === n._id ? (
                    <textarea
                      value={editMsg}
                      onChange={e => setEditMsg(e.target.value)}
                      rows={2}
                      style={{ width: "100%", padding: "8px 10px", border: `1.5px solid ${D.gold}`, borderRadius: 8, fontSize: 13, fontFamily: "inherit", resize: "vertical", outline: "none", background: D.white, color: D.dark, lineHeight: 1.6, marginBottom: 4 }}
                    />
                  ) : (
                    <p style={{ margin: "0 0 3px", fontWeight: 700, fontSize: 13, color: D.dark }}>{n.msg}</p>
                  )}
                  <span style={{ fontSize: 11, color: D.subtle }}>{new Date(n.at).toLocaleString("en-PK")}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5, flexShrink: 0, alignItems: "flex-end" }}>
                  {!n.read && editId !== n._id && <span style={{ background: D.rose, borderRadius: "50%", width: 8, height: 8, display: "block", marginBottom: 2 }} />}
                  {editId === n._id ? (
                    <>
                      <button onClick={() => saveEdit(n._id)} style={{ background: "#166534", border: "none", color: "#fff", padding: "5px 10px", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 11, fontFamily: "inherit" }}>Save</button>
                      <button onClick={cancelEdit} style={{ background: D.bg, border: `1px solid ${D.border}`, color: D.muted, padding: "5px 10px", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 11, fontFamily: "inherit" }}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(n)} style={{ background: "#eff6ff", border: "1px solid #bfdbfe", color: "#1d4ed8", padding: "5px 10px", borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", fontFamily: "inherit" }}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/></svg></button>
                      <button onClick={async () => { if(await confirm("Delete this notification?")) { deleteNotif(n._id); add("Notification deleted", "warn"); } }} style={{ background: D.roseL, border: `1px solid ${D.roseB}`, color: D.roseD, padding: "5px 10px", borderRadius: 7, cursor: "pointer", display: "flex", alignItems: "center", fontFamily: "inherit" }}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function StoreInfoEditor() {
  const D = useD();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const { storeInfo, updateStoreInfo } = useApp();
  const { list, add } = useToast();
  const [f, sF] = useState({ ...storeInfo });
  const [editing, setEditing] = useState(false);
  const save = () => {
    if (!f.name.trim() || !f.phone.trim()) return add("Store name and phone are required", "err");
    updateStoreInfo({ ...f, deliveryCharge: f.deliveryCharge ? +f.deliveryCharge : 0, freeDeliveryThreshold: f.freeDeliveryThreshold ? +f.freeDeliveryThreshold : 5000 });
    add("Store info updated"); setEditing(false);
    // Feature 13: auto-refresh so all changes reflect everywhere
    setTimeout(() => window.location.reload(), 1200);
  };
  if (!editing) return (
    <div>
      <Toasts list={list} />
      <div style={{ display: "grid", gap: 10, fontSize: 13, color: D.muted, marginBottom: 14 }}>
        {[["Store Name", storeInfo.name], ["Tagline", storeInfo.tagline], ["Phone / WhatsApp", storeInfo.phone], ["Address", storeInfo.address], ["Email", storeInfo.email || "—"], ["Payments", storeInfo.payments]].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", background: D.bg, borderRadius: 9, border: `1px solid ${D.border}`, flexWrap: "wrap", gap: 8 }}>
            <span>{k}</span>
            <strong style={{ color: D.dark, wordBreak: "break-all" }}>{v}</strong>
          </div>
        ))}
        {/* Facebook — clickable link */}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", background: D.bg, borderRadius: 9, border: `1px solid ${D.border}`, flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <span>Facebook</span>
          {storeInfo.facebook ? (
            <a href={storeInfo.facebook.startsWith("http") ? storeInfo.facebook : `https://facebook.com/${storeInfo.facebook}`} target="_blank" rel="noreferrer" style={{ color: "#4267B2", fontWeight: 700, wordBreak: "break-all", fontSize: 12, textDecoration: "none" }}>Open Facebook ↗</a>
          ) : <strong style={{ color: D.muted }}>—</strong>}
        </div>
        {/* Instagram — clickable link */}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", background: D.bg, borderRadius: 9, border: `1px solid ${D.border}`, flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <span>Instagram</span>
          {storeInfo.instagram ? (
            <a href={storeInfo.instagram.startsWith("http") ? storeInfo.instagram : `https://www.instagram.com/${storeInfo.instagram}`} target="_blank" rel="noreferrer" style={{ color: "#E1306C", fontWeight: 700, wordBreak: "break-all", fontSize: 12, textDecoration: "none" }}>Open Instagram ↗</a>
          ) : <strong style={{ color: D.muted }}>—</strong>}
        </div>
        {/* Delivery info */}
        <div style={{ padding: "12px", background: D.roseL, borderRadius: 9, border: `1px solid ${D.roseB}` }}>
          <div style={{ fontWeight: 800, fontSize: 12, color: D.roseD, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.7 }}>Delivery Settings</div>
          <div style={{ fontSize: 13, color: D.dark }}>
            {(storeInfo.deliveryType || "free") === "free" && "Delivery: Completely Free (all orders)"}
            {storeInfo.deliveryType === "charges" && `Delivery Charges: PKR ${(storeInfo.deliveryCharge || 0).toLocaleString()} (per order)`}
            {storeInfo.deliveryType === "threshold" && `Free Delivery above PKR ${(storeInfo.freeDeliveryThreshold || 5000).toLocaleString()} | Below that: PKR ${(storeInfo.deliveryCharge || 0).toLocaleString()}`}
          </div>
        </div>
        {/* Flash Sale Status */}
        <div style={{ padding: "10px 12px", background: storeInfo.flashSaleActive ? "#fff1f2" : D.bg, borderRadius: 9, border: `1px solid ${storeInfo.flashSaleActive ? "#fecdd3" : D.border}`, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, alignItems:"center" }}>
          <span style={{ color: D.muted, fontSize: 13 }}>Website Sale Banner</span>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            {storeInfo.flashSaleActive && <div style={{ width:14, height:14, borderRadius:4, background: storeInfo.flashSaleBg || "#7f1d1d", border:"1px solid #fecdd3" }} />}
            <strong style={{ fontSize: 13, color: storeInfo.flashSaleActive ? "#9f1239" : D.muted }}>
              {storeInfo.flashSaleActive
                ? `${storeInfo.flashSaleTitle || "Flash Sale"}${storeInfo.flashSaleEndTime ? ` — ${new Date(storeInfo.flashSaleEndTime).toLocaleString("en-PK")} tak` : ""}`
                : "Off"}
            </strong>
          </div>
        </div>
      </div>
      <Btn c="Edit Store Info" v="rose" sz="sm" onClick={() => { sF({ ...storeInfo }); setEditing(true); }} />
    </div>
  );
  return (
    <div>
      <Toasts list={list} />
      <Inp label="Store Name" value={f.name} onChange={e => sF(x => ({ ...x, name: e.target.value }))} placeholder="Buyline" />
      <Inp label="Tagline" value={f.tagline} onChange={e => sF(x => ({ ...x, tagline: e.target.value }))} placeholder="Pakistan's #1 Online Store" />
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
        <Inp label="Phone Number" value={f.phone} onChange={e => sF(x => ({ ...x, phone: e.target.value }))} placeholder="0303-4491474" />
        <Inp label="WhatsApp Number (digits only)" value={f.whatsapp} onChange={e => sF(x => ({ ...x, whatsapp: e.target.value }))} placeholder="923034491474" />
      </div>
      <Inp label="Address" value={f.address} onChange={e => sF(x => ({ ...x, address: e.target.value }))} placeholder="City, Pakistan" />
      <Inp label="Email (optional)" value={f.email} onChange={e => sF(x => ({ ...x, email: e.target.value }))} placeholder="info@buyline.pk" />
      <Inp label="Payment Methods" value={f.payments} onChange={e => sF(x => ({ ...x, payments: e.target.value }))} placeholder="COD · EasyPaisa · JazzCash" />
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
        <div>
          <Inp label="Facebook (optional)" value={f.facebook} onChange={e => sF(x => ({ ...x, facebook: e.target.value }))} placeholder="https://facebook.com/yourpage" />
          <div style={{ fontSize: 10, color: D.muted, marginTop: -10, marginBottom: 10 }}>Paste the full link — https://facebook.com/...</div>
        </div>
        <div>
          <Inp label="Instagram (optional)" value={f.instagram} onChange={e => sF(x => ({ ...x, instagram: e.target.value }))} placeholder="https://www.instagram.com/youraccount?igsh=..." />
          <div style={{ fontSize: 10, color: D.muted, marginTop: -10, marginBottom: 10 }}>Paste the full link — links with igsh also work</div>
        </div>
      </div>

      {/* Delivery Settings */}
      <div style={{ marginBottom: 14, padding: "14px", background: D.roseL, borderRadius: 10, border: `1px solid ${D.roseB}` }}>
        <div style={{ fontWeight: 800, fontSize: 12, color: D.roseD, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.7 }}>Delivery Settings</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
          {[
            ["free",      "Free — Free delivery on all orders"],
            ["charges",   "Charge — Fixed delivery charge on every order"],
            ["threshold", "Threshold — Free above a set amount, otherwise charged"],
          ].map(([val, label]) => (
            <label key={val} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: (f.deliveryType || "free") === val ? D.white : "transparent", borderRadius: 8, border: `1.5px solid ${(f.deliveryType || "free") === val ? D.roseB : "transparent"}`, cursor: "pointer" }}>
              <input type="radio" name="dType" value={val} checked={(f.deliveryType || "free") === val} onChange={() => sF(x => ({ ...x, deliveryType: val }))} style={{ accentColor: D.rose, width: 16, height: 16 }} />
              <span style={{ fontSize: 13, fontWeight: (f.deliveryType || "free") === val ? 700 : 500, color: D.dark }}>{label}</span>
            </label>
          ))}
        </div>
        {(f.deliveryType === "charges" || f.deliveryType === "threshold") && (
          <div style={{ display: "grid", gridTemplateColumns: (!isMobile && f.deliveryType === "threshold") ? "1fr 1fr" : "1fr", gap: 10 }}>
            <Inp label="Delivery Charge (PKR)" type="number" value={f.deliveryCharge || ""} onChange={e => sF(x => ({ ...x, deliveryCharge: e.target.value }))} placeholder="200" />
            {f.deliveryType === "threshold" && (
              <Inp label="Free Delivery Threshold (PKR)" type="number" value={f.freeDeliveryThreshold || ""} onChange={e => sF(x => ({ ...x, freeDeliveryThreshold: e.target.value }))} placeholder="5000" />
            )}
          </div>
        )}
        {(f.deliveryType || "free") === "free" && (
          <div style={{ fontSize: 12, color: "#15803d", fontWeight: 600, padding: "8px 10px", background: "#f0fdf4", borderRadius: 8 }}>
            The cart will show "Delivery: Free" — no charge applies.
          </div>
        )}
      </div>
      {/* ════════════════════════════════════════════════════
          GOOGLE ADSENSE + GOOGLE ANALYTICS
          Index.html ke <head> mein directly add karo
          Is JSX file mein koi script inject nahi hoti
          Neeche "YAHAN ADD KARO" comments dekho
          ════════════════════════════════════════════════════ */}

      {/* ── Flash Sale / Website Sale Banner ── */}
      <div style={{ marginBottom: 14, padding: "16px", background: "#fff1f2", borderRadius: 12, border: "1.5px solid #fecdd3" }}>
        <div style={{ fontWeight: 900, fontSize: 13, color: "#9f1239", marginBottom: 12, display:"flex", alignItems:"center", gap:7 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" stroke="none"><path d="M13 2 3 14h7l-1 8 10-12h-7z"/></svg> Website Sale Banner
        </div>

        {/* Toggle */}
        <label style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", marginBottom:14, padding:"10px 12px", background: f.flashSaleActive ? "#ffe4e6" : "rgba(255,255,255,.6)", borderRadius:9, border:`1.5px solid ${f.flashSaleActive ? "#f43f5e" : "#fecdd3"}` }}>
          <input type="checkbox" checked={f.flashSaleActive || false} onChange={e => sF(x => ({ ...x, flashSaleActive: e.target.checked }))} style={{ accentColor:"#f43f5e", width:17, height:17 }} />
          <div>
            <div style={{ fontSize:13, fontWeight:800, color:"#9f1239" }}>Sale Banner {f.flashSaleActive ? "Active" : "Off"}</div>
            <div style={{ fontSize:11, color:"#be185d" }}>A sale banner will show at the top of the website</div>
          </div>
        </label>

        {f.flashSaleActive && (
          <div style={{ display:"grid", gap:12 }}>
            {/* Title + Subtitle */}
            <Inp label="Sale Title (large bold text)" value={f.flashSaleTitle || ""} onChange={e => sF(x => ({ ...x, flashSaleTitle: e.target.value }))} placeholder="Flash Sale, Eid Sale, Summer Sale, 50% OFF..." />
            <Inp label="Sale Subtitle (short description — optional)" value={f.flashSaleSubtitle || ""} onChange={e => sF(x => ({ ...x, flashSaleSubtitle: e.target.value }))} placeholder="Only 3 days! Big discounts on all categories..." />

            {/* Colors */}
            <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap:10 }}>
              <div>
                <label style={{ display:"block", marginBottom:5, fontWeight:700, fontSize:11, color:"#9f1239", textTransform:"uppercase", letterSpacing:.6 }}>Banner Background Color</label>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  <input type="color" value={f.flashSaleBg || "#7f1d1d"} onChange={e => sF(x => ({ ...x, flashSaleBg: e.target.value }))} style={{ width:44, height:38, border:"1.5px solid #fecdd3", borderRadius:8, cursor:"pointer", padding:2 }} />
                  <div style={{ flex:1, height:38, borderRadius:8, background: f.flashSaleBg || "#7f1d1d", border:"1px solid #fecdd3", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <span style={{ fontSize:10, fontWeight:700, color: f.flashSaleTextColor || "#fff" }}>Preview</span>
                  </div>
                </div>
                {/* Presets */}
                <div style={{ display:"flex", gap:5, marginTop:6, flexWrap:"wrap" }}>
                  {[["#7f1d1d","Dark Red"],["#1e3a5f","Navy"],["#064e3b","Green"],["#312e81","Purple"],["#78350f","Brown"],["#000000","Black"]].map(([c,n]) => (
                    <button key={c} onClick={() => sF(x => ({ ...x, flashSaleBg: c }))} title={n}
                      style={{ width:24, height:24, background:c, border: f.flashSaleBg===c ? "2.5px solid #f43f5e":"1.5px solid #ddd", borderRadius:6, cursor:"pointer" }} />
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display:"block", marginBottom:5, fontWeight:700, fontSize:11, color:"#9f1239", textTransform:"uppercase", letterSpacing:.6 }}>Text Color</label>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  <input type="color" value={f.flashSaleTextColor || "#ffffff"} onChange={e => sF(x => ({ ...x, flashSaleTextColor: e.target.value }))} style={{ width:44, height:38, border:"1.5px solid #fecdd3", borderRadius:8, cursor:"pointer", padding:2 }} />
                  <div style={{ flex:1, height:38, borderRadius:8, background: f.flashSaleBg || "#7f1d1d", border:"1px solid #fecdd3", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <span style={{ fontSize:11, fontWeight:900, color: f.flashSaleTextColor || "#ffffff" }}>ABC</span>
                  </div>
                </div>
                <div style={{ display:"flex", gap:5, marginTop:6 }}>
                  {[["#ffffff","White"],["#fde68a","Gold"],["#fed7aa","Orange"],["#bbf7d0","Green"]].map(([c,n]) => (
                    <button key={c} onClick={() => sF(x => ({ ...x, flashSaleTextColor: c }))} title={n}
                      style={{ width:24, height:24, background:c, border: f.flashSaleTextColor===c ? "2.5px solid #f43f5e":"1.5px solid #ddd", borderRadius:6, cursor:"pointer" }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Start + End times */}
            <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap:10 }}>
              <div>
                <label style={{ display:"block", marginBottom:5, fontWeight:700, fontSize:11, color:"#9f1239", textTransform:"uppercase", letterSpacing:.6 }}>Sale Start</label>
                <input type="datetime-local" value={f.flashSaleStartTime ? new Date(f.flashSaleStartTime).toISOString().slice(0,16) : ""}
                  onChange={e => sF(x => ({ ...x, flashSaleStartTime: e.target.value ? new Date(e.target.value).toISOString() : null }))}
                  style={{ width:"100%", padding:"9px 11px", border:"1.5px solid #fecdd3", borderRadius:8, fontSize:12, fontFamily:"inherit", background:"#fff", color:"#111111", outline:"none", boxSizing:"border-box" }} />
              </div>
              <div>
                <label style={{ display:"block", marginBottom:5, fontWeight:700, fontSize:11, color:"#9f1239", textTransform:"uppercase", letterSpacing:.6 }}>Sale Khatam (End)</label>
                <input type="datetime-local" value={f.flashSaleEndTime ? new Date(f.flashSaleEndTime).toISOString().slice(0,16) : ""}
                  onChange={e => sF(x => ({ ...x, flashSaleEndTime: e.target.value ? new Date(e.target.value).toISOString() : null }))}
                  style={{ width:"100%", padding:"9px 11px", border:"1.5px solid #fecdd3", borderRadius:8, fontSize:12, fontFamily:"inherit", background:"#fff", color:"#111111", outline:"none", boxSizing:"border-box" }} />
              </div>
            </div>
            {f.flashSaleEndTime && new Date(f.flashSaleEndTime) < new Date() && <div style={{ fontSize:11, color:"#dc2626", fontWeight:700 }}>End time has passed — the banner will not show</div>}

            {/* Countdown toggle */}
            <label style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", padding:"10px 12px", background:"rgba(255,255,255,.6)", borderRadius:8, border:"1px solid #fecdd3" }}>
              <input type="checkbox" checked={f.flashSaleShowCountdown !== false} onChange={e => sF(x => ({ ...x, flashSaleShowCountdown: e.target.checked }))} style={{ accentColor:"#f43f5e", width:15, height:15 }} />
              <div>
                <div style={{ fontSize:12, fontWeight:800, color:"#9f1239" }}>Show Countdown Timer</div>
                <div style={{ fontSize:10, color:"#be185d" }}>Hours:minutes:seconds countdown on the banner</div>
              </div>
            </label>

            {/* Live Preview */}
            <div style={{ borderRadius:9, overflow:"hidden", border:"1.5px solid #fecdd3" }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#9f1239", padding:"5px 10px", background:"#ffe4e6" }}>Live Preview:</div>
              <div style={{ background: f.flashSaleBg || "#7f1d1d", padding:"10px 16px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill={f.flashSaleTextColor || "#fff"} stroke="none"><path d="M13 2 3 14h7l-1 8 10-12h-7z"/></svg>
                  <div>
                    <div style={{ color: f.flashSaleTextColor || "#fff", fontWeight:900, fontSize:13 }}>{(f.flashSaleTitle || "FLASH SALE").toUpperCase()} IS LIVE!</div>
                    <div style={{ color:`${f.flashSaleTextColor || "#fff"}99`, fontSize:10 }}>{f.flashSaleSubtitle || "Limited time offer — order now!"}</div>
                  </div>
                </div>
                {f.flashSaleShowCountdown !== false && (
                  <div style={{ display:"flex", gap:4 }}>
                    {[["02","Hours"],["30","Minute"],["00","Second"]].map(([v,l]) => (
                      <div key={l} style={{ textAlign:"center" }}>
                        <div style={{ background:"rgba(0,0,0,.35)", color: f.flashSaleTextColor || "#fff", fontWeight:900, fontSize:14, padding:"4px 8px", borderRadius:7, minWidth:32, fontFamily:"monospace" }}>{v}</div>
                        <div style={{ color:`${f.flashSaleTextColor || "#fff"}99`, fontSize:8, fontWeight:700, marginTop:1 }}>{l}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <Btn c="Cancel" v="white" style={{ flex: 1 }} onClick={() => setEditing(false)} />
        <Btn c="Save" v="rose" style={{ flex: 2 }} onClick={save} />
      </div>
    </div>
  );
}


function DataBackupRestore() {
  const D = useD();
  const { list, add } = useToast();
  const [importing, setImporting] = useState(false);

  const exportData = () => {
    const keys = ["products","orders","reviews","notifs","coupons","storeInfo","admin","ads"];
    const data = {};
    keys.forEach(k => {
      try { data[k] = JSON.parse(localStorage.getItem("bl5_" + k) || "null"); } catch {}
    });
    data._exportedAt = new Date().toISOString();
    data._version = "5.4-v15";
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `buyline-backup-${Date.now()}.json`; a.click();
    URL.revokeObjectURL(url);
    add("Backup downloaded!", "ok");
  };

  const importData = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        if (!data.products) { add("Invalid backup file", "err"); setImporting(false); return; }
        const keys = ["products","orders","reviews","notifs","coupons","storeInfo","admin","ads"];
        keys.forEach(k => { if (data[k]) localStorage.setItem("bl5_" + k, JSON.stringify(data[k])); });
        add("Data restored! Please refresh the page.", "ok");
        setTimeout(() => window.location.reload(), 1500);
      } catch { add("Could not read the file", "err"); }
      setImporting(false);
    };
    reader.readAsText(file);
  };

  return (
    <Card style={{ padding: 22, marginBottom: 16 }}>
      <Toasts list={list} />
      <div style={{ fontWeight: 800, fontSize: 14, color: D.dark, marginBottom: 6 }}>Data Backup & Restore</div>
      <p style={{ fontSize: 12, color: D.muted, margin: "0 0 16px", lineHeight: 1.6 }}>
        Save all your data (products, orders, settings) to a backup file, or restore from one.
      </p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button onClick={exportData} style={{ flex:1, minWidth:130, padding:"10px 16px", background:`linear-gradient(135deg,${D.dark},#111111)`, color:"#ffffff", border:"none", borderRadius:9, fontWeight:800, fontSize:13, cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Backup Download
        </button>
        <label style={{ flex:1, minWidth:130, padding:"10px 16px", background:D.roseL, border:`1.5px solid ${D.roseB}`, color:D.roseD, borderRadius:9, fontWeight:800, fontSize:13, cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8, textAlign:"center" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          {importing ? "Restoring..." : "Backup Restore"}
          <input type="file" accept=".json" onChange={importData} style={{ display:"none" }} disabled={importing} />
        </label>
      </div>
    </Card>
  );
}

// ── Password Change Card ──────────────────────────────────────
function PasswordChangeCard({ add }) {
  const D = useD();
  const { changePw } = useApp();
  const [f, sF] = useState({ cur: "", nw: "", confirm: "" });
  const [loading, sL] = useState(false);
  const [showCur, sShowCur] = useState(false);
  const [showNw, sShowNw] = useState(false);

  const submit = () => {
    if (!f.cur) return add("Please enter your old password", "err");
    if (!f.nw || f.nw.length < 6) return add("New password must be at least 6 characters", "err");
    if (f.nw !== f.confirm) return add("New password and confirmation do not match", "err");
    sL(true);
    setTimeout(() => {
      const ok = changePw(f.cur, f.nw);
      if (ok) {
        add("Password changed!", "ok");
        sF({ cur: "", nw: "", confirm: "" });
      } else {
        add("Old password is incorrect", "err");
      }
      sL(false);
    }, 400);
  };

  return (
    <Card style={{ padding: 22, marginBottom: 16 }}>
      <div style={{ fontWeight: 800, fontSize: 14, color: D.dark, marginBottom: 4 }}>Change Password</div>
      <p style={{ fontSize: 12, color: D.muted, margin: "0 0 16px", lineHeight: 1.6 }}>
        Change the admin panel password here.
      </p>
      {/* Current Password */}
      <div style={{ marginBottom: 12 }}>
        <label style={{ display: "block", marginBottom: 5, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Current Password</label>
        <div style={{ position: "relative" }}>
          <input type={showCur ? "text" : "password"} value={f.cur} onChange={e => sF(x => ({ ...x, cur: e.target.value }))}
            placeholder="Your current password" style={{ width: "100%", padding: "12px 44px 12px 14px", border: `1.5px solid ${D.border}`, borderRadius: 9, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: D.white, color: D.text }} />
          <button onClick={() => sShowCur(x => !x)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: D.muted, padding: 2 }}>
            {showCur ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
            : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
          </button>
        </div>
      </div>
      {/* New Password */}
      <div style={{ marginBottom: 12 }}>
        <label style={{ display: "block", marginBottom: 5, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>New Password</label>
        <div style={{ position: "relative" }}>
          <input type={showNw ? "text" : "password"} value={f.nw} onChange={e => sF(x => ({ ...x, nw: e.target.value }))}
            placeholder="New password (min 6 characters)" style={{ width: "100%", padding: "12px 44px 12px 14px", border: `1.5px solid ${D.border}`, borderRadius: 9, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: D.white, color: D.text }} />
          <button onClick={() => sShowNw(x => !x)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: D.muted, padding: 2 }}>
            {showNw ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
            : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
          </button>
        </div>
        {/* Strength bar */}
        {f.nw && (
          <div style={{ marginTop: 6 }}>
            <div style={{ height: 4, borderRadius: 4, background: D.border, overflow: "hidden" }}>
              <div style={{ height: "100%", width: f.nw.length >= 12 ? "100%" : f.nw.length >= 8 ? "66%" : f.nw.length >= 6 ? "33%" : "15%", background: f.nw.length >= 12 ? "#22c55e" : f.nw.length >= 8 ? "#f59e0b" : "#ef4444", borderRadius: 4, transition: "all .3s" }} />
            </div>
            <div style={{ fontSize: 10, color: f.nw.length >= 12 ? "#22c55e" : f.nw.length >= 8 ? "#f59e0b" : "#ef4444", marginTop: 3, fontWeight: 700 }}>
              {f.nw.length >= 12 ? "Strong" : f.nw.length >= 8 ? "Medium" : "Weak"}
            </div>
          </div>
        )}
      </div>
      {/* Confirm */}
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", marginBottom: 5, fontWeight: 700, fontSize: 12, color: D.muted, textTransform: "uppercase", letterSpacing: .7 }}>Confirm New Password</label>
        <input type="password" value={f.confirm} onChange={e => sF(x => ({ ...x, confirm: e.target.value }))}
          placeholder="Re-enter" style={{ width: "100%", padding: "12px 14px", border: `1.5px solid ${f.confirm && f.nw && f.confirm !== f.nw ? "#ef4444" : D.border}`, borderRadius: 9, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: D.white, color: D.text }} />
        {f.confirm && f.nw && f.confirm !== f.nw && <div style={{ fontSize: 11, color: "#ef4444", marginTop: 3, fontWeight: 700 }}>Passwords do not match</div>}
        {f.confirm && f.nw && f.confirm === f.nw && <div style={{ fontSize: 11, color: "#22c55e", marginTop: 3, fontWeight: 700 }}>Passwords match</div>}
      </div>
      <Btn c={loading ? "..." : "Update Password"} v="rose" full onClick={submit} disabled={loading} />
    </Card>
  );
}

// ── City-wise Delivery Charges Component ─────────────────────
function CityDeliverySettings({ add, D }) {
  const defaultCities = [
    { city: "Lahore", charge: 150 }, { city: "Karachi", charge: 250 },
    { city: "Islamabad", charge: 200 }, { city: "Rawalpindi", charge: 200 },
    { city: "Faisalabad", charge: 180 }, { city: "Multan", charge: 200 },
    { city: "Peshawar", charge: 220 }, { city: "Quetta", charge: 280 },
  ];
  const [cities, setCities] = useState(() => {
    try { return JSON.parse(localStorage.getItem("bl5_cityCharges") || JSON.stringify(defaultCities)); } catch { return defaultCities; }
  });
  const [newCity, setNewCity] = useState(""); const [newCharge, setNewCharge] = useState("");

  const save = (updated) => {
    setCities(updated);
    localStorage.setItem("bl5_cityCharges", JSON.stringify(updated));
    if (window.__FB) { const { doc, setDoc, db } = window.__FB; setDoc(doc(db,"meta","cityCharges"), { list: updated }).catch(()=>{}); }
  };
  const update = (idx, field, val) => {
    const updated = cities.map((c,i) => i===idx ? { ...c, [field]: field==="charge"?+val:val } : c);
    save(updated);
  };
  const remove = (idx) => save(cities.filter((_,i) => i !== idx));
  const addCity = () => {
    if (!newCity.trim() || !newCharge) return add("City name and charge are required","err");
    if (cities.find(c => c.city.toLowerCase() === newCity.trim().toLowerCase())) return add("This city already exists","err");
    save([...cities, { city: newCity.trim(), charge: +newCharge }]);
    setNewCity(""); setNewCharge("");
    add("City added");
  };

  return (
    <Card style={{ padding: 22, marginBottom: 16 }}>
      <div style={{ fontWeight: 800, fontSize: 14, color: D.dark, marginBottom: 4 }}>City-wise Delivery Charges</div>
      <p style={{ fontSize: 12, color: D.muted, margin: "0 0 14px", lineHeight: 1.6 }}>
        Set a separate delivery charge for each city. The charge for the city selected at checkout will be added.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
        {cities.map((c, idx) => (
          <div key={idx} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input value={c.city} onChange={e => update(idx,"city",e.target.value)}
              style={{ flex: 2, padding:"8px 11px", border:`1.5px solid ${D.border}`, borderRadius:8, fontSize:13, outline:"none", fontFamily:"inherit", background:D.white }} />
            <input type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" value={c.charge} onChange={e => update(idx,"charge",e.target.value.replace(/\D/g,""))}
              style={{ flex: 1, padding:"8px 11px", border:`1.5px solid ${D.border}`, borderRadius:8, fontSize:13, outline:"none", fontFamily:"inherit", background:D.white }} />
            <span style={{ fontSize:11, color:D.muted, fontWeight:700, flexShrink:0 }}>PKR</span>
            <button onClick={()=>remove(idx)} style={{ padding:"6px 10px", background:"#fee2e2", border:"1px solid #fca5a5", color:"#dc2626", borderRadius:7, cursor:"pointer", display:"flex", alignItems:"center", flexShrink:0, fontFamily:"inherit" }}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:8, marginBottom:10 }}>
        <input value={newCity} onChange={e=>setNewCity(e.target.value)} placeholder="New city..." style={{ flex:2, padding:"9px 12px", border:`1.5px solid ${D.border}`, borderRadius:8, fontSize:13, outline:"none", fontFamily:"inherit", background:D.white }} />
        <input type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" value={newCharge} onChange={e=>setNewCharge(e.target.value.replace(/\D/g,""))} placeholder="PKR" style={{ flex:1, padding:"9px 12px", border:`1.5px solid ${D.border}`, borderRadius:8, fontSize:13, outline:"none", fontFamily:"inherit", background:D.white }} />
        <button onClick={addCity} style={{ padding:"9px 14px", background:D.rose, color:"#fff", border:"none", borderRadius:8, fontWeight:800, fontSize:13, cursor:"pointer", flexShrink:0, fontFamily:"inherit" }}>+</button>
      </div>
      <button onClick={()=>{ save(cities); add("Delivery charges saved"); }}
        style={{ width:"100%", padding:"10px", background:"linear-gradient(135deg,#111111,#000000)", color:"#fff", border:"none", borderRadius:9, fontWeight:800, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>
        Save Charges
      </button>
    </Card>
  );
}

function ASet() {
  const D = useD();
  const { list, add } = useToast();
  const [loading, sL] = useState(false);
  const [shareUrl, sShareUrl] = useState(() => localStorage.getItem("bl5_shareUrl") || "");
  const [shareEdit, sShareEdit] = useState(false);
  const [shareInput, sShareInput] = useState("");

  const [uF, sUF] = useState({ newUsername: "", curPwForUser: "" });
  const [uLoading, sUL] = useState(false);

  const changeUsername = () => {
    if (!uF.newUsername.trim()) return add("Please enter a new username", "err");
    if (uF.newUsername.trim().length < 3) return add("At least 3 characters", "err");
    if (!uF.curPwForUser) return add("Please confirm your password", "err");
    const a = (() => { try { return JSON.parse(localStorage.getItem("bl5_admin") || "null") || {}; } catch { return {}; } })();
    if (uF.curPwForUser !== a.password) return add("Incorrect password", "err");
    sUL(true);
    setTimeout(() => {
      const updated = { ...a, username: uF.newUsername.trim() };
      localStorage.setItem("bl5_admin", JSON.stringify(updated));
      // Firebase mein bhi sync karo
      if (window.__FB) {
        const { doc, setDoc, db } = window.__FB;
        setDoc(doc(db, "meta", "admin"), updated).catch(() => {});
      }
      add("Admin username updated!");
      sUF({ newUsername: "", curPwForUser: "" });
      sUL(false);
    }, 400);
  };
  const saveShare = () => {
    if (!shareInput.trim()) return add("Please enter a valid URL", "err");
    localStorage.setItem("bl5_shareUrl", shareInput.trim());
    sShareUrl(shareInput.trim()); sShareEdit(false); add("Share link saved");
  };
  const copyLink = () => { if (!shareUrl) return; navigator.clipboard.writeText(shareUrl).then(() => add("Link copied!")).catch(() => add("Could not copy", "err")); };

  return (
    <div style={{ maxWidth: 480 }}>
      <Toasts list={list} />
      <SectionHeader title="Settings" />
      {/* Share Link */}
      <Card style={{ padding: 22, marginBottom: 16 }}>
        <div style={{ fontWeight: 800, fontSize: 14, color: D.dark, marginBottom: 6 }}>Website Share Link</div>
        <p style={{ fontSize: 12, color: D.muted, margin: "0 0 14px", lineHeight: 1.6 }}>After deploying on Netlify, paste your website URL here.</p>
        {!shareEdit ? (
          <div>
            {shareUrl ? (
              <div style={{ background: D.roseL, border: `1px solid ${D.roseB}`, borderRadius: 9, padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
                <span style={{ fontSize: 12, color: D.roseD, fontWeight: 700, wordBreak: "break-all", flex: 1 }}>{shareUrl}</span>
                <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                  <Btn c="Copy" v="rose" sz="sm" onClick={copyLink} />
                  <a href={shareUrl} target="_blank" rel="noreferrer" style={{ padding: "6px 12px", background: D.white, border: `1.5px solid ${D.border}`, borderRadius: 8, fontWeight: 700, fontSize: 12, color: D.text, textDecoration: "none" }}>Open</a>
                </div>
              </div>
            ) : (
              <div style={{ background: D.bgAlt, border: `1px dashed ${D.border}`, borderRadius: 9, padding: "16px", textAlign: "center", marginBottom: 12 }}>
                <p style={{ color: D.muted, fontSize: 12, margin: 0 }}>No link set yet. Paste your Netlify link.</p>
              </div>
            )}
            <Btn c={shareUrl ? "Change Link" : "Add Website Link"} v="white" sz="sm" onClick={() => { sShareInput(shareUrl); sShareEdit(true); }} />
          </div>
        ) : (
          <div>
            <Inp label="Netlify Website URL" value={shareInput} onChange={e => sShareInput(e.target.value)} placeholder="https://buyline.netlify.app" />
            <div style={{ display: "flex", gap: 8 }}>
              <Btn c="Cancel" v="white" sz="sm" style={{ flex: 1 }} onClick={() => sShareEdit(false)} />
              <Btn c="Save" v="rose" sz="sm" style={{ flex: 2 }} onClick={saveShare} />
            </div>
          </div>
        )}
      </Card>
      {/* Admin Username Change */}
      <Card style={{ padding: 22, marginBottom: 16 }}>
        <div style={{ fontWeight: 800, fontSize: 14, color: D.dark, marginBottom: 6 }}>Change Admin Username</div>
        <p style={{ fontSize: 12, color: D.muted, margin: "0 0 14px", lineHeight: 1.6 }}>
          Change the name shown on the login screen here.
        </p>
        <Inp label="New Admin Username" value={uF.newUsername} onChange={e => sUF(x => ({ ...x, newUsername: e.target.value }))} placeholder="e.g. Abdullah, MyStore Admin" />
        <Inp label="Confirm Password" type="password" value={uF.curPwForUser} onChange={e => sUF(x => ({ ...x, curPwForUser: e.target.value }))} placeholder="Your current password" />
        <Btn c={uLoading ? "..." : "Update Username"} v="rose" full onClick={changeUsername} disabled={uLoading} />
      </Card>

      {/* ── Password Change Card ── */}
      <PasswordChangeCard add={add} />

      <DataBackupRestore />

      {/* ── City-wise Delivery Charges ── */}
      <CityDeliverySettings add={add} D={D} />

      {/* Store Info — Editable */}
      <Card style={{ padding: 22 }}>
        <div style={{ fontWeight: 800, fontSize: 14, color: D.dark, marginBottom: 14 }}>Edit Store Information</div>
        <StoreInfoEditor />
      </Card>
    </div>
  );
}

// ── Footer ────────────────────────────────────────────────────
// Nike-style footer: black background, spaced uppercase headings, +/− accordion
// on mobile (always-open columns on tablet/desktop), policy links row,
// "Powered by" line and copyright line.
function FooterPolicyContent({ kind, si }) {
  const wa = `https://wa.me/${si.whatsapp}`;
  const P = ({ children }) => <p style={{ fontSize: 13, lineHeight: 1.8, color: "#404040", margin: "0 0 10px" }}>{children}</p>;
  const H = ({ children }) => <div style={{ fontSize: 13, fontWeight: 800, color: "#111111", margin: "16px 0 6px", textTransform: "uppercase", letterSpacing: 1 }}>{children}</div>;
  const delivery = (si.deliveryType || "free") === "free"
    ? "Delivery is free on all orders."
    : si.deliveryType === "charges"
      ? `Delivery charges are PKR ${(si.deliveryCharge || 0).toLocaleString()} per order.`
      : `Delivery is free on orders above PKR ${(si.freeDeliveryThreshold || 5000).toLocaleString()}; below that, PKR ${(si.deliveryCharge || 0).toLocaleString()} is charged.`;
  if (kind === "tc") return (
    <div>
      <P>By shopping with {si.name}, you agree to these terms.</P>
      <H>Orders</H>
      <P>After you place an order, our team will confirm it with you on WhatsApp or by phone. Orders are processed only after confirmation.</P>
      <H>Prices & Payment</H>
      <P>All prices on the website are in PKR (Pakistani Rupees). Accepted payment methods: {si.payments}.</P>
      <H>Delivery</H>
      <P>{delivery} Delivery time may vary by city.</P>
      <H>Products</H>
      <P>We try to keep product photos and descriptions accurate. Colors may look slightly different depending on your screen.</P>
      <H>Changes</H>
      <P>{si.name} may update these terms at any time.</P>
    </div>
  );
  if (kind === "privacy") return (
    <div>
      <P>Your privacy matters to us. This policy explains what information we collect and how we use it.</P>
      <H>What We Collect</H>
      <P>For orders: your name, phone number, city and delivery address. For the newsletter: your email address.</P>
      <H>How We Use It</H>
      <P>This information is used only to process orders, deliver them, share order status and (if you subscribed) send offers.</P>
      <H>Sharing</H>
      <P>We never sell your information to third parties. It is only shared with the courier service when required for delivery.</P>
      <H>Contact</H>
      <P>To have your information removed or corrected, message us on <a href={wa} target="_blank" rel="noreferrer" style={{ color: "#111111", fontWeight: 700 }}>WhatsApp</a>{si.email ? ` or email us at ${si.email}` : ""}.</P>
    </div>
  );
  return (
    <div>
      <P>If there is any problem with your product, you can make a claim.</P>
      <H>When You Can Claim</H>
      <P>If your product is defective, broken, wrong or different from your order, make a claim within 48 hours of delivery.</P>
      <H>How to Claim</H>
      <P>Send your order number and a clear photo or video of the product to us on <a href={wa} target="_blank" rel="noreferrer" style={{ color: "#111111", fontWeight: 700 }}>WhatsApp ({si.phone})</a>.</P>
      <H>Conditions</H>
      <P>The product must be unused and in its original packaging. A replacement or refund is issued after verification.</P>
    </div>
  );
}

function Footer({ go }) {
  const D = useD();
  const bp = useBreakpoint();
  const { storeInfo, addNewsletterEmail, active } = useApp();
  const si = storeInfo || getStoreInfo();
  const isMobile = bp === "mobile";
  const [nlEmail, setNlEmail] = useState("");
  const [nlDone, setNlDone] = useState(false);
  const [nlErr, setNlErr] = useState("");
  const [openSec, setOpenSec] = useState(null);
  const [policy, setPolicy] = useState(null);

  const handleNewsletter = () => {
    const result = addNewsletterEmail(nlEmail);
    if (result === "ok") { setNlDone(true); setNlErr(""); }
    else if (result === "exists") { setNlErr("This email is already registered!"); }
    else { setNlErr("Please enter a valid email address"); }
  };

  const cats = [...new Set((active || []).map(p => p.category).filter(Boolean))].sort();
  const goCategory = (c) => {
    go("home");
    setTimeout(() => window.dispatchEvent(new CustomEvent("blSelectCategory", { detail: c })), 80);
  };

  const linkStyle = { display: "block", background: "none", border: "none", color: "#cfcfd1", cursor: "pointer", padding: "7px 0", fontSize: 14, textAlign: "left", fontFamily: "inherit", textDecoration: "none", lineHeight: 1.5 };
  const textStyle = { fontSize: 14, color: "#cfcfd1", padding: "5px 0", lineHeight: 1.6 };

  const deliveryLine = (si.deliveryType || "free") === "free"
    ? "Free delivery on all orders"
    : si.deliveryType === "charges"
      ? `Delivery: PKR ${(si.deliveryCharge || 0).toLocaleString()} per order`
      : `Free delivery above PKR ${(si.freeDeliveryThreshold || 5000).toLocaleString()}`;

  const sections = [
    { k: "touch", title: "Get in Touch", body: (
      <>
        <a href={`https://wa.me/${si.whatsapp}`} target="_blank" rel="noreferrer" style={linkStyle}>WhatsApp: {si.phone}</a>
        <a href={`tel:${si.phone}`} style={linkStyle}>Call: {si.phone}</a>
        {si.email && <a href={`mailto:${si.email}`} style={linkStyle}>{si.email}</a>}
        {si.address && <div style={textStyle}>{si.address}</div>}
        {si.facebook && <a href={si.facebook.startsWith("http") ? si.facebook : `https://facebook.com/${si.facebook}`} target="_blank" rel="noreferrer" style={linkStyle}>Facebook</a>}
        {si.instagram && <a href={si.instagram.startsWith("http") ? si.instagram : `https://www.instagram.com/${si.instagram}`} target="_blank" rel="noreferrer" style={linkStyle}>Instagram</a>}
      </>
    ) },
    { k: "info", title: "Information", body: (
      <>
        <div style={textStyle}>{si.tagline}</div>
        <div style={{ ...textStyle, marginTop: 6 }}><span style={{ color: "#8a8a8d" }}>Payments:</span> {si.payments}</div>
        <div style={textStyle}>{deliveryLine}</div>
        {si.owner && <div style={textStyle}><span style={{ color: "#8a8a8d" }}>Owner:</span> {si.owner}</div>}
      </>
    ) },
    { k: "quick", title: "Quick Links", body: (
      <>
        {[["home", "Shop"], ["track", "Track Order"], ["favorites", "Favorites"]].map(([k, l]) => (
          <button key={k} onClick={() => go(k)} style={linkStyle}>{l}</button>
        ))}
      </>
    ) },
    { k: "div", title: "Divisions", body: cats.length === 0
      ? <div style={textStyle}>Coming soon</div>
      : <>{cats.map(c => <button key={c} onClick={() => goCategory(c)} style={linkStyle}>{c}</button>)}</> },
    { k: "news", title: "Newsletter Signup", body: (
      <div>
        <div style={{ ...textStyle, marginBottom: 8 }}>Get the latest deals and new arrivals in your inbox first.</div>
        {nlDone ? (
          <div style={{ fontSize: 14, color: "#22c55e", fontWeight: 700 }}>Thank you! You are now subscribed.</div>
        ) : (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input value={nlEmail} onChange={e => { setNlEmail(e.target.value); setNlErr(""); }} onKeyDown={e => e.key === "Enter" && handleNewsletter()} placeholder="yourname@email.com" type="email"
              style={{ flex: 1, minWidth: 160, padding: "12px 14px", border: `1.5px solid ${nlErr ? "#ef4444" : "#3a3a3c"}`, borderRadius: 0, fontSize: 14, outline: "none", fontFamily: "inherit", background: "#111111", color: "#ffffff" }} />
            <button onClick={handleNewsletter} style={{ padding: "12px 22px", background: "#ffffff", color: "#111111", border: "none", borderRadius: 0, fontWeight: 800, fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer", fontFamily: "inherit" }}>
              Subscribe
            </button>
          </div>
        )}
        {nlErr && <div style={{ fontSize: 12, color: "#ef4444", marginTop: 6, fontWeight: 700 }}>{nlErr}</div>}
      </div>
    ) },
  ];

  const headingStyle = { color: "#ffffff", fontWeight: 700, fontSize: 15, textTransform: "uppercase", letterSpacing: 3 };

  return (
    <>
      <AdBanner position="footer-above" />
      <AdBanner position="floating-bottom" />
    <footer style={{ background: "#000000", color: "#ffffff", padding: isMobile ? "28px 20px 96px" : "56px 32px 40px" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        {isMobile ? (
          <div>
            {sections.map(s => {
              const isOpen = openSec === s.k;
              return (
                <div key={s.k}>
                  <button onClick={() => setOpenSec(isOpen ? null : s.k)} aria-expanded={isOpen}
                    style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", border: "none", padding: "26px 0", cursor: "pointer", fontFamily: "inherit", ...headingStyle, color: "#ffffff" }}>
                    <span>{s.title}</span>
                    <span style={{ fontSize: 28, fontWeight: 300, lineHeight: 1 }}>{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && <div style={{ paddingBottom: 18 }}>{s.body}</div>}
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 40 }}>
            {sections.map(s => (
              <div key={s.k}>
                <div style={{ ...headingStyle, marginBottom: 14 }}>{s.title}</div>
                {s.body}
              </div>
            ))}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: isMobile ? 36 : 56, fontSize: 15, color: "#ffffff" }}>
          <div style={{ marginBottom: 18 }}>
            <button onClick={() => setPolicy("tc")} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", fontSize: "inherit", fontFamily: "inherit", padding: "4px 6px" }}>T&amp;C</button>
            <span style={{ color: "#8a8a8d" }}>|</span>
            <button onClick={() => setPolicy("privacy")} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", fontSize: "inherit", fontFamily: "inherit", padding: "4px 6px" }}>Privacy Policy</button>
            <span style={{ color: "#8a8a8d" }}>|</span>
            <button onClick={() => setPolicy("claim")} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", fontSize: "inherit", fontFamily: "inherit", padding: "4px 6px" }}>Claim Policy</button>
          </div>
          {si.developer && <div style={{ marginBottom: 14 }}>Powered by <span style={{ fontWeight: 700 }}>{si.developer}</span></div>}
          <div style={{ lineHeight: 1.7 }}>
            Copyright © {new Date().getFullYear()} {si.name}{si.owner ? ` - ${si.owner}` : ""}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
    <Modal open={!!policy} close={() => setPolicy(null)} title={policy === "tc" ? "Terms & Conditions" : policy === "privacy" ? "Privacy Policy" : "Claim Policy"} mw={560}>
      {policy && <FooterPolicyContent kind={policy} si={si} />}
    </Modal>
    </>
  );
}

// ── PWA Setup — manifest inject + install prompt ─────────────
function PWASetup() {
  const D = useD();
  useEffect(() => {
    // Manifest is a real static file (./manifest.json, linked in index.html) —
    // NOT injected here as a blob: URL. Blob-URL manifests are unreliable for
    // home-screen icon fetching across browsers (some resolve the icons' relative
    // paths against the wrong origin, some skip the whole manifest if it isn't
    // present at initial page load), which is why the app icon could fail to show
    // up when installing the PWA. If a manifest link already exists (it will,
    // from index.html), leave its href alone — only fall back to injecting one
    // dynamically if index.html is somehow missing it entirely.
    let link = document.querySelector('link[rel="manifest"]');
    if (!link) {
      const manifest = {
        name: "Buyline — Premium Online Store",
        short_name: "Buyline",
        description: "Pakistan's #1 Premium Online Shopping Store",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#111111",
        orientation: "portrait",
        icons: [
          { src: "/buyline-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
          { src: "/buyline-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }
        ],
        shortcuts: [
          { name: "Shop Now", short_name: "Shop", description: "Browse all products", url: "/", icons: [{ src: "/buyline-icon-192.png", sizes: "192x192" }] },
          { name: "Track Order", short_name: "Track", description: "Track your order", url: "/#track", icons: [{ src: "/buyline-icon-192.png", sizes: "192x192" }] },
          { name: "WhatsApp Order", short_name: "WA Order", description: "Order on WhatsApp", url: "https://wa.me/923034491474", icons: [{ src: "/buyline-icon-192.png", sizes: "192x192" }] }
        ]
      };
      const blob = new Blob([JSON.stringify(manifest)], { type: "application/json" });
      link = document.createElement("link");
      link.rel = "manifest";
      link.href = URL.createObjectURL(blob);
      document.head.appendChild(link);
    }
    // Meta tags for iOS
    let metaApple = document.querySelector('meta[name="apple-mobile-web-app-capable"]');
    if (!metaApple) { metaApple = document.createElement("meta"); metaApple.name = "apple-mobile-web-app-capable"; document.head.appendChild(metaApple); }
    metaApple.content = "yes";
    let metaStatus = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (!metaStatus) { metaStatus = document.createElement("meta"); metaStatus.name = "apple-mobile-web-app-status-bar-style"; document.head.appendChild(metaStatus); }
    metaStatus.content = "black-translucent";
    let metaTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (!metaTitle) { metaTitle = document.createElement("meta"); metaTitle.name = "apple-mobile-web-app-title"; document.head.appendChild(metaTitle); }
    metaTitle.content = "Buyline";
    let metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!metaTheme) { metaTheme = document.createElement("meta"); metaTheme.name = "theme-color"; document.head.appendChild(metaTheme); }
    metaTheme.content = "#111111";
    // ── Viewport — ensures proper mobile fit on ALL screen sizes ──
    let metaViewport = document.querySelector('meta[name="viewport"]');
    if (!metaViewport) { metaViewport = document.createElement("meta"); metaViewport.name = "viewport"; document.head.appendChild(metaViewport); }
    metaViewport.content = "width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=5, viewport-fit=cover";
    let metaMO = document.querySelector('meta[name="MobileOptimized"]');
    if (!metaMO) { metaMO = document.createElement("meta"); metaMO.name = "MobileOptimized"; document.head.appendChild(metaMO); }
    metaMO.content = "width";
    let metaHH = document.querySelector('meta[name="HandheldFriendly"]');
    if (!metaHH) { metaHH = document.createElement("meta"); metaHH.name = "HandheldFriendly"; document.head.appendChild(metaHH); }
    metaHH.content = "true";
  }, []);
  return null;
}

// ── Security Setup — Feature 11: Basic XSS + Clickjacking Protection ──
function SecuritySetup() {
  useEffect(() => {
    // 1. X-Frame-Options equivalent via meta (prevents iframe embedding by outsiders)
    let metaFrame = document.querySelector('meta[http-equiv="X-Frame-Options"]');
    if (!metaFrame) { metaFrame = document.createElement("meta"); metaFrame.setAttribute("http-equiv", "X-Frame-Options"); document.head.appendChild(metaFrame); }
    metaFrame.content = "SAMEORIGIN";

    // 2. Referrer Policy — don't leak URL info to third-parties
    let metaRef = document.querySelector('meta[name="referrer"]');
    if (!metaRef) { metaRef = document.createElement("meta"); metaRef.name = "referrer"; document.head.appendChild(metaRef); }
    metaRef.content = "strict-origin-when-cross-origin";

    // 3. Prevent MIME sniffing
    let metaMime = document.querySelector('meta[http-equiv="X-Content-Type-Options"]');
    if (!metaMime) { metaMime = document.createElement("meta"); metaMime.setAttribute("http-equiv", "X-Content-Type-Options"); document.head.appendChild(metaMime); }
    metaMime.content = "nosniff";

    // 4. Disable right-click / devtools on production (optional — only on non-localhost)
    if (!window.location.hostname.includes("localhost") && !window.location.hostname.includes("127.0.0.1")) {
      // Disable text selection on product images
      document.addEventListener("contextmenu", e => {
        if (e.target.tagName === "IMG") e.preventDefault();
      });
    }

    // 5. Auto-close on repeated failed admin login attempts (rate-limiting simulation)
    let bl_fail = parseInt(sessionStorage.getItem("bl5_fail") || "0");
    window.__blSecFail = (count) => {
      sessionStorage.setItem("bl5_fail", (bl_fail + count).toString());
      if (bl_fail + count >= 5) {
        sessionStorage.setItem("bl5_locked", "1");
        setTimeout(() => sessionStorage.removeItem("bl5_locked"), 30 * 60 * 1000); // 30 min lockout
      }
    };
    window.__blSecLocked = () => sessionStorage.getItem("bl5_locked") === "1";
  }, []);
  return null;
}

// ── Ads & Analytics Setup — Google AdSense + GA4 ────────────────
// UPDATED (1 Jul 2026) — Publisher ID: ca-pub-9543105367692689 · Measurement ID: G-37HDL3XCM2
// Yeh scripts ab yahin JSX mein khud-ba-khud <head> mein inject ho jaati hain — index.html mein
// kuch bhi manually paste karne ki zaroorat nahi.
function AdsAnalyticsSetup() {
  useEffect(() => {
    // Google AdSense
    if (!document.querySelector('script[src*="adsbygoogle.js"]')) {
      const ads = document.createElement("script");
      ads.async = true;
      ads.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9543105367692689";
      ads.crossOrigin = "anonymous";
      document.head.appendChild(ads);
    }
    // Google Analytics 4 (gtag.js)
    if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      const gtagScript = document.createElement("script");
      gtagScript.async = true;
      gtagScript.src = "https://www.googletagmanager.com/gtag/js?id=G-37HDL3XCM2";
      document.head.appendChild(gtagScript);
      window.dataLayer = window.dataLayer || [];
      function gtag() { window.dataLayer.push(arguments); }
      window.gtag = gtag;
      gtag("js", new Date());
      gtag("config", "G-37HDL3XCM2");
    }
  }, []);
  return null;
}

function InstallBanner() {
  const D = useD();
  const [prompt, setPrompt] = useState(null);
  const [show, setShow] = useState(false);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    const handler = e => { e.preventDefault(); setPrompt(e); setTimeout(() => setShow(true), 3000); };
    window.addEventListener("beforeinstallprompt", handler);
    window.addEventListener("appinstalled", () => { setInstalled(true); setShow(false); });
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);
  if (!show || installed) return null;
  return (
    <div style={{ position:"fixed", bottom:80, left:16, right:16, zIndex:9990, background:D.white, borderRadius:16, boxShadow:"0 8px 40px rgba(0,0,0,.18)", border:`1.5px solid ${D.roseB}`, padding:"16px 18px", display:"flex", alignItems:"center", gap:14 }}>
      <div style={{ width:46, height:46, borderRadius:12, background:D.goldShine, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontWeight:800, fontSize:14, color:D.dark }}>Install Buyline</div>
        <div style={{ fontSize:12, color:D.muted, marginTop:2 }}>Add to your home screen for faster ordering</div>
      </div>
      <div style={{ display:"flex", gap:8, flexShrink:0 }}>
        <button onClick={() => setShow(false)} style={{ padding:"7px 12px", background:D.bgAlt, border:`1px solid ${D.border}`, borderRadius:8, cursor:"pointer", fontWeight:700, fontSize:12, color:D.muted, fontFamily:"inherit" }}>Later</button>
        <button onClick={async () => { if (prompt) { prompt.prompt(); const r = await prompt.userChoice; if (r.outcome === "accepted") setInstalled(true); } setShow(false); }} style={{ padding:"7px 14px", background:D.goldShine, border:"none", borderRadius:8, cursor:"pointer", fontWeight:800, fontSize:12, color:"#fff", fontFamily:"inherit" }}>Install</button>
      </div>
      <button onClick={() => setShow(false)} style={{ position:"absolute", top:8, right:10, background:"none", border:"none", cursor:"pointer", color:D.subtle, fontSize:18, fontWeight:700, lineHeight:1, padding:4 }}>×</button>
    </div>
  );
}

// ── Floating WhatsApp Button ──────────────────────────────────
function FloatingWA() {
  const D = useD();
  const { storeInfo } = useApp();
  const bp = useBreakpoint();
  const [hov, sH] = useState(false);
  const isMobile = bp === "mobile";
  const waLink = `https://wa.me/${(storeInfo || getStoreInfo()).whatsapp}`;
  return (
    <a href={waLink} target="_blank" rel="noreferrer"
      onMouseEnter={() => !isMobile && sH(true)} onMouseLeave={() => !isMobile && sH(false)}
      style={{ position: "fixed", bottom: isMobile ? 16 : 24, right: isMobile ? 16 : 24, zIndex: 9998, display: "flex", alignItems: "center", gap: 10, background: "#25d366", color: "#fff", padding: hov ? "12px 18px 12px 14px" : isMobile ? "13px" : "14px", borderRadius: 50, textDecoration: "none", boxShadow: "0 4px 20px rgba(37,211,102,.4)", transition: "all .3s", fontWeight: 800, fontSize: 14, WebkitTapHighlightColor: "transparent" }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.524 3.655 1.435 5.168L2 22l4.975-1.304A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.522 2 12 2h-.001z"/></svg>
      {hov && !isMobile && <span style={{ whiteSpace: "nowrap", overflow: "hidden", maxWidth: 120, fontSize: 13 }}>Order on WhatsApp</span>}
    </a>
  );
}

// ── Mobile Bottom Navigation (Customer) ──────────────────────
function MobileBottomNav({ page, go }) {
  const D = useD();
  const { cartCount, storeInfo } = useApp();
  const bp = useBreakpoint();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const si = storeInfo || getStoreInfo();
  if (bp !== "mobile") return null;
  if (page === "admin" || page === "admin-login") return null;

  const shareStore = () => {
    const url = (() => { const s = localStorage.getItem("bl5_shareUrl"); return s && s.startsWith("http") ? s : window.location.href; })();
    const text = `${si.name || "Buyline"} — Pakistan's best online store!\n\n${si.tagline || ""}\n\n${url}`;
    if (navigator.share) { navigator.share({ title: si.name, text, url }).catch(() => {}); }
    else { navigator.clipboard?.writeText(text).then(() => alert("Link copied!")).catch(() => {}); }
    setDrawerOpen(false);
  };

  return (
    <>
      {/* Hamburger drawer backdrop */}
      {drawerOpen && (
        <>
          <div onClick={() => setDrawerOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", zIndex: 1500, backdropFilter: "blur(4px)" }} />
          <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: D.white, zIndex: 1600, borderRadius: "20px 20px 0 0", padding: "0 0 32px", boxShadow: "0 -8px 40px rgba(0,0,0,.2)", animation: "slideUpDrawer .22s ease" }}>
            <style>{`@keyframes slideUpDrawer { from { transform: translateY(100%) } to { transform: translateY(0) } }`}</style>
            <div style={{ width: 40, height: 4, background: D.border, borderRadius: 2, margin: "14px auto 8px" }} />
            <div style={{ padding: "12px 20px 0" }}>
              <div style={{ fontWeight: 900, fontSize: 14, color: D.dark, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg> Menu
              </div>
              {[
                { icon: "", label: "Home / Shop", action: () => { go("home"); setDrawerOpen(false); } },
                { icon: "", label: "Track Order", action: () => { go("track"); setDrawerOpen(false); } },
                { icon: "", label: `Favorites${wishlist.length > 0 ? ` (${wishlist.length})` : ""}`, action: () => { go("favorites"); setDrawerOpen(false); } },
                
                { icon: "", label: "Share Store", action: shareStore },
                { icon: "", label: "Contact on WhatsApp", action: () => { window.open(`https://wa.me/${si.whatsapp || "923034491474"}`, "_blank"); setDrawerOpen(false); } },
              ].map(({ icon, label, action }) => (
                <button key={label} onClick={action} style={{ display: "flex", width: "100%", alignItems: "center", gap: 14, padding: "14px 4px", background: "none", border: "none", borderBottom: `1px solid ${D.border}`, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 14, color: D.dark, textAlign: "left" }}>
                  <span style={{ fontSize: 20, width: 28, textAlign: "center", flexShrink: 0 }}>{icon}</span>
                  {label}
                </button>
              ))}
              <button onClick={() => setDrawerOpen(false)} style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "center", padding: "14px", background: D.bgAlt, border: "none", borderRadius: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: 800, fontSize: 14, color: D.muted, marginTop: 12 }}>
                Cancel
              </button>
            </div>
          </div>
        </>
      )}

      {/* Bottom bar — Menu | Search | Home | Favorites | Cart */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: D.white, borderTop: `1px solid ${D.border}`, display: "flex", zIndex: 1000, boxShadow: "0 -2px 16px rgba(0,0,0,.08)", height: 62 }}>
        {/* Hamburger / Menu */}
        <button onClick={() => setDrawerOpen(true)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, background: "none", border: "none", cursor: "pointer", WebkitTapHighlightColor: "transparent" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ display: "block", width: 20, height: 2, background: D.muted, borderRadius: 2 }} />
            <span style={{ display: "block", width: 20, height: 2, background: D.muted, borderRadius: 2 }} />
            <span style={{ display: "block", width: 20, height: 2, background: D.muted, borderRadius: 2 }} />
          </div>
          <span style={{ fontSize: 9, fontWeight: 700, color: D.muted }}>Menu</span>
        </button>

        {/* Search Button — Mobile Bottom Nav */}
        <SearchBtnNav />

        {/* Home */}
        <button onClick={() => go("home")} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, background: "none", border: "none", cursor: "pointer", WebkitTapHighlightColor: "transparent" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2.2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span style={{ fontSize: 9, fontWeight: 700, color: D.muted }}>Home</span>
        </button>

        {/* Favorites / Wishlist */}
        <FavBtnNav onOpen={() => go("favorites")} />

        {/* Cart with badge */}
        <CartBtnNav />
      </div>
      {/* Space so content doesn't hide behind bottom bar */}
      <div style={{ height: 62 }} />
    </>
  );
}

function SearchBtnNav() {
  const D = useD();
  const { active } = useApp();
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, background: "none", border: "none", cursor: "pointer", WebkitTapHighlightColor: "transparent" }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={D.muted} strokeWidth="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <span style={{ fontSize: 9, fontWeight: 700, color: D.muted }}>Search</span>
      </button>
      {open && (
        <SearchOverlay
          allProducts={active || []}
          onClose={() => setOpen(false)}
          onSearch={(term) => {
            setOpen(false);
            window.dispatchEvent(new CustomEvent("bl-nav-search", { detail: { q: term } }));
          }}
        />
      )}
    </>
  );
}

function FavBtnNav({ onOpen }) {
  const D = useD();
  const { wishlist } = useApp();
  return (
    <button onClick={onOpen} style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, background: "none", border: "none", cursor: "pointer", WebkitTapHighlightColor: "transparent" }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill={wishlist.length > 0 ? D.rose : "none"} stroke={wishlist.length > 0 ? D.rose : D.muted} strokeWidth="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      {wishlist.length > 0 && <span style={{ position: "absolute", top: 8, right: "calc(50% - 16px)", background: D.rose, color: "#fff", borderRadius: "50%", minWidth: 15, height: 15, fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>{wishlist.length}</span>}
      <span style={{ fontSize: 9, fontWeight: 700, color: wishlist.length > 0 ? D.rose : D.muted }}>Favorites</span>
    </button>
  );
}

function CartBtnNav() {
  const D = useD();
  const { cartCount } = useApp();
  return (
    <button onClick={() => {
      // Trigger cart open via event
      window.dispatchEvent(new CustomEvent("bl-open-cart"));
    }} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, background: "none", border: "none", cursor: "pointer", WebkitTapHighlightColor: "transparent", position: "relative" }}>
      <div style={{ position: "relative" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={cartCount > 0 ? D.rose : D.muted} strokeWidth="2.2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        {cartCount > 0 && <span style={{ position: "absolute", top: -5, right: -6, background: D.rose, color: "#fff", fontSize: 9, fontWeight: 900, width: 15, height: 15, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount > 9 ? "9+" : cartCount}</span>}
      </div>
      <span style={{ fontSize: 9, fontWeight: 700, color: cartCount > 0 ? D.rose : D.muted }}>Cart</span>
    </button>
  );
}

// ── WhatsApp-style delete helpers ───────────────────────────
// "Delete for me": message sirf is device/browser par chhup jata hai (localStorage).
// "Delete for everyone": message ka content hata kar "This message was deleted" tombstone bachta hai.
// "Delete chat" (admin): poori conversation sab ke liye Firestore se hat jati hai.
const HIDDEN_MSGS_KEY = "bl5_hiddenMsgs";
const DELETED_PATCH = { deleted: true, text: "", image: null, video: null };
function getHiddenMsgs() { try { return new Set(JSON.parse(localStorage.getItem(HIDDEN_MSGS_KEY) || "[]")); } catch (e) { return new Set(); } }
function hideMsgsForMe(ids) {
  try {
    const set = getHiddenMsgs(); ids.forEach(i => set.add(i));
    localStorage.setItem(HIDDEN_MSGS_KEY, JSON.stringify([...set].slice(-5000)));
  } catch (e) {}
}
function isMsgHidden(id) { return getHiddenMsgs().has(id); }
async function fbDeleteForEveryone(col, msgId) {
  if (!window.__FB) return false;
  try {
    const { doc, getDoc, setDoc, db } = window.__FB;
    const snap = await getDoc(doc(db, col, msgId));
    if (!snap.exists()) return false;
    await setDoc(doc(db, col, msgId), { ...snap.data(), ...DELETED_PATCH, deletedAt: new Date().toISOString() });
    return true;
  } catch (e) { console.warn("fbDeleteForEveryone:", e); return false; }
}
async function fbDeleteConversation(col, ids) {
  if (!window.__FB) return false;
  try {
    const { doc, deleteDoc, db } = window.__FB;
    await Promise.all(ids.map(id => deleteDoc(doc(db, col, id))));
    return true;
  } catch (e) { console.warn("fbDeleteConversation:", e); return false; }
}
function DeletedMsgText() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontStyle: "italic", opacity: 0.7 }}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="4.9" y1="4.9" x2="19.1" y2="19.1"/></svg>
      This message was deleted
    </span>
  );
}
function ChatTrashBtn({ onClick, label, dark }) {
  return (
    <button onClick={onClick} title={label} aria-label={label}
      style={{ width: 34, height: 34, borderRadius: "50%", background: dark ? "rgba(255,255,255,.2)" : "#e4e6eb", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={dark ? "#fff" : "#050505"} strokeWidth="2.2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
    </button>
  );
}

async function fbEditMessage(msgId, newText) {
  if (!window.__FB) return false;
  try {
    const { doc, getDoc, setDoc, db } = window.__FB;
    const snap = await getDoc(doc(db, "messages", msgId));
    if (!snap.exists()) return false;
    await setDoc(doc(db, "messages", msgId), { ...snap.data(), text: newText, edited: true, editedAt: new Date().toISOString() });
    return true;
  } catch(e) { console.warn("fbEditMessage:", e); return false; }
}

async function fbDeleteMessage(msgId) {
  if (!window.__FB) return false;
  try {
    const { doc, deleteDoc, db } = window.__FB;
    await deleteDoc(doc(db, "messages", msgId));
    return true;
  } catch(e) { console.warn("fbDeleteMessage:", e); return false; }
}

// ── General Chat Firebase Functions ────────────────────────

// ── General Chat (Facebook Messenger Style) ───────────────────
// Firestore collection: "general_messages"
// conversationId = "general_{sessionId}"
async function fbSendGeneralMsg(msgData) {
  if (!window.__FB) return false;
  try {
    const { doc, setDoc, db } = window.__FB;
    await setDoc(doc(db, "general_messages", msgData._id), msgData);
    return true;
  } catch(e) { console.warn("fbSendGeneralMsg:", e); return false; }
}

async function fbEditGeneralMsg(msgId, newText) {
  if (!window.__FB) return false;
  try {
    const { doc, getDoc, setDoc, db } = window.__FB;
    const snap = await getDoc(doc(db, "general_messages", msgId));
    if (!snap.exists()) return false;
    await setDoc(doc(db, "general_messages", msgId), { ...snap.data(), text: newText, edited: true, editedAt: new Date().toISOString() });
    return true;
  } catch(e) { console.warn("fbEditGeneralMsg:", e); return false; }
}

async function fbDeleteGeneralMsg(msgId) {
  if (!window.__FB) return false;
  try {
    const { doc, deleteDoc, db } = window.__FB;
    await deleteDoc(doc(db, "general_messages", msgId));
    return true;
  } catch(e) { console.warn("fbDeleteGeneralMsg:", e); return false; }
}

// Session-recovery: agar browser storage clear ho jaye (bl5_sid reset), naya random
// conversationId banne se purani chat "gum" ho jati thi. Ye function customer ke save kiye
// naam se Firestore mein unka sabse haalia general_messages conversation dhoondta hai,
// taake purani chat history wapas mil sake instead of hamesha naya thread banane ke.
async function fbFindGeneralConversationByName(userName) {
  if (!window.__FB || !userName) return null;
  try {
    const { collection, query, where, orderBy, getDocs, db } = window.__FB;
    const q = query(
      collection(db, "general_messages"),
      where("userName", "==", userName),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    if (snap.empty) return null;
    // Sabse haalia message wale conversationId ko return karo
    let latest = null;
    snap.forEach(d => { if (!latest) latest = d.data(); });
    return latest && latest.conversationId ? latest.conversationId : null;
  } catch(e) { console.warn("fbFindGeneralConversationByName:", e); return null; }
}


async function fbGetGeneralMessages(conversationId, callback) {
  if (!window.__FB) return null;
  try {
    const { collection, query, orderBy, where, onSnapshot, db } = window.__FB;
    // FIX: sirf is conversation ke messages — server-side filter
    const q = query(
      collection(db, "general_messages"),
      where("conversationId", "==", conversationId),
      orderBy("createdAt", "asc")
    );
    return onSnapshot(q, snap => {
      const msgs = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
      callback(msgs);
    });
  } catch(e) { console.warn("fbGetGeneralMessages:", e); return null; }
}

async function fbGetAllGeneralConversations(callback) {
  if (!window.__FB) return null;
  try {
    const { collection, query, onSnapshot, db } = window.__FB;
    // FIX: orderBy hata diya — JS mein sort karenge, Firebase index error avoid
    const q = query(collection(db, "general_messages"));
    return onSnapshot(q, snap => {
      const all = snap.docs.map(d => ({ ...d.data(), _id: d.id }));
      const convMap = {};
      all.forEach(m => {
        if (!convMap[m.conversationId]) {
          convMap[m.conversationId] = { conversationId: m.conversationId, userName: "", userSession: m.userSession, messages: [], unreadAdmin: 0, lastAt: m.createdAt };
        }
        convMap[m.conversationId].messages.push(m);
        // FIX: userName sirf user ke messages se lo — admin messages se nahi
        if (m.senderType === "user" && m.userName && !convMap[m.conversationId].userName) {
          convMap[m.conversationId].userName = m.userName;
          convMap[m.conversationId].userSession = m.userSession;
        }
        if (m.senderType === "user" && !m.readByAdmin) convMap[m.conversationId].unreadAdmin++;
        if (m.createdAt > convMap[m.conversationId].lastAt) convMap[m.conversationId].lastAt = m.createdAt;
      });
      callback(Object.values(convMap).sort((a, b) => new Date(b.lastAt) - new Date(a.lastAt)));
    }, err => {
      console.warn("fbGetAllGeneralConversations error:", err);
      callback([]);
    });
  } catch(e) { console.warn("fbGetAllGeneralConversations:", e); return null; }
}

// ── Message Action Menu (long press / tap) ───────────────────
function MsgActionMenu({ onEdit, onDelete, onDeleteMe, onClose, isUser, hasText }) {
  const item = (color) => ({ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "13px 16px", background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, color, fontFamily: "inherit", textAlign: "left", borderBottom: "1px solid #f0f2f5" });
  // Menu normally bubble ke upar khulta hai; agar scroll area ke top par clip ho raha ho to neeche kholo
  const anchorRef = React.useRef(null);
  const [below, setBelow] = React.useState(false);
  React.useLayoutEffect(() => {
    const el = anchorRef.current; const parent = el && el.parentElement; if (!parent) return;
    let sc = parent.parentElement;
    while (sc && sc !== document.body) { const oy = getComputedStyle(sc).overflowY; if (oy === "auto" || oy === "scroll") break; sc = sc.parentElement; }
    const topLimit = sc && sc !== document.body ? sc.getBoundingClientRect().top : 0;
    if (parent.getBoundingClientRect().top - 160 < topLimit) setBelow(true);
  }, []);
  const trash = (c) => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>;
  return (
    <>
      <div ref={anchorRef} onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 99990 }} />
      <div style={{ position: "absolute", ...(below ? { top: "calc(100% + 6px)" } : { bottom: "calc(100% + 6px)" }), right: isUser ? 0 : "auto", left: isUser ? "auto" : 0, background: "#fff", borderRadius: 14, boxShadow: "0 4px 24px rgba(0,0,0,.18)", zIndex: 99991, minWidth: 190, overflow: "hidden", border: "1px solid #e4e6eb" }}>
        {hasText && onEdit && (
          <button onClick={onEdit} style={item("#050505")}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0084ff" strokeWidth="2.2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Edit
          </button>
        )}
        {onDeleteMe && (
          <button onClick={onDeleteMe} style={item("#050505")}>
            {trash("#707072")}
            Delete for me
          </button>
        )}
        {onDelete && (
          <button onClick={onDelete} style={{ ...item("#ef4444"), borderBottom: "none" }}>
            {trash("#ef4444")}
            Delete for everyone
          </button>
        )}
      </div>
    </>
  );
}

// ── General Chat Messenger-style Bubble ──────────────────────
function GChatBubble({ m, storeName, onEdit, onDelete, viewerType }) {
  const isUser = m.senderType === "user";
  const [zoom, setZoom] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [editing, setEditing] = React.useState(false);
  const [editText, setEditText] = React.useState(m.text || "");
  const [saving, setSaving] = React.useState(false);
  const pressTimer = React.useRef(null);
  const isOrderMsg = m.isOrder === true;
  const { confirm, ConfirmModal } = useConfirm();
  // user AUR admin dono — koi bhi message delete kar sakte hain (order message ke ilawa)
  // WhatsApp-style: 'Delete for me' har message par; 'Delete for everyone' sirf apni message par (admin kisi bhi par)
  const canDelete = !isOrderMsg && !m.deleted && !!onDelete && (m.senderType === viewerType || viewerType === "admin");
  const [hidden, setHidden] = React.useState(() => isMsgHidden(m._id));
  // Edit sirf apni (viewer ki) apni bheji hui message par
  const canEdit = !isOrderMsg && !m.deleted && !!onEdit && !!viewerType && m.senderType === viewerType;
  const canInteract = !isOrderMsg;

  const startPress = () => {
    if (!canInteract) return;
    pressTimer.current = setTimeout(() => setMenuOpen(true), 500);
  };
  const cancelPress = () => clearTimeout(pressTimer.current);

  const handleEdit = () => {
    setMenuOpen(false);
    setEditText(m.text || "");
    setEditing(true);
  };

  const handleDelete = async () => {
    setMenuOpen(false);
    if (!(await confirm("Delete this message for everyone?"))) return;
    if (onDelete) onDelete(m._id);
  };

  const handleDeleteMe = () => {
    setMenuOpen(false);
    hideMsgsForMe([m._id]);
    setHidden(true);
  };

  const saveEdit = async () => {
    if (!editText.trim() || saving) return;
    setSaving(true);
    if (onEdit) await onEdit(m._id, editText.trim());
    setSaving(false);
    setEditing(false);
  };

  if (hidden) return null;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: isUser ? "flex-end" : "flex-start", marginBottom: 2 }}>
      <ConfirmModal />
      {zoom && m.image && (
        <div onClick={() => setZoom(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.93)", zIndex: 99999, display: "flex", alignItems: "center", justifyContent: "center", cursor: "zoom-out" }}>
          <img src={m.image} alt="zoom" style={{ maxWidth: "96vw", maxHeight: "90vh", objectFit: "contain", borderRadius: 12 }} />
          <button onClick={() => setZoom(false)} style={{ position: "absolute", top: 18, right: 18, background: "rgba(255,255,255,.15)", border: "none", color: "#fff", width: 40, height: 40, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        </div>
      )}
      {!isUser && (
        <div style={{ fontSize: 10, color: "#8a8d91", fontWeight: 700, marginBottom: 3, marginLeft: 2 }}>{storeName}</div>
      )}
      <div style={{ position: "relative" }}>
        {menuOpen && canInteract && (
          <MsgActionMenu
            isUser={isUser}
            hasText={canEdit && !!m.text}
            onEdit={handleEdit}
            onDelete={canDelete ? handleDelete : null}
            onDeleteMe={handleDeleteMe}
            onClose={() => setMenuOpen(false)}
          />
        )}
        {editing ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 200, maxWidth: "75vw" }}>
            <textarea
              value={editText}
              onChange={e => setEditText(e.target.value)}
              autoFocus
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); saveEdit(); } if (e.key === "Escape") setEditing(false); }}
              style={{ padding: "10px 13px", borderRadius: 14, border: "2px solid #0084ff", fontSize: 14, fontFamily: "inherit", resize: "none", outline: "none", lineHeight: 1.4, background: "#fff", color: "#050505", minHeight: 44 }}
            />
            <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
              <button onClick={() => setEditing(false)} style={{ padding: "6px 14px", borderRadius: 20, border: "1px solid #e4e6eb", background: "#f0f2f5", color: "#050505", fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
              <button onClick={saveEdit} disabled={saving || !editText.trim()} style={{ padding: "6px 14px", borderRadius: 20, border: "none", background: "#0084ff", color: "#fff", fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "inherit", opacity: saving ? 0.7 : 1 }}>
                {saving ? "..." : "Save"}
              </button>
            </div>
          </div>
        ) : (
          <div
            onTouchStart={startPress} onTouchEnd={cancelPress} onTouchMove={cancelPress}
            onMouseDown={startPress} onMouseUp={cancelPress} onMouseLeave={cancelPress}
            onClick={() => { if (canInteract) setMenuOpen(o => !o); }}
            style={{
              maxWidth: "75vw",
              padding: m.image && !m.text ? "3px" : "10px 14px",
              borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
              background: isUser ? "linear-gradient(135deg,#0084ff,#0064d2)" : "#e4e6eb",
              color: isUser ? "#fff" : "#050505",
              fontSize: 14,
              lineHeight: 1.45,
              wordBreak: "break-word",
              overflow: "hidden",
              boxShadow: isUser ? "0 1px 4px rgba(0,132,255,.25)" : "0 1px 3px rgba(0,0,0,.08)",
              cursor: canInteract ? "pointer" : "default",
              userSelect: "none",
              WebkitUserSelect: "none",
            }}>
            {m.deleted && <DeletedMsgText />}
            {m.image && (
              <img src={m.image} alt="photo" onClick={e => { e.stopPropagation(); setZoom(true); }} style={{ display: "block", maxWidth: "100%", maxHeight: 200, objectFit: "cover", borderRadius: 10, cursor: "zoom-in", marginBottom: m.text ? 6 : 0 }} />
            )}
            {m.video && (
              <video src={clVid(m.video)} controls playsInline style={{ display: "block", maxWidth: "100%", maxHeight: 200, borderRadius: 10, marginBottom: m.text ? 6 : 0, background: "#000" }} />
            )}
            {m.text && <span>{m.text}</span>}
          </div>
        )}
      </div>
      <div style={{ fontSize: 10, color: "#b0b3b8", marginTop: 2, paddingLeft: isUser ? 0 : 4, paddingRight: isUser ? 4 : 0, display: "flex", alignItems: "center", gap: 4 }}>
        {m.edited && !m.deleted && <span style={{ fontStyle: "italic" }}>edited</span>}
        {new Date(m.createdAt).toLocaleTimeString("en-PK", { hour: "2-digit", minute: "2-digit" })}
        {isUser && <span>{m.readByAdmin ? "" : ""}</span>}
      </div>
    </div>
  );
}

// ── Messenger Chat Input ──────────────────────────────────────
function MessengerInput({ onSend, sending }) {
  const [text, setText] = React.useState("");
  const [imgData, setImgData] = React.useState(null);
  const [imgPreview, setImgPreview] = React.useState(null);
  const [videoData, setVideoData] = React.useState(null);
  const [videoPreview, setVideoPreview] = React.useState(null);
  const [mediaLoading, setMediaLoading] = React.useState(false);
  const fileRef = React.useRef(null);
  const camRef = React.useRef(null);
  const videoRef = React.useRef(null);

  const pickImg = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (isVidFile(file)) {
      // Video picked via image input — treat as video
      if (file.size > 50 * 1024 * 1024) { alert("Select a video smaller than 50MB"); return; }
      setMediaLoading(true);
      uploadToCloudinary(file, "video").then(url => { setVideoData(url); setVideoPreview(URL.createObjectURL(file)); setImgData(null); setImgPreview(null); }).catch(err => alert("Video upload failed — " + err.message)).finally(() => setMediaLoading(false));
      e.target.value = "";
      return;
    }
    const compressed = await compressImage(file);
    setImgData(compressed); setImgPreview(compressed);
    setVideoData(null); setVideoPreview(null);
    e.target.value = "";
  };

  const pickVideo = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 50 * 1024 * 1024) { alert("Select a video smaller than 50MB"); return; }
    if (!isVidFile(file)) { alert("Please select a video file"); e.target.value = ""; return; }
    setMediaLoading(true);
    uploadToCloudinary(file, "video").then(url => { setVideoData(url); setVideoPreview(URL.createObjectURL(file)); setImgData(null); setImgPreview(null); }).catch(err => alert("Video upload failed — " + err.message)).finally(() => setMediaLoading(false));
    e.target.value = "";
  };

  const clearMedia = () => { setImgData(null); setImgPreview(null); setVideoData(null); setVideoPreview(null); };

  const doSend = () => {
    if ((!text.trim() && !imgData && !videoData) || sending) return;
    onSend({ text: text.trim(), image: imgData || null, video: videoData || null });
    setText(""); clearMedia();
  };

  return (
    <div style={{ borderTop: "1px solid #e4e6eb", background: "#fff", flexShrink: 0, padding: "8px 10px", boxSizing: "border-box", width: "100%" }}>
      {/* Media Preview */}
      {(imgPreview || videoPreview || mediaLoading) && (
        <div style={{ marginBottom: 8, position: "relative", display: "inline-block" }}>
          {mediaLoading && <div style={{ width: 60, height: 60, background: "#f0f2f5", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 20, height: 20, border: "2px solid #0084ff", borderTopColor: "transparent", borderRadius: "50%", animation: "spin .7s linear infinite" }} /></div>}
          {imgPreview && !mediaLoading && <img src={imgPreview} alt="preview" style={{ height: 60, width: 60, objectFit: "cover", borderRadius: 10, border: "2px solid #0084ff" }} />}
          {videoPreview && !mediaLoading && <video src={videoPreview} style={{ height: 60, width: 80, objectFit: "cover", borderRadius: 10, border: "2px solid #0084ff" }} muted playsInline />}
          {!mediaLoading && <button onClick={clearMedia} style={{ position: "absolute", top: -6, right: -6, width: 18, height: 18, borderRadius: "50%", background: "#ef4444", border: "2px solid #fff", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>}
        </div>
      )}
      <div style={{ display: "flex", alignItems: "center", gap: 5, width: "100%", boxSizing: "border-box" }}>
        {/* Gallery/Photo */}
        <button onClick={() => fileRef.current?.click()} title="Send a photo" style={{ width: 34, height: 34, minWidth: 34, borderRadius: "50%", background: "#e4e6eb", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0084ff" strokeWidth="2.2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        </button>
        {/* Video */}
        <button onClick={() => videoRef.current?.click()} title="Send a video" style={{ width: 34, height: 34, minWidth: 34, borderRadius: "50%", background: "#e4e6eb", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0084ff" strokeWidth="2.2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
        </button>
        {/* Camera */}
        <button onClick={() => camRef.current?.click()} title="Photo/video from camera" style={{ width: 34, height: 34, minWidth: 34, borderRadius: "50%", background: "#e4e6eb", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0084ff" strokeWidth="2.2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
        </button>
        <input ref={fileRef} type="file" accept={"image/*," + VID_ACCEPT} onChange={pickImg} style={{ display: "none" }} />
        <input ref={videoRef} type="file" accept={VID_ACCEPT} onChange={pickVideo} style={{ display: "none" }} />
        <input ref={camRef} type="file" accept={"image/*," + VID_ACCEPT} capture="environment" onChange={pickImg} style={{ display: "none" }} />
        {/* Text — flex:1 with minWidth:0 prevents overflow */}
        <div style={{ flex: 1, minWidth: 0, background: "#f0f2f5", borderRadius: 22, padding: "9px 12px", display: "flex", alignItems: "center", overflow: "hidden" }}>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); doSend(); } }}
            placeholder="Aa..."
            rows={1}
            style={{ flex: 1, minWidth: 0, background: "none", border: "none", outline: "none", resize: "none", fontSize: 14, fontFamily: "inherit", color: "#050505", maxHeight: 80, lineHeight: 1.4, width: "100%" }}
          />
        </div>
        {/* Send — always visible */}
        <button onClick={doSend} disabled={(!text.trim() && !imgData && !videoData) || sending} style={{ width: 34, height: 34, minWidth: 34, borderRadius: "50%", background: (text.trim() || imgData || videoData) ? "#0084ff" : "#e4e6eb", border: "none", cursor: (text.trim() || imgData || videoData) ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background .2s" }}>
          {sending
            ? <div style={{ width: 14, height: 14, border: "2px solid #fff", borderTopColor: "transparent", borderRadius: "50%", animation: "spin .7s linear infinite" }} />
            : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={(text.trim() || imgData || videoData) ? "#fff" : "#aaa"} strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          }
        </button>
      </div>
    </div>
  );
}

function GeneralChatWindow({ onClose }) {
  const { storeInfo } = useApp();
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const si = storeInfo || getStoreInfo();
  const sessionId = getSessionId();
  const savedName = localStorage.getItem("bl5_userName") || "";
  const [myName, setMyName] = React.useState(savedName);
  const [nameSet, setNameSet] = React.useState(!!savedName);
  const [nameErr, setNameErr] = React.useState("");
  const [messages, setMessages] = React.useState([]);
  const { confirm: confirmClr, ConfirmModal: ClrModal } = useConfirm();
  const [, setClearTick] = React.useState(0);
  const clearChat = async () => {
    if (!(await confirmClr("Clear this chat? Messages will only be removed from your device."))) return;
    hideMsgsForMe(messages.map(x => x._id)); setClearTick(t => t + 1);
  };
  const visibleMsgs = messages.filter(x => !isMsgHidden(x._id));
  const [sending, setSending] = React.useState(false);
  // conversationId ab state hai — agar local session "fresh" lage (koi cached chat nahi),
  // aur customer ka naam pehle se save hai, to Firestore se unka purana conversation dhoondh
  // kar usi ko reuse karte hain, taake chat history "gum" na ho jaye.
  const [conversationId, setConversationId] = React.useState(`general_${sessionId}`);
  const scrollRef = React.useRef(null);
  const unsubRef = React.useRef(null);
  const nameInputRef = React.useRef(null);

  // Session-recovery: sirf tab try karo jab local cache mein is session ke liye
  // koi chat na ho (matlab ya to pehli baar aaye hain, ya bl5_sid reset ho gaya tha)
  React.useEffect(() => {
    const freshConvId = `general_${sessionId}`;
    const hasLocalHistory = (() => {
      try { return JSON.parse(localStorage.getItem(`bl5_gchat_${freshConvId}`) || "[]").length > 0; }
      catch { return false; }
    })();
    if (hasLocalHistory || !savedName) return; // already stable, ya naam set hi nahi — kuch karne ki zaroorat nahi
    let cancelled = false;
    const tryRecover = async () => {
      const recoveredId = await fbFindGeneralConversationByName(savedName);
      if (cancelled || !recoveredId || recoveredId === freshConvId) return;
      setConversationId(recoveredId);
      // Future visits is browser mein seedha isi conversation par aayein, dobara recovery na karni pade
      const recoveredSid = recoveredId.replace(/^general_/, "");
      if (recoveredSid) { try { localStorage.setItem("bl5_sid", recoveredSid); } catch(e) {} }
    };
    if (window.__FB) tryRecover(); else onFbReady(tryRecover);
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    // FIX: Pehle localStorage se load karo (instant), phir Firebase real-time subscribe karo
    const local = JSON.parse(localStorage.getItem(`bl5_gchat_${conversationId}`) || "[]");
    if (local.length > 0) setMessages(local);

    let cleanupBg = null;
    const handleBgUpdate = (e) => {
      if (e.detail && e.detail.conversationId === conversationId) {
        setMessages(e.detail.messages || []);
      }
    };
    window.addEventListener("bl-gchat-update", handleBgUpdate);
    cleanupBg = () => window.removeEventListener("bl-gchat-update", handleBgUpdate);

    const subscribe = () => {
      fbGetGeneralMessages(conversationId, (msgs) => {
        // Admin ke messages bhi dikhao (senderType==="admin") — real-time
        setMessages(msgs);
        localStorage.setItem(`bl5_gchat_${conversationId}`, JSON.stringify(msgs));
      }).then(unsub => { unsubRef.current = unsub; });
    };

    if (window.__FB) {
      subscribe();
    } else {
      onFbReady(subscribe);
    }

    return () => {
      if (cleanupBg) cleanupBg();
      if (unsubRef.current) { unsubRef.current(); unsubRef.current = null; }
    };
  }, [conversationId]);

  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  React.useEffect(() => {
    if (!nameSet && nameInputRef.current) nameInputRef.current.focus();
  }, [nameSet]);

  const handleSend = async ({ text, image, video }) => {
    askNotifPermission();
    if (!nameSet) return;
    setSending(true);
    const msg = { _id: DB.id(), conversationId, senderType: "user", text: text || "", image: image || null, video: video || null, createdAt: new Date().toISOString(), userName: myName, userSession: sessionId, readByAdmin: false };
    setMessages(prev => [...prev, msg]);
    await fbSendGeneralMsg(msg);
    setSending(false);
    try { window.dispatchEvent(new CustomEvent("bl-new-general-message")); } catch(e) {}
  };

  const confirmName = () => {
    if (!isFullName(myName)) { setNameErr("Enter your full name (at least 2 words, e.g. Ali Khan)"); return; }
    setNameErr("");
    localStorage.setItem("bl5_userName", myName.trim());
    setNameSet(true);
  };

  return (
    <>
      {/* Backdrop on mobile */}
      {isMobile && <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 9995 }} />}

      <div style={{
        position: "fixed",
        bottom: isMobile ? 0 : 82,
        right: isMobile ? 0 : 20,
        left: isMobile ? 0 : "auto",
        width: isMobile ? "100%" : 360,
        height: isMobile ? "88dvh" : 530,
        maxHeight: isMobile ? "88dvh" : 530,
        background: "#fff",
        borderRadius: isMobile ? "20px 20px 0 0" : 16,
        boxShadow: "0 8px 50px rgba(0,0,0,.25)",
        zIndex: 9996,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        animation: isMobile ? "slideUpChat .3s cubic-bezier(.25,.8,.25,1)" : "popUpChat .2s cubic-bezier(.34,1.56,.64,1)",
      }}>

        <ClrModal />
        {/* ── Header ── */}
        <div style={{ background: "#fff", borderBottom: "1px solid #e4e6eb", padding: isMobile ? "14px 16px 12px" : "13px 16px 11px", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          {isMobile && <div style={{ position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", width: 36, height: 4, background: "#e4e6eb", borderRadius: 2 }} />}
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#111111,#111111)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", border: "2px solid #111111" }}>
              <svg width="22" height="27" viewBox="20 12 62 75" xmlns="http://www.w3.org/2000/svg">
                <path d={BL_MARK} fill="#ffffff" fillRule="evenodd"/>
              </svg>
            </div>
            <span style={{ position: "absolute", bottom: 1, right: 1, width: 11, height: 11, borderRadius: "50%", background: "#31a24c", border: "2px solid #fff" }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: "#050505", letterSpacing: -0.2 }}>{si.name || "Buyline"}</div>
            <div style={{ fontSize: 11, color: "#31a24c", fontWeight: 700 }}>● Active Now</div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {messages.length > 0 && <ChatTrashBtn onClick={clearChat} label="Clear chat" />}
            <button onClick={onClose} style={{ width: 34, height: 34, borderRadius: "50%", background: "#e4e6eb", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#050505" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        </div>

        {/* ── Name screen (if not set) ── */}
        {!nameSet ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 24px", background: "#f0f2f5" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#111111,#111111)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, boxShadow: "0 4px 24px rgba(17,17,17,.35)", border: "2px solid #111111", overflow: "hidden" }}>
              <svg width="36" height="44" viewBox="20 12 62 75" xmlns="http://www.w3.org/2000/svg">
                <path d={BL_MARK} fill="#ffffff" fillRule="evenodd"/>
              </svg>
            </div>
            <div style={{ fontWeight: 900, fontSize: 18, color: "#050505", marginBottom: 4, textAlign: "center" }}>{si.name || "Buyline"}</div>
            <div style={{ fontSize: 12, color: "#65676b", marginBottom: 24, textAlign: "center", lineHeight: 1.6 }}>
              Hi! To start the chat,<br/>please enter your full name first.
            </div>
            <div style={{ width: "100%", maxWidth: 280, display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                ref={nameInputRef}
                value={myName}
                onChange={e => { setMyName(e.target.value); if (nameErr) setNameErr(""); }}
                onKeyDown={e => { if (e.key === "Enter") confirmName(); }}
                placeholder="Full name (e.g. Ali Khan)"
                style={{ width: "100%", padding: "12px 16px", border: `2px solid ${nameErr ? "#dc2626" : "#1877f2"}`, borderRadius: 24, fontSize: 14, outline: "none", fontFamily: "inherit", background: "#fff", boxSizing: "border-box", textAlign: "center", fontWeight: 600 }}
              />
              {nameErr && <div style={{ fontSize: 12, color: "#dc2626", fontWeight: 600, textAlign: "center" }}>{nameErr}</div>}
              <button onClick={confirmName} style={{ padding: "12px", background: myName.trim() ? "linear-gradient(135deg,#1877f2,#0a58ca)" : "#e4e6eb", color: myName.trim() ? "#fff" : "#bcc0c4", border: "none", borderRadius: 24, fontWeight: 800, fontSize: 14, cursor: myName.trim() ? "pointer" : "default", fontFamily: "inherit", transition: "all .2s" }}>
                Start Chat →
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* ── Messages area ── */}
            <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 4, background: "#f0f2f5", minHeight: 0 }}>
              {visibleMsgs.length === 0 && (
                <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "30px 20px", textAlign: "center" }}>
                  <div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg,#111111,#111111)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", border: "2px solid #111111", overflow: "hidden" }}>
                    <svg width="26" height="32" viewBox="20 12 62 75" xmlns="http://www.w3.org/2000/svg">
                      <path d={BL_MARK} fill="#ffffff" fillRule="evenodd"/>
                    </svg>
                  </div>
                  <div style={{ fontWeight: 900, fontSize: 15, color: "#050505", marginBottom: 4 }}>{si.name || "Buyline"}</div>
                  <div style={{ fontSize: 12, color: "#65676b", lineHeight: 1.7, marginBottom: 8 }}>
                    Hi <strong>{myName}</strong>! Ask us anything.<br/>
                    We'll reply as soon as possible.<br/>
                    You can send photos too!
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: "#31a24c", fontWeight: 700 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#31a24c", display: "inline-block" }} />
                    Typically replies instantly
                  </div>
                </div>
              )}
              {visibleMsgs.map(m => (
                <GChatBubble key={m._id} m={m} storeName={si.name || "Buyline"} viewerType="user"
                  onEdit={async (id, txt) => {
                    setMessages(prev => prev.map(x => x._id === id ? { ...x, text: txt, edited: true } : x));
                    await fbEditGeneralMsg(id, txt);
                  }}
                  onDelete={async (id) => {
                    setMessages(prev => prev.map(x => x._id === id ? { ...x, ...DELETED_PATCH } : x));
                    await fbDeleteForEveryone("general_messages", id);
                  }}
                />
              ))}
            </div>

            {/* ── Input ── */}
            <MessengerInput onSend={handleSend} sending={sending} />
          </>
        )}
      </div>

      <style>{`
        @keyframes slideUpChat { from { transform: translateY(100%) } to { transform: translateY(0) } }
        @keyframes popUpChat { from { opacity:0; transform: scale(.92) translateY(12px) } to { opacity:1; transform: scale(1) translateY(0) } }
      `}</style>
    </>
  );
}

function MessengerFAB({ page }) {
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  if (isMobile) return null;
  if (page === "admin" || page === "admin-login") return null;
  return null;
}

// ── Scroll To Top Button ──────────────────────────────────────
function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  // Modal/bottom-sheet khula ho (body scroll locked) to yeh button Order/Cart buttons ke upar na aaye
  const [modalOpen, setModalOpen] = useState(() => document.body.style.overflow === "hidden");
  useEffect(() => {
    const mo = new MutationObserver(() => setModalOpen(document.body.style.overflow === "hidden"));
    mo.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    return () => mo.disconnect();
  }, []);
  if (!visible || modalOpen) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      title="Back to top"
      style={{
        position: "fixed", bottom: 80, right: 16, zIndex: 999,
        width: 44, height: 44, borderRadius: "50%",
        background: "linear-gradient(135deg,#111111,#8B6914)",
        border: "none", cursor: "pointer", boxShadow: "0 4px 16px rgba(0,0,0,.25)",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all .2s", WebkitTapHighlightColor: "transparent"
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
        <polyline points="18 15 12 9 6 15"/>
      </svg>
    </button>
  );
}

// ── Recently Viewed Products (localStorage) ───────────────────
function useRecentlyViewed(currentProductId) {
  const [recentIds, setRecentIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("bl5_recent") || "[]"); } catch { return []; }
  });
  useEffect(() => {
    if (!currentProductId) return;
    setRecentIds(prev => {
      const next = [currentProductId, ...prev.filter(x => x !== currentProductId)].slice(0, 8);
      try { localStorage.setItem("bl5_recent", JSON.stringify(next)); } catch {}
      return next;
    });
  }, [currentProductId]);
  return recentIds;
}

function RecentlyViewedBar({ currentProductId, products, onOpen }) {
  const recentIds = useRecentlyViewed(currentProductId);
  const items = recentIds.map(id => products.find(p => p._id === id)).filter(Boolean).filter(p => p._id !== currentProductId);
  if (!items.length) return null;
  return (
    <div style={{ padding: "14px 0 4px" }}>
      <div style={{ fontWeight: 800, fontSize: 13, color: "#707072", marginBottom: 8, paddingLeft: 2 }}>Recently viewed</div>
      <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
        {items.map(p => {
          const img = (p.images && p.images[0]) || p.image;
          const price = p.salePrice || p.price || 0;
          return (
            <button key={p._id} onClick={() => onOpen(p._id)}
              style={{ flex: "0 0 72px", background: "#fff", border: "1.5px solid #e5e5e5", borderRadius: 10, padding: 6, cursor: "pointer", textAlign: "center", transition: "all .2s", WebkitTapHighlightColor: "transparent" }}>
              {img ? <img src={img} alt={p.name} style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 7 }} /> : <div style={{ width: 56, height: 56, background: "#f5f5f5", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", color: "#9e9ea0" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 8V21H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/></svg></div>}
              <div style={{ fontSize: 10, fontWeight: 700, color: "#111111", marginTop: 4 }}>PKR {Number(price).toLocaleString()}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Copy Coupon Toast ─────────────────────────────────────────
function CouponCopied({ code, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2500); return () => clearTimeout(t); }, [onDone]);
  return (
    <div style={{
      position: "fixed", bottom: 130, left: "50%", transform: "translateX(-50%)",
      background: "#111111", color: "#ffffff", padding: "10px 22px", borderRadius: 24,
      fontWeight: 800, fontSize: 13, zIndex: 9999, boxShadow: "0 4px 20px rgba(0,0,0,.3)",
      display: "flex", alignItems: "center", gap: 8, pointerEvents: "none",
      animation: "blFadeIn .25s ease"
    }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      "{code}" copy ho gaya!
    </div>
  );
}

// ── Order Status Timeline ─────────────────────────────────────
function OrderTimeline({ status }) {
  const steps = [
    { key: "pending",    label: "Order Received",     icon: "" },
    { key: "confirmed",  label: "Confirm",         icon: "" },
    { key: "shipped",    label: "Shipped",   icon: "" },
    { key: "delivered",  label: "Delivered", icon: "" },
  ];
  const idx = steps.findIndex(s => s.key === status);
  const activeIdx = idx >= 0 ? idx : 0;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, padding: "12px 0", overflowX: "auto" }}>
      {steps.map((s, i) => (
        <React.Fragment key={s.key}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 60 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              background: i <= activeIdx ? "linear-gradient(135deg,#111111,#8B6914)" : "#e5e5e5",
              fontSize: 16, boxShadow: i === activeIdx ? "0 0 0 3px #11111144" : "none",
              transition: "all .3s"
            }}>
              {s.icon}
            </div>
            <div style={{ fontSize: 9, fontWeight: 700, color: i <= activeIdx ? "#8B6914" : "#9e9ea0", marginTop: 4, textAlign: "center", lineHeight: 1.2 }}>{s.label}</div>
          </div>
          {i < steps.length - 1 && (
            <div style={{ flex: 1, height: 3, background: i < activeIdx ? "linear-gradient(90deg,#111111,#8B6914)" : "#e5e5e5", minWidth: 16, marginBottom: 18, transition: "all .3s" }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// ── Stock Badge ───────────────────────────────────────────────
function StockBadge({ stock }) {
  if (stock === undefined || stock === null || stock === "") return null;
  const n = Number(stock);
  if (isNaN(n)) return null;
  if (n <= 0) return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca", padding: "3px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
      Out of Stock
    </span>
  );
  if (n <= 5) return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#fff7ed", color: "#ea580c", border: "1px solid #fed7aa", padding: "3px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
      Only {n} left!
    </span>
  );
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#f0fdf4", color: "#16a34a", border: "1px solid #bbf7d0", padding: "3px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
      In Stock ({n})
    </span>
  );
}

// ── Root App ──────────────────────────────────────────────────
function AppContent({ page, go, urlProductId }) {
  const { products } = useApp();
  const D = useD();
  const bp = useBreakpoint();
  const [cartViewProductId, setCartViewProductId] = useState(null);

  // When user clicks a product in the cart, navigate to shop and open that product
  const handleProductView = (productId) => {
    setCartViewProductId(productId);
    go("home");
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        html { overflow-x: hidden; width: 100%; height: 100%; }
        body { margin: 0; padding: 0; overflow-x: hidden; width: 100%; max-width: 100vw; min-height: 100vh; font-family: 'Helvetica Neue', Helvetica, Arial, system-ui, -apple-system, sans-serif; -webkit-font-smoothing: antialiased; background: #ffffff; color: #111111; transition: background .25s, color .25s; }
        #root, [data-reactroot] { width: 100%; overflow-x: hidden; min-height: 100vh; }

        /* ── RESPONSIVE FLUID LAYOUT ── */
        img, video, svg { max-width: 100%; height: auto; }
        input, textarea, select, button { max-width: 100%; }
        table { width: 100%; table-layout: fixed; word-break: break-word; }
        /* Long unbroken strings (emails, links, product codes) never force
           horizontal scroll on narrow screens — wrap instead of overflowing. */
        body, h1, h2, h3, h4, h5, h6, p, span, div, a, li { overflow-wrap: break-word; word-break: break-word; }
        /* Grid items default to min-width:auto, which can silently blow past
           their column on small screens if their content is wide — this keeps
           every grid item shrinkable so grids never force horizontal scroll. */
        [style*="display: grid"] > * { min-width: 0; }

        /* ── MOBILE (max 640px) ── */
        @media (max-width: 640px) {
          * { -webkit-tap-highlight-color: transparent; }
          html { font-size: 15px; }
          body { -webkit-text-size-adjust: 100%; }
        }

        /* ── TABLET (641px – 1023px) ── */
        @media (min-width: 641px) and (max-width: 1023px) {
          html { font-size: 15.5px; }
        }

        /* ── DESKTOP (1024px+) ── */
        @media (min-width: 1024px) {
          html { font-size: 16px; }
        }

        /* ── LARGE DESKTOP (1440px+) ── */
        @media (min-width: 1440px) {
          html { font-size: 16px; }
        }
        @keyframes blFadeIn { from { opacity: 0; transform: translateX(12px) } to { opacity: 1; transform: translateX(0) } }
        @keyframes slideInR { from { transform: translateX(100%) } to { transform: translateX(0) } }
        @keyframes spin { to { transform: rotate(360deg) } }
        @keyframes blSkeleton { 0%,100% { opacity: 1 } 50% { opacity: .5 } }
        @keyframes blFadeUp { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: translateY(0) } }
        .bl-adslider::-webkit-scrollbar { display: none }
        @keyframes blShimmer { 0% { background-position: 100% 0 } 100% { background-position: -100% 0 } }
        .bl-shimmer { background: linear-gradient(90deg, #f0f0f0 25%, #e4e4e4 37%, #f0f0f0 63%) !important; background-size: 300% 100% !important; animation: blShimmer 1.4s ease-in-out infinite; }
        @keyframes waBounce { 0%,100% { transform: scale(1) } 50% { transform: scale(1.08) } }
        @keyframes blPulse { 0%,100% { transform: scale(1) } 50% { transform: scale(1.2) } }
        ::-webkit-scrollbar { width: 4px; height: 4px }
        ::-webkit-scrollbar-thumb { background: #11111155; border-radius: 3px }
        ::-webkit-scrollbar-track { background: #ffffff }
        button:focus-visible, a:focus-visible { outline: 2px solid #111111; outline-offset: 2px }

        /* ── GLOBAL DARK MODE — sab kuch cover karta hai ── */
        input, textarea, select {
          -webkit-appearance: none;
          background: #fff !important;
          color: #111111 !important;
          border-color: #e5e5e5 !important;
        }
        select option {
          background: #fff !important;
          color: #111111 !important;
        }
        input::placeholder, textarea::placeholder {
          color: #9e9ea0 !important;
        }

        /* Make all white cards dark in dark mode */
        

        [data-theme="dark"] { color-scheme: dark; }
        @media (max-width: 640px) { * { -webkit-tap-highlight-color: transparent; } }
      `}</style>
      <PWASetup />
      <SecuritySetup />
      <AdsAnalyticsSetup />
      {page !== "admin-login" && page !== "admin" && <Nav page={page} go={go} onProductView={handleProductView} />}
      {page === "home"        && <Shop go={go} autoViewProductId={cartViewProductId || urlProductId} onAutoViewDone={() => setCartViewProductId(null)} />}
      {page === "track"       && <Track />}
      {page === "favorites"    && <FavoritesPage go={go} />}
      {page === "admin-login" && <AdminLogin go={go} />}
      {page === "admin"       && <AdminDash go={go} />}
      {page !== "admin-login" && page !== "admin" && page !== "favorites" && <Footer go={go} />}
      {page !== "admin-login" && page !== "admin" && bp !== "mobile" && <FloatingWA />}
      <MessengerFAB page={page} />
      <InstallBanner />
      <ScrollToTop />
      <ClickAdGate page={page} />
    </>
  );
}

// ── Product Share URL helpers ─────────────────────────────────
function buildProductShareUrl(productId) {
  const base = (() => { const saved = localStorage.getItem("bl5_shareUrl"); if (saved && saved.startsWith("http")) return saved.replace(/\/+$/, ""); return (window.location.origin + window.location.pathname).replace(/\/+$/, ""); })();
  return `${base}?product=${productId}`;
}

// ── Crash screen (shared by both error-catching mechanisms below) ───
// Kept intentionally simple/on-brand. `detail` is shown small and muted —
// harmless for a normal customer to ignore, but means a screenshot of this
// screen now actually carries the real error message instead of only going
// to a console nobody but a developer with devtools open would ever see.
function CrashScreen({ detail }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center", background: "#ffffff" }}>
      <div style={{ marginBottom: 12, color: "#dc2626" }}><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
      <h2 style={{ margin: "0 0 8px", color: "#152335", fontSize: 18 }}>Something went wrong</h2>
      <p style={{ margin: "0 0 20px", color: "#666", maxWidth: 320, fontSize: 14 }}>The page could not load — your network may be slow. Please try again.</p>
      <button onClick={() => window.location.reload()} style={{ background: "#111111", color: "#fff", border: "none", padding: "12px 28px", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
        Reload
      </button>
      {detail ? (
        <p style={{ margin: "18px 0 0", color: "#b7b0a0", maxWidth: 340, fontSize: 10.5, wordBreak: "break-word", lineHeight: 1.5 }}>{detail}</p>
      ) : null}
    </div>
  );
}

// ── Error Boundary ───────────────────────────────────────────
// Pehle koi ErrorBoundary nahi tha, isliye kahin bhi ek chhota si
// unexpected error (jaise localStorage full hona) pori site ko
// hamesha ke liye blank/safed kar deta tha jab tak user khud reload
// na kare. Ab crash hone par yeh ek friendly retry screen dikhata hai.
// NOTE: this only catches errors thrown during React's own render/lifecycle.
// It can NOT catch errors thrown inside async code (setTimeout, Promise
// callbacks, Firestore onSnapshot listeners) — see GlobalErrorGuard below
// for that other, larger half of this app's code paths.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, detail: "" };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, detail: (error && (error.message || String(error))) || "" };
  }
  componentDidCatch(error, info) {
    console.error("Buyline crashed:", error, info);
  }
  render() {
    if (this.state.hasError) return <CrashScreen detail={this.state.detail} />;
    return this.props.children;
  }
}

// ── Global error guard ───────────────────────────────────────
// ── Offline / No-Internet Banner ─────────────────────────────
// Puri site full-screen overlay ke saath "No internet" dikhati hai jab
// device offline ho jaye, aur wapas connect hote hi khud-ba-khud hat jati
// hai. Refresh button bhi diya hai taake user chahe to manually reload kar
// sake (kabhi kabhi cached data ke saath page turant sahi ho jata hai).
function OfflineBanner() {
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== "undefined" ? navigator.onLine : true));
  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => { window.removeEventListener("online", goOnline); window.removeEventListener("offline", goOffline); };
  }, []);
  if (isOnline) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 99999, background: "rgba(250,246,239,.98)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, backdropFilter: "blur(3px)" }}>
      <div style={{ maxWidth: 340, textAlign: "center", background: "#fff", border: "1px solid #e5e5e5", borderRadius: 16, padding: "32px 24px", boxShadow: "0 10px 40px rgba(0,0,0,.12)" }}>
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.8" style={{ display: "block", margin: "0 auto 14px" }}>
          <line x1="1" y1="1" x2="23" y2="23" />
          <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
          <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
          <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
          <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
        <h3 style={{ margin: "0 0 8px", color: "#152335", fontSize: 17 }}>No internet connection</h3>
        <p style={{ margin: "0 0 20px", fontSize: 13, color: "#707072", lineHeight: 1.6 }}>
          Check your connection — turn on Wi-Fi or mobile data, then try again.
        </p>
        <button onClick={() => window.location.reload()}
          style={{ background: "#111111", color: "#fff", border: "none", borderRadius: 10, padding: "11px 26px", fontWeight: 800, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
          Reload
        </button>
      </div>
    </div>
  );
}


// inside async callbacks (Firestore onSnapshot listeners, setTimeout, event
// handlers) and unhandled promise rejections. A lot of this app's real logic
// lives inside exactly those async callbacks, so without this, such an error
// previously either failed silently or left the UI in a broken half-updated
// state with zero visible signal to the user (or to us, when debugging).
function GlobalErrorGuard({ children }) {
  const [caught, setCaught] = useState(null);
  useEffect(() => {
    const onError = (e) => {
      setCaught((e && e.error && (e.error.message || String(e.error))) || e.message || "Unknown error");
    };
    const onRejection = (e) => {
      const r = e && e.reason;
      setCaught((r && (r.message || String(r))) || "Unhandled promise rejection");
    };
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);
  if (caught) return <CrashScreen detail={caught} />;
  return children;
}

export default function App() {
  const [page, sPage] = useState("home");
  // Check URL for ?product= parameter on load
  const [urlProductId] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get("product") || null;
    } catch { return null; }
  });
  const go = p => { sPage(p); window.scrollTo(0, 0); };
  return (
    <GlobalErrorGuard>
      <ErrorBoundary>
        <OfflineBanner />
        <Provider>
          <AppContent page={page} go={go} urlProductId={urlProductId} />
        </Provider>
      </ErrorBoundary>
    </GlobalErrorGuard>
  );
}

// ── Deploy bootstrap (appended at packaging time — mounts App into #root) ──
import { createRoot } from "react-dom/client";
const __blRoot = createRoot(document.getElementById("root"));
__blRoot.render(<App />);
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    // Tell the boot shell (index.html) that React has actually mounted and painted,
    // so it can retire the branded loading screen. Kept as a soft optional-call so
    // this file still works fine if loaded standalone / index.html changes shape.
    try { window.__blAppMounted && window.__blAppMounted(); } catch (e) {}
  });
});
