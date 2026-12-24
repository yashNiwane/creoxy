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
    companyLegal: string
    tap2xerox: string
    privacyPolicy: string
    termsOfService: string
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
      badge: 'Web, Mobile & AI Studio',
      heroTitle: 'Websites, apps, and AI built to perform.',
      heroDesc:
        'Fast digital products built for leads and daily operations. Launch at ₹1,999 or scope custom.',
      heroPrimaryCta: 'Launch Package: ₹1,999',
      heroWhatsappCta: 'Chat on WhatsApp',
      exploreServices: 'Explore services',
      sendBrief: 'Send a brief',
      servicesEyebrow: 'Services',
      servicesTitle: 'Five core capabilities.',
      servicesDesc: 'Pick what you need. Ship fast.',
      compareServices: 'All services',
      techTitle: 'Stack & Integrations',
      processEyebrow: 'Process',
      processTitle: 'Four steps to launch.',
      processDesc: 'Direct engineering. Zero bloat.',
      launchEyebrow: 'Starter Offer',
      launchTitle: 'Go live for ₹1,999.',
      launchDesc: 'Site, domain, hosting, SSL & 1-year care.',
      workEyebrow: 'Selected Work',
      workTitle: 'Live in production.',
      workDesc: 'Shipped AI and mobile products.',
      openPortfolio: 'Full portfolio',
      closingEyebrow: 'Start Today',
      closingTitle: 'Ready to launch?',
      closingDesc: 'Message on WhatsApp or send a 30-second brief.',
      openForm: 'Open Form',
    },
    servicesPage: {
      eyebrow: 'Services',
      title: 'What we build.',
      desc: 'Clear scope, fast delivery, direct WhatsApp access.',
      bestFor: 'Ideal for',
      whatYouGet: 'Key deliverables',
      enquireWhatsapp: 'WhatsApp',
      sendBriefFor: 'Brief for',
      starterEyebrow: 'Starter Offer',
      starterTitle: 'Need a site fast? Launch at ₹1,999.',
      starterDesc: 'Pages, 1-year domain, hosting, SSL, Maps & WhatsApp included.',
      starterBtn: 'See ₹1,999 Offer',
    },
    launchPage: {
      eyebrow: 'Launch Package',
      titlePrefix: 'Complete business site for',
      desc: 'Site, 1-year domain, hosting, SSL, Maps & WhatsApp in one clean package.',
      checklistLabel: 'Included',
      checklistCount: '13 Essentials',
      checklistNote: 'Zero hidden fees. Add custom modules below.',
      fullChecklistEyebrow: 'Checklist',
      fullChecklistTitle: 'All 13 included deliverables.',
      fullChecklistDesc: 'Covered for your first year.',
      faqEyebrow: 'FAQ',
      faqTitle: 'Quick answers.',
    },
    portfolioPage: {
      eyebrow: 'Portfolio',
      title: 'Shipped products.',
      desc: 'Live platforms built across Voice AI and mobile marketplaces.',
      infoNote: 'Switch tabs on any showcase to inspect live screens.',
      ctaTitle: 'Want something similar?',
      ctaDesc: 'Share your idea on WhatsApp.',
      discussWhatsapp: 'WhatsApp',
      sendBrief: 'Send Brief',
    },
    aboutPage: {
      eyebrow: 'About Creoxy',
      title: 'Built to ship. Zero agency bloat.',
      desc: 'Fast interfaces and clean software from day one.',
      body: 'Start with a ₹1,999 business site or scale into custom apps and AI workflows — always direct with the builders.',
      exploreServices: 'Services',
      talkToCreoxy: 'WhatsApp',
      standardsEyebrow: 'Standards',
      standardsTitle: 'How every build runs.',
      processEyebrow: 'Process',
      processTitle: 'Message to launch.',
    },
    contactPage: {
      eyebrow: 'Contact',
      title: 'Start a conversation.',
      desc: 'Quick brief or direct WhatsApp at +91 9356965876.',
      directEyebrow: 'Direct Line',
      directTitle: 'WhatsApp & Phone',
      directDesc: 'Direct calls and WhatsApp go straight to the builder.',
      callPrefix: 'Call',
      quickTitle: '1-Tap Topics',
      quickDesc: 'Open WhatsApp with a pre-filled starter.',
      prepTitle: 'Share to start faster',
    },
    form: {
      title: 'Send a quick brief',
      subtitle: 'Generates a structured WhatsApp message.',
      nameLabel: 'Name',
      businessLabel: 'Business name',
      phoneLabel: 'Phone / WhatsApp',
      emailLabel: 'Email (optional)',
      serviceLabel: 'Service',
      notesLabel: 'Project notes',
      notesPlaceholder: 'What do you want to build?',
      submitBtn: 'Prepare & Send Brief',
      orWhatsapp: 'Or WhatsApp +91 9356965876',
      readyTitle: 'Brief ready',
      readyDesc: 'Tap below to send directly on WhatsApp or copy.',
      sendWhatsappBtn: 'Send on WhatsApp',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      editBtn: 'Edit',
    },
    footer: {
      desc: 'Websites, web apps, mobile apps, AI automation, and free web utilities like Tap2Xerox. Direct engineering.',
      navigation: 'Links',
      companyLegal: 'Company & Legal',
      tap2xerox: 'Tap2Xerox Guide',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      launchOffer: 'Launch Offer',
      launchName: 'Business Launch Package',
      launchNote: 'Site, 1-year domain, hosting, SSL, Maps & WhatsApp.',
      inspectPackage: 'Inspect package',
      rights: 'All rights reserved.',
      directLine: 'Direct Line:',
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
      badge: 'वेब, मोबाइल और AI स्टूडियो',
      heroTitle: 'वेबसाइट, ऐप और AI जो परिणाम दें।',
      heroDesc: 'तेज़ डिजिटल प्रोडक्ट्स। ₹1,999 में लॉन्च करें या कस्टम बनवाएं।',
      heroPrimaryCta: 'लॉन्च पैकेज: ₹1,999',
      heroWhatsappCta: 'WhatsApp करें',
      exploreServices: 'सेवाएं देखें',
      sendBrief: 'विवरण भेजें',
      servicesEyebrow: 'सेवाएं',
      servicesTitle: 'पांच मुख्य सेवाएं।',
      servicesDesc: 'ज़रूरत चुनें। तेज़ी से लॉन्च करें।',
      compareServices: 'सभी सेवाएं',
      techTitle: 'तकनीक और स्टैक',
      processEyebrow: 'प्रक्रिया',
      processTitle: 'लॉन्च के 4 चरण।',
      processDesc: 'सीधी इंजीनियरिंग, बिना उलझन।',
      launchEyebrow: 'लॉन्च ऑफर',
      launchTitle: '₹1,999 में लाइव जाएं।',
      launchDesc: 'साइट, डोमेन, होस्टिंग, SSL और 1 साल का सपोर्ट।',
      workEyebrow: 'प्रोजेक्ट्स',
      workTitle: 'प्रोडक्शन में लाइव।',
      workDesc: 'हमारे बनाए असली AI और मोबाइल प्रोडक्ट्स।',
      openPortfolio: 'पूरा पोर्टफोलियो',
      closingEyebrow: 'आज शुरू करें',
      closingTitle: 'शुरू करने के लिए तैयार?',
      closingDesc: 'सीधे WhatsApp करें या छोटा फॉर्म भरें।',
      openForm: 'फॉर्म खोलें',
    },
    servicesPage: {
      eyebrow: 'सेवाएं',
      title: 'हम क्या बनाते हैं।',
      desc: 'स्पष्ट स्कोप, तेज़ डिलीवरी और सीधा संपर्क।',
      bestFor: 'किसके लिए',
      whatYouGet: 'मुख्य सुविधाएं',
      enquireWhatsapp: 'WhatsApp',
      sendBriefFor: 'पूछताछ:',
      starterEyebrow: 'स्टार्टर ऑफर',
      starterTitle: 'तेज़ वेबसाइट चाहिए? ₹1,999 से शुरू।',
      starterDesc: 'पेज, 1 साल डोमेन, होस्टिंग, SSL, Maps और WhatsApp शामिल।',
      starterBtn: '₹1,999 ऑफर देखें',
    },
    launchPage: {
      eyebrow: 'लॉन्च पैकेज',
      titlePrefix: 'पूरी बिज़नेस वेबसाइट केवल',
      desc: 'साइट, 1 साल डोमेन, होस्टिंग, SSL, Maps और WhatsApp एक पैकेज में।',
      checklistLabel: 'शामिल',
      checklistCount: '13 ज़रूरी सुविधाएं',
      checklistNote: 'कोई छिपा शुल्क नहीं। नीचे कस्टम ऐड-ऑन चुनें।',
      fullChecklistEyebrow: 'चेकलिस्ट',
      fullChecklistTitle: 'सभी 13 शामिल सुविधाएं।',
      fullChecklistDesc: 'पहले वर्ष के लिए पूर्णतः शामिल।',
      faqEyebrow: 'सवाल-जवाब',
      faqTitle: 'तुरंत जानकारी।',
    },
    portfolioPage: {
      eyebrow: 'पोर्टफोलियो',
      title: 'लाइव प्रोजेक्ट्स।',
      desc: 'Voice AI और मोबाइल मार्केटप्लेस में बने असली प्रोडक्ट्स।',
      infoNote: 'लाइव स्क्रीन देखने के लिए टैब बदलें।',
      ctaTitle: 'ऐसा कुछ बनवाना है?',
      ctaDesc: 'WhatsApp पर अपनी जरूरत बताएं।',
      discussWhatsapp: 'WhatsApp',
      sendBrief: 'विवरण भेजें',
    },
    aboutPage: {
      eyebrow: 'Creoxy के बारे में',
      title: 'सीधी इंजीनियरिंग। तेज़ परिणाम।',
      desc: 'तेज़ इंटरफ़ेस और भरोसेमंद सॉफ्टवेयर।',
      body: '₹1,999 के स्टार्टर पैकेज से शुरू करें या कस्टम ऐप्स और AI के साथ आगे बढ़ें — सीधे बिल्डर्स के साथ।',
      exploreServices: 'सेवाएं',
      talkToCreoxy: 'WhatsApp',
      standardsEyebrow: 'मानक',
      standardsTitle: 'हमारे कार्य सिद्धांत।',
      processEyebrow: 'प्रक्रिया',
      processTitle: 'पहले संदेश से लॉन्च तक।',
    },
    contactPage: {
      eyebrow: 'संपर्क',
      title: 'बातचीत शुरू करें।',
      desc: 'छोटा फॉर्म भरें या +91 9356965876 पर WhatsApp करें।',
      directEyebrow: 'सीधा संपर्क',
      directTitle: 'WhatsApp और कॉल',
      directDesc: 'कॉल और WhatsApp सीधे बिल्डर तक पहुंचते हैं।',
      callPrefix: 'कॉल',
      quickTitle: 'त्वरित विषय',
      quickDesc: 'तैयार संदेश के साथ WhatsApp खोलें।',
      prepTitle: 'तेज़ शुरुआत के लिए साझा करें',
    },
    form: {
      title: 'संक्षिप्त विवरण भेजें',
      subtitle: 'सीधे WhatsApp के लिए संदेश तैयार करता है।',
      nameLabel: 'नाम',
      businessLabel: 'बिज़नेस का नाम',
      phoneLabel: 'फोन / WhatsApp',
      emailLabel: 'ईमेल (वैकल्पिक)',
      serviceLabel: 'सेवा',
      notesLabel: 'प्रोजेक्ट जानकारी',
      notesPlaceholder: 'आप क्या बनवाना चाहते हैं?',
      submitBtn: 'विवरण तैयार करें',
      orWhatsapp: 'या WhatsApp +91 9356965876',
      readyTitle: 'विवरण तैयार है',
      readyDesc: 'WhatsApp पर भेजें या कॉपी करें।',
      sendWhatsappBtn: 'WhatsApp पर भेजें',
      copyBtn: 'कॉपी करें',
      copiedBtn: 'कॉपी हो गया',
      editBtn: 'बदलें',
    },
    footer: {
      desc: 'वेबसाइट, वेब ऐप, मोबाइल ऐप, AI ऑटोमेशन और Tap2Xerox जैसी उपयोगी वेब सेवाएं। सीधी इंजीनियरिंग।',
      navigation: 'लिंक्स',
      companyLegal: 'कंपनी और नीतियां',
      tap2xerox: 'Tap2Xerox गाइड',
      privacyPolicy: 'गोपनीयता नीति',
      termsOfService: 'सेवा की शर्तें',
      launchOffer: 'लॉन्च ऑफर',
      launchName: 'बिज़नेस लॉन्च पैकेज',
      launchNote: 'साइट, 1 साल डोमेन, होस्टिंग, SSL, Maps और WhatsApp।',
      inspectPackage: 'पैकेज देखें',
      rights: 'सर्वाधिकार सुरक्षित।',
      directLine: 'सीधा संपर्क:',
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
      badge: 'वेब, मोबाइल आणि AI स्टुडिओ',
      heroTitle: 'वेबसाइट, अ‍ॅप्स आणि AI जे परिणाम देतात.',
      heroDesc: 'जलद डिजिटल उत्पादने. ₹1,999 मध्ये सुरू करा किंवा कस्टम बनवा.',
      heroPrimaryCta: 'लॉन्च पॅकेज: ₹1,999',
      heroWhatsappCta: 'WhatsApp करा',
      exploreServices: 'सेवा पहा',
      sendBrief: 'माहिती पाठवा',
      servicesEyebrow: 'सेवा',
      servicesTitle: 'पाच मुख्य सेवा.',
      servicesDesc: 'तुमची गरज निवडा. लवकर लॉन्च करा.',
      compareServices: 'सर्व सेवा',
      techTitle: 'तंत्रज्ञान आणि स्टॅक',
      processEyebrow: 'प्रक्रिया',
      processTitle: 'लॉन्चचे 4 टप्पे.',
      processDesc: 'थेट इंजिनिअरिंग, कोणताही गोंधळ नाही.',
      launchEyebrow: 'लॉन्च ऑफर',
      launchTitle: '₹1,999 मध्ये लाइव्ह व्हा.',
      launchDesc: 'साइट, डोमेन, होस्टिंग, SSL आणि 1 वर्षाची काळजी.',
      workEyebrow: 'प्रोजेक्ट्स',
      workTitle: 'प्रत्यक्ष वापरात.',
      workDesc: 'आमचे लाइव्ह AI आणि मोबाइल प्रोजेक्ट्स.',
      openPortfolio: 'पूर्ण पोर्टफोलिओ',
      closingEyebrow: 'सुरुवात करा',
      closingTitle: 'लॉन्च करायला तयार?',
      closingDesc: 'थेट WhatsApp करा किंवा 30-सेकंदांचा फॉर्म भरा.',
      openForm: 'फॉर्म उघडा',
    },
    servicesPage: {
      eyebrow: 'सेवा',
      title: 'आम्ही काय बनवतो.',
      desc: 'स्पष्ट स्वरूप, जलद वितरण आणि थेट संपर्क.',
      bestFor: 'कोणासाठी',
      whatYouGet: 'मुख्य घटक',
      enquireWhatsapp: 'WhatsApp',
      sendBriefFor: 'माहिती:',
      starterEyebrow: 'स्टार्टर ऑफर',
      starterTitle: 'लवकर वेबसाइट हवी आहे? ₹1,999 पासून सुरू.',
      starterDesc: 'पेजेस, 1 वर्ष डोमेन, होस्टिंग, SSL, Maps आणि WhatsApp समाविष्ट.',
      starterBtn: '₹1,999 पॅकेज पहा',
    },
    launchPage: {
      eyebrow: 'लॉन्च पॅकेज',
      titlePrefix: 'संपूर्ण बिझनेस वेबसाइट फक्त',
      desc: 'साइट, 1 वर्ष डोमेन, होस्टिंग, SSL, Maps आणि WhatsApp एकाच पॅकेजमध्ये.',
      checklistLabel: 'समाविष्ट',
      checklistCount: '13 महत्त्वाच्या गोष्टी',
      checklistNote: 'छुपे शुल्क नाही. खाली कस्टम फीचर्स निवडा.',
      fullChecklistEyebrow: 'चेकलिस्ट',
      fullChecklistTitle: 'सर्व 13 समाविष्ट घटक.',
      fullChecklistDesc: 'पहिल्या वर्षासाठी पूर्णपणे समाविष्ट.',
      faqEyebrow: 'प्रश्नोत्तरे',
      faqTitle: 'झटपट उत्तरे.',
    },
    portfolioPage: {
      eyebrow: 'पोर्टफोलिओ',
      title: 'लाइव्ह प्रोजेक्ट्स.',
      desc: 'Voice AI आणि मोबाइल अ‍ॅप क्षेत्रातील प्रत्यक्ष कामे.',
      infoNote: 'लाइव्ह स्क्रीन पाहण्यासाठी टॅब बदला.',
      ctaTitle: 'असेच काही बनवायचे आहे?',
      ctaDesc: 'WhatsApp वर कल्पना शेअर करा.',
      discussWhatsapp: 'WhatsApp',
      sendBrief: 'माहिती पाठवा',
    },
    aboutPage: {
      eyebrow: 'Creoxy बद्दल',
      title: 'थेट इंजिनिअरिंग. जलद परिणाम.',
      desc: 'जलद इंटरफेस आणि टिकाऊ सॉफ्टवेअर.',
      body: '₹1,999 च्या स्टार्टर पॅकेजने सुरुवात करा किंवा कस्टम अ‍ॅप्स व AI सोबत वाढवा — थेट डेव्हलपर्ससोबत.',
      exploreServices: 'सेवा',
      talkToCreoxy: 'WhatsApp',
      standardsEyebrow: 'तत्त्वे',
      standardsTitle: 'प्रत्येक कामाची पद्धत.',
      processEyebrow: 'प्रक्रिया',
      processTitle: 'मेसेजपासून लॉन्चपर्यंत.',
    },
    contactPage: {
      eyebrow: 'संपर्क',
      title: 'संवाद सुरू करा.',
      desc: 'माहिती भरा किंवा +91 9356965876 वर WhatsApp करा.',
      directEyebrow: 'थेट संपर्क',
      directTitle: 'WhatsApp आणि कॉल',
      directDesc: 'कॉल आणि WhatsApp थेट बिल्डरकडे येतात.',
      callPrefix: 'कॉल',
      quickTitle: 'त्वरित विषय',
      quickDesc: 'तयार मेसेजसह WhatsApp उघडा.',
      prepTitle: 'वेगाने सुरू करण्यासाठी शेअर करा',
    },
    form: {
      title: 'थोडक्यात माहिती पाठवा',
      subtitle: 'थेट WhatsApp साठी तयार मेसेज बनवतो.',
      nameLabel: 'नाव',
      businessLabel: 'व्यवसायाचे नाव',
      phoneLabel: 'फोन / WhatsApp',
      emailLabel: 'ईमेल (ऐच्छिक)',
      serviceLabel: 'सेवा',
      notesLabel: 'प्रोजेक्ट तपशील',
      notesPlaceholder: 'तुम्हाला काय बनवायचे आहे?',
      submitBtn: 'माहिती तयार करा',
      orWhatsapp: 'किंवा WhatsApp +91 9356965876',
      readyTitle: 'माहिती तयार आहे',
      readyDesc: 'WhatsApp वर पाठवा किंवा कॉपी करा.',
      sendWhatsappBtn: 'WhatsApp वर पाठवा',
      copyBtn: 'कॉपी करा',
      copiedBtn: 'कॉपी झाले',
      editBtn: 'बदला',
    },
    footer: {
      desc: 'वेबसाइट, वेब अ‍ॅप्स, मोबाइल अ‍ॅप्स, AI ऑटोमेशन आणि Tap2Xerox सारख्या वेब सेवा. थेट इंजिनिअरिंग.',
      navigation: 'लिंक्स',
      companyLegal: 'कंपनी आणि धोरणे',
      tap2xerox: 'Tap2Xerox मार्गदर्शिका',
      privacyPolicy: 'गोपनीयता धोरण',
      termsOfService: 'वापराच्या अटी',
      launchOffer: 'लॉन्च ऑफर',
      launchName: 'बिझनेस लॉन्च पॅकेज',
      launchNote: 'साइट, 1 वर्ष डोमेन, होस्टिंग, SSL, Maps आणि WhatsApp.',
      inspectPackage: 'पॅकेज पहा',
      rights: 'सर्व हक्क राखीव.',
      directLine: 'थेट संपर्क:',
    },
  },
}
