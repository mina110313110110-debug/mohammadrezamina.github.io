// انتخاب دکمه تغییر زبان
const langButton = document.getElementById("lang-switch");

// ذخیره محتوای فارسی و انگلیسی
const faContent = {
    title: "محمدرضا مینا",
    subtitle: "دین‌پژوه و مبلغ اسلام",
    aboutTitle: "درباره من",
    aboutText: `بسم الله الرحمن الرحیم  
من محمدرضا مینا هستم، دین‌پژوه و مبلغ دین اسلام.  
هدف من گسترش معارف اسلامی و ایجاد ارتباط مؤثر میان مفاهیم دینی و زندگی روزمره است.`,
    contactTitle: "ارتباط با من",
    email: "ایمیل: info@example.com",
    footer: "© ۲۰۲۵ محمدرضا مینا. همه حقوق محفوظ است.",
    button: "English"
};

const enContent = {
    title: "Mohammadreza Mina",
    subtitle: "Islamic Scholar & Preacher",
    aboutTitle: "About Me",
    aboutText: `In the name of Allah, the Most Gracious, the Most Merciful.  
I am Mohammadreza Mina, an Islamic scholar and preacher.  
My goal is to spread Islamic teachings and connect religious values with daily life.`,
    contactTitle: "Contact Me",
    email: "Email: info@example.com",
    footer: "© 2025 Mohammadreza Mina. All rights reserved.",
    button: "فارسی"
};

// حالت فعلی زبان
let currentLang = "fa";

// تغییر زبان با کلیک دکمه
langButton.addEventListener("click", () => {
    if (currentLang === "fa") {
        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";
        document.querySelector("h1").textContent = enContent.title;
        document.querySelector("h2").textContent = enContent.subtitle;
        document.getElementById("about").querySelector("h3").textContent = enContent.aboutTitle;
        document.getElementById("about").querySelector("p").textContent = enContent.aboutText;
        document.getElementById("contact").querySelector("h3").textContent = enContent.contactTitle;
        document.getElementById("contact").querySelector("p").innerHTML = `<a href="mailto:info@example.com">${enContent.email}</a>`;
        document.querySelector("footer p").textContent = enContent.footer;
        langButton.textContent = enContent.button;
        currentLang = "en";
    } else {
        document.documentElement.lang = "fa";
        document.documentElement.dir = "rtl";
        document.querySelector("h1").textContent = faContent.title;
        document.querySelector("h2").textContent = faContent.subtitle;
        document.getElementById("about").querySelector("h3").textContent = faContent.aboutTitle;
        document.getElementById("about").querySelector("p").innerHTML = faContent.aboutText.replace(/\n/g, "<br>");
        document.getElementById("contact").querySelector("h3").textContent = faContent.contactTitle;
        document.getElementById("contact").querySelector("p").innerHTML = `${faContent.email}`;
        document.querySelector("footer p").textContent = faContent.footer;
        langButton.textContent = faContent.button;
        currentLang = "fa";
    }
});
