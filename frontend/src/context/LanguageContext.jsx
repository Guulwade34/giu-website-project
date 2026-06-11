import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext();

const translations = {
  EN: {
    university: "Gedo International University",
    slogan: "Excellence Through Knowledge",
    applyNow: "Apply Now",

    navHome: "Home",
    navAbout: "About",
    navAcademics: "Academics",
    navAdmissions: "Admissions",
    navResearch: "Research",
    navNews: "News",
    navGallery: "Gallery",
    navAlumni: "Alumni",
    navStaff: "Staff",
    navContact: "Contact",

    homeTitle: "Build Your Future With Quality Education",
    homeText:
      "GIU provides modern education, practical skills, and academic excellence to prepare students for leadership and global success.",
    explorePrograms: "Explore Programs",

    aboutTitle: "About Gedo International University",
    academicsTitle: "Academic Programs",
    admissionsTitle: "Admissions",
    researchTitle: "Research & Innovation",
    newsTitle: "News & Events",
    staffTitle: "Academic Staff",
    contactTitle: "Contact GIU",

    footerText:
      "A modern university committed to academic excellence, innovation, and community development.",
    quickLinks: "Quick Links",
    contact: "Contact",
    newsletter: "Stay Updated",
    newsletterText:
      "Subscribe for admissions updates, events, news, and announcements.",
    emailPlaceholder: "Enter your email",
    rights: "All rights reserved.",
    address: "Gedo, Somalia",
  },

  SO: {
    university: "Jaamacadda Caalamiga ah ee Gedo",
    slogan: "Heer Sare oo Aqoon ah",
    applyNow: "Hadda Codso",

    navHome: "Bogga Hore",
    navAbout: "Nagu Saabsan",
    navAcademics: "Waxbarashada",
    navAdmissions: "Isdiiwaangelin",
    navResearch: "Cilmi-baaris",
    navNews: "Warar",
    navGallery: "Sawirro",
    navAlumni: "Qalin-jabiyayaal",
    navStaff: "Macallimiin",
    navContact: "Xiriir",

    homeTitle: "Mustaqbalkaaga Ku Dhis Waxbarasho Tayo Leh",
    homeText:
      "GIU waxay bixisaa waxbarasho casri ah, xirfado la taaban karo, iyo tayo aqooneed.",
    explorePrograms: "Eeg Barnaamijyada",

    aboutTitle: "Ku Saabsan Jaamacadda Caalamiga ah ee Gedo",
    academicsTitle: "Barnaamijyada Waxbarashada",
    admissionsTitle: "Isdiiwaangelinta",
    researchTitle: "Cilmi-baaris & Hal-abuur",
    newsTitle: "Wararka & Dhacdooyinka",
    staffTitle: "Macallimiinta Jaamacadda",
    contactTitle: "La Xiriir GIU",

    footerText:
      "Jaamacad casri ah oo u taagan tayada waxbarashada, hal-abuurka, iyo horumarinta bulshada.",
    quickLinks: "Xiriirro Degdeg ah",
    contact: "Xiriir",
    newsletter: "La Soco Wararka",
    newsletterText:
      "Isdiiwaangeli si aad u hesho ogeysiisyada iyo wararka jaamacadda.",
    emailPlaceholder: "Geli email-kaaga",
    rights: "Xuquuqda way dhowran tahay.",
    address: "Gedo, Soomaaliya",
  },

  AR: {
    university: "جامعة جدو الدولية",
    slogan: "التميز من خلال المعرفة",
    applyNow: "قدّم الآن",

    navHome: "الرئيسية",
    navAbout: "من نحن",
    navAcademics: "الأكاديميات",
    navAdmissions: "القبول",
    navResearch: "البحث العلمي",
    navNews: "الأخبار",
    navGallery: "المعرض",
    navAlumni: "الخريجون",
    navStaff: "الهيئة الأكاديمية",
    navContact: "اتصل بنا",

    homeTitle: "ابنِ مستقبلك بتعليم عالي الجودة",
    homeText:
      "تقدم GIU تعليماً حديثاً ومهارات عملية وتميزاً أكاديمياً لإعداد قادة المستقبل.",
    explorePrograms: "استكشف البرامج",

    aboutTitle: "عن جامعة جدو الدولية",
    academicsTitle: "البرامج الأكاديمية",
    admissionsTitle: "القبول",
    researchTitle: "البحث والابتكار",
    newsTitle: "الأخبار والفعاليات",
    staffTitle: "الهيئة الأكاديمية",
    contactTitle: "اتصل بـ GIU",

    footerText:
      "جامعة حديثة ملتزمة بالتميز الأكاديمي والابتكار وخدمة المجتمع.",
    quickLinks: "روابط سريعة",
    contact: "اتصل بنا",
    newsletter: "ابقَ على اطلاع",
    newsletterText:
      "اشترك للحصول على أخبار القبول والفعاليات والإعلانات الجامعية.",
    emailPlaceholder: "أدخل بريدك الإلكتروني",
    rights: "جميع الحقوق محفوظة.",
    address: "جدو، الصومال",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "EN"
  );

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.dir = language === "AR" ? "rtl" : "ltr";
    document.documentElement.lang = language.toLowerCase();
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}