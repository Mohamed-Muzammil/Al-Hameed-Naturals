// Direct WhatsApp Business contact (India +91)
const WA_NUMBER = "919788493839";

const PRODUCTS = [
  {
    id: "navadhaniya-kanji",
    sizes: ["100 g", "250 g"],
    category: "health",
    image: "images/kanji-hero.jpg",
    badge: { en: "13 Grains Mix", ta: "13 தானியக் கலவை" },
    packs: { en: "100 g · 250 g Packs", ta: "100 கி · 250 கி" },
    name: { en: "Navadhaniya Kanji Podi", ta: "நவதானிய கஞ்சி பொடி" },
    altName: { en: "நவதானிய கஞ்சி பொடி", ta: "Navadhaniya Kanji Podi" },
    desc: {
      en: "Our special mix of 13 grains, including millets, dals, red rice, nuts and dry ginger. Cook it as a hot kanji for a healthy, filling meal.",
      ta: "சிறுதானியங்கள், பயறு வகைகள், சிகப்பு அரிசி மற்றும் நறுமணப் பொருட்கள் கொண்ட எங்கள் சிறப்பு 13 தானிய சத்து மாவு."
    },
    highlights: {
      en: [
        "Good source of protein and fibre from plants",
        "Light on the stomach and easy to digest",
        "Made from 13 whole grains and dals"
      ],
      ta: [
        "இயற்கையான தாவரப் புரதம் மற்றும் நார்ச்சத்து நிறைந்தது",
        "எளிதில் ஜீரணமாகும், அன்றாட குடும்ப ஆற்றலுக்கு ஏற்றது",
        "13 வகை முழு சிறுதானியங்கள் & பருப்புகளால் ஆனது"
      ]
    },
    ingredientsOverview: {
      en: "Whole millets, dals, red rice, nuts and dry ginger.",
      ta: "தேர்ந்தெடுக்கப்பட்ட சிறுதானியங்கள், பாரம்பரிய பருப்புகள், சிகப்பு அரிசி மற்றும் நறுமண மசாலாக்கள்."
    }
  },
  {
    id: "paruthipaal",
    sizes: ["250 g"],
    category: "health",
    image: "images/paruthipaal.jpg",
    badge: { en: "Cotton Seed + 10 Grains", ta: "பருத்தி விதை & 10 தானியங்கள்" },
    packs: { en: "250 g Pack", ta: "250 கி" },
    name: { en: "Paruthipaal Mix", ta: "பருத்திப்பால் கலவை" },
    altName: { en: "பருத்திப்பால் கலவை", ta: "Paruthipaal Mix" },
    desc: {
      en: "A traditional Madurai-style drink mix made from cotton seed and 10 healthy grains. Boil it with jaggery and coconut milk for a tasty, filling drink.",
      ta: "பாரம்பரிய மதுரை சுவையில் பருத்தி விதை மற்றும் 10 வகை சத்தான தானியங்கள் கொண்ட பாரம்பரிய கலவை."
    },
    highlights: {
      en: [
        "A traditional South Indian drink that cools the body",
        "Gives daily strength and energy",
        "Pure mix with no artificial additives"
      ],
      ta: [
        "உடலுக்கு இயற்கையான குளிர்ச்சியும் இதமும் தரும் பாரம்பரிய கலவை",
        "தினசரி உடல் பலம் மற்றும் உற்சாகத்திற்கு உதவும்",
        "எந்த செயற்கை சேர்க்கையும் இல்லாத தூய தயாரிப்பு"
      ]
    },
    ingredientsOverview: {
      en: "Cotton seed with selected whole grains and dals.",
      ta: "பருத்தி விதைச் சத்து, தேர்ந்தெடுக்கப்பட்ட முழு தானியங்கள் மற்றும் பாரம்பரிய நறுமணப் பொருட்கள்."
    }
  },
  {
    id: "ulundhu-kanji",
    sizes: ["100 g"],
    category: "health",
    image: "images/pack-ulundhu.jpg",
    focus: "center 45%",
    badge: { en: "Black Gram + 10 Grains", ta: "உளுந்து & 10 தானியங்கள்" },
    packs: { en: "100 g Pack", ta: "100 கி" },
    name: { en: "Ulundhu Kanji Podi", ta: "உளுந்து கஞ்சி பொடி" },
    altName: { en: "உளுந்து கஞ்சி பொடி", ta: "Ulundhu Kanji Podi" },
    desc: {
      en: "A healthy kanji powder made from ulundhu (black gram) and 10 other grains. A favourite in Tamil homes for people of all ages.",
      ta: "பாரம்பரிய தமிழ் இல்லங்களில் போற்றப்படும் கருப்பு உளுந்து மற்றும் 10 வகை தானியங்கள் சேர்ந்த சத்தான கலவை."
    },
    highlights: {
      en: [
        "Gives natural protein and iron from plants",
        "Traditional food that gives strength to all ages",
        "A balanced mix of 10 grains"
      ],
      ta: [
        "இயற்கை புரதம் மற்றும் இரும்புச்சத்து நிறைந்த உணவு",
        "அனைத்து வயதினருக்கும் ஏற்ற பாரம்பரிய ஊட்டச்சத்து",
        "10 வகை தானியங்கள் சேர்ந்த சமச்சீரான கலவை"
      ]
    },
    ingredientsOverview: {
      en: "Whole ulundhu mixed with healthy millets and grains.",
      ta: "முழு கருப்பு உளுந்துடன் சத்தான சிறுதானியங்கள் மற்றும் பாரம்பரிய பொருட்கள்."
    }
  },
  {
    id: "adai-dosa",
    sizes: ["250 g"],
    category: "flour",
    image: "images/pack-adai.jpg",
    focus: "center 45%",
    badge: { en: "13 Grains Flour", ta: "13 தானிய மாவு" },
    packs: { en: "250 g Pack", ta: "250 கி" },
    name: { en: "Adai Dosa Maavu", ta: "அடை தோசை மாவு" },
    altName: { en: "அடை தோசை மாவு", ta: "Adai Dosa Maavu" },
    desc: {
      en: "Ready-to-use adai dosa flour made from 13 grains and protein-rich dals. A filling breakfast or dinner for the whole family.",
      ta: "சத்தான காலை மற்றும் இரவு உணவுக்காக புரதம் நிறைந்த பருப்புகள் மற்றும் 13 தானியங்களால் ஆன அடை தோசை மாவு."
    },
    highlights: {
      en: [
        "Rich in natural protein and minerals from dals",
        "A filling, traditional Tamil meal for the family",
        "No maida, no soda, no artificial colours"
      ],
      ta: [
        "பருப்பு வகைகளின் இயற்கை புரதம் மற்றும் தாதுக்கள் நிறைந்தது",
        "குடும்பத்திற்கு நிறைவான பாரம்பரிய உணவுத் தேர்வு",
        "மைதா, சோடா அல்லது செயற்கை நிறங்கள் இல்லாதது"
      ]
    },
    ingredientsOverview: {
      en: "Selected whole millets and South Indian dals, freshly ground.",
      ta: "தேர்ந்தெடுக்கப்பட்ட சிறுதானியங்கள் மற்றும் தென்னிந்திய பருப்பு வகைகளின் தூய கலவை."
    }
  },
  {
    id: "navadhaniya-dosa",
    sizes: ["250 g"],
    category: "flour",
    image: "images/pack-dosa.jpg",
    focus: "center 45%",
    badge: { en: "13 Grains Flour", ta: "13 தானிய மாவு" },
    packs: { en: "250 g Pack", ta: "250 கி" },
    name: { en: "Navadhaniya Dosa Maavu", ta: "நவதானிய தோசை மாவு" },
    altName: { en: "நவதானிய தோசை மாவு", ta: "Navadhaniya Dosa Maavu" },
    desc: {
      en: "A 13-grain dosa flour with millets, dals and red rice. Healthy dosa for every day.",
      ta: "சிறுதானியங்கள், பயறுகள் மற்றும் சிகப்பு அரிசியின் முழு சத்தையும் அன்றாட தோசையில் வழங்கும் 13 தானிய மாவு."
    },
    highlights: {
      en: [
        "High in fibre from whole grains",
        "Steady energy for the whole day",
        "Made from 13 natural grains and dals"
      ],
      ta: [
        "முழு தானிய நார்ச்சத்து நிறைந்த தினசரி உணவு",
        "நாள் முழுவதும் சீரான சக்தியை அளிக்க உதவும்",
        "13 இயற்கை தானியங்கள் மற்றும் பயறுகளால் ஆனது"
      ]
    },
    ingredientsOverview: {
      en: "Millets, dals, wheat and red rice.",
      ta: "பாரம்பரிய சிறுதானியங்கள், பருப்பு வகைகள், கோதுமை மற்றும் சிகப்பு அரிசியின் கலவை."
    }
  },
  {
    id: "murukku-maavu",
    sizes: ["250 g"],
    category: "flour",
    image: "images/murukku.jpg",
    focus: "center 22%",
    badge: { en: "100% Natural Flour", ta: "100% இயற்கை மாவு" },
    packs: { en: "250 g Pack", ta: "250 கி" },
    name: { en: "Murukku Maavu", ta: "முறுக்கு மாவு" },
    altName: { en: "முறுக்கு மாவு", ta: "Murukku Maavu" },
    desc: {
      en: "Murukku flour with a homemade taste. Make crispy, golden murukku for festivals and snack time, with no preservatives or additives.",
      ta: "எந்த ரசாயனமும் இன்றி வீட்டுச் சுவையில் மொறுமொறுப்பான பாரம்பரிய பலகாரங்களுக்காக தயாரிக்கப்பட்ட முறுக்கு மாவு."
    },
    highlights: {
      en: [
        "100% natural, no preservatives",
        "Real festival crunch and aroma",
        "No artificial colours or soda"
      ],
      ta: [
        "ரசாயனப் பாதுகாப்பு இல்லாத 100% இயற்கை மாவு",
        "அசல் பாரம்பரிய சுவையும் மொறுமொறுப்பும்",
        "செயற்கை நிறம் அல்லது சோடா சேர்க்கப்படாதது"
      ]
    },
    ingredientsOverview: {
      en: "Clean rice and roasted dal, ground in small, clean batches.",
      ta: "சுத்தமான அரிசி மற்றும் வறுத்த பாரம்பரிய பருப்பு வகைகள்."
    }
  }
];

