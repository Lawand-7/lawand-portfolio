import type { Lang } from "./config";

// 📝 كل النصوص المترجمة — عدّل المحتوى لكل لغة من هنا

export type ServiceItem = {
  id: string;
  icon: "mobile" | "globe" | "server" | "code";
  title: string;
  description: string;
  points: string[];
};

export type PlanItem = {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  featured: boolean;
  features: string[];
};

export type PostItem = {
  id: string;
  image: string;
  href: string;
  title: string;
  excerpt: string;
  date: string;
};

export type Dict = {
  nav: { home: string; services: string; blog: string; about: string };
  common: { contact: string };
  hero: {
    role: string;
    headline: string;
    subline: string;
    ctaServices: string;
    ctaContact: string;
  };
  skills: {
    tags: string[];
    stats: { value: string; label: string }[];
  };
  services: {
    title: string;
    subtitle: string;
    cta: string;
    items: ServiceItem[];
  };
  pricing: {
    title: string;
    subtitle: string;
    featuredBadge: string;
    cta: string;
    items: PlanItem[];
  };
  blog: {
    title: string;
    subtitle: string;
    readMore: string;
    all: string;
    prev: string;
    next: string;
    items: PostItem[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    empty: string;
    swipe: string;
    prev: string;
    next: string;
  };
  footer: {
    title: string;
    desc: string;
    whatsappBtn: string;
    quickLinks: string;
    follow: string;
    rights: string;
  };
  switcher: { label: string };
};

// صور المقالات (مشتركة بين اللغات)
const postImages = {
  flutter:
    "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=800&auto=format&fit=crop",
  rtl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop",
  supabase:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
  appstore:
    "https://images.unsplash.com/photo-1481487196290-c152efe083f5?q=80&w=800&auto=format&fit=crop",
};

export const dictionaries: Record<Lang, Dict> = {
  // ===================== العربية =====================
  ar: {
    nav: { home: "الرئيسية", services: "الخدمات", blog: "المدونة", about: "عني" },
    common: { contact: "تواصل معي" },
    hero: {
      role: "مطوّر تطبيقات",
      headline: "أساعدك في بناء تطبيقك من الفكرة إلى المتجر",
      subline:
        "أطوّر تطبيقات جوال وويب سريعة وأنيقة، متعددة اللغات وبدعم كامل للعربية، مع ربطها بأنظمة Backend موثوقة.",
      ctaServices: "تفاصيل الخدمات",
      ctaContact: "تواصل معي",
    },
    skills: {
      tags: [
        "Flutter",
        "React",
        "تطبيقات iOS",
        "تطبيقات Android",
        "Backend",
        "تعدّد اللغات (RTL)",
      ],
      stats: [
        { value: "+40", label: "مشروع منجز" },
        { value: "+30", label: "عميل سعيد" },
        { value: "+5", label: "سنوات خبرة" },
      ],
    },
    services: {
      title: "خدماتي",
      subtitle: "حلول متكاملة لبناء تطبيقك من الفكرة إلى المتجر",
      cta: "لنعمل معاً",
      items: [
        {
          id: "mobile-apps",
          icon: "mobile",
          title: "تطوير تطبيقات الجوال (Flutter)",
          description:
            "تطبيق واحد يعمل على iOS و Android بأداء أصلي وتصميم أنيق يناسب علامتك التجارية.",
          points: [
            "كود واحد لمنصتي iOS و Android",
            "أداء سلس وتصميم احترافي",
            "نشر التطبيق على App Store و Google Play",
          ],
        },
        {
          id: "multilingual-rtl",
          icon: "globe",
          title: "تطبيقات متعددة اللغات ودعم RTL",
          description:
            "دعم كامل للعربية واتجاه RTL مع إمكانية إضافة لغات أخرى بسهولة وبتجربة استخدام متقنة.",
          points: [
            "دعم كامل للعربية واتجاه RTL",
            "إضافة لغات متعددة بسهولة",
            "تجربة استخدام متناسقة لكل اللغات",
          ],
        },
        {
          id: "backend",
          icon: "server",
          title: "ربط Backend (Supabase / APIs)",
          description:
            "ربط تطبيقك بقاعدة بيانات وأنظمة مصادقة وواجهات API موثوقة وقابلة للتوسّع.",
          points: [
            "قواعد بيانات ومصادقة آمنة",
            "تكامل مع Supabase و REST APIs",
            "إشعارات فورية وتخزين سحابي",
          ],
        },
        {
          id: "web",
          icon: "code",
          title: "تطوير الويب",
          description:
            "مواقع وتطبيقات ويب سريعة ومتجاوبة باستخدام Next.js و React مع أفضل ممارسات الأداء و SEO.",
          points: [
            "مواقع سريعة ومتجاوبة بالكامل",
            "تحسين الظهور في محركات البحث",
            "لوحات تحكم وتطبيقات ويب تفاعلية",
          ],
        },
      ],
    },
    pricing: {
      title: "الباقات والأسعار",
      subtitle: "اختر الباقة المناسبة لمشروعك — وكل التفاصيل قابلة للتخصيص",
      featuredBadge: "الأكثر طلباً",
      cta: "احجز الباقة",
      items: [
        {
          id: "basic",
          name: "الباقة الأساسية",
          price: "٢٥٠$",
          period: "شهرياً",
          description: "بداية مثالية للمشاريع الصغيرة والأفكار الجديدة.",
          featured: false,
          features: [
            "تطبيق بشاشات أساسية",
            "دعم لغة واحدة",
            "تصميم جاهز قابل للتخصيص",
            "دعم فني لمدة أسبوع",
            "تسليم خلال أسبوعين",
          ],
        },
        {
          id: "pro",
          name: "الباقة الاحترافية",
          price: "٤٥٠$",
          period: "شهرياً",
          description: "الخيار الأنسب لمعظم المشاريع التي تريد النمو.",
          featured: true,
          features: [
            "تطبيق متكامل لـ iOS و Android",
            "دعم متعدد اللغات و RTL",
            "ربط Backend (Supabase)",
            "تصميم مخصّص لعلامتك التجارية",
            "دعم فني لمدة شهر",
            "نشر على المتاجر",
          ],
        },
        {
          id: "advanced",
          name: "الباقة المتقدمة",
          price: "٨٠٠$",
          period: "شهرياً",
          description: "حلول متكاملة للمشاريع الكبيرة والشركات.",
          featured: false,
          features: [
            "كل مميزات الباقة الاحترافية",
            "لوحة تحكم إدارية (Web)",
            "تكاملات وواجهات API مخصّصة",
            "إشعارات فورية ومدفوعات",
            "أولوية في الدعم والتطوير",
            "صيانة وتحديثات مستمرة",
          ],
        },
      ],
    },
    blog: {
      title: "أفكار وتدوينات",
      subtitle: "مقالات من خبرتي في تطوير التطبيقات",
      readMore: "اقرأ المزيد",
      all: "كل المقالات",
      prev: "السابق",
      next: "التالي",
      items: [
        {
          id: "flutter-vs-native",
          image: postImages.flutter,
          href: "#",
          title: "Flutter أم التطوير الأصلي؟ متى تختار كلاً منهما",
          excerpt:
            "مقارنة عملية تساعدك على اختيار التقنية المناسبة لتطبيقك القادم بناءً على الميزانية والوقت.",
          date: "١٢ يونيو ٢٠٢٦",
        },
        {
          id: "rtl-best-practices",
          image: postImages.rtl,
          href: "#",
          title: "أفضل الممارسات لدعم العربية و RTL في التطبيقات",
          excerpt:
            "نصائح من واقع التجربة لبناء واجهات عربية متقنة تتجنّب الأخطاء الشائعة في الاتجاه والخطوط.",
          date: "٢ يونيو ٢٠٢٦",
        },
        {
          id: "supabase-backend",
          image: postImages.supabase,
          href: "#",
          title: "بناء Backend سريع لتطبيقك باستخدام Supabase",
          excerpt:
            "دليل مبسّط لإطلاق قاعدة بيانات ومصادقة وتخزين سحابي لتطبيقك في وقت قياسي.",
          date: "٢٤ مايو ٢٠٢٦",
        },
        {
          id: "app-store-launch",
          image: postImages.appstore,
          href: "#",
          title: "خطوات نشر تطبيقك على App Store و Google Play",
          excerpt:
            "قائمة تحقّق كاملة تضمن قبول تطبيقك من أول مرة وتجنّبك الرفض الشائع من المتاجر.",
          date: "١٠ مايو ٢٠٢٦",
        },
      ],
    },
    testimonials: {
      title: "آراء العملاء",
      subtitle: "ماذا قال من تعاملوا معي",
      empty: "قريباً — آراء عملائي ستظهر هنا.",
      swipe: "اسحب لرؤية المزيد ←",
      prev: "السابق",
      next: "التالي",
    },
    footer: {
      title: "تواصل معي",
      desc: "لديك فكرة تطبيق؟ لنحوّلها إلى منتج حقيقي. راسلني الآن وسأرد عليك بأسرع وقت.",
      whatsappBtn: "راسلني واتساب",
      quickLinks: "روابط سريعة",
      follow: "تابعني",
      rights: "جميع الحقوق محفوظة.",
    },
    switcher: { label: "اللغة" },
  },

  // ===================== English =====================
  en: {
    nav: { home: "Home", services: "Services", blog: "Blog", about: "About" },
    common: { contact: "Contact me" },
    hero: {
      role: "App Developer",
      headline: "I help you build your app — from idea to the store",
      subline:
        "I build fast, elegant mobile and web apps — multilingual with full RTL support — connected to reliable backends.",
      ctaServices: "View services",
      ctaContact: "Contact me",
    },
    skills: {
      tags: [
        "Flutter",
        "React",
        "iOS apps",
        "Android apps",
        "Backend",
        "Multilingual (RTL)",
      ],
      stats: [
        { value: "+40", label: "Projects delivered" },
        { value: "+30", label: "Happy clients" },
        { value: "+5", label: "Years of experience" },
      ],
    },
    services: {
      title: "My Services",
      subtitle: "End-to-end solutions to build your app from idea to store",
      cta: "Let's work together",
      items: [
        {
          id: "mobile-apps",
          icon: "mobile",
          title: "Mobile app development (Flutter)",
          description:
            "One app that runs on both iOS and Android with native performance and an elegant design that fits your brand.",
          points: [
            "One codebase for iOS and Android",
            "Smooth performance and professional design",
            "Publishing to the App Store and Google Play",
          ],
        },
        {
          id: "multilingual-rtl",
          icon: "globe",
          title: "Multilingual apps & RTL support",
          description:
            "Full Arabic and RTL support with the ability to easily add more languages and a polished user experience.",
          points: [
            "Full Arabic and RTL support",
            "Easily add multiple languages",
            "A consistent experience across all languages",
          ],
        },
        {
          id: "backend",
          icon: "server",
          title: "Backend integration (Supabase / APIs)",
          description:
            "Connect your app to a reliable, scalable database, authentication and APIs.",
          points: [
            "Secure databases and authentication",
            "Integration with Supabase and REST APIs",
            "Realtime notifications and cloud storage",
          ],
        },
        {
          id: "web",
          icon: "code",
          title: "Web development",
          description:
            "Fast, responsive websites and web apps built with Next.js and React, following best practices for performance and SEO.",
          points: [
            "Fast, fully responsive websites",
            "Improved search engine visibility",
            "Dashboards and interactive web apps",
          ],
        },
      ],
    },
    pricing: {
      title: "Plans & Pricing",
      subtitle: "Choose the plan that fits your project — every detail is customizable",
      featuredBadge: "Most popular",
      cta: "Book this plan",
      items: [
        {
          id: "basic",
          name: "Basic plan",
          price: "$250",
          period: "month",
          description: "A perfect start for small projects and new ideas.",
          featured: false,
          features: [
            "App with core screens",
            "Single language support",
            "Ready-made customizable design",
            "One week of support",
            "Delivery within two weeks",
          ],
        },
        {
          id: "pro",
          name: "Professional plan",
          price: "$450",
          period: "month",
          description: "The best fit for most projects that want to grow.",
          featured: true,
          features: [
            "Complete app for iOS and Android",
            "Multilingual & RTL support",
            "Backend integration (Supabase)",
            "Custom design for your brand",
            "One month of support",
            "Publishing to the stores",
          ],
        },
        {
          id: "advanced",
          name: "Advanced plan",
          price: "$800",
          period: "month",
          description: "Complete solutions for large projects and companies.",
          featured: false,
          features: [
            "Everything in the Professional plan",
            "Admin dashboard (Web)",
            "Custom integrations and APIs",
            "Realtime notifications and payments",
            "Priority support and development",
            "Ongoing maintenance and updates",
          ],
        },
      ],
    },
    blog: {
      title: "Ideas & Articles",
      subtitle: "Articles from my experience in app development",
      readMore: "Read more",
      all: "All articles",
      prev: "Previous",
      next: "Next",
      items: [
        {
          id: "flutter-vs-native",
          image: postImages.flutter,
          href: "#",
          title: "Flutter or native? When to choose each",
          excerpt:
            "A practical comparison to help you pick the right tech for your next app based on budget and time.",
          date: "12 June 2026",
        },
        {
          id: "rtl-best-practices",
          image: postImages.rtl,
          href: "#",
          title: "Best practices for Arabic & RTL support in apps",
          excerpt:
            "Hands-on tips to build polished Arabic interfaces and avoid common direction and font mistakes.",
          date: "2 June 2026",
        },
        {
          id: "supabase-backend",
          image: postImages.supabase,
          href: "#",
          title: "Build a fast backend for your app with Supabase",
          excerpt:
            "A simple guide to launch a database, authentication and cloud storage in record time.",
          date: "24 May 2026",
        },
        {
          id: "app-store-launch",
          image: postImages.appstore,
          href: "#",
          title: "Steps to publish your app on the App Store & Google Play",
          excerpt:
            "A complete checklist to get your app approved the first time and avoid common rejections.",
          date: "10 May 2026",
        },
      ],
    },
    testimonials: {
      title: "Client Reviews",
      subtitle: "What people who worked with me said",
      empty: "Coming soon — my clients' reviews will appear here.",
      swipe: "Swipe to see more →",
      prev: "Previous",
      next: "Next",
    },
    footer: {
      title: "Contact me",
      desc: "Have an app idea? Let's turn it into a real product. Message me now and I'll reply quickly.",
      whatsappBtn: "Message me on WhatsApp",
      quickLinks: "Quick links",
      follow: "Follow me",
      rights: "All rights reserved.",
    },
    switcher: { label: "Language" },
  },

  // ===================== Deutsch =====================
  de: {
    nav: { home: "Startseite", services: "Leistungen", blog: "Blog", about: "Über mich" },
    common: { contact: "Kontakt" },
    hero: {
      role: "App-Entwickler",
      headline: "Ich helfe dir, deine App zu bauen — von der Idee bis in den Store",
      subline:
        "Ich entwickle schnelle, elegante Mobile- und Web-Apps — mehrsprachig mit voller RTL-Unterstützung — angebunden an zuverlässige Backends.",
      ctaServices: "Leistungen ansehen",
      ctaContact: "Kontakt",
    },
    skills: {
      tags: [
        "Flutter",
        "React",
        "iOS-Apps",
        "Android-Apps",
        "Backend",
        "Mehrsprachig (RTL)",
      ],
      stats: [
        { value: "+40", label: "Abgeschlossene Projekte" },
        { value: "+30", label: "Zufriedene Kunden" },
        { value: "+5", label: "Jahre Erfahrung" },
      ],
    },
    services: {
      title: "Meine Leistungen",
      subtitle: "Komplettlösungen, um deine App von der Idee bis in den Store zu bauen",
      cta: "Lass uns zusammenarbeiten",
      items: [
        {
          id: "mobile-apps",
          icon: "mobile",
          title: "Mobile App-Entwicklung (Flutter)",
          description:
            "Eine App, die auf iOS und Android mit nativer Performance und einem eleganten, zu deiner Marke passenden Design läuft.",
          points: [
            "Eine Codebasis für iOS und Android",
            "Flüssige Performance und professionelles Design",
            "Veröffentlichung im App Store und bei Google Play",
          ],
        },
        {
          id: "multilingual-rtl",
          icon: "globe",
          title: "Mehrsprachige Apps & RTL-Unterstützung",
          description:
            "Volle Arabisch- und RTL-Unterstützung mit der Möglichkeit, einfach weitere Sprachen hinzuzufügen, und einer ausgefeilten Nutzererfahrung.",
          points: [
            "Volle Arabisch- und RTL-Unterstützung",
            "Einfaches Hinzufügen mehrerer Sprachen",
            "Konsistente Erfahrung in allen Sprachen",
          ],
        },
        {
          id: "backend",
          icon: "server",
          title: "Backend-Anbindung (Supabase / APIs)",
          description:
            "Verbinde deine App mit einer zuverlässigen, skalierbaren Datenbank, Authentifizierung und APIs.",
          points: [
            "Sichere Datenbanken und Authentifizierung",
            "Integration mit Supabase und REST-APIs",
            "Echtzeit-Benachrichtigungen und Cloud-Speicher",
          ],
        },
        {
          id: "web",
          icon: "code",
          title: "Web-Entwicklung",
          description:
            "Schnelle, responsive Websites und Web-Apps mit Next.js und React, nach Best Practices für Performance und SEO.",
          points: [
            "Schnelle, voll responsive Websites",
            "Bessere Sichtbarkeit in Suchmaschinen",
            "Dashboards und interaktive Web-Apps",
          ],
        },
      ],
    },
    pricing: {
      title: "Pakete & Preise",
      subtitle: "Wähle das passende Paket für dein Projekt — alle Details sind anpassbar",
      featuredBadge: "Am beliebtesten",
      cta: "Paket buchen",
      items: [
        {
          id: "basic",
          name: "Basis-Paket",
          price: "250 $",
          period: "Monat",
          description: "Ein perfekter Start für kleine Projekte und neue Ideen.",
          featured: false,
          features: [
            "App mit Kern-Screens",
            "Unterstützung einer Sprache",
            "Fertiges, anpassbares Design",
            "Eine Woche Support",
            "Lieferung innerhalb von zwei Wochen",
          ],
        },
        {
          id: "pro",
          name: "Professional-Paket",
          price: "450 $",
          period: "Monat",
          description: "Die beste Wahl für die meisten Projekte, die wachsen wollen.",
          featured: true,
          features: [
            "Komplette App für iOS und Android",
            "Mehrsprachig & RTL-Unterstützung",
            "Backend-Anbindung (Supabase)",
            "Individuelles Design für deine Marke",
            "Ein Monat Support",
            "Veröffentlichung in den Stores",
          ],
        },
        {
          id: "advanced",
          name: "Advanced-Paket",
          price: "800 $",
          period: "Monat",
          description: "Komplettlösungen für große Projekte und Unternehmen.",
          featured: false,
          features: [
            "Alles aus dem Professional-Paket",
            "Admin-Dashboard (Web)",
            "Individuelle Integrationen und APIs",
            "Echtzeit-Benachrichtigungen und Zahlungen",
            "Priorisierter Support und Entwicklung",
            "Laufende Wartung und Updates",
          ],
        },
      ],
    },
    blog: {
      title: "Ideen & Artikel",
      subtitle: "Artikel aus meiner Erfahrung in der App-Entwicklung",
      readMore: "Mehr lesen",
      all: "Alle Artikel",
      prev: "Zurück",
      next: "Weiter",
      items: [
        {
          id: "flutter-vs-native",
          image: postImages.flutter,
          href: "#",
          title: "Flutter oder nativ? Wann du was wählen solltest",
          excerpt:
            "Ein praktischer Vergleich, der dir hilft, die richtige Technologie für deine nächste App nach Budget und Zeit zu wählen.",
          date: "12. Juni 2026",
        },
        {
          id: "rtl-best-practices",
          image: postImages.rtl,
          href: "#",
          title: "Best Practices für Arabisch- & RTL-Unterstützung in Apps",
          excerpt:
            "Praxisnahe Tipps für ausgefeilte arabische Oberflächen, die häufige Fehler bei Richtung und Schrift vermeiden.",
          date: "2. Juni 2026",
        },
        {
          id: "supabase-backend",
          image: postImages.supabase,
          href: "#",
          title: "Baue ein schnelles Backend für deine App mit Supabase",
          excerpt:
            "Eine einfache Anleitung, um Datenbank, Authentifizierung und Cloud-Speicher in Rekordzeit zu starten.",
          date: "24. Mai 2026",
        },
        {
          id: "app-store-launch",
          image: postImages.appstore,
          href: "#",
          title: "Schritte zur Veröffentlichung deiner App im App Store & bei Google Play",
          excerpt:
            "Eine komplette Checkliste, damit deine App beim ersten Mal genehmigt wird und häufige Ablehnungen vermeidet.",
          date: "10. Mai 2026",
        },
      ],
    },
    testimonials: {
      title: "Kundenstimmen",
      subtitle: "Was Menschen sagen, die mit mir gearbeitet haben",
      empty: "Demnächst — die Bewertungen meiner Kunden erscheinen hier.",
      swipe: "Wischen für mehr →",
      prev: "Zurück",
      next: "Weiter",
    },
    footer: {
      title: "Kontakt",
      desc: "Hast du eine App-Idee? Lass uns daraus ein echtes Produkt machen. Schreib mir jetzt, ich antworte schnell.",
      whatsappBtn: "Schreib mir auf WhatsApp",
      quickLinks: "Schnelllinks",
      follow: "Folge mir",
      rights: "Alle Rechte vorbehalten.",
    },
    switcher: { label: "Sprache" },
  },

  // ===================== Kurdî (Kurmancî / Latînî) =====================
  ku: {
    nav: { home: "Serûpel", services: "Karûbar", blog: "Blog", about: "Derbarê min" },
    common: { contact: "Têkilî" },
    hero: {
      role: "Pêşvebirê sepanan",
      headline: "Ez alîkariya te dikim ku sepana xwe ava bikî — ji ramanê heta firotgehê",
      subline:
        "Ez sepanên mobîl û webê yên bilez û xweşik çêdikim — pirzimanî bi piştgiriya tev a RTL — girêdayî backendên pêbawer.",
      ctaServices: "Karûbaran bibîne",
      ctaContact: "Têkilî",
    },
    skills: {
      tags: [
        "Flutter",
        "React",
        "Sepanên iOS",
        "Sepanên Android",
        "Backend",
        "Pirzimanî (RTL)",
      ],
      stats: [
        { value: "+40", label: "Projeyên qedandî" },
        { value: "+30", label: "Xerîdarên kêfxweş" },
        { value: "+5", label: "Sal ezmûn" },
      ],
    },
    services: {
      title: "Karûbarên min",
      subtitle: "Çareseriyên tevahî ji bo avakirina sepana te ji ramanê heta firotgehê",
      cta: "Em bi hev re bixebitin",
      items: [
        {
          id: "mobile-apps",
          icon: "mobile",
          title: "Pêşxistina sepanên mobîl (Flutter)",
          description:
            "Sepaneke ku li ser iOS û Android bi performanseke xwemalî û dîzaynek xweşik a li gorî marka te dixebite.",
          points: [
            "Yek kod ji bo iOS û Android",
            "Performansa nerm û dîzayna profesyonel",
            "Weşandin li App Store û Google Play",
          ],
        },
        {
          id: "multilingual-rtl",
          icon: "globe",
          title: "Sepanên pirzimanî û piştgiriya RTL",
          description:
            "Piştgiriya tev a Erebî û RTL bi îmkana zêdekirina hêsan a zimanên din û ezmûneke bikarhêner a xweş.",
          points: [
            "Piştgiriya tev a Erebî û RTL",
            "Zêdekirina hêsan a gelek zimanan",
            "Ezmûneke hevgirtî ji bo hemû zimanan",
          ],
        },
        {
          id: "backend",
          icon: "server",
          title: "Girêdana Backend (Supabase / APIs)",
          description:
            "Sepana xwe bi databaseyeke pêbawer û berfireh, rastandin û APIyan ve girê bide.",
          points: [
            "Databaseyên ewle û rastandin",
            "Entegrasyon bi Supabase û REST APIs",
            "Agahdariyên demborî û embara ewr",
          ],
        },
        {
          id: "web",
          icon: "code",
          title: "Pêşxistina webê",
          description:
            "Malper û sepanên webê yên bilez û berbiçav bi Next.js û React, li gorî baştirîn pratîkan ji bo performans û SEO.",
          points: [
            "Malperên bilez û tev berbiçav",
            "Baştirkirina xuyabûnê di motorên lêgerînê de",
            "Dashboard û sepanên webê yên înteraktîf",
          ],
        },
      ],
    },
    pricing: {
      title: "Paket û Biha",
      subtitle: "Paketa guncan ji bo projeya xwe hilbijêre — hemû hûragahî têne guhertin",
      featuredBadge: "Ya herî populer",
      cta: "Paketê rezerve bike",
      items: [
        {
          id: "basic",
          name: "Paketa bingehîn",
          price: "250 $",
          period: "mehê",
          description: "Destpêkeke bêkêmasî ji bo projeyên biçûk û ramanên nû.",
          featured: false,
          features: [
            "Sepan bi ekranên bingehîn",
            "Piştgiriya yek zimanî",
            "Dîzayna amade ya guhêrbar",
            "Hefteyek piştgirî",
            "Radestkirin di nav du hefteyan de",
          ],
        },
        {
          id: "pro",
          name: "Paketa profesyonel",
          price: "450 $",
          period: "mehê",
          description: "Hilbijartina çêtirîn ji bo piraniya projeyên ku dixwazin mezin bibin.",
          featured: true,
          features: [
            "Sepana tevahî ji bo iOS û Android",
            "Piştgiriya pirzimanî û RTL",
            "Girêdana Backend (Supabase)",
            "Dîzayna taybet ji bo marka te",
            "Mehek piştgirî",
            "Weşandin li firotgehan",
          ],
        },
        {
          id: "advanced",
          name: "Paketa pêşketî",
          price: "800 $",
          period: "mehê",
          description: "Çareseriyên tevahî ji bo projeyên mezin û pargîdaniyan.",
          featured: false,
          features: [
            "Hemû taybetmendiyên paketa profesyonel",
            "Dashboarda rêveberiyê (Web)",
            "Entegrasyon û APIyên taybet",
            "Agahdariyên demborî û dravdan",
            "Pêşanî di piştgirî û pêşxistinê de",
            "Lênêrîn û nûkirinên berdewam",
          ],
        },
      ],
    },
    blog: {
      title: "Raman û Nivîsar",
      subtitle: "Nivîsar ji ezmûna min di pêşxistina sepanan de",
      readMore: "Bêtir bixwîne",
      all: "Hemû nivîsar",
      prev: "Paş",
      next: "Pêş",
      items: [
        {
          id: "flutter-vs-native",
          image: postImages.flutter,
          href: "#",
          title: "Flutter an xwemalî? Kengî kîjan hilbijêrî",
          excerpt:
            "Berhevdaneke pratîkî ku alîkariya te dike teknolojiya rast ji bo sepana te ya pêş li gorî budce û demê hilbijêrî.",
          date: "12 Hezîran 2026",
        },
        {
          id: "rtl-best-practices",
          image: postImages.rtl,
          href: "#",
          title: "Baştirîn pratîk ji bo piştgiriya Erebî û RTL di sepanan de",
          excerpt:
            "Şîretên ji ezmûnê ji bo avakirina navrûyên Erebî yên xweş ku ji xeletiyên gelemperî yên alî û fontê dûr dikevin.",
          date: "2 Hezîran 2026",
        },
        {
          id: "supabase-backend",
          image: postImages.supabase,
          href: "#",
          title: "Backendeke bilez ji bo sepana xwe bi Supabase ava bike",
          excerpt:
            "Rêbereke hêsan ji bo destpêkirina database, rastandin û embara ewr di demeke kurt de.",
          date: "24 Gulan 2026",
        },
        {
          id: "app-store-launch",
          image: postImages.appstore,
          href: "#",
          title: "Gavên weşandina sepana te li App Store û Google Play",
          excerpt:
            "Lîsteyeke tevahî ya kontrolê ku piştrast dike sepana te cara yekem tê pejirandin.",
          date: "10 Gulan 2026",
        },
      ],
    },
    testimonials: {
      title: "Nirxandinên xerîdaran",
      subtitle: "Kesên ku bi min re xebitîne çi gotin",
      empty: "Di demek nêz de — nirxandinên xerîdarên min dê li vir xuya bibin.",
      swipe: "Bikişîne ji bo bêtir →",
      prev: "Paş",
      next: "Pêş",
    },
    footer: {
      title: "Têkilî",
      desc: "Ramaneke sepanê heye? Ka em wê bikin hilbereke rastîn. Niha ji min re binivîse, ezê zû bersiv bidim.",
      whatsappBtn: "Li ser WhatsApp ji min re binivîse",
      quickLinks: "Girêdanên bilez",
      follow: "Min bişopîne",
      rights: "Hemû maf parastî ne.",
    },
    switcher: { label: "Ziman" },
  },
};
