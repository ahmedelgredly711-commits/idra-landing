// Demo requests go to this address (no backend yet: the form opens a mailto: link).
const CONFIG = {
  email: "contact@example.com",
};

const I18N = {
  en: {
    "meta.title": "IDRA | AI Pre-Sales Agents for Real Estate in Egypt",
    "meta.desc": "IDRA AI agents reply to real-estate leads on WhatsApp 24/7, qualify them and book confirmed viewings, then hand ready clients to your sales team. Now in early access.",
    "langBtn": "العربية",
    "skip": "Skip to content",
    "menu": "Menu",
    "nav.problem": "The problem",
    "nav.how": "How it works",
    "nav.features": "Features",
    "nav.who": "Who it's for",
    "cta.demo": "Request a Demo",
    "cta.how": "How it works",
    "hero.badge": "Now in early access",
    "hero.title": 'AI agents that turn WhatsApp leads into <span class="grad">confirmed viewings</span>',
    "hero.sub": "IDRA replies to every real-estate lead on WhatsApp, qualifies them and books the viewing. Your sales team meets clients who are ready and on their way.",
    "chat.label": "Example WhatsApp conversation with the IDRA agent",
    "chat.name": "IDRA Agent",
    "chat.status": "online · replies instantly",
    "chat.m1": "Hi, I saw your ad for apartments in New Cairo.",
    "chat.m2": "Welcome! What budget range and move-in time do you have in mind?",
    "chat.m3": "Around 5M EGP, ready within a year.",
    "chat.m4": "I have options that fit. Can you visit Saturday at 2 PM?",
    "chat.m5": "Yes, Saturday works.",
    "chat.m6": "✓ Viewing confirmed · handed to sales",
    "problem.eyebrow": "The problem",
    "problem.title": "Good leads are lost before sales ever talks to them",
    "problem.c1.t": "Slow replies",
    "problem.c1.d": "Leads message at night, on weekends and during busy hours. By the time someone answers, they have moved on.",
    "problem.c2.t": "Leads go cold",
    "problem.c2.d": "Interest fades fast. Without quick, consistent follow-up, warm leads turn cold and stop replying.",
    "problem.c3.t": "Time spent on unqualified leads",
    "problem.c3.d": "Sales teams spend hours on people with the wrong budget, location or timing instead of closing ready buyers.",
    "how.eyebrow": "How it works",
    "how.title": "From first message to confirmed viewing",
    "how.s1.t": "Lead messages on WhatsApp",
    "how.s1.d": "A lead reaches out from your ads, website or listings, at any hour.",
    "how.s2.t": "AI qualifies the lead",
    "how.s2.d": "The agent asks about budget, location and timing, following your company's rules.",
    "how.s3.t": "AI books and confirms the viewing",
    "how.s3.d": "It schedules a property viewing, sends reminders and confirms the client is coming.",
    "how.s4.t": "Sales receives a ready client",
    "how.s4.d": "Your team gets the full context and meets a qualified client at the viewing.",
    "features.eyebrow": "Features",
    "features.title": "Everything your pre-sales needs, on WhatsApp",
    "features.f1.t": "24/7 WhatsApp replies",
    "features.f1.d": "Every lead gets an instant, helpful answer in Arabic or English, day or night.",
    "features.f2.t": "Lead qualification",
    "features.f2.d": "Captures budget, preferred location, property type and timing before sales gets involved.",
    "features.f3.t": "Viewing booking & reminders",
    "features.f3.d": "Books viewings, sends reminders and confirms attendance so fewer visits are missed.",
    "features.f4.t": "Rules set per company",
    "features.f4.d": "Each company defines what the agent can say, offer and decide, along with its limits.",
    "features.f5.t": "Sales handoff",
    "features.f5.d": "Confirmed clients are handed to the right salesperson with the full conversation and details.",
    "features.f6.t": "Dashboard",
    "features.f6.d": "See conversations, lead status and booked viewings in one place.",
    "who.eyebrow": "Who it's for",
    "who.title": "Built for Egyptian real estate",
    "who.c1.t": "Real-estate developers",
    "who.c1.d": "Handle high lead volume from launches and campaigns, and send your sales team only buyers who are ready to visit the project.",
    "who.c2.t": "Brokerages",
    "who.c2.d": "Respond to every inquiry across many listings and let your brokers focus on viewings and closing deals.",
    "human.eyebrow": "Human + AI",
    "human.title": "AI supports your sales team. It doesn't replace it.",
    "human.d": "IDRA handles the repetitive first steps: replying, qualifying and scheduling. The handoff happens once the client has confirmed and is coming to the viewing. From there, your people build the relationship and close the deal.",
    "human.l1": "Your team stays in control of every client",
    "human.l2": "The agent follows the rules and limits you set",
    "human.l3": "Salespeople spend their time where it matters most",
    "demo.eyebrow": "Early access",
    "demo.title": "Request a demo",
    "demo.d": "IDRA is in early access. Tell us about your company and we'll show you how the agent works with your leads.",
    "form.name": "Full name",
    "form.company": "Company",
    "form.phone": "Phone",
    "form.email": "Work email",
    "form.type": "Company type",
    "form.type.ph": "Select…",
    "form.type.dev": "Real-estate developer",
    "form.type.broker": "Brokerage",
    "form.type.other": "Other",
    "form.submit": "Send request",
    "form.err": "Please fill in all fields with a valid email and phone number.",
    "form.ok": "Your email app should open with the details filled in. Just press send.",
    "mail.subject": "IDRA demo request",
    "footer.tag": "Perception Beyond Limits.",
    "footer.org": "IDRA Intelligence Group",
  },
  ar: {
    "meta.title": "IDRA | وكلاء ذكاء اصطناعي لما قبل البيع العقاري في مصر",
    "meta.desc": "وكلاء IDRA للذكاء الاصطناعي يردّون على عملاء العقارات عبر واتساب على مدار الساعة، ويؤهّلونهم ويحجزون معاينات مؤكدة، ثم يسلّمون عملاء جاهزين لفريق المبيعات. متاح الآن بالوصول المبكر.",
    "langBtn": "English",
    "skip": "انتقل إلى المحتوى",
    "menu": "القائمة",
    "nav.problem": "المشكلة",
    "nav.how": "كيف يعمل",
    "nav.features": "المزايا",
    "nav.who": "لمن صُمّم",
    "cta.demo": "اطلب عرضًا تجريبيًا",
    "cta.how": "كيف يعمل",
    "hero.badge": "متاح الآن بالوصول المبكر",
    "hero.title": 'وكلاء ذكاء اصطناعي يحوّلون عملاء واتساب إلى <span class="grad">معاينات مؤكدة</span>',
    "hero.sub": "يردّ IDRA على كل عميل عقاري عبر واتساب، ويؤهّله ويحجز له المعاينة. ويقابل فريق مبيعاتك عملاء جاهزين وفي طريقهم إليك.",
    "chat.label": "مثال لمحادثة واتساب مع وكيل IDRA",
    "chat.name": "وكيل IDRA",
    "chat.status": "متصل · يردّ فورًا",
    "chat.m1": "مرحبًا، شفت إعلانكم عن شقق في القاهرة الجديدة.",
    "chat.m2": "أهلًا بك! ما الميزانية المناسبة لك، ومتى تحتاج الاستلام؟",
    "chat.m3": "حوالي ٥ مليون جنيه، استلام خلال سنة.",
    "chat.m4": "لدينا خيارات مناسبة. هل يناسبك موعد معاينة يوم السبت الساعة ٢ ظهرًا؟",
    "chat.m5": "أيوه، السبت مناسب.",
    "chat.m6": "✓ تم تأكيد المعاينة · تم التسليم للمبيعات",
    "problem.eyebrow": "المشكلة",
    "problem.title": "عملاء جيدون يضيعون قبل أن يتحدث معهم فريق المبيعات",
    "problem.c1.t": "ردود متأخرة",
    "problem.c1.d": "يراسل العملاء ليلًا وفي العطلات وأوقات الذروة، وحين يصلهم الرد يكونون قد انتقلوا إلى غيرك.",
    "problem.c2.t": "العملاء يفقدون الاهتمام",
    "problem.c2.d": "الاهتمام يتراجع بسرعة. دون متابعة سريعة ومنتظمة، يبرد العميل المهتم ويتوقف عن الرد.",
    "problem.c3.t": "وقت يضيع مع عملاء غير مؤهلين",
    "problem.c3.d": "يقضي فريق المبيعات ساعات مع أشخاص لا تناسبهم الميزانية أو الموقع أو التوقيت بدلًا من إتمام الصفقات.",
    "how.eyebrow": "كيف يعمل",
    "how.title": "من أول رسالة حتى المعاينة المؤكدة",
    "how.s1.t": "العميل يراسل عبر واتساب",
    "how.s1.d": "يتواصل العميل من إعلاناتك أو موقعك أو قوائم وحداتك، في أي وقت.",
    "how.s2.t": "الذكاء الاصطناعي يؤهّل العميل",
    "how.s2.d": "يسأل الوكيل عن الميزانية والموقع والتوقيت، وفق قواعد شركتك.",
    "how.s3.t": "حجز المعاينة وتأكيد الحضور",
    "how.s3.d": "يحدد موعد المعاينة، ويرسل التذكيرات، ويتأكد من أن العميل قادم.",
    "how.s4.t": "المبيعات تستلم عميلًا جاهزًا",
    "how.s4.d": "يحصل فريقك على كل التفاصيل ويقابل عميلًا مؤهلًا في المعاينة.",
    "features.eyebrow": "المزايا",
    "features.title": "كل ما تحتاجه مرحلة ما قبل البيع، على واتساب",
    "features.f1.t": "ردود واتساب على مدار الساعة",
    "features.f1.d": "كل عميل يحصل على رد فوري ومفيد بالعربية أو الإنجليزية، ليلًا ونهارًا.",
    "features.f2.t": "تأهيل العملاء",
    "features.f2.d": "يجمع الميزانية والموقع المفضل ونوع الوحدة والتوقيت قبل تدخل فريق المبيعات.",
    "features.f3.t": "حجز المعاينات والتذكير بها",
    "features.f3.d": "يحجز المعاينات ويرسل التذكيرات ويؤكد الحضور لتقليل المعاينات الفائتة.",
    "features.f4.t": "قواعد خاصة بكل شركة",
    "features.f4.d": "كل شركة تحدد ما يمكن للوكيل قوله وتقديمه وتقريره، وحدوده.",
    "features.f5.t": "التسليم لفريق المبيعات",
    "features.f5.d": "يُسلَّم العميل المؤكد لمندوب المبيعات المناسب مع المحادثة الكاملة وكل التفاصيل.",
    "features.f6.t": "لوحة تحكم",
    "features.f6.d": "تابع المحادثات وحالة العملاء والمعاينات المحجوزة في مكان واحد.",
    "who.eyebrow": "لمن صُمّم",
    "who.title": "مصمم لسوق العقارات في مصر",
    "who.c1.t": "شركات التطوير العقاري",
    "who.c1.d": "تعامل مع الأعداد الكبيرة من العملاء خلال الإطلاقات والحملات، وأرسل لفريق مبيعاتك فقط المشترين الجاهزين لزيارة المشروع.",
    "who.c2.t": "شركات الوساطة العقارية",
    "who.c2.d": "ردّ على كل استفسار عبر جميع وحداتك المعروضة، ودع الوسطاء يركّزون على المعاينات وإتمام الصفقات.",
    "human.eyebrow": "الإنسان + الذكاء الاصطناعي",
    "human.title": "الذكاء الاصطناعي يدعم فريق مبيعاتك ولا يحلّ محله.",
    "human.d": "يتولى IDRA الخطوات الأولى المتكررة: الرد والتأهيل وتحديد المواعيد. ويتم التسليم عندما يؤكد العميل حضوره للمعاينة. ومن هناك، يبني فريقك العلاقة ويُتمّ الصفقة.",
    "human.l1": "فريقك يظل متحكمًا في كل عميل",
    "human.l2": "الوكيل يلتزم بالقواعد والحدود التي تضعها",
    "human.l3": "مندوبو المبيعات يقضون وقتهم فيما يهم فعلًا",
    "demo.eyebrow": "الوصول المبكر",
    "demo.title": "اطلب عرضًا تجريبيًا",
    "demo.d": "IDRA متاح حاليًا بالوصول المبكر. أخبرنا عن شركتك وسنريك كيف يعمل الوكيل مع عملائك.",
    "form.name": "الاسم بالكامل",
    "form.company": "الشركة",
    "form.phone": "رقم الهاتف",
    "form.email": "البريد الإلكتروني للعمل",
    "form.type": "نوع الشركة",
    "form.type.ph": "اختر…",
    "form.type.dev": "شركة تطوير عقاري",
    "form.type.broker": "شركة وساطة عقارية",
    "form.type.other": "أخرى",
    "form.submit": "أرسل الطلب",
    "form.err": "يرجى ملء جميع الحقول ببريد إلكتروني ورقم هاتف صحيحين.",
    "form.ok": "سيفتح تطبيق البريد لديك والتفاصيل مكتوبة. فقط اضغط إرسال.",
    "mail.subject": "طلب عرض تجريبي لـ IDRA",
    "footer.tag": "Perception Beyond Limits.",
    "footer.org": "IDRA Intelligence Group",
  },
};

