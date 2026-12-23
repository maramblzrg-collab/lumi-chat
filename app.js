const I18N = {
  ar: {
    dir: "rtl", chats: "المحادثات", cam: "كاميرا", calls: "الاتصال", acc: "حسابي",
    group: "مجموعات", public: "محادثة عامة", direct: "محادثة مباشرة", phone: "مراسلة بالرقم",
    newBtn: "+ جديد", create: "إنشاء", pickChat: "اختيار صورة للمحادثة",
    pickAcc: "إضافة / تغيير صورة الحساب", saveAcc: "حفظ الحساب",
    findAcc: "البحث عن حساب", notFound: "لا يوجد حساب بهذا الاسم", message: "مراسلة",
    open: "فتح", back: "رجوع", send: "إرسال", incoming: "ردّ أولاً", decline: "رفض"
  },
  fr: {
    dir: "ltr", chats: "Discussions", cam: "Caméra", calls: "Appels", acc: "Compte",
    group: "Groupes", public: "Chat public", direct: "Chat direct", phone: "Par numéro",
    newBtn: "+ Nouveau", create: "Créer", pickChat: "Photo de discussion",
    pickAcc: "Ajouter / changer photo du compte", saveAcc: "Enregistrer",
    findAcc: "Rechercher un compte", notFound: "Aucun compte avec ce nom", message: "Message",
    open: "Ouvrir", back: "Retour", send: "Envoyer", incoming: "Répondre d'abord", decline: "Refuser"
  },
  en: {
    dir: "ltr", chats: "Chats", cam: "Camera", calls: "Calls", acc: "Account",
    group: "Groups", public: "Public chat", direct: "Direct chat", phone: "By number",
    newBtn: "+ New", create: "Create", pickChat: "Choose chat photo",
    pickAcc: "Add / change account photo", saveAcc: "Save account",
    findAcc: "Find account", notFound: "No account with this name", message: "Message",
    open: "Open", back: "Back", send: "Send", incoming: "Answer first", decline: "Decline"
  },
  tr: {
    dir: "ltr", chats: "Sohbetler", cam: "Kamera", calls: "Arama", acc: "Hesap",
    group: "Gruplar", public: "Genel sohbet", direct: "Doğrudan sohbet", phone: "Numarayla",
    newBtn: "+ Yeni", create: "Oluştur", pickChat: "Sohbet fotoğrafı seç",
    pickAcc: "Hesap fotoğrafı ekle / değiştir", saveAcc: "Kaydet",
    findAcc: "Hesap ara", notFound: "Bu isimde hesap yok", message: "Mesaj",
    open: "Aç", back: "Geri", send: "Gönder", incoming: "Önce yanıtla", decline: "Reddet"
  },
  es: {
    dir: "ltr", chats: "Chats", cam: "Cámara", calls: "Llamadas", acc: "Cuenta",
    group: "Grupos", public: "Chat público", direct: "Chat directo", phone: "Por número",
    newBtn: "+ Nuevo", create: "Crear", pickChat: "Elegir foto del chat",
    pickAcc: "Añadir / cambiar foto de cuenta", saveAcc: "Guardar",
    findAcc: "Buscar cuenta", notFound: "No existe una cuenta con ese nombre", message: "Mensaje",
    open: "Abrir", back: "Volver", send: "Enviar", incoming: "Responder primero", decline: "Rechazar"
  },
  it: {
    dir: "ltr", chats: "Chat", cam: "Fotocamera", calls: "Chiamate", acc: "Account",
    group: "Gruppi", public: "Chat pubblica", direct: "Chat diretta", phone: "Per numero",
    newBtn: "+ Nuovo", create: "Crea", pickChat: "Scegli foto chat",
    pickAcc: "Aggiungi / cambia foto account", saveAcc: "Salva",
    findAcc: "Cerca account", notFound: "Nessun account con questo nome", message: "Messaggio",
    open: "Apri", back: "Indietro", send: "Invia", incoming: "Rispondi prima", decline: "Rifiuta"
  },
  ja: {
    dir: "ltr", chats: "チャット", cam: "カメラ", calls: "通話", acc: "アカウント",
    group: "グループ", public: "公開チャット", direct: "ダイレクト", phone: "番号で送信",
    newBtn: "+ 新規", create: "作成", pickChat: "チャット画像を選択",
    pickAcc: "アカウント画像を追加・変更", saveAcc: "保存",
    findAcc: "アカウント検索", notFound: "この名前のアカウントはありません", message: "メッセージ",
    open: "開く", back: "戻る", send: "送信", incoming: "先に応答", decline: "拒否"
  },
  zh: {
    dir: "ltr", chats: "聊天", cam: "相机", calls: "通话", acc: "账号",
    group: "群组", public: "公开聊天", direct: "私聊", phone: "号码聊天",
    newBtn: "+ 新建", create: "创建", pickChat: "选择聊天头像",
    pickAcc: "添加/更换账号头像", saveAcc: "保存账号",
    findAcc: "查找账号", notFound: "没有该名称的账号", message: "发消息",
    open: "打开", back: "返回", send: "发送", incoming: "先接听", decline: "拒绝"
  },
  ko: {
    dir: "ltr", chats: "채팅", cam: "카메라", calls: "통화", acc: "계정",
    group: "그룹", public: "공개 채팅", direct: "직접 채팅", phone: "번호 채팅",
    newBtn: "+ 새로 만들기", create: "생성", pickChat: "채팅 사진 선택",
    pickAcc: "계정 사진 추가/변경", saveAcc: "저장",
    findAcc: "계정 검색", notFound: "해당 이름의 계정이 없습니다", message: "메시지",
    open: "열기", back: "뒤로", send: "전송", incoming: "먼저 응답", decline: "거절"
  }
};