const NUTRI_CARDS = [
  {
    icon: '<path d="M12 2v20M12 7c-3 0-5-2-5-5 3 0 5 2 5 5zm0 5c3 0 5-2 5-5-3 0 5 2 5 5z"/>',
    title: { en: "Natural Fibre", ta: "இயற்கை நார்ச்சத்து" },
    desc: {
      en: "Whole millets like ragi, kambu and thinai give natural fibre that helps digestion.",
      ta: "கேழ்வரகு, கம்பு, தினை போன்ற முழு சிறுதானியங்கள் எளிதான ஜீரணத்திற்கு உதவும் நார்ச்சத்தைத் தருகின்றன."
    }
  },
  {
    icon: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/>',
    title: { en: "Protein & Strength", ta: "தாவரப் புரதம் & பலம்" },
    desc: {
      en: "Dals like green gram, black gram and chickpeas give plant protein for the whole family.",
      ta: "பாசிப்பயறு, உளுந்து, கொண்டைக்கடலை ஆகியவை குடும்பத்தினருக்குத் தேவையான இயற்கை புரதத்தை வழங்குகின்றன."
    }
  },
  {
    icon: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    title: { en: "Energy All Day", ta: "நிலையான தினசரி ஆற்றல்" },
    desc: {
      en: "Whole grains that are not polished give steady energy from morning till evening.",
      ta: "தீட்டப்படாத முழு தானியங்கள் காலை முதல் நாள் முழுவதும் சீரான சக்தியை அளிக்கின்றன."
    }
  },
  {
    icon: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.7 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.7 7.8l1.1 1.1L12 21.2l7.7-7.7 1.1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    title: { en: "Iron, Calcium & Minerals", ta: "அத்தியாவசிய தாதுக்கள்" },
    desc: {
      en: "Red rice, nuts and spices naturally give iron, calcium and other minerals.",
      ta: "சிகப்பு அரிசி, பாதாம் மற்றும் பாரம்பரிய பொருட்கள் இயற்கையாக இரும்பு மற்றும் கால்சியம் சத்துகளைத் தருகின்றன."
    }
  }
];

