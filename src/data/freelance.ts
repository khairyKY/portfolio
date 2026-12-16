export const contact = {
  email: 'khairy.islam@shaheentire.com',
  whatsapp: '+20 102 554 6572',
  waUrl: 'https://wa.me/201025546572',
  phone: '+20 110 667 2314',
  tel: 'tel:+201106672314',
  github: 'https://github.com/khairyKY',
  linkedin: 'https://linkedin.com/in/khairy-shaheen',
}

export const demos = [
  {
    slug: 'cafe-el-kanaka', category: 'cafe', accent: '#C9462F', liveUrl: 'https://portfolio-cafe-one.vercel.app',
    categoryAr: 'كافيه', categoryEn: 'Café', nameAr: 'الكنكة', nameEn: 'El Kanaka',
    lineAr: 'قهوة بلدي على الكنكة في شكل أفيش سينما قديم، وطلبك بيتقطع زي تذكرة.',
    lineEn: 'A baladi coffeehouse dressed as an old cinema poster, where your order comes as a ticket.',
    benefitsAr: ['المنيو على الموبايل', 'الطلب في تذكرة', 'الطلب يوصل على واتساب'],
    benefitsEn: ['Browse the menu on mobile', 'Build your order as a ticket', 'Send it on WhatsApp'],
  },
  {
    slug: 'sweets-roba-kaman', category: 'sweets', accent: '#742BFF', liveUrl: 'https://portfolio-sweets.vercel.app',
    categoryAr: 'حلواني', categoryEn: 'Sweets', nameAr: 'رُبع كمان', nameEn: 'Roba Kaman',
    lineAr: 'حلواني بروح الستريت وير: تملا صينيتك حتة حتة وتبعتها على واتساب.',
    lineEn: 'A sweets shop with streetwear energy: fill your tray piece by piece, then send it on WhatsApp.',
    benefitsAr: ['صور لكل صنف', 'الصينية بتتملي قدامك', 'الطلب يوصلك على واتساب'],
    benefitsEn: ['See each sweet up close', 'Watch your tray fill up', 'Send the order on WhatsApp'],
  },
  {
    slug: 'restaurant-forn-w-fahm', category: 'restaurant', accent: '#A8161B', liveUrl: 'https://portfolio-restaurant-two.vercel.app',
    categoryAr: 'مطعم', categoryEn: 'Restaurant', nameAr: 'فرن وفحم', nameEn: 'Forn w Fahm',
    lineAr: 'لوحة منيو حمرا، تقولها هتاكلوا كام واحد وهي تجهّزلكم السفرة كلها.',
    lineEn: 'A red felt menu board: tell it how many of you are eating and it sets out the whole spread.',
    benefitsAr: ['أقسام المنيو واضحة ومرتبة', 'معرفة مناطق التوصيل', 'طلب الوجبة على واتساب'],
    benefitsEn: ['Browse dishes by section', 'Check delivery coverage', 'Order a meal on WhatsApp'],
  },
  {
    slug: 'gym-nabd-training-club', category: 'gym', accent: '#2340D9', liveUrl: 'https://portfolio-gym-beige.vercel.app',
    categoryAr: 'جيم', categoryEn: 'Gym', nameAr: 'نبض', nameEn: 'Nabd Training Club',
    lineAr: 'جيم الحي في المعادي، وأول حصة ببلاش مستنياك جوّه لوكرك.',
    lineEn: 'A neighbourhood gym in Maadi; your free first class waits inside your locker.',
    benefitsAr: ['مقارنة الاشتراكات', 'جدول الحصص', 'حجز حصة تجريبية'],
    benefitsEn: ['Compare memberships', 'Check class times', 'Book a trial session'],
  },
  {
    slug: 'store-nawl-home', category: 'store', accent: '#2B3A4A',
    categoryAr: 'متجر', categoryEn: 'Shop', nameAr: 'نَوْل', nameEn: 'Nawl',
    lineAr: 'مفروشات شغل إيد، معروضة في شكل بيت حقيقي.',
    lineEn: 'A handwoven homeware shop showing textiles in furnished rooms.',
    benefitsAr: ['الأصناف متقسمة بوضوح', 'صور وتفاصيل القطع', 'الدفع بالكارت'],
    benefitsEn: ['Browse collections', 'See photos and details', 'Pay by card'],
  },
  {
    slug: 'venue-bostan-el-nakheel', category: 'venue', accent: '#2F6B4F',
    categoryAr: 'قاعة أفراح ومناسبات', categoryEn: 'Event venue', nameAr: 'بستان النخيل', nameEn: 'Bostan El Nakheel',
    lineAr: 'جنينة أفراح وسط النخل وقاعة مقفولة للمناسبات.',
    lineEn: 'An outdoor wedding garden among the palms and an indoor hall.',
    benefitsAr: ['صور القاعة والجنينة', 'مقارنة الباقات', 'السؤال عن ميعاد الفرح'],
    benefitsEn: ['Tour the spaces in photos', 'Compare packages', 'Ask about a wedding date'],
  },
  {
    slug: 'b2b-rasikh-facility', category: 'b2b', accent: '#1F4E5F',
    categoryAr: 'شركة خدمات', categoryEn: 'Services', nameAr: 'راسخ لخدمات المرافق', nameEn: 'Rasikh Facility Services',
    lineAr: 'خدمات نظافة وصيانة للمكاتب والمصانع والعمارات.',
    lineEn: 'Cleaning and maintenance for offices, factories and residential compounds.',
    benefitsAr: ['عرض الخدمات', 'تحديد نوع المكان', 'طلب معاينة للمكان'],
    benefitsEn: ['Explore services', 'Specify the property type', 'Request a site visit'],
  },
].map(d => ({
  liveUrl: null as string | null, // ponytail: venue, store and b2b get a link once they're rebuilt
  ...d,
  phone: `/demos/${d.slug}/phone.webp`,
  desktop: `/demos/${d.slug}/desktop.webp`,
  og: `/demos/${d.slug}/og.jpg`,
}))

