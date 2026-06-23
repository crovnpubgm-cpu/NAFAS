'use strict';

/* ============================================================
   NAFAS — app.js
   Data, translations, i18n engine, carousel, modals,
   favorites (LocalStorage), FAQ, auth validation, theme.
   ============================================================ */

/* ---------------------------------------------------------------
   1. STATIC UI TRANSLATIONS
   --------------------------------------------------------------- */
const translations = {
  uz: {
    "nav.doctors": "Mutaxassislar",
    "nav.how": "Qanday ishlaydi",
    "nav.favorites": "Sevimlilar",
    "nav.faq": "Savol-javob",
    "nav.contact": "Aloqa",
    "nav.login": "Kirish",
    "nav.register": "Ro'yxatdan o'tish",

    "hero.eyebrow": "Nexes Inc. mahsuli",
    "hero.title1": "Har bir nafasingiz",
    "hero.title2": "tinchlik topishi mumkin",
    "hero.desc": "Nafas — O'zbekistondagi malakali klinik psixologlar bilan xavfsiz, maxfiy va ishonchli muloqot platformasi. Birinchi qadamni bugun qo'ying.",
    "hero.cta1": "Mutaxassis tanlash",
    "hero.cta2": "Qanday ishlaydi?",
    "hero.stat1": "davolangan mijoz",
    "hero.stat2": "qoniqish darajasi",
    "hero.stat3": "qo'llab-quvvatlash",
    "hero.breathe": "Nafas oling",

    "how.eyebrow": "Jarayon",
    "how.title": "Uch oddiy bosqich",
    "how.s1.title": "Mutaxassisni tanlang",
    "how.s1.desc": "Yo'nalishi, narxi va reytingiga qarab o'zingizga mos psixologni toping.",
    "how.s2.title": "Bog'lanib, vaqt kelishing",
    "how.s2.desc": "Telegram yoki telefon orqali to'g'ridan-to'g'ri aloqaga chiqing.",
    "how.s3.title": "Seansni boshlang",
    "how.s3.desc": "Xavfsiz va maxfiy muhitda o'z hissiy salomatligingiz ustida ishlang.",

    "doctors.eyebrow": "Jamoamiz",
    "doctors.title": "Tajribali psixologlar",
    "doctors.sub": "Sertifikatlangan, tilshunos va g'amxor mutaxassislar — sizning his-tuyg'ularingiz ishonchli qo'llarda.",
    "doctors.experience": "tajriba",
    "doctors.success": "muvaffaqiyat",
    "doctors.session": "1 seans",
    "doctors.detail": "Batafsil",
    "doctors.reviews": "sharh",

    "fav.eyebrow": "Shaxsiy",
    "fav.title": "Sevimli mutaxassislaringiz",
    "fav.emptyTitle": "Sizda sevimlilar yo'q",
    "fav.emptyDesc": "Yurak belgisini bosib, yoqtirgan mutaxassislaringizni shu yerga to'plang.",
    "fav.emptyCta": "Mutaxassislarni ko'rish",
    "fav.added": "Sevimlilarga qo'shildi",
    "fav.removed": "Sevimlilardan olib tashlandi",

    "faq.eyebrow": "Ko'p so'raladigan savollar",
    "faq.title": "Sizni qiziqtirgan savollar",

    "cta.title": "His-tuyg'ularingiz e'tiborga loyiq",
    "cta.desc": "Birinchi maslahat uchun bugun mutaxassis tanlang — har bir qadam maxfiy saqlanadi.",
    "cta.btn": "Hoziroq boshlash",

    "footer.tagline": "Psixologik salomatlik — har bir inson huquqi.",
    "footer.devTitle": "Dasturchi bilan bog'lanish",
    "footer.companyTitle": "Kompaniya bilan bog'lanish",
    "footer.linksTitle": "Havolalar",
    "footer.createdBy": "Created by Abdulloh Rahimov.",
    "footer.rights": "All rights reserved.",

    "modal.specializations": "Mutaxassisliklar",
    "modal.education": "Ta'lim va sertifikatlar",
    "modal.telegram": "Telegram orqali bog'lanish",
    "modal.call": "Telefon qilish",
    "modal.expYears": "Tajriba",
    "modal.successRate": "Muvaffaqiyat",
    "modal.clients": "Mijozlar",

    "auth.loginTab": "Kirish",
    "auth.registerTab": "Ro'yxatdan o'tish",
    "auth.loginTitle": "Xush kelibsiz!",
    "auth.loginSub": "Hisobingizga kiring va seanslaringizni boshqaring.",
    "auth.registerTitle": "Hisob yarating",
    "auth.registerSub": "Bir necha soniyada ro'yxatdan o'ting va boshlang.",
    "auth.nameLabel": "To'liq ism",
    "auth.emailLabel": "Email manzil",
    "auth.passwordLabel": "Parol",
    "auth.confirmLabel": "Parolni tasdiqlang",
    "auth.loginSubmit": "Kirish",
    "auth.registerSubmit": "Ro'yxatdan o'tish",
    "auth.errName": "Ismingizni kiriting (kamida 3 belgi)",
    "auth.errEmail": "To'g'ri email manzil kiriting",
    "auth.errPassword": "Parol kamida 6 belgidan iborat bo'lishi kerak",
    "auth.errConfirm": "Parollar mos kelmadi",
    "auth.successLogin": "Tizimga muvaffaqiyatli kirdingiz!",
    "auth.successRegister": "Ro'yxatdan muvaffaqiyatli o'tdingiz!",

    "toast.themeLight": "Yorug' mavzu yoqildi",
    "toast.themeDark": "Tungi mavzu yoqildi"
  },

  ru: {
    "nav.doctors": "Специалисты",
    "nav.how": "Как это работает",
    "nav.favorites": "Избранное",
    "nav.faq": "Вопрос-ответ",
    "nav.contact": "Контакты",
    "nav.login": "Войти",
    "nav.register": "Регистрация",

    "hero.eyebrow": "Продукт Nexes Inc.",
    "hero.title1": "Каждый ваш вдох",
    "hero.title2": "может принести покой",
    "hero.desc": "Nafas — платформа безопасного и конфиденциального общения с квалифицированными клиническими психологами Узбекистана. Сделайте первый шаг сегодня.",
    "hero.cta1": "Выбрать специалиста",
    "hero.cta2": "Как это работает?",
    "hero.stat1": "клиентов получили помощь",
    "hero.stat2": "уровень удовлетворённости",
    "hero.stat3": "поддержка",
    "hero.breathe": "Дышите глубже",

    "how.eyebrow": "Процесс",
    "how.title": "Три простых шага",
    "how.s1.title": "Выберите специалиста",
    "how.s1.desc": "Найдите подходящего психолога по направлению, цене и рейтингу.",
    "how.s2.title": "Свяжитесь и договоритесь",
    "how.s2.desc": "Выходите на прямой контакт через Telegram или телефон.",
    "how.s3.title": "Начните сессию",
    "how.s3.desc": "Работайте над своим эмоциональным здоровьем в безопасной обстановке.",

    "doctors.eyebrow": "Наша команда",
    "doctors.title": "Опытные психологи",
    "doctors.sub": "Сертифицированные и заботливые специалисты — ваши чувства в надёжных руках.",
    "doctors.experience": "опыта",
    "doctors.success": "успеха",
    "doctors.session": "1 сессия",
    "doctors.detail": "Подробнее",
    "doctors.reviews": "отзывов",

    "fav.eyebrow": "Личное",
    "fav.title": "Ваши избранные специалисты",
    "fav.emptyTitle": "У вас пока нет избранных",
    "fav.emptyDesc": "Нажмите на иконку сердца, чтобы добавить понравившихся специалистов сюда.",
    "fav.emptyCta": "Смотреть специалистов",
    "fav.added": "Добавлено в избранное",
    "fav.removed": "Удалено из избранного",

    "faq.eyebrow": "Часто задаваемые вопросы",
    "faq.title": "Вопросы, которые вас интересуют",

    "cta.title": "Ваши чувства важны",
    "cta.desc": "Выберите специалиста сегодня для первой консультации — каждый шаг конфиденциален.",
    "cta.btn": "Начать сейчас",

    "footer.tagline": "Психологическое здоровье — право каждого человека.",
    "footer.devTitle": "Связаться с разработчиком",
    "footer.companyTitle": "Связаться с компанией",
    "footer.linksTitle": "Ссылки",
    "footer.createdBy": "Создано Абдуллохом Рахимовым.",
    "footer.rights": "Все права защищены.",

    "modal.specializations": "Специализации",
    "modal.education": "Образование и сертификаты",
    "modal.telegram": "Связаться через Telegram",
    "modal.call": "Позвонить",
    "modal.expYears": "Опыт",
    "modal.successRate": "Успешность",
    "modal.clients": "Клиенты",

    "auth.loginTab": "Войти",
    "auth.registerTab": "Регистрация",
    "auth.loginTitle": "С возвращением!",
    "auth.loginSub": "Войдите в аккаунт и управляйте сессиями.",
    "auth.registerTitle": "Создать аккаунт",
    "auth.registerSub": "Зарегистрируйтесь за несколько секунд и начните.",
    "auth.nameLabel": "Полное имя",
    "auth.emailLabel": "Email адрес",
    "auth.passwordLabel": "Пароль",
    "auth.confirmLabel": "Подтвердите пароль",
    "auth.loginSubmit": "Войти",
    "auth.registerSubmit": "Зарегистрироваться",
    "auth.errName": "Введите имя (минимум 3 символа)",
    "auth.errEmail": "Введите корректный email адрес",
    "auth.errPassword": "Пароль должен содержать минимум 6 символов",
    "auth.errConfirm": "Пароли не совпадают",
    "auth.successLogin": "Вы успешно вошли в систему!",
    "auth.successRegister": "Вы успешно зарегистрированы!",

    "toast.themeLight": "Включена светлая тема",
    "toast.themeDark": "Включена тёмная тема"
  },

  en: {
    "nav.doctors": "Specialists",
    "nav.how": "How it works",
    "nav.favorites": "Favorites",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.login": "Log in",
    "nav.register": "Sign up",

    "hero.eyebrow": "A Nexes Inc. product",
    "hero.title1": "Every breath you take",
    "hero.title2": "can lead you to calm",
    "hero.desc": "Nafas is a safe, confidential platform connecting you with licensed clinical psychologists across Uzbekistan. Take the first step today.",
    "hero.cta1": "Choose a specialist",
    "hero.cta2": "How it works",
    "hero.stat1": "clients supported",
    "hero.stat2": "satisfaction rate",
    "hero.stat3": "support availability",
    "hero.breathe": "Just breathe",

    "how.eyebrow": "Process",
    "how.title": "Three simple steps",
    "how.s1.title": "Choose a specialist",
    "how.s1.desc": "Find the right psychologist based on focus area, price and rating.",
    "how.s2.title": "Reach out & schedule",
    "how.s2.desc": "Connect directly through Telegram or a phone call.",
    "how.s3.title": "Start your session",
    "how.s3.desc": "Work on your emotional wellbeing in a safe, confidential space.",

    "doctors.eyebrow": "Our team",
    "doctors.title": "Experienced psychologists",
    "doctors.sub": "Certified, multilingual and caring specialists — your emotions are in trusted hands.",
    "doctors.experience": "experience",
    "doctors.success": "success rate",
    "doctors.session": "1 session",
    "doctors.detail": "Details",
    "doctors.reviews": "reviews",

    "fav.eyebrow": "Personal",
    "fav.title": "Your favorite specialists",
    "fav.emptyTitle": "You have no favorites yet",
    "fav.emptyDesc": "Tap the heart icon to collect specialists you like right here.",
    "fav.emptyCta": "Browse specialists",
    "fav.added": "Added to favorites",
    "fav.removed": "Removed from favorites",

    "faq.eyebrow": "Frequently asked questions",
    "faq.title": "Questions you might have",

    "cta.title": "Your feelings deserve attention",
    "cta.desc": "Choose a specialist today for your first consultation — every step stays confidential.",
    "cta.btn": "Get started now",

    "footer.tagline": "Mental health is everyone's right.",
    "footer.devTitle": "Contact the developer",
    "footer.companyTitle": "Contact the company",
    "footer.linksTitle": "Links",
    "footer.createdBy": "Created by Abdulloh Rahimov.",
    "footer.rights": "All rights reserved.",

    "modal.specializations": "Specializations",
    "modal.education": "Education & certificates",
    "modal.telegram": "Contact via Telegram",
    "modal.call": "Call now",
    "modal.expYears": "Experience",
    "modal.successRate": "Success rate",
    "modal.clients": "Clients",

    "auth.loginTab": "Log in",
    "auth.registerTab": "Sign up",
    "auth.loginTitle": "Welcome back!",
    "auth.loginSub": "Log in to manage your sessions.",
    "auth.registerTitle": "Create an account",
    "auth.registerSub": "Sign up in seconds and get started.",
    "auth.nameLabel": "Full name",
    "auth.emailLabel": "Email address",
    "auth.passwordLabel": "Password",
    "auth.confirmLabel": "Confirm password",
    "auth.loginSubmit": "Log in",
    "auth.registerSubmit": "Sign up",
    "auth.errName": "Enter your name (min 3 characters)",
    "auth.errEmail": "Enter a valid email address",
    "auth.errPassword": "Password must be at least 6 characters",
    "auth.errConfirm": "Passwords do not match",
    "auth.successLogin": "You've logged in successfully!",
    "auth.successRegister": "You've registered successfully!",

    "toast.themeLight": "Light theme enabled",
    "toast.themeDark": "Dark theme enabled"
  }
};