const GRAINS_13 = [
  { en: "Finger Millet (Ragi)", ta: "கேழ்வரகு (ராகி)" },
  { en: "Pearl Millet (Kambu)", ta: "கம்பு" },
  { en: "Sorghum (Cholam)", ta: "சோளம்" },
  { en: "Foxtail Millet (Thinai)", ta: "தினை" },
  { en: "Green Gram", ta: "பாசிப்பயறு" },
  { en: "Black Channa", ta: "கொண்டைக்கடலை" },
  { en: "Whole Wheat", ta: "முழு கோதுமை" },
  { en: "Red Rice", ta: "சிகப்பு அரிசி" },
  { en: "Roasted Gram", ta: "பொட்டுக்கடலை" },
  { en: "Black Gram", ta: "உளுந்து" },
  { en: "Sago", ta: "ஜவ்வரிசி" },
  { en: "Dry Ginger", ta: "சுக்கு" },
  { en: "Nuts & Cardamom", ta: "முந்திரி, பாதாம் & ஏலக்காய்" }
];

const WHY_PILLARS = [
  {
    icon: '<path d="M12 2v20M12 7c-3 0-5-2-5-5 3 0 5 2 5 5zm0 5c3 0 5-2 5-5-3 0 5 2 5 5z"/>',
    title: { en: "100% Natural Ingredients", ta: "100% இயற்கை பொருட்கள்" },
    desc: {
      en: "Whole millets, dals and grains, carefully chosen. Nothing artificial is added.",
      ta: "செயற்கை கலப்புகள் இன்றி தூய சிறுதானியங்கள் மற்றும் பருப்புகளால் தயாரிக்கப்பட்டது."
    }
  },
  {
    icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    title: { en: "No Preservatives", ta: "ரசாயனப் பாதுகாப்பு இல்லை" },
    desc: {
      en: "No chemical preservatives, artificial colours, maida or artificial flavours.",
      ta: "ரசாயனப் பாதுகாப்பு, செயற்கை நிறம் அல்லது மைதா எதுவும் சேர்க்கப்படாத தூய உணவு."
    }
  },
  {
    icon: '<path d="M3 21h18M5 21V7l7-4 7 4v14"/>',
    title: { en: "Traditional Tamil Taste", ta: "பாரம்பரிய உணவு மரபு" },
    desc: {
      en: "Based on the healthy home food our grandparents ate, passed down for generations.",
      ta: "தலைமுறைகளாகப் போற்றப்படும் தென்னிந்திய வீட்டு உணவுப் பாரம்பரியத்தில் உருவானது."
    }
  },
  {
    icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
    title: { en: "Freshly Ground", ta: "புதிதாக அரைக்கப்பட்ட தரம்" },
    desc: {
      en: "Ground with care so the grains keep their smell, taste and goodness.",
      ta: "தானியங்களின் இயற்கை மணமும் சத்தும் மாறாமல் கவனமாக அரைக்கப்படுகிறது."
    }
  },
  {
    icon: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    title: { en: "Small Batches, Fresh Packs", ta: "சிறு அளவு தரப் பேக்கிங்" },
    desc: {
      en: "Made and packed in small, clean batches so every pack reaches you fresh.",
      ta: "சுத்தமான முறையில் சிறிய அளவில் புதிதாக பேக் செய்யப்பட்டு உங்களிடம் வருகிறது."
    }
  },
  {
    icon: '<path d="M9 12l2 2 4-4"/><rect x="3" y="4" width="18" height="16" rx="2"/>',
    title: { en: "FSSAI Registered", ta: "FSSAI சான்றிதழ் பெற்றது" },
    desc: {
      en: "Registered with FSSAI (Reg. No. 22423332000108) for safe, trusted food.",
      ta: "நம்பகமான உணவுப் பாதுகாப்புத் தரத்துடன் FSSAI பதிவு (எண்: 22423332000108) பெற்றது."
    }
  }
];

