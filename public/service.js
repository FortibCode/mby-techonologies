const translations = {
    fr: {
      title: "Contactez-nous",
      whatsapp: "WhatsApp",
      email: "Email",
      phone: "Téléphone",
      selectLabel: "Choisissez la langue :"
    },
    en: {
      title: "Contact Us",
      whatsapp: "WhatsApp",
      email: "Email",
      phone: "Phone",
      selectLabel: "Select Language:"
    },
    es: {
      title: "Contáctenos",
      whatsapp: "WhatsApp",
      email: "Correo electrónico",
      phone: "Teléfono",
      selectLabel: "Selecciona idioma:"
    },
    de: {
      title: "Kontaktieren Sie uns",
      whatsapp: "WhatsApp",
      email: "E-Mail",
      phone: "Telefon",
      selectLabel: "Sprache auswählen:"
    },
    it: {
      title: "Contattaci",
      whatsapp: "WhatsApp",
      email: "Email",
      phone: "Telefono",
      selectLabel: "Seleziona la lingua:"
    },
    pt: {
      title: "Contate-nos",
      whatsapp: "WhatsApp",
      email: "Email",
      phone: "Telefone",
      selectLabel: "Selecione o idioma:"
    },
    ru: {
      title: "Свяжитесь с нами",
      whatsapp: "WhatsApp",
      email: "Эл. почта",
      phone: "Телефон",
      selectLabel: "Выберите язык:"
    },
    zh: {
      title: "联系我们",
      whatsapp: "WhatsApp",
      email: "电子邮件",
      phone: "电话",
      selectLabel: "选择语言："
    },
    ja: {
      title: "お問い合わせ",
      whatsapp: "WhatsApp",
      email: "メール",
      phone: "電話",
      selectLabel: "言語を選択："
    },
    ar: {
      title: "اتصل بنا",
      whatsapp: "واتساب",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      selectLabel: "اختر اللغة:"
    }
  };

  const elements = {
    title: document.getElementById('title'),
    whatsapp: document.getElementById('whatsapp'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    selectLabel: document.getElementById('select-label'),
    languageSelect: document.getElementById('language-select'),
  };

  function updateLanguage(lang) {
    const t = translations[lang];
    elements.title.textContent = t.title;
    elements.whatsapp.innerHTML = `<span class="fw-bold text-success"><strong>${t.whatsapp} :</strong></span> <a href="https://wa.me/242067567566" target="_blank" rel="noopener" class="contact-link text-decoration-none">+242 067567566</a>`;
    elements.email.innerHTML = `<span class="fw-bold text-success"><strong>${t.email} :</strong></span> <a href="mailto:compt@gmails.com" class="contact-link text-decoration-none">compt@gmail.com</a>`;
    elements.phone.innerHTML = `<span class="fw-bold text-success"><strong>${t.phone} :</strong></span> <a href="tel:+242066666675" class="contact-link text-decoration-none">+242 066666675</a>`;
    elements.selectLabel.textContent = t.selectLabel;
  }

  elements.languageSelect.addEventListener('change', (e) => {
    updateLanguage(e.target.value);
  });

  // Initialiser en français
  updateLanguage('fr');