/* ---------------------------------------------------------------
   2. PSYCHOLOGISTS DATA (multi-language fields per doctor)
   --------------------------------------------------------------- */
const doctors = [
  {
    id: "dilnoza-axmedova",
    name: "Dilnoza Axmedova",
    photo: "https://i.pravatar.cc/480?img=47",
    rating: 4.9,
    reviews: 312,
    experienceYears: 10,
    successRate: 99,
    priceUZS: 350000,
    clients: 640,
    telegram: "https://t.me/dilnoza_axmedova",
    phone: "+998901112233",
    spec: { uz: "Oilaviy munosabatlar", ru: "Семейные отношения", en: "Family relationships" },
    bio: {
      uz: "Dilnoza 10 yildan ortiq tajribaga ega bo'lib, er-xotin va oilaviy munosabatlardagi inqirozlarni bartaraf etishga ixtisoslashgan. U KBT (kognitiv-bixevioral terapiya) va tizimli oila terapiyasi usullaridan foydalanadi.",
      ru: "У Дилнозы более 10 лет опыта работы с семейными кризисами и отношениями между супругами. Использует методы КПТ и системной семейной терапии.",
      en: "Dilnoza has over 10 years of experience resolving marital and family crises. She applies CBT and systemic family therapy methods to help couples rebuild trust."
    },
    tags: {
      uz: ["Oilaviy terapiya", "Er-xotin munosabati", "Ajrashish bilan ishlash", "KBT"],
      ru: ["Семейная терапия", "Отношения супругов", "Работа с разводом", "КПТ"],
      en: ["Family therapy", "Couples counselling", "Divorce support", "CBT"]
    },
    certs: {
      uz: ["TATU, Amaliy psixologiya, 2014", "Sistemik oila terapiyasi sertifikati, 2017", "KBT bo'yicha xalqaro sertifikat, 2020"],
      ru: ["ТУИТ, Прикладная психология, 2014", "Сертификат системной семейной терапии, 2017", "Международный сертификат КПТ, 2020"],
      en: ["TUIT, Applied Psychology, 2014", "Systemic Family Therapy certificate, 2017", "International CBT certification, 2020"]
    }
  },
  {
    id: "kamronbek-alimov",
    name: "Kamronbek Alimov",
    photo: "https://i.pravatar.cc/480?img=12",
    rating: 4.8,
    reviews: 268,
    experienceYears: 8,
    successRate: 97,
    priceUZS: 300000,
    clients: 510,
    telegram: "https://t.me/kamronbek_alimov",
    phone: "+998902223344",
    spec: { uz: "Tashvish va stress", ru: "Тревога и стресс", en: "Anxiety & stress" },
    bio: {
      uz: "Kamronbek tashvish buzilishlari, stress va uyqu muammolari bilan ishlaydi. Uning yondashuvi ilmiy asoslangan va amaliy mashqlarga boy.",
      ru: "Камронбек работает с тревожными расстройствами, стрессом и проблемами сна. Его подход научно обоснован и насыщен практическими упражнениями.",
      en: "Kamronbek works with anxiety disorders, chronic stress, and sleep issues. His approach is evidence-based and rich in practical techniques."
    },
    tags: {
      uz: ["Tashvish buzilishi", "Stressni boshqarish", "Uyqu gigienasi", "Mindfulness"],
      ru: ["Тревожные расстройства", "Управление стрессом", "Гигиена сна", "Mindfulness"],
      en: ["Anxiety disorders", "Stress management", "Sleep hygiene", "Mindfulness"]
    },
    certs: {
      uz: ["O'zMU, Psixologiya fakulteti, 2016", "Mindfulness asosida terapiya, 2019", "Stressni boshqarish sertifikati, 2021"],
      ru: ["НУУз, факультет психологии, 2016", "Терапия на основе осознанности, 2019", "Сертификат по управлению стрессом, 2021"],
      en: ["National University of Uzbekistan, Psychology, 2016", "Mindfulness-Based Therapy, 2019", "Stress Management certification, 2021"]
    }
  },
  {
    id: "shoira-umarova",
    name: "Shoira Umarova",
    photo: "https://i.pravatar.cc/480?img=45",
    rating: 5.0,
    reviews: 401,
    experienceYears: 12,
    successRate: 99,
    priceUZS: 420000,
    clients: 780,
    telegram: "https://t.me/shoira_umarova",
    phone: "+998903334455",
    spec: { uz: "Bolalar psixologiyasi", ru: "Детская психология", en: "Child psychology" },
    bio: {
      uz: "Shoira 12 yildan ortiq vaqt davomida bolalar va o'smirlar bilan ishlamoqda. U o'yin terapiyasi va rivojlanish psixologiyasi bo'yicha yetakchi mutaxassis.",
      ru: "Шоира более 12 лет работает с детьми и подростками. Она ведущий специалист в игровой терапии и психологии развития.",
      en: "Shoira has worked with children and teenagers for over 12 years. She is a leading specialist in play therapy and developmental psychology."
    },
    tags: {
      uz: ["O'yin terapiyasi", "O'smirlar psixologiyasi", "Rivojlanish kechikishi", "Ota-onalar maslahati"],
      ru: ["Игровая терапия", "Подростковая психология", "Задержка развития", "Консультации родителей"],
      en: ["Play therapy", "Adolescent psychology", "Developmental delays", "Parent counselling"]
    },
    certs: {
      uz: ["TDPU, Maktabgacha psixologiya, 2012", "O'yin terapiyasi xalqaro sertifikati, 2015", "Rivojlanish psixologiyasi PhD, 2019"],
      ru: ["ТГПУ, Дошкольная психология, 2012", "Международный сертификат игровой терапии, 2015", "PhD по психологии развития, 2019"],
      en: ["TSPU, Pre-school Psychology, 2012", "International Play Therapy certificate, 2015", "PhD in Developmental Psychology, 2019"]
    }
  },
  {
    id: "sarvar-olimov",
    name: "Sarvar Olimov",
    photo: "https://i.pravatar.cc/480?img=33",
    rating: 4.7,
    reviews: 189,
    experienceYears: 7,
    successRate: 96,
    priceUZS: 280000,
    clients: 410,
    telegram: "https://t.me/sarvar_olimov",
    phone: "+998904445566",
    spec: { uz: "Depressiya bilan ishlash", ru: "Работа с депрессией", en: "Depression support" },
    bio: {
      uz: "Sarvar depressiv holatlar va motivatsiya yo'qotishlar bilan ishlashga ixtisoslashgan. U mijozlarga hayotga qaytishda bosqichma-bosqich yo'l ko'rsatadi.",
      ru: "Сарвар специализируется на депрессивных состояниях и потере мотивации. Он поэтапно сопровождает клиентов на пути возвращения к жизни.",
      en: "Sarvar specializes in depressive states and loss of motivation, guiding clients step by step back toward a meaningful life."
    },
    tags: {
      uz: ["Depressiya", "Motivatsiya yo'qolishi", "Energiya pasayishi", "KBT"],
      ru: ["Депрессия", "Потеря мотивации", "Снижение энергии", "КПТ"],
      en: ["Depression", "Loss of motivation", "Low energy", "CBT"]
    },
    certs: {
      uz: ["SamDU, Psixologiya, 2017", "Klinik depressiya terapiyasi sertifikati, 2020", "KBT amaliyotchisi sertifikati, 2022"],
      ru: ["СамГУ, Психология, 2017", "Сертификат клинической терапии депрессии, 2020", "Сертификат практика КПТ, 2022"],
      en: ["Samarkand State University, Psychology, 2017", "Clinical Depression Therapy certificate, 2020", "CBT Practitioner certificate, 2022"]
    }
  },
  {
    id: "shahnoza-ziyayeva",
    name: "Shahnoza Ziyayeva",
    photo: "https://i.pravatar.cc/480?img=44",
    rating: 4.9,
    reviews: 256,
    experienceYears: 9,
    successRate: 98,
    priceUZS: 330000,
    clients: 560,
    telegram: "https://t.me/shahnoza_ziyayeva",
    phone: "+998905556677",
    spec: { uz: "O'z-o'zini qadrlash", ru: "Самооценка", en: "Self-esteem" },
    bio: {
      uz: "Shahnoza past o'z-o'zini qadrlash, ishonchsizlik va perfektsionizm bilan kurashayotgan mijozlarga yordam beradi. Uning seanslari iliq va xavfsiz muhitda o'tadi.",
      ru: "Шахноза помогает клиентам с заниженной самооценкой, неуверенностью и перфекционизмом. Её сессии проходят в тёплой и безопасной атмосфере.",
      en: "Shahnoza helps clients struggling with low self-esteem, self-doubt and perfectionism, in warm and safe session environments."
    },
    tags: {
      uz: ["O'z-qadr-qiymat", "Perfektsionizm", "Ishonchsizlik", "Shaxsiy o'sish"],
      ru: ["Самооценка", "Перфекционизм", "Неуверенность", "Личностный рост"],
      en: ["Self-worth", "Perfectionism", "Self-doubt", "Personal growth"]
    },
    certs: {
      uz: ["BuxDU, Amaliy psixologiya, 2015", "Shaxsga yo'naltirilgan terapiya sertifikati, 2018", "Gestalt-terapiya bo'yicha kurs, 2021"],
      ru: ["БухГУ, Прикладная психология, 2015", "Сертификат личностно-ориентированной терапии, 2018", "Курс по гештальт-терапии, 2021"],
      en: ["Bukhara State University, Applied Psychology, 2015", "Person-Centered Therapy certificate, 2018", "Gestalt Therapy course, 2021"]
    }
  },
  {
    id: "jaloliddin-ikromov",
    name: "Jaloliddin Ikromov",
    photo: "https://i.pravatar.cc/480?img=68",
    rating: 4.8,
    reviews: 223,
    experienceYears: 11,
    successRate: 98,
    priceUZS: 360000,
    clients: 690,
    telegram: "https://t.me/jaloliddin_ikromov",
    phone: "+998906667788",
    spec: { uz: "Travma va PTSD", ru: "Травма и ПТСР", en: "Trauma & PTSD" },
    bio: {
      uz: "Jaloliddin 11 yildan ortiq vaqt davomida travma va PTSD bilan ishlamoqda. U EMDR usulidan foydalanib, og'ir hissiy tajribalardan tiklanishga yordam beradi.",
      ru: "Джалолиддин более 11 лет работает с травмой и ПТСР. Использует метод EMDR, помогая восстановиться после тяжёлых эмоциональных переживаний.",
      en: "Jaloliddin has worked with trauma and PTSD for over 11 years, using EMDR techniques to help clients recover from difficult emotional experiences."
    },
    tags: {
      uz: ["Travma terapiyasi", "PTSD", "EMDR", "Yo'qotish va motam"],
      ru: ["Терапия травмы", "ПТСР", "EMDR", "Утрата и горе"],
      en: ["Trauma therapy", "PTSD", "EMDR", "Grief & loss"]
    },
    certs: {
      uz: ["FarDU, Psixologiya, 2013", "EMDR xalqaro sertifikati, 2017", "Travma-fokusli KBT sertifikati, 2020"],
      ru: ["ФерГУ, Психология, 2013", "Международный сертификат EMDR, 2017", "Сертификат травма-фокусированной КПТ, 2020"],
      en: ["Fergana State University, Psychology, 2013", "International EMDR certificate, 2017", "Trauma-Focused CBT certificate, 2020"]
    }
  }
];