const I18N = {
  en: {
    docTitle: "Al-Hameed | அல்ஹமீது – Healthy Tamil Food & Health Mixes",
    announce: "100% Natural · No Preservatives · FSSAI Registered · Order on WhatsApp",
    brandName: "Al-Hameed",
    brandSub: "உணவே மருந்து",
    navHome: "Home",
    navProducts: "Products",
    navBenefits: "Health Benefits",
    navStory: "Our Story",
    navWhy: "Why Al-Hameed",
    navContact: "Contact",
    navWa: "WhatsApp",
    heroKicker: "Traditional Tamil Food · உணவே மருந்து",
    heroTitle: "Healthy Tamil Food for Every Home.",
    heroDesc: "Kanji podi with 13 grains, paruthipaal mix, dosa flour and murukku flour. All natural, no preservatives. Available in 100 g and 250 g packs. Ask or order on WhatsApp.",
    chipA: "13 whole grains",
    chipB: "100% natural",
    howEyebrow: "EASY ORDERING",
    howHeading: "Order in 3 easy steps",
    howSub: "No app, no sign-up. Just send a WhatsApp message.",
    step1Title: "Choose your product",
    step1Desc: "Look at our products and pick the flour or kanji podi you like.",
    step2Title: "Message us on WhatsApp",
    step2Desc: "Ask any question, or place your order. Tell us the product, pack size and how many. We reply with the price and delivery details.",
    step3Title: "Get it fresh",
    step3Desc: "Once confirmed, we pack it fresh and send it to your home.",
    heroExploreBtn: "See Our Products",
    heroWaBtn: "Enquire & Order on WhatsApp",
    trust1: "100% Natural",
    trust2: "No Preservatives",
    trust3: "FSSAI Registered",
    heroBadgeTitle: "Small Batches, Made Fresh",
    heroBadgeSub: "Message us on WhatsApp for pack sizes and delivery",
    band1: "Whole Grains & Dals",
    band2: "Natural Ingredients",
    band3: "Preservatives & Colours",
    band4: "Registered Food Safety",
    prodEyebrow: "OUR PRODUCTS",
    prodHeading: "Our Traditional Foods",
    prodSub: "See what each product does for your health and choose a pack size. Tap \"Enquire & Order\" to ask a question or buy on WhatsApp, and we confirm the price and delivery with you.",
    catAll: "All Products (6)",
    catHealth: "Kanji & Health Mixes (3)",
    catFlour: "Dosa & Murukku Flours (3)",
    availablePacksLabel: "Pack sizes",
    viewDetailsBtn: "Full details",
    labelBenefits: "Benefits",
    labelQty: "How many",
    enquireWaBtn: "Order on WhatsApp",
    cardWaBtn: "Enquire & Order",
    benEyebrow: "HEALTHY FOOD",
    benHeading: "13 Grains. One Tradition. Good Health Every Day.",
    benSub: "Millets, dals, red rice and spices from South India, mixed together to give the whole family healthy food every day.",
    grainsImgNote: "Millets, dals, red rice and spices",
    storyEyebrow: "OUR STORY",
    storyHeading: "Made with Tamil Kitchen Wisdom",
    storyP1: "At Al-Hameed, we believe everyday food should keep the body healthy, just like our elders said: \"Unave Marundhu\" (food is medicine).",
    storyP2: "We make our kanji podi, paruthipaal mix, dosa flours and murukku maavu in small batches with care, so you get the real taste and natural goodness in every pack.",
    storyStat1Title: "Traditional Taste",
    storyStat1Sub: "Keeping the real Tamil flavour alive",
    storyStat2Title: "Personal Service",
    storyStat2Sub: "Talk to us and order on WhatsApp",
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "Why Choose Al-Hameed?",
    whySub: "Every pack shows our care for purity, tradition and good quality.",
    ctaKicker: "ENQUIRE OR ORDER ON WHATSAPP",
    ctaHeading: "Bring Al-Hameed Taste to Your Home",
    ctaDesc: "Want to ask about our products, pack sizes, price or delivery? Or ready to buy? Message us on WhatsApp. We will help you choose and place your order.",
    ctaWaBtn: "Enquire & Order on WhatsApp",
    ctaPhone: "Call Us: +91 97884 93839",
    footerBrand: "Al-Hameed · அல்ஹமீது",
    footerSub: "Traditional Tamil Health Mixes & Flours",
    rights: "All rights reserved.",
    floatLabel: "Enquire & Order",
    mobileStickyWa: "Enquire & Order on WhatsApp",
    modalBenefits: "Health Benefits",
    modalIngredients: "Inside the Pack",
    modalPacks: "Pack Sizes",
    modalEnquireBtn: "Enquire & Order on WhatsApp",
    waPresets: {
      general: "Hello Al-Hameed! I want to know about your products and how to order.",
      hero: "Hello Al-Hameed! I want to order your products. Please share the details and pack sizes.",
      footer: "Hello Al-Hameed! I am interested in your products. Please share price, pack sizes and how to order.",
      float: "Hello Al-Hameed! Please tell me about your products and how to order."
    }
  },
  ta: {
    docTitle: "அல்ஹமீது | Al-Hameed – பாரம்பரிய தமிழ் சத்துணவு & மாவுகள்",
    announce: "100% இயற்கை பொருட்கள் · ரசாயனப் பாதுகாப்பு இல்லை · FSSAI சான்றிதழ் · WhatsApp மூலம் ஆர்டர்",
    brandName: "அல்ஹமீது",
    brandSub: "உணவே மருந்து",
    navHome: "முகப்பு",
    navProducts: "தயாரிப்புகள்",
    navBenefits: "13 தானிய நன்மைகள்",
    navStory: "எங்கள் கதை",
    navWhy: "ஏன் அல்ஹமீது",
    navContact: "தொடர்பு",
    navWa: "WhatsApp",
    heroKicker: "தமிழ் உணவுப் பாரம்பரியம் · உணவே மருந்து",
    heroTitle: "பாரம்பரிய தமிழ் சத்துணவு, ஒவ்வொரு இல்லத்திற்கும்.",
    heroDesc: "13 தானிய நவதானிய கஞ்சி பொடி, பருத்திப்பால் கலவை, தோசை மாவு மற்றும் மொறுமொறு முறுக்கு மாவு — எந்த செயற்கை சேர்க்கையும் இன்றி தேர்ந்தெடுக்கப்பட்ட இயற்கை பொருட்களால் ஆனது. 100 கி மற்றும் 250 கி பேக்குகளில் கிடைக்கும். WhatsApp-இல் கேளுங்கள் அல்லது ஆர்டர் செய்யுங்கள்.",
    chipA: "13 முழு தானியங்கள்",
    chipB: "100% இயற்கை",
    howEyebrow: "எளிய ஆர்டர்",
    howHeading: "மூன்று எளிய படிகளில் ஆர்டர் செய்யுங்கள்",
    howSub: "செயலி தேவையில்லை, பதிவு தேவையில்லை. ஒரு WhatsApp செய்தி போதும்.",
    step1Title: "தேர்ந்தெடுங்கள்",
    step1Desc: "தொகுப்பைப் பார்த்து உங்கள் குடும்பத்திற்குப் பிடித்த மாவு அல்லது கஞ்சி பொடியைத் தேர்வு செய்யுங்கள்.",
    step2Title: "WhatsApp-இல் செய்தி அனுப்புங்கள்",
    step2Desc: "எந்த கேள்வியும் கேட்கலாம், அல்லது ஆர்டர் செய்யலாம். பொருள், பேக் அளவு மற்றும் எண்ணிக்கையைத் தெரிவிக்கவும். விலை மற்றும் டெலிவரி விவரங்களை நாங்கள் பகிர்வோம்.",
    step3Title: "புதிதாகப் பெறுங்கள்",
    step3Desc: "உறுதி செய்த பின் புதிதாகப் பேக் செய்து உங்கள் இல்லத்திற்கு அனுப்புவோம்.",
    heroExploreBtn: "தயாரிப்புகளைக் காண்க",
    heroWaBtn: "WhatsApp-இல் விசாரிக்க & ஆர்டர்",
    trust1: "100% இயற்கை பொருட்கள்",
    trust2: "ரசாயனப் பாதுகாப்பு இல்லை",
    trust3: "FSSAI சான்றிதழ் பெற்றது",
    heroBadgeTitle: "சிறு அளவு தமிழ் பாரம்பரியம்",
    heroBadgeSub: "பேக் அளவுகள் & ஆர்டருக்கு WhatsApp-இல் தொடர்பு கொள்ளவும்",
    band1: "முழு தானியங்கள் & பருப்புகள்",
    band2: "இயற்கை பொருட்கள்",
    band3: "செயற்கை நிறம் & ரசாயனம்",
    band4: "சான்றளிக்கப்பட்ட தூய்மை",
    prodEyebrow: "பாரம்பரிய உணவுத் தொகுப்பு",
    prodHeading: "எங்கள் பாரம்பரிய உணவுத் தொகுப்பைக் காண்க",
    prodSub: "ஒவ்வொரு தயாரிப்பின் நன்மைகளைப் பார்த்து, பேக் அளவைத் தேர்ந்தெடுக்கவும். கேள்வி கேட்கவோ வாங்கவோ \"விசாரிக்க & ஆர்டர்\" பட்டனைத் தட்டவும். WhatsApp-இல் விலை மற்றும் டெலிவரி விவரங்களை நாங்கள் உறுதி செய்வோம்.",
    catAll: "அனைத்தும் (6)",
    catHealth: "சத்து மாவு & கஞ்சி (3)",
    catFlour: "தோசை & முறுக்கு மாவு (3)",
    availablePacksLabel: "கிடைக்கும் பேக் அளவுகள்",
    viewDetailsBtn: "முழு விவரம்",
    labelBenefits: "நன்மைகள்",
    labelQty: "எத்தனை",
    enquireWaBtn: "WhatsApp-இல் ஆர்டர்",
    cardWaBtn: "விசாரிக்க & ஆர்டர்",
    benEyebrow: "சமச்சீரான ஊட்டச்சத்து",
    benHeading: "13 தானியங்கள். ஒரு பாரம்பரியம். தினசரி நலன்.",
    benSub: "தென்னிந்திய சிறுதானியங்கள், பயறு வகைகள், சிகப்பு அரிசி மற்றும் நறுமணப் பொருட்கள் ஒன்றிணைந்து குடும்பத்தின் அனைத்து தலைமுறைக்கும் தினசரி ஊட்டச்சத்தை வழங்குகின்றன.",
    grainsImgNote: "முழு சிறுதானியங்கள், பருப்புகள், சிகப்பு அரிசி & நறுமணப் பொருட்கள்",
    storyEyebrow: "எங்கள் பாரம்பரியம்",
    storyHeading: "தமிழ் சமையலறை அறிவில் வேரூன்றியது",
    storyP1: "அன்றாட உணவு இயற்கையாகவே உடலுக்கு ஆரோக்கியம் தர வேண்டும் என்பதே \"உணவே மருந்து\" என்ற தமிழ் மொழியின் சாரம் என அல்ஹமீது நம்புகிறது.",
    storyP2: "கலப்படமற்ற தூய சத்துணவை வழங்கும் நோக்கத்துடன், கஞ்சி பொடி, பருத்திப்பால் கலவை, தோசை மாவு மற்றும் முறுக்கு மாவு ஆகியவற்றை அசல் சுவையுடன் சிறு அளவில் தரமாகத் தயாரிக்கிறோம்.",
    storyStat1Title: "அசல் பாரம்பரியம்",
    storyStat1Sub: "பாரம்பரிய தமிழ் சுவையைப் பாதுகாக்கிறது",
    storyStat2Title: "நேரடி வழிகாட்டுதல்",
    storyStat2Sub: "WhatsApp-இல் நேரடி தொடர்பு & ஆர்டர்",
    whyEyebrow: "எங்கள் தர நிலைகள்",
    whyHeading: "ஏன் அல்ஹமீது தேர்ந்தெடுக்க வேண்டும்?",
    whySub: "ஒவ்வொரு பாக்கெட்டும் எங்கள் தூய்மை, பாரம்பரியம் மற்றும் நம்பகமான தரத்தை பிரதிபலிக்கிறது.",
    ctaKicker: "WHATSAPP-இல் விசாரிக்க / ஆர்டர்",
    ctaHeading: "அல்ஹமீது பாரம்பரியத்தை உங்கள் இல்லத்திற்கு கொண்டு வாருங்கள்",
    ctaDesc: "எங்கள் தயாரிப்புகள், பேக் அளவுகள், விலை அல்லது டெலிவரி பற்றி கேட்க வேண்டுமா? அல்லது வாங்கத் தயாரா? WhatsApp-இல் நேரடியாகத் தொடர்பு கொள்ளுங்கள்.",
    ctaWaBtn: "WhatsApp-இல் விசாரிக்க & ஆர்டர்",
    ctaPhone: "அழைக்க: +91 97884 93839",
    footerBrand: "அல்ஹமீது · Al-Hameed",
    footerSub: "பாரம்பரிய தமிழ் சத்து மாவு & உணவுக் கலவைகள்",
    rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    floatLabel: "விசாரிக்க & ஆர்டர்",
    mobileStickyWa: "WhatsApp-இல் விசாரிக்க & ஆர்டர்",
    modalBenefits: "ஊட்டச்சத்து & பாரம்பரிய சிறப்புகள்",
    modalIngredients: "தேர்ந்தெடுக்கப்பட்ட பொருட்கள்",
    modalPacks: "கிடைக்கும் பேக் அளவுகள்",
    modalEnquireBtn: "WhatsApp-இல் விசாரிக்க & ஆர்டர்",
    waPresets: {
      general: "வணக்கம் அல்ஹமீது! உங்கள் பாரம்பரிய உணவுத் தயாரிப்புகள் மற்றும் ஆர்டர் விவரங்களை அறிய விரும்புகிறேன்.",
      hero: "வணக்கம் அல்ஹமீது! உங்கள் தயாரிப்புகளை ஆர்டர் செய்ய விரும்புகிறேன். விவரங்கள் மற்றும் பேக் அளவுகளைப் பகிரவும்.",
      footer: "வணக்கம் அல்ஹமீது! உங்கள் தயாரிப்புகள், பேக் அளவுகள் மற்றும் ஆர்டர் விவரங்களைப் பகிரவும்.",
      float: "வணக்கம் அல்ஹமீது! உங்கள் தயாரிப்புகள் பற்றி அறிந்து ஆர்டர் செய்ய விரும்புகிறேன்."
    }
  }
};

