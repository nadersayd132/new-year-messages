
(() => {
  const form = document.getElementById("message-form");
  if (!form) return;

  const sender = document.getElementById("sender");
  const message = document.getElementById("message");
  const counter = document.getElementById("char-count");
  const status = document.getElementById("form-status");
  const button = document.getElementById("send-btn");

  message.addEventListener("input", () => {
    counter.textContent = `${message.value.length} / 1500`;
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    status.className = "status";
    status.textContent = "";

    if (document.getElementById("website").value) return;

    const text = message.value.trim();
    const name = sender.value.trim();

    if (text.length < 2 || text.length > 1500) {
      status.className = "status error";
      status.textContent =
        "اكتب رسالة من حرفين على الأقل وبحد أقصى 1500 حرف.";
      return;
    }

    if (name.length > 60) {
      status.className = "status error";
      status.textContent = "الاسم طويل جداً.";
      return;
    }

    if (!window.supabaseClient) {
      status.className = "status error";
      status.textContent =
        "الموقع لم يتم ربطه بقاعدة البيانات بعد. راجع إعدادات Supabase.";
      return;
    }

    button.disabled = true;
    button.querySelector("span").textContent = "جاري الإرسال...";

    try {
      const { error } = await window.supabaseClient
        .from("messages")
        .insert({
          sender_name: name || null,
          message: text
        });

      if (error) throw error;

      // إخفاء النموذج بعد نجاح الإرسال
      form.hidden = true;

      // عرض رسالة التأكيد
      const successMessage = document.getElementById("successMessage");

      if (successMessage) {
        successMessage.hidden = false;
      } else {
        status.className = "status success";
        status.textContent =
          "تم إرسال رسالتك بنجاح! وصلت رسالتك، وشكرًا إنك شاركتني لحظة من ذكريات السنة الجديدة ❤️";
      }

    } catch (error) {
      console.error(error);

      status.className = "status error";
      status.textContent =
        "حصلت مشكلة أثناء الإرسال. حاول مرة تانية.";

      button.disabled = false;
      button.querySelector("span").textContent = "إرسال الرسالة";
    }
  });
})();