/* ---------------------------------------------------------------
   3. FAQ DATA (multi-language)
   --------------------------------------------------------------- */
const faqData = [
  {
    id: "faq-confidential",
    q: { uz: "Mening ma'lumotlarim qanchalik maxfiy saqlanadi?", ru: "Насколько конфиденциальны мои данные?", en: "How confidential is my information?" },
    a: {
      uz: "<p>Nafas platformasida har bir mijoz ma'lumoti qattiq maxfiylik siyosatiga muvofiq saqlanadi. Psixolog bilan bo'lgan suhbatlar, shaxsiy ma'lumotlar va to'lov tafsilotlari uchinchi shaxslarga oshkor qilinmaydi.</p><p>Faqat o'zingiz tanlagan mutaxassis sizning holatingiz haqida ma'lumotga ega bo'ladi, va u xalqaro psixologik etika kodeksiga bo'ysunadi.</p>",
      ru: "<p>На платформе Nafas данные каждого клиента хранятся в соответствии со строгой политикой конфиденциальности. Беседы с психологом, личные данные и платёжная информация не раскрываются третьим лицам.</p><p>Информацией о вашем случае владеет только выбранный вами специалист, который следует международному этическому кодексу психологов.</p>",
      en: "<p>On the Nafas platform, every client's data is protected under a strict confidentiality policy. Conversations with your psychologist, personal information, and payment details are never shared with third parties.</p><p>Only the specialist you choose has access to your case information, and they follow the international code of psychological ethics.</p>"
    }
  },
  {
    id: "faq-online",
    q: { uz: "Seanslar onlayn yoki offlayn o'tadimi?", ru: "Сессии проходят онлайн или офлайн?", en: "Are sessions online or in person?" },
    a: {
      uz: "<p>Nafas mutaxassislari mijozning qulayligiga qarab ham onlayn (video qo'ng'iroq orqali), ham offlayn (klinikada yuzma-yuz) seanslarni taklif qiladi.</p><p>Birinchi muloqotda Telegram orqali bog'lanib, sizga mos formatni psixolog bilan birgalikda belgilashingiz mumkin.</p>",
      ru: "<p>Специалисты Nafas предлагают как онлайн-сессии (видеозвонок), так и офлайн-встречи в клинике — в зависимости от удобства клиента.</p><p>При первом контакте через Telegram вы можете совместно с психологом выбрать удобный формат.</p>",
      en: "<p>Nafas specialists offer both online sessions (via video call) and in-person sessions at the clinic, depending on what's convenient for you.</p><p>During your first contact on Telegram, you and your psychologist can agree on the format that suits you best.</p>"
    }
  },
  {
    id: "faq-price",
    q: { uz: "Bir seans narxi qanday belgilanadi?", ru: "Как определяется цена одной сессии?", en: "How is the price of a session determined?" },
    a: {
      uz: "<p>Har bir mutaxassis o'z tajribasi, ixtisosligi va talab darajasiga qarab seans narxini belgilaydi. Narxlar mutaxassis profilida aniq ko'rsatilgan va to'lov shartlari oldindan kelishiladi.</p><p>Birinchi konsultatsiya ko'pincha qisqartirilgan narxda taklif etiladi — bu haqida psixolog bilan to'g'ridan-to'g'ri so'rashingiz mumkin.</p>",
      ru: "<p>Каждый специалист устанавливает цену сессии исходя из своего опыта, специализации и уровня спроса. Цены ясно указаны в профиле специалиста, а условия оплаты согласовываются заранее.</p><p>Первая консультация часто предлагается по сниженной цене — об этом можно спросить напрямую у психолога.</p>",
      en: "<p>Each specialist sets their session price based on experience, specialization, and demand. Prices are clearly listed on each profile, and payment terms are agreed upon in advance.</p><p>A first consultation is often offered at a reduced rate — you can ask your psychologist about this directly.</p>"
    }
  },
  {
    id: "faq-howtochoose",
    q: { uz: "O'zimga mos psixologni qanday tanlashim mumkin?", ru: "Как выбрать подходящего психолога?", en: "How do I choose the right psychologist?" },
    a: {
      uz: "<p>Har bir mutaxassis profilida ularning ixtisosligi, tajribasi, mijozlar bahosi va muvaffaqiyat darajasi ko'rsatilgan. Sizni qiziqtirgan muammoga mos yo'nalishdagi psixologni tanlang.</p><p>Agar ishonchingiz komil bo'lmasa, bir nechta mutaxassis bilan qisqa tanishuv suhbatini o'tkazishingiz mumkin — bu juftlik kimyosini his qilishga yordam beradi.</p>",
      ru: "<p>В профиле каждого специалиста указаны специализация, опыт, оценки клиентов и уровень успешности. Выбирайте психолога, чьё направление соответствует вашей проблеме.</p><p>Если не уверены, можно провести короткую вводную беседу с несколькими специалистами, чтобы почувствовать, подходит ли вам контакт.</p>"
      , en: "<p>Each profile shows the specialist's focus area, experience, client ratings, and success rate. Choose a psychologist whose specialty matches what you're going through.</p><p>If you're unsure, you can have a short introductory chat with a few specialists to see who you connect with best.</p>"
    }
  },
  {
    id: "faq-emergency",
    q: { uz: "Favqulodda hissiy inqiroz holatida nima qilishim kerak?", ru: "Что делать в случае острого эмоционального кризиса?", en: "What should I do during an acute emotional crisis?" },
    a: {
      uz: "<p>Agar o'zingizga yoki boshqalarga zarar yetkazish xavfi mavjud bo'lsa, zudlik bilan 1010 (O'zbekiston ishonch telefoni) yoki mahalliy tez yordam xizmatiga murojaat qiling.</p><p>Nafas platformasi rejalashtirilgan konsultatsiyalar uchun mo'ljallangan va favqulodda tibbiy yordamning o'rnini bosa olmaydi.</p>",
      ru: "<p>Если есть риск причинения вреда себе или окружающим, немедленно обратитесь на телефон доверия 1010 (Узбекистан) или в местную службу скорой помощи.</p><p>Платформа Nafas предназначена для плановых консультаций и не заменяет неотложную медицинскую помощь.</p>",
      en: "<p>If there is a risk of harming yourself or others, please contact the Uzbekistan trust hotline 1010 or your local emergency services immediately.</p><p>The Nafas platform is designed for scheduled consultations and does not replace emergency medical care.</p>"
    }
  },
  {
    id: "faq-cancel",
    q: { uz: "Seansni bekor qilish yoki ko'chirish mumkinmi?", ru: "Можно ли отменить или перенести сессию?", en: "Can I cancel or reschedule a session?" },
    a: {
      uz: "<p>Ha, seansni bekor qilish yoki boshqa vaqtga ko'chirish mumkin. Buning uchun belgilangan vaqtdan kamida 12 soat oldin psixologingizga Telegram orqali xabar bering.</p><p>Har bir mutaxassisning o'z bekor qilish siyosati bo'lishi mumkin — bu haqida birinchi suhbatda aniqlashtirib olishni tavsiya qilamiz.</p>",
      ru: "<p>Да, сессию можно отменить или перенести. Для этого сообщите психологу через Telegram минимум за 12 часов до назначенного времени.</p><p>У каждого специалиста может быть своя политика отмены — рекомендуем уточнить это при первом разговоре.</p>",
      en: "<p>Yes, you can cancel or reschedule a session. Simply message your psychologist on Telegram at least 12 hours before the scheduled time.</p><p>Each specialist may have their own cancellation policy — we recommend clarifying this during your first conversation.</p>"
    }
  }
];