// State
// Storage can be blocked (iPhone private mode, strict browsers): never let that break the page
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
};
let currentLang = store.get("alhameed_lang") === "ta" ? "ta" : "en";
let currentCat = "all";

const waUrl = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

function productEnquiryUrl(product) {
  const msg = currentLang === "ta"
    ? `வணக்கம் அல்ஹமீது! உங்கள் "${product.name.ta}" பற்றி அறிந்து கொள்ள விரும்புகிறேன். தயாரிப்பு விவரங்கள் மற்றும் ஆர்டர் தகவல்களைப் பகிரவும்.`
    : `Hello Al-Hameed! I want to order ${product.name.en}. Please share the price, pack sizes and delivery details.`;
  return waUrl(msg);
}

// WhatsApp message for a product card: product + chosen pack size.
// One button covers both asking and buying; the customer continues in the chat.
function cardWaUrl(p, size) {
  const msg = currentLang === "ta"
    ? `வணக்கம் அல்ஹமீது! ${p.name.ta} (${size}) பற்றி தெரிந்து கொள்ள / ஆர்டர் செய்ய விரும்புகிறேன். விலை மற்றும் டெலிவரி விவரங்களைப் பகிரவும்.`
    : `Hello Al-Hameed! I'm interested in ${p.name.en} (${size}). Please share the price and delivery details.`;
  return waUrl(msg);
}