const STORAGE_KEY = "idra-lang";
let lang = "en";

function getStoredLang() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "ar" || v === "en" ? v : null;
  } catch (e) {
    return null;
  }
}

function storeLang(v) {
  try {
    localStorage.setItem(STORAGE_KEY, v);
  } catch (e) {
    /* storage unavailable: ignore */
  }
}

function applyLang(next) {
  lang = next;
  const t = I18N[lang];
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t["meta.title"];
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t["meta.desc"]);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t[el.dataset.i18n];
    if (v === undefined) return;
    if (v.includes("<")) el.innerHTML = v; // only trusted strings from I18N
    else el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const v = t[el.dataset.i18nAria];
    if (v !== undefined) el.setAttribute("aria-label", v);
  });

  const btn = document.getElementById("lang-toggle");
  btn.textContent = t.langBtn;
  btn.lang = lang === "ar" ? "en" : "ar";

  const status = document.getElementById("form-status");
  if (status) { status.textContent = ""; status.classList.remove("is-error"); }
}

function initNav() {
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("nav-menu");
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
  });
}

function initForm() {
  const form = document.getElementById("demo-form");
  const status = document.getElementById("form-status");
  const phoneOk = (v) => /^[+\d][\d\s()-]{6,}$/.test(v.trim());

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = I18N[lang];
    const fields = [...form.querySelectorAll("input, select")];
    let firstBad = null;
    fields.forEach((f) => {
      const ok = f.checkValidity() && f.value.trim() !== "" && (f.type !== "tel" || phoneOk(f.value));
      f.setAttribute("aria-invalid", String(!ok));
      if (!ok && !firstBad) firstBad = f;
    });
    if (firstBad) {
      status.textContent = t["form.err"];
      status.classList.add("is-error");
      firstBad.focus();
      return;
    }

    const d = Object.fromEntries(new FormData(form));
    const typeLabel = form.querySelector(`#f-type option[value="${d.type}"]`).textContent;
    const body = [
      `${t["form.name"]}: ${d.name.trim()}`,
      `${t["form.company"]}: ${d.company.trim()}`,
      `${t["form.phone"]}: ${d.phone.trim()}`,
      `${t["form.email"]}: ${d.email.trim()}`,
      `${t["form.type"]}: ${typeLabel}`,
    ].join("\n");
    const subject = `${t["mail.subject"]} - ${d.company.trim()}`;

    status.classList.remove("is-error");
    status.textContent = t["form.ok"];
    window.location.href =
      `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") e.target.removeAttribute("aria-invalid");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const stored = getStoredLang();
  if (stored && stored !== "en") applyLang(stored);
  else if (stored === "en") lang = "en";

  document.getElementById("lang-toggle").addEventListener("click", () => {
    const next = lang === "en" ? "ar" : "en";
    applyLang(next);
    storeLang(next);
  });

  initNav();
  initForm();
});