/* ---------------------------------------------------------------
   4. STATE
   --------------------------------------------------------------- */
const STORAGE_KEYS = { favorites: "nafas_favorites", lang: "nafas_lang", theme: "nafas_theme" };
let currentLang = localStorage.getItem(STORAGE_KEYS.lang) || "uz";
let favorites = JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]");

function t(key){
  return (translations[currentLang] && translations[currentLang][key]) || key;
}
function loc(field){
  return field[currentLang] || field.uz;
}
function formatPrice(n){
  return n.toLocaleString("en-US").replace(/,/g, " ") + " so'm";
}

/* ---------------------------------------------------------------
   5. HEART / STAR ICON HELPERS
   --------------------------------------------------------------- */
function heartSVG(active){
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M12 21s-7.5-4.6-10-9.3C0.4 8.2 2 4.5 5.6 4c2-.3 3.7.6 4.9 2.3C11.6 4.6 13.4 3.7 15.4 4c3.5.5 5.2 4.2 3.6 7.7C21.5 16.4 12 21 12 21Z"
      stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" ${active ? 'fill="currentColor"' : 'fill="none"'}/>
  </svg>`;
}
function starString(rating){
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}
function initials(name){
  return name.split(" ").map(p => p[0]).join("").slice(0,2).toUpperCase();
}

/* ---------------------------------------------------------------
   6. RENDER: DOCTOR CARD
   --------------------------------------------------------------- */
function renderDoctorCard(doc){
  const isFav = favorites.includes(doc.id);
  const card = document.createElement("article");
  card.className = "doctor-card";
  card.dataset.id = doc.id;
  card.innerHTML = `
    <div class="doctor-card-top">
      <div class="doctor-avatar-wrap">
        <div class="doctor-avatar">${initials(doc.name)}</div>
        <div>
          <p class="doctor-name">${doc.name}</p>
          <p class="doctor-spec">${loc(doc.spec)}</p>
        </div>
      </div>
      <button class="fav-btn ${isFav ? "active" : ""}" data-id="${doc.id}" aria-label="Sevimlilarga qo'shish">
        ${heartSVG(isFav)}
      </button>
    </div>

    <div class="doctor-rating">
      <span class="stars">${starString(doc.rating)}</span>
      <span class="rating-num">${doc.rating.toFixed(1)}</span>
      <span class="rating-count">(${doc.reviews} ${t("doctors.reviews")})</span>
    </div>

    <div class="doctor-meta">
      <div class="doctor-meta-item">
        <span class="label">${t("modal.expYears")}</span>
        <span class="value">${doc.experienceYears} yil</span>
      </div>
      <div class="doctor-meta-item">
        <span class="label">${t("doctors.success")}</span>
        <span class="value">${doc.successRate}%</span>
      </div>
    </div>

    <div class="doctor-card-footer">
      <div class="doctor-price">${formatPrice(doc.priceUZS)}<br><small>${t("doctors.session")}</small></div>
      <button class="btn btn-primary detail-btn" data-id="${doc.id}">${t("doctors.detail")}</button>
    </div>
  `;
  return card;
}

function renderMarquee(){
  const track = document.getElementById("marqueeTrack");
  track.innerHTML = "";
  // duplicate the doctor list twice for a seamless infinite loop (translateX -50%)
  const sequence = [...doctors, ...doctors];
  sequence.forEach(doc => track.appendChild(renderDoctorCard(doc)));
}

/* ---------------------------------------------------------------
   7. FAVORITES SECTION
   --------------------------------------------------------------- */
function renderFavorites(){
  const grid = document.getElementById("favoritesGrid");
  const empty = document.getElementById("favoritesEmpty");
  grid.innerHTML = "";
  const favDocs = doctors.filter(d => favorites.includes(d.id));
  if (favDocs.length === 0){
    grid.style.display = "none";
    empty.classList.add("show");
  } else {
    grid.style.display = "grid";
    empty.classList.remove("show");
    favDocs.forEach(doc => grid.appendChild(renderDoctorCard(doc)));
  }
}

function toggleFavorite(id){
  const idx = favorites.indexOf(id);
  let added;
  if (idx === -1){ favorites.push(id); added = true; }
  else { favorites.splice(idx, 1); added = false; }
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  renderMarquee();
  renderFavorites();
  attachDynamicListeners();
  showToast(added ? t("fav.added") : t("fav.removed"));
}

/* ---------------------------------------------------------------
   8. DOCTOR DETAILS MODAL
   --------------------------------------------------------------- */
function openDoctorModal(id){
  const doc = doctors.find(d => d.id === id);
  if (!doc) return;
  document.getElementById("doctorModalPhoto").src = doc.photo;
  document.getElementById("doctorModalPhoto").alt = doc.name;
  document.getElementById("doctorModalRating").textContent = `★ ${doc.rating.toFixed(1)} (${doc.reviews})`;
  document.getElementById("doctorModalSpecTag").textContent = loc(doc.spec);
  document.getElementById("doctorModalName").textContent = doc.name;
  document.getElementById("doctorModalBio").textContent = loc(doc.bio);

  document.getElementById("doctorModalMetrics").innerHTML = `
    <div><strong>${doc.experienceYears} yil</strong><span>${t("modal.expYears")}</span></div>
    <div><strong>${doc.successRate}%</strong><span>${t("modal.successRate")}</span></div>
    <div><strong>${doc.clients}+</strong><span>${t("modal.clients")}</span></div>
    <div><strong>${formatPrice(doc.priceUZS)}</strong><span>${t("doctors.session")}</span></div>
  `;

  document.getElementById("doctorModalTags").innerHTML =
    loc(doc.tags).map(tag => `<li>${tag}</li>`).join("");

  document.getElementById("doctorModalCerts").innerHTML =
    loc(doc.certs).map(c => `<li>${c}</li>`).join("");

  document.getElementById("doctorModalTelegram").href = doc.telegram;
  document.getElementById("doctorModalPhone").href = `tel:${doc.phone}`;

  openModal("doctorModal");
}

/* ---------------------------------------------------------------
   9. FAQ RENDER + MODAL
   --------------------------------------------------------------- */
function renderFaq(){
  const list = document.getElementById("faqList");
  list.innerHTML = "";
  faqData.forEach(item => {
    const row = document.createElement("div");
    row.className = "faq-item";
    row.dataset.id = item.id;
    row.innerHTML = `
      <h3>${loc(item.q)}</h3>
      <svg class="faq-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    `;
    row.addEventListener("click", () => openFaqModal(item.id));
    list.appendChild(row);
  });
}

