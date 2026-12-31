(() => {
  const loginPanel = document.getElementById("login-panel");
  if (!loginPanel) return;
  const dashboard = document.getElementById("dashboard");
  const loginForm = document.getElementById("login-form");
  const loginStatus = document.getElementById("login-status");
  const inboxStatus = document.getElementById("inbox-status");
  const list = document.getElementById("messages-list");
  const loginButton = document.getElementById("login-btn");
  const total = document.getElementById("total-count");
  const updated = document.getElementById("last-updated");
  const client = window.supabaseClient;

  function showStatus(el, message, kind = "") {
    el.className = `status ${kind}`;
    el.textContent = message;
  }
  function showDashboard(isLoggedIn) {
    loginPanel.classList.toggle("hidden", isLoggedIn);
    dashboard.classList.toggle("hidden", !isLoggedIn);
  }
  function formatDate(value) {
    return new Intl.DateTimeFormat("ar-EG", {
      dateStyle: "medium", timeStyle: "short"
    }).format(new Date(value));
  }

  async function loadMessages() {
    if (!client) {
      showStatus(inboxStatus, "إعدادات Supabase غير مكتملة.", "error");
      return;
    }
    showStatus(inboxStatus, "جاري تحميل الرسائل...");
    list.replaceChildren();
    const { data, error } = await client
      .from("messages")
      .select("id, sender_name, message, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      showStatus(inboxStatus, "تعذر تحميل الرسائل. تأكد من تسجيل الدخول وصلاحيات قاعدة البيانات.", "error");
      return;
    }
    total.textContent = data.length;
    updated.textContent = new Intl.DateTimeFormat("ar-EG", {
      hour: "2-digit", minute: "2-digit"
    }).format(new Date());

    if (!data.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "لسه مفيش رسائل. أول رسالة هتظهر هنا ✨";
      list.append(empty);
      showStatus(inboxStatus, "");
      return;
    }

    for (const item of data) {
      const card = document.createElement("article");
      card.className = "message-item";
      const meta = document.createElement("div");
      meta.className = "message-meta";
      const name = document.createElement("span");
      name.className = "message-sender";
      name.textContent = item.sender_name || "رسالة بدون اسم";
      const date = document.createElement("time");
      date.dateTime = item.created_at;
      date.textContent = formatDate(item.created_at);
      meta.append(name, date);

      const body = document.createElement("p");
      body.className = "message-body";
      body.textContent = item.message;

      const del = document.createElement("button");
      del.className = "delete-btn";
      del.type = "button";
      del.textContent = "حذف الرسالة";
      del.addEventListener("click", async () => {
        if (!confirm("متأكد إنك عايز تحذف الرسالة دي؟")) return;
        del.disabled = true;
        const { error: deleteError } = await client.from("messages").delete().eq("id", item.id);
        if (deleteError) {
          console.error(deleteError);
          del.disabled = false;
          showStatus(inboxStatus, "فشل حذف الرسالة.", "error");
        } else {
          await loadMessages();
        }
      });
      card.append(meta, body, del);
      list.append(card);
    }
    showStatus(inboxStatus, "");
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!client) {
      showStatus(loginStatus, "أضف بيانات Supabase في js/config.js أولاً.", "error");
      return;
    }
    loginButton.disabled = true;
    showStatus(loginStatus, "جاري تسجيل الدخول...");
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const { error } = await client.auth.signInWithPassword({ email, password });
    loginButton.disabled = false;
    if (error) {
      showStatus(loginStatus, "بيانات الدخول غير صحيحة أو الحساب غير مُفعّل.", "error");
      return;
    }
    showDashboard(true);
    await loadMessages();
  });

  document.getElementById("logout-btn").addEventListener("click", async () => {
    await client?.auth.signOut();
    showDashboard(false);
    loginForm.reset();
  });
  document.getElementById("refresh-btn").addEventListener("click", loadMessages);

  async function initialize() {
    if (!client) {
      showStatus(loginStatus, "أضف بيانات Supabase في js/config.js أولاً.", "error");
      return;
    }
    const { data: { session } } = await client.auth.getSession();
    showDashboard(Boolean(session));
    if (session) await loadMessages();
  }
  initialize();
})();