const defaultState = {
  lang: "ar",
  account: null,
  directory: [
    { name: "hanine", handle: "@hanine", avatar: "logo.png" },
    { name: "lulu", handle: "@lulu", avatar: "logo.png" }
  ],
  chats: [
    { id: "g1", type: "group", title: "مجموعات", avatar: "logo.png", messages: ["مرحباً بالجميع."] },
    { id: "p1", type: "public", title: "محادثة عامة", avatar: "logo.png", messages: ["أهلاً في المحادثة العامة."] },
    { id: "d1", type: "direct", title: "محادثة مباشرة", avatar: "logo.png", messages: ["محادثة مباشرة بدون كاميرا."] },
    { id: "ph1", type: "phone", title: "مراسلة بالرقم", avatar: "logo.png", messages: ["مراسلة عبر الرقم."] }
  ],
  calls: []
};

const state = JSON.parse(localStorage.getItem("lumi_v3_state") || "null") || defaultState;
let activeType = "group";
let activeChatId = null;
let draftChatAvatar = "logo.png";
let camStream = null;

const save = () => localStorage.setItem("lumi_v3_state", JSON.stringify(state));
const t = () => I18N[state.lang] || I18N.ar;

setTimeout(() => document.getElementById("splash")?.classList.add("hide"), 800);

function applyLanguage() {
  const tr = t();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = tr.dir;
  document.getElementById("langSelect").value = state.lang;
  document.getElementById("t-chatsTitle").textContent = tr.chats;
  document.getElementById("nav-chats").textContent = tr.chats;
  document.getElementById("nav-camera").textContent = tr.cam;
  document.getElementById("nav-calls").textContent = tr.calls;
  document.getElementById("nav-account").textContent = tr.acc;
  document.getElementById("t-typeGroup").textContent = tr.group;
  document.getElementById("t-typePublic").textContent = tr.public;
  document.getElementById("t-typeDirect").textContent = tr.direct;
  document.getElementById("t-typePhone").textContent = tr.phone;
  document.getElementById("toggleCreateBtn").textContent = tr.newBtn;
  document.getElementById("t-createBtn").textContent = tr.create;
  document.getElementById("t-pickChatPhoto").textContent = tr.pickChat;
  document.getElementById("t-pickAccPhoto").textContent = tr.pickAcc;
  document.getElementById("t-saveAcc").textContent = tr.saveAcc;
  document.getElementById("t-findAcc").textContent = tr.findAcc;
  document.getElementById("closeModalChatBtn").textContent = tr.back;
  document.getElementById("answerFirstBtn").textContent = tr.incoming;
  document.getElementById("declineCallBtn").textContent = tr.decline;
  document.getElementById("categoryTitle").textContent = tr[activeType];
  renderChats();
}

document.getElementById("langSelect").addEventListener("change", (e) => {
  state.lang = e.target.value;
  save();
  applyLanguage();
});

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
  });
});

