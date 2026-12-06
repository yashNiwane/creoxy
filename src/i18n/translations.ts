export type Language = 'en' | 'hi' | 'mr'

export const LANGUAGE_OPTIONS: { code: Language; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'EN' },
  { code: 'hi', label: 'हिन्दी', nativeLabel: 'HI' },
  { code: 'mr', label: 'मराठी', nativeLabel: 'MR' },
]

export interface TranslationBundle {
  nav: {
    home: string
    services: string
    launchPackage: string
    portfolio: string
    about: string
    contact: string
    whatsapp: string
    launchCta: string
    whatsappUs: string
  }
  home: {
    badge: string
    heroTitle: string
    heroDesc: string
    heroPrimaryCta: string
    heroWhatsappCta: string
    exploreServices: string
    sendBrief: string
    servicesEyebrow: string
    servicesTitle: string
    servicesDesc: string
    compareServices: string
    techTitle: string
    processEyebrow: string
    processTitle: string
    processDesc: string
    launchEyebrow: string
    launchTitle: string
    launchDesc: string
    workEyebrow: string
    workTitle: string
    workDesc: string
    openPortfolio: string
    closingEyebrow: string
    closingTitle: string
    closingDesc: string
    openForm: string
  }
  servicesPage: {
    eyebrow: string
    title: string
    desc: string
    bestFor: string
    whatYouGet: string
    enquireWhatsapp: string
    sendBriefFor: string
    starterEyebrow: string
    starterTitle: string
    starterDesc: string
    starterBtn: string
  }
  launchPage: {
    eyebrow: string
    titlePrefix: string
    desc: string
    checklistLabel: string
    checklistCount: string
    checklistNote: string
    fullChecklistEyebrow: string
    fullChecklistTitle: string
    fullChecklistDesc: string
    faqEyebrow: string
    faqTitle: string
  }
  portfolioPage: {
    eyebrow: string
    title: string
    desc: string
    infoNote: string
    ctaTitle: string
    ctaDesc: string
    discussWhatsapp: string
    sendBrief: string
  }
  aboutPage: {
    eyebrow: string
    title: string
    desc: string
    body: string
    exploreServices: string
    talkToCreoxy: string
    standardsEyebrow: string
    standardsTitle: string
    processEyebrow: string
    processTitle: string
  }
  contactPage: {
    eyebrow: string
    title: string
    desc: string
    directEyebrow: string
    directTitle: string
    directDesc: string
    callPrefix: string
    quickTitle: string
    quickDesc: string
    prepTitle: string
  }
  form: {
    title: string
    subtitle: string
    nameLabel: string
    businessLabel: string
    phoneLabel: string
    emailLabel: string
    serviceLabel: string
    notesLabel: string
    notesPlaceholder: string
    submitBtn: string
    orWhatsapp: string
    readyTitle: string
    readyDesc: string
    sendWhatsappBtn: string
    copyBtn: string
    copiedBtn: string
    editBtn: string
  }
  footer: {
    desc: string
    navigation: string
    launchOffer: string
    launchName: string
    launchNote: string
    inspectPackage: string
    rights: string
    directLine: string
  }
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      launchPackage: 'Launch Package',
      portfolio: 'Portfolio',
      about: 'About',
      contact: 'Contact',
      whatsapp: 'WhatsApp',
      launchCta: 'Launch at ₹1,999',
      whatsappUs: 'WhatsApp Us',
    },
    home: {
      badge: 'Web, Mobile & AI Engineering Studio',
      heroTitle: 'Websites, web apps, and AI systems built to perform.',
      heroDesc:
        'Creoxy designs and engineers fast digital products for businesses that want clear structure, direct customer leads, and software built to last. Launch your business website for ₹1,999 or scope a custom application.',
      heroPrimaryCta: 'Launch Package: ₹1,999',
      heroWhatsappCta: 'Chat on WhatsApp',
      exploreServices: 'Explore all 5 services',
      sendBrief: 'Send a project brief',
      servicesEyebrow: 'Services',
      servicesTitle: 'Five focused capabilities under one roof.',
      servicesDesc:
        'Whether you need a fast starter website, a custom operational dashboard, a mobile app, or automated AI workflows, we scope and ship every layer cleanly.',
      compareServices: 'Compare all services',
      techTitle: 'Technologies & Integrations',
      processEyebrow: 'How We Work',
      processTitle: 'Direct engineering without agency bloat.',
      processDesc:
        'Every build follows four straightforward standards so your site or app stays fast, predictable, and easy to manage.',
      launchEyebrow: 'Launch Offer',
      launchTitle: 'Launch your business website for ₹1,999.',
      launchDesc:
        'Built for small and growing businesses that want a clean, credible site online without confusing technical bills. Every deliverable below is included for year one.',
      workEyebrow: 'Selected Work',
      workTitle: 'Real shipped products in production.',
      workDesc:
        'Explore live platforms and mobile apps built across voice AI, telephony, and cross-platform property marketplaces.',
      openPortfolio: 'Open full portfolio',
      closingEyebrow: 'Start Today',
      closingTitle: 'Ready to launch a site or build a custom product?',
      closingDesc: 'Message us directly on WhatsApp or fill out the short project brief form.',
      openForm: 'Open Enquiry Form',
    },
    servicesPage: {
      eyebrow: 'Services',
      title: 'Engineering services scoped around your goals.',
      desc: 'Every engagement starts with a clear deliverables list, realistic timeline, and direct WhatsApp access to your builder. Pick a track below to inspect what we deliver.',
      bestFor: 'Best suited for',
      whatYouGet: 'What you get',
      enquireWhatsapp: 'Enquire on WhatsApp',
      sendBriefFor: 'Send brief for',
      starterEyebrow: 'Starter Business Offer',
      starterTitle: 'Need a standard business website live fast? Start at ₹1,999.',
      starterDesc:
        'Includes responsive business pages, 1-year domain, hosting, SSL, maintenance, Maps, and WhatsApp integration. Custom features are quoted separately.',
      starterBtn: 'See ₹1,999 Package',
    },
    launchPage: {
      eyebrow: 'Business Website Launch Package',
      titlePrefix: 'Launch your complete business website for',
      desc: 'Designed for local businesses, clinics, consultants, and retail stores that want a fast, mobile-friendly website with domain, hosting, SSL, and year-one maintenance sorted in one clean package.',
      checklistLabel: 'Complete checklist count',
      checklistCount: '13 Included Items',
      checklistNote:
        'Zero hidden setup steps. Scroll below to add optional custom features or send your enquiry.',
      fullChecklistEyebrow: 'Full Checklist',
      fullChecklistTitle: 'Every item included in the ₹1,999 package.',
      fullChecklistDesc: 'Review every deliverable line by line before booking.',
      faqEyebrow: 'Questions & Answers',
      faqTitle: 'Clear terms before you start.',
    },
    portfolioPage: {
      eyebrow: 'Portfolio',
      title: 'Shipped products in production.',
      desc: 'Explore real platforms and mobile applications built and shipped by Yash Niwane across voice AI, telephony, and cross-platform property marketplaces.',
      infoNote:
        'Switch screenshot tabs inside each project card to inspect the live dashboards, workflow builder, and App Store and Google Play releases.',
      ctaTitle: 'Have a specific layout or workflow in mind?',
      ctaDesc:
        'Send your reference notes or business details on WhatsApp and we will confirm the right build track.',
      discussWhatsapp: 'Discuss on WhatsApp',
      sendBrief: 'Send Brief',
    },
    aboutPage: {
      eyebrow: 'About Creoxy',
      title: 'Practical digital engineering for businesses ready to ship.',
      desc: 'Creoxy is a web development and digital solutions agency focused on clear communication, fast interfaces, and software that serves real daily operations.',
      body: 'Small businesses often face a gap: cheap templates look generic and break on mobile, while large agencies charge enterprise rates for simple launches. Creoxy bridges that gap with an accessible ₹1,999 starter launch package alongside dedicated engineering for custom web apps, mobile apps, and AI automation.',
      exploreServices: 'Explore Services',
      talkToCreoxy: 'Talk to Creoxy',
      standardsEyebrow: 'Our Standards',
      standardsTitle: 'What guides every build.',
      processEyebrow: 'Process',
      processTitle: 'From first message to live deployment.',
    },
    contactPage: {
      eyebrow: 'Contact',
      title: 'Start a conversation with Creoxy.',
      desc: 'Submit the project brief form or reach us directly on WhatsApp and phone at +91 9356965876.',
      directEyebrow: 'Direct Contact',
      directTitle: 'WhatsApp & Phone Enquiries',
      directDesc:
        'Message anytime with your business name and project type. Direct phone calls and WhatsApp enquiries go to the same number.',
      callPrefix: 'Call',
      quickTitle: 'Quick WhatsApp Shortcuts',
      quickDesc: 'Pick a topic to open WhatsApp with a pre-filled starter message.',
      prepTitle: 'What helps us scope faster',
    },
    form: {
      title: 'Tell us what you want to build',
      subtitle:
        'Fill in the short brief below to prepare a structured message for direct WhatsApp reply.',
      nameLabel: 'Your name',
      businessLabel: 'Business or brand name',
      phoneLabel: 'Phone or WhatsApp number',
      emailLabel: 'Email (optional)',
      serviceLabel: 'What are you looking for?',
      notesLabel: 'Project details',
      notesPlaceholder: 'Share your business type, pages or features needed, and timeline.',
      submitBtn: 'Prepare & Send Brief',
      orWhatsapp: 'Or message directly on WhatsApp at +91 9356965876',
      readyTitle: 'Your enquiry brief is ready to send',
      readyDesc:
        'Tap the WhatsApp button below to send these exact details straight to Creoxy on +91 9356965876, or copy the summary.',
      sendWhatsappBtn: 'Send Brief on WhatsApp',
      copyBtn: 'Copy Brief',
      copiedBtn: 'Copied Brief',
      editBtn: 'Edit details',
    },
    footer: {
      desc: 'Creoxy builds business websites, web applications, mobile apps, and AI workflows. Direct engineering, transparent pricing, and reliable post-launch support.',
      navigation: 'Navigation',
      launchOffer: 'Launch Offer',
      launchName: 'Business Website Launch Package',
      launchNote:
        'Includes responsive site, 1-year domain, hosting, SSL, maintenance, and WhatsApp setup. Custom features charged separately; renewals apply at current rates.',
      inspectPackage: 'Inspect full package details',
      rights: 'All rights reserved.',
      directLine: 'Direct WhatsApp & Phone:',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      services: 'सेवाएं',
      launchPackage: 'लॉन्च पैकेज',
      portfolio: 'पोर्टफोलियो',
      about: 'हमारे बारे में',
      contact: 'संपर्क',
      whatsapp: 'WhatsApp',
      launchCta: '₹1,999 में लॉन्च',
      whatsappUs: 'WhatsApp करें',
    },
    home: {
      badge: 'वेब, मोबाइल और AI इंजीनियरिंग स्टूडियो',
      heroTitle: 'वेबसाइट, वेब ऐप और AI सिस्टम जो परिणाम दें।',
      heroDesc:
        'Creoxy तेज़ और भरोसेमंद डिजिटल प्रोडक्ट बनाता है ताकि ग्राहकों को सही जानकारी मिले और आपको सीधे लीड्स मिलें। ₹1,999 में बिज़नेस वेबसाइट लॉन्च करें या कस्टम ऐप बनवाएं।',
      heroPrimaryCta: 'लॉन्च पैकेज: ₹1,999',
      heroWhatsappCta: 'WhatsApp पर बात करें',
      exploreServices: 'सभी 5 सेवाएं देखें',
      sendBrief: 'प्रोजेक्ट विवरण भेजें',
      servicesEyebrow: 'सेवाएं',
      servicesTitle: 'एक ही जगह पांच मुख्य तकनीकी सेवाएं।',
      servicesDesc:
        'चाहे आपको तेज़ बिज़नेस वेबसाइट चाहिए, कस्टम डैशबोर्ड, मोबाइल ऐप या AI ऑटोमेशन, हम हर स्तर को स्पष्ट रूप से तैयार करते हैं।',
      compareServices: 'सभी सेवाएं देखें',
      techTitle: 'तकनीक और इंटीग्रेशन',
      processEyebrow: 'काम करने का तरीका',
      processTitle: 'सीधी इंजीनियरिंग, बिना किसी उलझन के।',
      processDesc:
        'हर प्रोजेक्ट चार सरल नियमों पर चलता है ताकि आपकी वेबसाइट या ऐप तेज़ और संभालने में आसान रहे।',
      launchEyebrow: 'लॉन्च ऑफर',
      launchTitle: '₹1,999 में अपनी बिज़नेस वेबसाइट लॉन्च करें।',
      launchDesc:
        'छोटे और बढ़ते व्यवसायों के लिए बनाया गया पूरा पैकेज। पहले साल के लिए डोमेन, होस्टिंग, SSL और मेंटेनेंस सब शामिल है।',
      workEyebrow: 'चुनिंदा प्रोजेक्ट्स',
      workTitle: 'प्रोडक्शन में चल रहे असली प्रोजेक्ट्स।',
      workDesc:
        'वॉइस AI, टेलीफोनी और प्रॉपर्टी मार्केटप्लेस मोबाइल ऐप्स में हमारे लाइव काम देखें।',
      openPortfolio: 'पूरा पोर्टफोलियो देखें',
      closingEyebrow: 'आज शुरू करें',
      closingTitle: 'वेबसाइट लॉन्च करने या कस्टम ऐप बनाने के लिए तैयार हैं?',
      closingDesc: 'सीधे WhatsApp पर संदेश भेजें या नीचे दिए फॉर्म से प्रोजेक्ट विवरण साझा करें।',
      openForm: 'संपर्क फॉर्म खोलें',
    },
    servicesPage: {
      eyebrow: 'सेवाएं',
      title: 'आपके लक्ष्यों के अनुसार इंजीनियरिंग सेवाएं।',
      desc: 'हर प्रोजेक्ट की शुरुआत स्पष्ट डिलीवरेबल्स, तय समय और सीधे WhatsApp संपर्क के साथ होती है।',
      bestFor: 'किसके लिए उपयुक्त',
      whatYouGet: 'आपको क्या मिलता है',
      enquireWhatsapp: 'WhatsApp पर पूछें',
      sendBriefFor: 'विवरण भेजें:',
      starterEyebrow: 'स्टार्टर बिज़नेस ऑफर',
      starterTitle: 'तेज़ी से बिज़नेस वेबसाइट लाइव करनी है? ₹1,999 से शुरू करें।',
      starterDesc:
        'रिस्पॉन्सिव पेज, 1 साल का डोमेन, होस्टिंग, SSL, मेंटेनेंस, Google Maps और WhatsApp इंटीग्रेशन शामिल है। कस्टम फीचर्स अलग से कोट किए जाते हैं।',
      starterBtn: '₹1,999 पैकेज देखें',
    },
    launchPage: {
      eyebrow: 'बिज़नेस वेबसाइट लॉन्च पैकेज',
      titlePrefix: 'अपनी पूरी बिज़नेस वेबसाइट लॉन्च करें केवल',
      desc: 'लोकल बिज़नेस, क्लिनिक, कंसल्टेंट और स्टोर के लिए बनाया गया पैकेज जिसमें डोमेन, होस्टिंग, SSL और 1 साल का मेंटेनेंस शामिल है।',
      checklistLabel: 'शामिल आइटम्स',
      checklistCount: '13 शामिल सुविधाएं',
      checklistNote:
        'कोई छिपा शुल्क नहीं। नीचे कस्टम ऐड-ऑन चुनें या सीधे पूछताछ भेजें।',
      fullChecklistEyebrow: 'पूरी चेकलिस्ट',
      fullChecklistTitle: '₹1,999 पैकेज में शामिल हर सुविधा।',
      fullChecklistDesc: 'बुकिंग से पहले हर डिलीवरेबल की जांच करें।',
      faqEyebrow: 'सवाल और जवाब',
      faqTitle: 'शुरू करने से पहले स्पष्ट जानकारी।',
    },
    portfolioPage: {
      eyebrow: 'पोर्टफोलियो',
      title: 'प्रोडक्शन में लाइव प्रोजेक्ट्स।',
      desc: 'यश निवाने द्वारा वॉइस AI, टेलीफोनी और मोबाइल ऐप मार्केटप्लेस में बनाए गए असली प्रोजेक्ट्स देखें।',
      infoNote:
        'प्रत्येक कार्ड के अंदर स्क्रीनशॉट टैब बदलकर लाइव डैशबोर्ड, फ्लो बिल्डर और App Store व Google Play रिलीज़ देखें।',
      ctaTitle: 'क्या आपके पास कोई खास प्रोजेक्ट आइडिया है?',
      ctaDesc: 'WhatsApp पर अपनी जरूरत बताएं, हम सही विकल्प सुझाएंगे।',
      discussWhatsapp: 'WhatsApp पर चर्चा करें',
      sendBrief: 'विवरण भेजें',
    },
    aboutPage: {
      eyebrow: 'Creoxy के बारे में',
      title: 'व्यवसायों के लिए व्यावहारिक डिजिटल इंजीनियरिंग।',
      desc: 'Creoxy एक वेब डेवलपमेंट और डिजिटल सॉल्यूशंस एजेंसी है जो स्पष्ट संवाद, तेज़ इंटरफ़ेस और टिकाऊ सॉफ्टवेयर पर केंद्रित है।',
      body: 'छोटे व्यवसायों को अक्सर महंगी एजेंसियों और कमजोर टेम्प्लेट्स के बीच चुनना पड़ता है। Creoxy ₹1,999 के स्टार्टर पैकेज के साथ-साथ कस्टम वेब ऐप, मोबाइल ऐप और AI ऑटोमेशन सेवाएं देता है।',
      exploreServices: 'सेवाएं देखें',
      talkToCreoxy: 'Creoxy से बात करें',
      standardsEyebrow: 'हमारे मानक',
      standardsTitle: 'हर प्रोजेक्ट के मूल सिद्धांत।',
      processEyebrow: 'प्रक्रिया',
      processTitle: 'पहले संदेश से लाइव लॉन्च तक।',
    },
    contactPage: {
      eyebrow: 'संपर्क',
      title: 'Creoxy से बातचीत शुरू करें।',
      desc: 'प्रोजेक्ट फॉर्म भरें या +91 9356965876 पर सीधे WhatsApp या कॉल करें।',
      directEyebrow: 'सीधा संपर्क',
      directTitle: 'WhatsApp और फोन पूछताछ',
      directDesc:
        'अपना नाम और प्रोजेक्ट टाइप भेजें। कॉल और WhatsApp दोनों इसी नंबर पर उपलब्ध हैं।',
      callPrefix: 'कॉल करें',
      quickTitle: 'त्वरित WhatsApp शॉर्टकट',
      quickDesc: 'तैयार संदेश के साथ WhatsApp खोलने के लिए विषय चुनें।',
      prepTitle: 'तेज़ कोटेशन के लिए क्या साझा करें',
    },
    form: {
      title: 'बताएं कि आप क्या बनवाना चाहते हैं',
      subtitle: 'सीधे WhatsApp पर भेजने के लिए नीचे संक्षिप्त जानकारी भरें।',
      nameLabel: 'आपका नाम',
      businessLabel: 'बिज़नेस या ब्रांड का नाम',
      phoneLabel: 'फोन या WhatsApp नंबर',
      emailLabel: 'ईमेल (वैकल्पिक)',
      serviceLabel: 'आपको किस सेवा की आवश्यकता है?',
      notesLabel: 'प्रोजेक्ट विवरण',
      notesPlaceholder: 'अपना बिज़नेस, जरूरी पेज या फीचर्स और समय-सीमा बताएं।',
      submitBtn: 'विवरण तैयार करें और भेजें',
      orWhatsapp: 'या सीधे +91 9356965876 पर WhatsApp करें',
      readyTitle: 'आपका प्रोजेक्ट विवरण भेजने के लिए तैयार है',
      readyDesc:
        'नीचे दिए WhatsApp बटन पर क्लिक करके यह विवरण सीधे +91 9356965876 पर भेजें या कॉपी करें।',
      sendWhatsappBtn: 'WhatsApp पर भेजें',
      copyBtn: 'कॉपी करें',
      copiedBtn: 'कॉपी हो गया',
      editBtn: 'विवरण बदलें',
    },
    footer: {
      desc: 'Creoxy बिज़नेस वेबसाइट, वेब ऐप, मोबाइल ऐप और AI वर्कफ़्लो बनाता है। स्पष्ट कीमत और भरोसेमंद सपोर्ट।',
      navigation: 'नेविगेशन',
      launchOffer: 'लॉन्च ऑफर',
      launchName: 'बिज़नेस वेबसाइट लॉन्च पैकेज',
      launchNote:
        'रिस्पॉन्सिव साइट, 1 साल का डोमेन, होस्टिंग, SSL, मेंटेनेंस और WhatsApp सेटअप शामिल। कस्टम फीचर्स अलग से देय।',
      inspectPackage: 'पूरा पैकेज देखें',
      rights: 'सर्वाधिकार सुरक्षित।',
      directLine: 'सीधा WhatsApp और फोन:',
    },
  },
  mr: {
    nav: {
      home: 'होम',
      services: 'सेवा',
      launchPackage: 'लॉन्च पॅकेज',
      portfolio: 'पोर्टफोलिओ',
      about: 'आमच्याबद्दल',
      contact: 'संपर्क',
      whatsapp: 'WhatsApp',
      launchCta: '₹1,999 मध्ये लॉन्च',
      whatsappUs: 'WhatsApp करा',
    },
    home: {
      badge: 'वेब, मोबाइल आणि AI इंजिनिअरिंग स्टुडिओ',
      heroTitle: 'वेबसाइट, वेब अ‍ॅप्स आणि AI प्रणाली ज्या प्रत्यक्ष परिणाम देतात.',
      heroDesc:
        'Creoxy व्यवसायांसाठी जलद डिजिटल उत्पादने तयार करते, ज्यामुळे ग्राहकांना स्पष्ट माहिती मिळते आणि तुम्हाला थेट लीड्स मिळतात. ₹1,999 मध्ये बिझनेस वेबसाइट सुरू करा किंवा कस्टम अ‍ॅप बनवा.',
      heroPrimaryCta: 'लॉन्च पॅकेज: ₹1,999',
      heroWhatsappCta: 'WhatsApp वर बोला',
      exploreServices: 'सर्व 5 सेवा पहा',
      sendBrief: 'प्रोजेक्ट माहिती पाठवा',
      servicesEyebrow: 'सेवा',
      servicesTitle: 'एकाच छताखाली पाच मुख्य तांत्रिक सेवा.',
      servicesDesc:
        'तुम्हाला बिझनेस वेबसाइट हवी असेल, कस्टम डॅशबोर्ड, मोबाइल अ‍ॅप किंवा AI ऑटोमेशन, आम्ही प्रत्येक टप्पा स्पष्टपणे पूर्ण करतो.',
      compareServices: 'सर्व सेवा पहा',
      techTitle: 'तंत्रज्ञान आणि इंटिग्रेशन्स',
      processEyebrow: 'कामाची पद्धत',
      processTitle: 'थेट इंजिनिअरिंग, कोणतीही गुंतागुंत नाही.',
      processDesc:
        'प्रत्येक प्रोजेक्ट चार सोप्या नियमांनुसार तयार केला जातो जेणेकरून तुमची वेबसाइट किंवा अ‍ॅप जलद आणि वापरण्यास सोपे राहील.',
      launchEyebrow: 'लॉन्च ऑफर',
      launchTitle: '₹1,999 मध्ये तुमची बिझनेस वेबसाइट लॉन्च करा.',
      launchDesc:
        'लहान आणि वाढत्या व्यवसायांसाठी बनवलेले परिपूर्ण पॅकेज. पहिल्या वर्षासाठी डोमेन, होस्टिंग, SSL आणि देखभाल समाविष्ट आहे.',
      workEyebrow: 'निवडक कामे',
      workTitle: 'प्रत्यक्ष वापरात असलेले प्रोजेक्ट्स.',
      workDesc:
        'व्हॉइस AI, टेलिफोनी आणि रिअल इस्टेट मार्केटप्लेस मोबाइल अ‍ॅप्समधील आमचे प्रत्यक्ष काम पहा.',
      openPortfolio: 'पूर्ण पोर्टफोलिओ पहा',
      closingEyebrow: 'आजच सुरुवात करा',
      closingTitle: 'वेबसाइट लॉन्च करायची आहे किंवा कस्टम अ‍ॅप बनवायचे आहे?',
      closingDesc: 'थेट WhatsApp वर मेसेज करा किंवा खालील फॉर्ममधून प्रोजेक्ट माहिती पाठवा.',
      openForm: 'संपर्क फॉर्म उघडा',
    },
    servicesPage: {
      eyebrow: 'सेवा',
      title: 'तुमच्या उद्दिष्टांनुसार इंजिनिअरिंग सेवा.',
      desc: 'प्रत्येक कामाची सुरुवात स्पष्ट यादी, निश्चित वेळ आणि थेट WhatsApp संपर्कासह होते.',
      bestFor: 'कोणासाठी उपयुक्त',
      whatYouGet: 'तुम्हाला काय मिळते',
      enquireWhatsapp: 'WhatsApp वर विचारा',
      sendBriefFor: 'माहिती पाठवा:',
      starterEyebrow: 'स्टार्टर बिझनेस ऑफर',
      starterTitle: 'बिझनेस वेबसाइट लवकर लाइव्ह करायची आहे? ₹1,999 पासून सुरू करा.',
      starterDesc:
        'रिस्पॉन्सिव्ह पेजेस, 1 वर्षाचे डोमेन, होस्टिंग, SSL, देखभाल, Google Maps आणि WhatsApp इंटिग्रेशन समाविष्ट आहे.',
      starterBtn: '₹1,999 पॅकेज पहा',
    },
    launchPage: {
      eyebrow: 'बिझनेस वेबसाइट लॉन्च पॅकेज',
      titlePrefix: 'तुमची संपूर्ण बिझनेस वेबसाइट लॉन्च करा फक्त',
      desc: 'स्थानिक व्यवसाय, क्लिनिक, सल्लागार आणि दुकानांसाठी बनवलेले पॅकेज ज्यात डोमेन, होस्टिंग, SSL आणि 1 वर्षाची देखभाल समाविष्ट आहे.',
      checklistLabel: 'समाविष्ट बाबी',
      checklistCount: '13 समाविष्ट सुविधा',
      checklistNote:
        'कोणतेही छुपे शुल्क नाही. खाली अतिरिक्त फीचर्स निवडा किंवा थेट संपर्क साधा.',
      fullChecklistEyebrow: 'पूर्ण यादी',
      fullChecklistTitle: '₹1,999 पॅकेजमध्ये समाविष्ट प्रत्येक गोष्ट.',
      fullChecklistDesc: 'बुकिंगपूर्वी प्रत्येक सेवा तपासून पहा.',
      faqEyebrow: 'प्रश्न आणि उत्तरे',
      faqTitle: 'सुरू करण्यापूर्वी स्पष्ट अटी.',
    },
    portfolioPage: {
      eyebrow: 'पोर्टफोलिओ',
      title: 'प्रत्यक्ष वापरात असलेले प्रोजेक्ट्स.',
      desc: 'यश निवाने यांनी व्हॉइस AI, टेलिफोनी आणि मोबाइल अ‍ॅप मार्केटप्लेसमध्ये तयार केलेले प्रोजेक्ट्स पहा.',
      infoNote:
        'प्रत्येक कार्डमधील स्क्रीनशॉट टॅब बदलून लाइव्ह डॅशबोर्ड, फ्लो बिल्डर आणि App Store व Google Play आवृत्त्या पहा.',
      ctaTitle: 'तुमच्याकडे काही वेगळी कल्पना किंवा गरज आहे का?',
      ctaDesc: 'WhatsApp वर माहिती पाठवा, आम्ही योग्य मार्ग सुचवू.',
      discussWhatsapp: 'WhatsApp वर चर्चा करा',
      sendBrief: 'माहिती पाठवा',
    },
    aboutPage: {
      eyebrow: 'Creoxy बद्दल',
      title: 'व्यवसायांसाठी व्यावहारिक डिजिटल इंजिनिअरिंग.',
      desc: 'Creoxy ही वेब डेव्हलपमेंट आणि डिजिटल सोल्यूशन्स एजन्सी आहे जी स्पष्ट संवाद, जलद इंटरफेस आणि टिकाऊ सॉफ्टवेअरवर लक्ष केंद्रित करते.',
      body: 'लहान व्यवसायांना अनेकदा महागड्या एजन्सी आणि कमकुवत टेम्प्लेट्स यापैकी एक निवडावे लागते. Creoxy ₹1,999 च्या स्टार्टर पॅकेजसोबतच कस्टम वेब अ‍ॅप्स, मोबाइल अ‍ॅप्स आणि AI ऑटोमेशन सेवा देते.',
      exploreServices: 'सेवा पहा',
      talkToCreoxy: 'Creoxy शी बोला',
      standardsEyebrow: 'आमची तत्त्वे',
      standardsTitle: 'प्रत्येक प्रोजेक्टची मार्गदर्शक तत्त्वे.',
      processEyebrow: 'प्रक्रिया',
      processTitle: 'पहिल्या मेसेजपासून लाइव्ह लॉन्चपर्यंत.',
    },
    contactPage: {
      eyebrow: 'संपर्क',
      title: 'Creoxy सोबत संवाद सुरू करा.',
      desc: 'प्रोजेक्ट फॉर्म भरा किंवा +91 9356965876 वर थेट WhatsApp किंवा कॉल करा.',
      directEyebrow: 'थेट संपर्क',
      directTitle: 'WhatsApp आणि फोन चौकशी',
      directDesc:
        'तुमचे नाव आणि प्रोजेक्ट प्रकार मेसेज करा. कॉल आणि WhatsApp दोन्ही याच नंबरवर उपलब्ध आहेत.',
      callPrefix: 'कॉल करा',
      quickTitle: 'त्वरित WhatsApp शॉर्टकट',
      quickDesc: 'तयार मेसेजसह WhatsApp उघडण्यासाठी विषय निवडा.',
      prepTitle: 'लवकर कोटेशनसाठी काय शेअर करावे',
    },
    form: {
      title: 'तुम्हाला काय बनवायचे आहे ते सांगा',
      subtitle: 'थेट WhatsApp वर पाठवण्यासाठी खालील थोडक्यात माहिती भरा.',
      nameLabel: 'तुमचे नाव',
      businessLabel: 'व्यवसाय किंवा ब्रँडचे नाव',
      phoneLabel: 'फोन किंवा WhatsApp नंबर',
      emailLabel: 'ईमेल (ऐच्छिक)',
      serviceLabel: 'तुम्हाला कोणती सेवा हवी आहे?',
      notesLabel: 'प्रोजेक्ट तपशील',
      notesPlaceholder: 'तुमचा व्यवसाय, आवश्यक पेजेस किंवा फीचर्स आणि वेळ सांगा.',
      submitBtn: 'माहिती तयार करा आणि पाठवा',
      orWhatsapp: 'किंवा थेट +91 9356965876 वर WhatsApp करा',
      readyTitle: 'तुमची प्रोजेक्ट माहिती पाठवण्यासाठी तयार आहे',
      readyDesc:
        'खालील WhatsApp बटणावर क्लिक करून ही माहिती थेट +91 9356965876 वर पाठवा किंवा कॉपी करा.',
      sendWhatsappBtn: 'WhatsApp वर पाठवा',
      copyBtn: 'कॉपी करा',
      copiedBtn: 'कॉपी झाले',
      editBtn: 'तपशील बदला',
    },
    footer: {
      desc: 'Creoxy बिझनेस वेबसाइट, वेब अ‍ॅप्स, मोबाइल अ‍ॅप्स आणि AI वर्कफ्लो तयार करते. स्पष्ट किंमत आणि विश्वासार्ह सपोर्ट.',
      navigation: 'नेव्हिगेशन',
      launchOffer: 'लॉन्च ऑफर',
      launchName: 'बिझनेस वेबसाइट लॉन्च पॅकेज',
      launchNote:
        'रिस्पॉन्सिव्ह साइट, 1 वर्षाचे डोमेन, होस्टिंग, SSL, देखभाल आणि WhatsApp सेटअप समाविष्ट. कस्टम फीचर्स वेगळे आकारले जातील.',
      inspectPackage: 'पूर्ण पॅकेज पहा',
      rights: 'सर्व हक्क राखीव.',
      directLine: 'थेट WhatsApp आणि फोन:',
    },
  },
}