function refreshCard(card) {
  const p = PRODUCTS.find(x => x.id === card.dataset.id);
  if (!p) return;
  const size = card.dataset.size;
  card.querySelector(".order-link").href = cardWaUrl(p, size);
  card.querySelectorAll(".size-chip").forEach(c => {
    const on = c.dataset.size === size;
    c.classList.toggle("active", on);
    c.setAttribute("aria-pressed", String(on));
  });
}

function applyLanguage(lang) {
  currentLang = lang;
  store.set("alhameed_lang", lang);
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.title = dict.docTitle;

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-wa-preset]").forEach(el => {
    const preset = el.dataset.waPreset;
    el.href = waUrl(dict.waPresets[preset] || dict.waPresets.general);
    el.target = "_blank";
    el.rel = "noopener";
  });

  renderCatalog();
  renderBenefitsSection();
  renderPillars();
  // cards were just re-created: make sure the new ones get revealed too
  if (typeof observeReveals === "function") observeReveals();
}

function renderCatalog() {
  const dict = I18N[currentLang];
  const grid = document.getElementById("catalogGrid");
  const list = currentCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === currentCat);

  grid.innerHTML = list.map(p => `
    <article class="product-card reveal" data-id="${p.id}" data-size="${p.sizes[0]}">
      <div class="card-meta-strip">
        <span class="pill-category">${p.badge[currentLang]}</span>
      </div>

      <div class="card-photo" data-detail="${p.id}">
        <img src="${p.image}" alt="${p.name[currentLang]}" loading="lazy" style="object-position:${p.focus || "center 62%"}">
      </div>

      <div class="card-content">
        <h3>${p.name[currentLang]}</h3>
        <div class="card-alt">${p.altName[currentLang]}</div>
        <p class="card-desc">${p.desc[currentLang]}</p>

        <div class="card-label">${dict.labelBenefits}</div>
        <ul class="benefit-list">
          ${p.highlights[currentLang].map(h => `<li>${h}</li>`).join("")}
        </ul>

        <div class="card-label">${dict.availablePacksLabel}</div>
        <div class="size-chips" role="group" aria-label="${dict.availablePacksLabel}">
          ${p.sizes.map((s, i) => `<button type="button" class="size-chip${i === 0 ? " active" : ""}" data-size="${s}" aria-pressed="${i === 0}">${s}</button>`).join("")}
        </div>

        <div class="order-row">
          <a class="btn btn-wa order-link" href="${cardWaUrl(p, p.sizes[0])}" target="_blank" rel="noopener">
            <svg class="wa-ico" aria-hidden="true"><use href="#wa"/></svg>
            <span>${dict.cardWaBtn}</span>
          </a>
        </div>
        <button type="button" class="more-link" data-detail="${p.id}">${dict.viewDetailsBtn} &rarr;</button>
      </div>
    </article>
  `).join("");
}