function openFaqModal(id){
  const item = faqData.find(f => f.id === id);
  if (!item) return;
  document.getElementById("faqModalTitle").textContent = loc(item.q);
  document.getElementById("faqModalBody").innerHTML = loc(item.a);
  openModal("faqModal");
}

/* ---------------------------------------------------------------
   10. GENERIC MODAL OPEN/CLOSE
   --------------------------------------------------------------- */
function openModal(id){
  const overlay = document.getElementById(id);
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal(id){
  const overlay = document.getElementById(id);
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function closeAllModals(){
  document.querySelectorAll(".modal-overlay.open").forEach(ov => closeModal(ov.id));
}

document.querySelectorAll(".modal-overlay").forEach(overlay => {
  overlay.addEventListener("click", e => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeAllModals();
});
document.getElementById("doctorModalClose").addEventListener("click", () => closeModal("doctorModal"));
document.getElementById("faqModalClose").addEventListener("click", () => closeModal("faqModal"));
document.getElementById("authModalClose").addEventListener("click", () => closeModal("authModal"));

/* ---------------------------------------------------------------
   11. TOAST
   --------------------------------------------------------------- */
let toastTimer = null;
function showToast(msg){
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------------------------------------------------------------
   12. DYNAMIC LISTENERS (re-attached after re-render)
   --------------------------------------------------------------- */
function attachDynamicListeners(){
  document.querySelectorAll(".fav-btn").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.id);
    };
  });
  document.querySelectorAll(".detail-btn").forEach(btn => {
    btn.onclick = () => openDoctorModal(btn.dataset.id);
  });
}