document.querySelectorAll(".hub-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeType = btn.dataset.type;
    document.querySelectorAll(".hub-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.getElementById("categoryTitle").textContent = t()[activeType];
    renderChats();
  });
});

document.getElementById("toggleCreateBtn").addEventListener("click", () => {
  document.getElementById("createChatForm").classList.toggle("hidden");
});

document.getElementById("newChatPhoto").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    draftChatAvatar = r.result;
    document.getElementById("newChatPreview").src = r.result;
  };
  r.readAsDataURL(file);
});

document.getElementById("createChatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("newChatName").value.trim();
  if (!title) return;
  state.chats.unshift({
    id: activeType + "_" + Date.now(),
    type: activeType,
    title,
    avatar: draftChatAvatar || "logo.png",
    messages: []
  });
  e.target.reset();
  draftChatAvatar = "logo.png";
  document.getElementById("newChatPreview").src = "logo.png";
  document.getElementById("createChatForm").classList.add("hidden");
  save();
  renderChats();
});

function renderChats() {
  const tr = t();
  ["group", "public", "direct", "phone"].forEach((k) => {
    document.getElementById("count-" + k).textContent = state.chats.filter((c) => c.type === k).length;
  });
  const list = document.getElementById("chatsList");
  list.innerHTML = "";
  state.chats.filter((c) => c.type === activeType).forEach((chat) => {
    const li = document.createElement("li");
    li.innerHTML = `<div class="item-meta"><img src="${chat.avatar || "logo.png"}" class="item-avatar" onerror="this.style.display='none'" /><strong>${chat.title}</strong></div>`;
    const btn = document.createElement("button");
    btn.className = "btn-ghost";
    btn.textContent = tr.open;
    btn.onclick = () => openChatModal(chat.id);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function openChatModal(id) {
  activeChatId = id;
  const chat = state.chats.find((c) => c.id === id);
  if (!chat) return;
  document.getElementById("modalChatTitle").textContent = chat.title;
  document.getElementById("modalChatType").textContent = t()[chat.type] || chat.type;
  document.getElementById("modalChatAvatar").src = chat.avatar || "logo.png";
  document.getElementById("modalMessages").innerHTML = chat.messages.map((m) => `<div class="msg">${m}</div>`).join("");
  document.getElementById("chatModal").classList.remove("hidden");
}

document.getElementById("closeModalChatBtn").addEventListener("click", () => {
  document.getElementById("chatModal").classList.add("hidden");
});

document.getElementById("modalMessageForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("modalMessageInput");
  const chat = state.chats.find((c) => c.id === activeChatId);
  if (!chat || !input.value.trim()) return;
  const sender = state.account?.name || "أنا";
  chat.messages.push(`${sender}: ${input.value.trim()}`);
  input.value = "";
  save();
  openChatModal(chat.id);
});

document.getElementById("accAvatarInput").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    state.account = { ...(state.account || {}), avatar: r.result };
    save();
    renderAccount();
  };
  r.readAsDataURL(file);
});

document.getElementById("accountForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("accName").value.trim();
  const handle = document.getElementById("accHandle").value.trim();
  state.account = { ...(state.account || {}), name, handle };
  if (!state.directory.some((d) => d.name.toLowerCase() === name.toLowerCase())) {
    state.directory.push({ name, handle, avatar: state.account.avatar || "logo.png" });
  }
  save();
  renderAccount();
});

function renderAccount() {
  if (!state.account) return;
  document.getElementById("userBadge").textContent = state.account.name || "زائر";
  document.getElementById("accName").value = state.account.name || "";
  document.getElementById("accHandle").value = state.account.handle || "";
  const av = state.account.avatar || "logo.png";
  document.getElementById("avatarPreview").src = av;
  document.getElementById("headerAvatar").src = av;
}

document.getElementById("searchAccountBtn").addEventListener("click", () => {
  const q = document.getElementById("searchAccountInput").value.trim().toLowerCase();
  const box = document.getElementById("searchAccountResult");
  const found = state.directory.find((d) => d.name.toLowerCase() === q || d.handle.toLowerCase() === q);
  if (!found) {
    box.innerHTML = `<div class="not-found-banner">${t().notFound}</div>`;
    return;
  }
  box.innerHTML = `<div class="list"><li><div class="item-meta"><img src="${found.avatar || "logo.png"}" class="item-avatar" onerror="this.style.display='none'" /><strong>${found.name}</strong></div><button class="btn-gold" type="button" id="dmFoundBtn">${t().message}</button></li></div>`;
  document.getElementById("dmFoundBtn").onclick = () => {
    let chat = state.chats.find((c) => c.type === "direct" && c.title === found.name);
    if (!chat) {
      chat = { id: "d_" + Date.now(), type: "direct", title: found.name, avatar: found.avatar || "logo.png", messages: [] };
      state.chats.unshift(chat);
      save();
      renderChats();
    }
    openChatModal(chat.id);
  };
});