function renderBenefitsSection() {
  document.getElementById("nutriCards").innerHTML = NUTRI_CARDS.map(c => `
    <article class="nutri-card reveal">
      <div class="nutri-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${c.icon}</svg>
      </div>
      <h3>${c.title[currentLang]}</h3>
      <p>${c.desc[currentLang]}</p>
    </article>
  `).join("");

  document.getElementById("grainPills").innerHTML = GRAINS_13.map(g =>
    `<span class="grain-pill">${g[currentLang]}</span>`
  ).join("");
}

function renderPillars() {
  document.getElementById("pillarsGrid").innerHTML = WHY_PILLARS.map(item => `
    <article class="pillar-card reveal">
      <div class="pillar-ico" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${item.icon}</svg>
      </div>
      <h3>${item.title[currentLang]}</h3>
      <p>${item.desc[currentLang]}</p>
    </article>
  `).join("");
}

function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const dict = I18N[currentLang];

  document.getElementById("modalBody").innerHTML = `
    <div class="modal-img-wrap">
      <img src="${p.image}" alt="${p.name[currentLang]}">
    </div>
    <div class="modal-body-copy">
      <h3 id="modalTitle">${p.name[currentLang]}</h3>
      <div class="card-alt">${p.altName[currentLang]} · ${p.badge[currentLang]}</div>
      <p style="margin-top:8px">${p.desc[currentLang]}</p>

      <div class="modal-label">${dict.modalBenefits}</div>
      <ul>${p.highlights[currentLang].map(h => `<li>${h}</li>`).join("")}</ul>

      <div class="modal-label">${dict.modalIngredients}</div>
      <p>${p.ingredientsOverview[currentLang]}</p>

      <div class="modal-label">${dict.modalPacks}</div>
      <p>${p.packs[currentLang]}</p>

      <div style="margin-top:20px">
        <a class="btn btn-wa btn-full" href="${productEnquiryUrl(p)}" target="_blank" rel="noopener">
          <svg class="wa-ico" aria-hidden="true"><use href="#wa"/></svg>
          <span>${dict.modalEnquireBtn}</span>
        </a>
      </div>
    </div>
  `;

  document.getElementById("modalOverlay").hidden = false;
  document.getElementById("productModal").hidden = false;
  document.body.style.overflow = "hidden";   // stop the page scrolling behind the sheet
}