/* ---------------------------------------------------------------
   13. STATIC i18n APPLY
   --------------------------------------------------------------- */
function applyTranslations(){
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  document.getElementById("langCurrentLabel").textContent = currentLang.toUpperCase();
  document.querySelectorAll("#langOptions li").forEach(li => {
    li.classList.toggle("active", li.dataset.lang === currentLang);
  });
  document.documentElement.lang = currentLang;

  // re-render dynamic content with new language
  renderMarquee();
  renderFavorites();
  renderFaq();
  attachDynamicListeners();
  syncAuthModeTexts();
}

function setLanguage(lang){
  currentLang = lang;
  localStorage.setItem(STORAGE_KEYS.lang, lang);
  applyTranslations();
}

/* ---------------------------------------------------------------
   14. LANGUAGE DROPDOWN UI
   --------------------------------------------------------------- */
const langSwitch = document.getElementById("langSwitch");
document.getElementById("langCurrentBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  langSwitch.classList.toggle("open");
});
document.getElementById("langOptions").addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  setLanguage(li.dataset.lang);
  langSwitch.classList.remove("open");
});
document.addEventListener("click", () => langSwitch.classList.remove("open"));

/* ---------------------------------------------------------------
   15. THEME TOGGLE
   --------------------------------------------------------------- */