export const projects = [
  { title: 'Shaheen E-Commerce', slug: 'shaheen-ecommerce', lineAr: 'موقع محل الكاوتش بتاع عيلتي، بطوّره وبشغّله بنفسي.', lineEn: 'The live online store for my family\'s tire business. I took it over broken and I am its only engineer. My work includes 2,100+ commits, 700+ pull requests, 390 issues closed, and online payments live.' },
  { title: 'Sotto', slug: 'sotto', lineAr: 'برنامج بيحوّل كلامك لكتابة على الكمبيوتر من غير إنترنت.', lineEn: 'A desktop app that types out what you say, fully offline, so your voice never leaves your computer.' },
  { title: 'Sukoon', slug: 'sukoon', lineAr: 'تطبيق أندرويد تتابع منه قياس السكر في ثانية.', lineEn: 'An Android app that shows my blood-sugar readings at a glance. I built it because I have Type 1 diabetes and the official app was a pain.' },
  { title: "Kai's Flow", slug: 'kais-flow', lineAr: 'برنامج بينظّم يومك ومواعيدك وشغلك في مكان واحد.', lineEn: 'A personal planner I use every day, with a calendar, tasks, journal, and a focus timer in one place. Works even without internet.' },
  { title: 'Customer Ordering System', slug: 'customer-ordering-system', lineAr: 'موقع بيع تجريبي فيه دفع وتحكّم في الطلبات (مشروع جامعة).', lineEn: 'A complete online-store demo, with a storefront, checkout, and an admin dashboard. A university team project I led.' },
  { title: 'Scentura → Aeron', slug: 'scentura-erp', lineAr: 'تصميم وتنفيذ ٢٣ شاشة لنظام إدارة شركة عطور.', lineEn: 'The screen designs and front-end for a perfume company\'s internal management tool, covering 23 screens.' },
  { title: 'MRL Eye Classification', slug: 'mrl-eye-classification', lineAr: 'برنامج بيعرف لو اللي قدامه بينعس من حركة عينه وبينبّهك بصوت.', lineEn: 'A drowsiness detector that watches your eyes through a webcam and sounds an alarm when you start to nod off. I trained the models.' },
  { title: 'Bellissimo Coffee Shop', slug: 'bellissimo-coffee-shop', lineAr: 'تصميم لموقع كافيه ألوانه بتتغير بين الصبح والليل.', lineEn: 'A coffee-shop website concept with glass-like visuals and lighting that shifts with the time of day.' },
  { title: 'Study Guides', slug: 'study-guides', lineAr: 'مذكرات مجانية لطلبة حاسبات بتشتغل من غير إنترنت.', lineEn: 'Free, offline study resources for computer-science students, covering networks, algorithms, embedded systems, digital VLSI, software engineering, operating systems, cryptography, computer vision, deep learning, economics, and Python.' },
  { title: 'Hospital Management System', slug: 'hospital-management-system', lineAr: 'برنامج لإدارة مواعيد العيادة والفواتير وحسابات المستخدمين.', lineEn: 'A desktop app for a clinic, with appointments, billing, and separate logins for patients, doctors, and staff.' },
  { title: 'Arduino Robotics', slug: 'arduino-robotics', lineAr: '٣ روبوتات بتحل متاهات وتمشي ورا النور وتتحكم فيها بالموبايل.', lineEn: 'Three small robots. One solves a maze, one chases light, and one you drive from your phone while it senses its surroundings.' },
]