function closeProductModal() {
  document.getElementById("modalOverlay").hidden = true;
  document.getElementById("productModal").hidden = true;
  document.body.style.overflow = "";
}
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeProductModal(); });

// Event bindings
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll(".cat-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".cat-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentCat = tab.dataset.cat;
    renderCatalog();
  });
});

document.getElementById("catalogGrid").addEventListener("click", (e) => {
  const chip = e.target.closest(".size-chip");
  if (chip) {
    const card = e.target.closest(".product-card");
    card.dataset.size = chip.dataset.size;
    refreshCard(card);
    return;
  }
  const trigger = e.target.closest("[data-detail]");
  if (trigger) openProductModal(trigger.dataset.detail);
});

document.getElementById("modalCloseBtn").addEventListener("click", closeProductModal);
document.getElementById("modalOverlay").addEventListener("click", closeProductModal);

const burgerBtn = document.getElementById("burgerBtn");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerClose = document.getElementById("drawerClose");

function openDrawer() {
  mobileDrawer.classList.add("is-open");
  drawerOverlay.classList.add("is-open");
  mobileDrawer.setAttribute("aria-hidden", "false");
  burgerBtn.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";        // page stays put behind the drawer
  setTimeout(() => drawerClose.focus(), 50);
}
function closeDrawer() {
  if (!mobileDrawer.classList.contains("is-open")) return;
  mobileDrawer.classList.remove("is-open");
  drawerOverlay.classList.remove("is-open");
  mobileDrawer.setAttribute("aria-hidden", "true");
  burgerBtn.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  burgerBtn.focus({ preventScroll: true });
}
burgerBtn.addEventListener("click", () => {
  mobileDrawer.classList.contains("is-open") ? closeDrawer() : openDrawer();
});
drawerClose.addEventListener("click", closeDrawer);
drawerOverlay.addEventListener("click", closeDrawer);                       // tap outside the drawer
mobileDrawer.querySelectorAll("a").forEach(link => link.addEventListener("click", closeDrawer));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });
window.addEventListener("resize", () => { if (window.innerWidth > 1040) closeDrawer(); });

document.getElementById("yr").textContent = new Date().getFullYear();

// Scroll-reveal animation (content stays visible if JS or IntersectionObserver is unavailable)
const revealIO = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" })
  : null;

function observeReveals() {
  document.querySelectorAll(".reveal:not(.in):not([data-watched])").forEach((el, i) => {
    el.dataset.watched = "1";
    el.style.setProperty("--d", `${(i % 3) * 0.08}s`);
    if (revealIO) revealIO.observe(el); else el.classList.add("in");
  });
}

// Safety net: anything on screen is always shown, even if the observer missed it
// (fast scrolling, language switch, filter change, older phone browsers)
(function revealSafety() {
  document.querySelectorAll(".reveal:not(.in)").forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("in");
  });
  setTimeout(revealSafety, 1200);
})();

// Tag static blocks for reveal, then render + watch
document.querySelectorAll(".section-header, .grains-photo-panel, .story-media, .story-copy, .step, .whatsapp-cta .cta-box")
  .forEach(el => el.classList.add("reveal"));

const _renderCatalog = renderCatalog;
renderCatalog = function () { _renderCatalog(); observeReveals(); };

// Init
if (revealIO) document.documentElement.classList.add("js");
applyLanguage(currentLang);
observeReveals();

// Hero product slider: auto-rotates, pauses on hover/focus, thumbnails to jump
(function initHeroSlider() {
  const root = document.getElementById("heroSlider");
  if (!root) return;
  const slides = [...root.querySelectorAll(".slide")];
  const thumbs = [...root.querySelectorAll(".thumb")];
  const orderBtn = root.querySelector(".slide-order");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let idx = 0, timer = null;

  function show(i) {
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("active", n === idx));
    thumbs.forEach((t, n) => {
      t.classList.toggle("active", n === idx);
      t.setAttribute("aria-selected", String(n === idx));
    });
    orderBtn.href = waUrl(slides[idx].dataset.wa);
  }
  function start() { if (!reduce && !timer) timer = setInterval(() => show(idx + 1), 4200); }
  function stop() { clearInterval(timer); timer = null; }

  thumbs.forEach((t, n) => t.addEventListener("click", () => { show(n); stop(); start(); }));
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);

  // swipe on touch screens
  let x0 = null;
  root.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
  root.addEventListener("touchend", e => {
    if (x0 !== null) {
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    }
    x0 = null; start();
  });

  show(0);
  start();
})();