const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) ||
  (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.documentElement.setAttribute("data-theme", savedTheme);

document.getElementById("themeToggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE_KEYS.theme, next);
  showToast(next === "dark" ? t("toast.themeDark") : t("toast.themeLight"));
});

/* ---------------------------------------------------------------
   16. MOBILE NAV / BURGER
   --------------------------------------------------------------- */
const burgerBtn = document.getElementById("burgerBtn");
const mainNav = document.getElementById("mainNav");
burgerBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  burgerBtn.classList.toggle("open", isOpen);
  burgerBtn.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    mainNav.classList.remove("open");
    burgerBtn.classList.remove("open");
  });
});

/* ---------------------------------------------------------------
   17. AUTH MODAL: open / tabs / validation
   --------------------------------------------------------------- */
const authModalEl = document.querySelector(".modal-auth");
const authForm = document.getElementById("authForm");

document.querySelectorAll(".auth-open-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    setAuthMode(btn.dataset.mode);
    openModal("authModal");
  });
});

document.querySelectorAll(".auth-tab").forEach(tab => {
  tab.addEventListener("click", () => setAuthMode(tab.dataset.tab));
});

function setAuthMode(mode){
  authModalEl.classList.toggle("mode-register", mode === "register");
  document.querySelectorAll(".auth-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.tab === mode);
  });
  syncAuthModeTexts();
  clearAuthErrors();
  document.getElementById("authSuccessMsg").textContent = "";
}