document.getElementById("startCamBtn").addEventListener("click", async () => {
  try {
    camStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    document.getElementById("camVideo").srcObject = camStream;
  } catch {
    alert("تعذر تشغيل الكاميرا في هذا المتصفح.");
  }
});

document.getElementById("stopCamBtn").addEventListener("click", () => {
  camStream?.getTracks().forEach((tr) => tr.stop());
  document.getElementById("camVideo").srcObject = null;
});

const dialInput = document.getElementById("dialNumber");
const smsLink = document.getElementById("smsLink");
document.querySelectorAll("#keypad button").forEach((b) => {
  b.addEventListener("click", () => {
    dialInput.value += b.dataset.key;
    smsLink.href = `sms:${dialInput.value.trim()}`;
  });
});
document.getElementById("clearDialBtn").addEventListener("click", () => {
  dialInput.value = "";
  smsLink.href = "sms:";
});

document.getElementById("startCallBtn").addEventListener("click", () => {
  const num = dialInput.value.trim() || "غير محدد";
  window.location.href = `tel:${num}`;
  const box = document.getElementById("incomingBox");
  box.dataset.target = num;
  document.getElementById("incomingLabel").textContent = `${num} — ${t().incoming}`;
  box.classList.remove("hidden");
});

document.getElementById("answerFirstBtn").addEventListener("click", () => {
  const box = document.getElementById("incomingBox");
  state.calls.unshift({ target: box.dataset.target, time: new Date().toLocaleTimeString() });
  box.classList.add("hidden");
  save();
  renderCalls();
});

document.getElementById("declineCallBtn").addEventListener("click", () => {
  document.getElementById("incomingBox").classList.add("hidden");
});

function renderCalls() {
  document.getElementById("callsList").innerHTML = state.calls
    .map((c) => `<li><span>${c.target}</span><small>${c.time}</small></li>`)
    .join("");
}

renderAccount();
renderCalls();
applyLanguage();
let qrStream = null;
let qrTimer = null;

function openTargetFromQr(raw) {
  const val = (raw || "").trim();
  if (!val) return;
  if (/^https?:\/\//i.test(val)) {
    window.open(val, "_blank", "noopener,noreferrer");
  } else {
    alert("تمت قراءة الرمز: " + val);
  }
}

document.getElementById("scanQrBtn")?.addEventListener("click", async () => {
  const modal = document.getElementById("qrScanModal");
  const video = document.getElementById("qrVideo");
  const status = document.getElementById("qrStatus");
  modal.classList.remove("hidden");

  try {
    qrStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false
    });
    video.srcObject = qrStream;

    if ("BarcodeDetector" in window) {
      const detector = new BarcodeDetector({ formats: ["qr_code"] });
      qrTimer = setInterval(async () => {
        if (video.readyState < 2) return;
        const codes = await detector.detect(video);
        if (codes.length) {
          clearInterval(qrTimer);
          stopQrCamera();
          status.textContent = "تم المسح: " + codes[0].rawValue;
          openTargetFromQr(codes[0].rawValue);
        }
      }, 400);
    } else {
      status.textContent = "متصفحكِ لا يدعم القراءة التلقائية؛ الصقي الرابط أو افتحيه من الهاتف.";
    }
  } catch {
    status.textContent = "تعذر تشغيل الكاميرا (تأكدي من الإذن أو استخدمي رابط https://).";
  }
});

function stopQrCamera() {
  clearInterval(qrTimer);
  qrStream?.getTracks().forEach((tr) => tr.stop());
  qrStream = null;
}

document.getElementById("closeScanBtn")?.addEventListener("click", () => {
  stopQrCamera();
  document.getElementById("qrScanModal").classList.add("hidden");
});

document.getElementById("openManualQrBtn")?.addEventListener("click", () => {
  openTargetFromQr(document.getElementById("manualQrInput").value);
});