function syncAuthModeTexts(){
  const isRegister = authModalEl.classList.contains("mode-register");
  document.getElementById("authModalTitle").textContent = isRegister ? t("auth.registerTitle") : t("auth.loginTitle");
  document.getElementById("authModalSub").textContent = isRegister ? t("auth.registerSub") : t("auth.loginSub");
  document.getElementById("authSubmitBtn").textContent = isRegister ? t("auth.registerSubmit") : t("auth.loginSubmit");
}

function clearAuthErrors(){
  ["authNameError","authEmailError","authPasswordError","authConfirmError"].forEach(id => {
    document.getElementById(id).textContent = "";
  });
  ["authName","authEmail","authPassword","authPasswordConfirm"].forEach(id => {
    document.getElementById(id).classList.remove("invalid");
  });
}

function isValidEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearAuthErrors();
  const isRegister = authModalEl.classList.contains("mode-register");

  const name = document.getElementById("authName").value.trim();
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const confirm = document.getElementById("authPasswordConfirm").value;

  let valid = true;

  if (isRegister && name.length < 3){
    document.getElementById("authNameError").textContent = t("auth.errName");
    document.getElementById("authName").classList.add("invalid");
    valid = false;
  }
  if (!isValidEmail(email)){
    document.getElementById("authEmailError").textContent = t("auth.errEmail");
    document.getElementById("authEmail").classList.add("invalid");
    valid = false;
  }
  if (password.length < 6){
    document.getElementById("authPasswordError").textContent = t("auth.errPassword");
    document.getElementById("authPassword").classList.add("invalid");
    valid = false;
  }
  if (isRegister && confirm !== password){
    document.getElementById("authConfirmError").textContent = t("auth.errConfirm");
    document.getElementById("authPasswordConfirm").classList.add("invalid");
    valid = false;
  }

  if (!valid) return;

  document.getElementById("authSuccessMsg").textContent = isRegister ? t("auth.successRegister") : t("auth.successLogin");
  showToast(isRegister ? t("auth.successRegister") : t("auth.successLogin"));
  setTimeout(() => {
    closeModal("authModal");
    authForm.reset();
    document.getElementById("authSuccessMsg").textContent = "";
  }, 1300);
});

/* password show/hide toggle */
const passwordToggle = document.getElementById("passwordToggle");
passwordToggle.addEventListener("click", () => {
  const input = document.getElementById("authPassword");
  const showing = passwordToggle.classList.toggle("showing");
  input.type = showing ? "text" : "password";
});

/* ---------------------------------------------------------------
   18. BREATHING WORD CYCLE (hero visual)
   --------------------------------------------------------------- */
const breathWords = {
  uz: ["Nafas oling", "Ushlab turing", "Bo'shating"],
  ru: ["Вдохните", "Задержите", "Выдохните"],
  en: ["Breathe in", "Hold", "Breathe out"]
};
let breathIndex = 0;
setInterval(() => {
  const words = breathWords[currentLang] || breathWords.uz;
  breathIndex = (breathIndex + 1) % words.length;
  const el = document.getElementById("breathWord");
  el.style.opacity = 0;
  setTimeout(() => {
    el.textContent = words[breathIndex];
    el.style.opacity = 1;
  }, 350);
}, 4000);

/* ---------------------------------------------------------------
   19. HEADER SCROLL SHADOW
   --------------------------------------------------------------- */
const header = document.getElementById("siteHeader");
window.addEventListener("scroll", () => {
  header.style.boxShadow = window.scrollY > 8 ? "var(--shadow-sm)" : "none";
}, { passive: true });

/* ---------------------------------------------------------------
   20. INIT
   --------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
});