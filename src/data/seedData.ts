import type { AcademyDatabase } from '../types/academy';

export const GENUINE_DIRECTOR_IMAGE = '/assets/aistudio/file_00000000bb008211a124a80d446a8358_3f219f6a.png';
export const GENUINE_CREST_IMAGE = '/assets/aistudio/file_00000000c154821195d060a8520a38cc_42696599.png';
export const GENUINE_SELECTION_IMAGE = '/assets/aistudio/file_000000003f8482118d0011da18312bc2_20f24762.png';
export const GENUINE_DISTRICT_TROPHY_IMAGE = '/assets/aistudio/g7_765489ac.webp';
export const GENUINE_COLLAGE_IMAGE = '/assets/aistudio/4ddca44d39f6a82a8612_2bbb9615.webp';
export const GENUINE_INDOOR_MAT_IMAGE = '/assets/aistudio/g10_cb3de49d.webp';
export const GENUINE_EVENING_GROUND_IMAGE = '/assets/aistudio/g5_b1a3a202.webp';
export const GENUINE_OFFICE_SQUAD_IMAGE = '/assets/aistudio/g4__1__cfa49972.webp';
export const GENUINE_BANNER_SQUAD_IMAGE = '/assets/aistudio/g2_1e4d96fd.webp';
export const GENUINE_FESTIVAL_HALL_IMAGE = '/assets/aistudio/e1c181171843f4115793_de38eeb3.webp';

export const HERO_ARENA_IMAGE = '/src/assets/images/hero_kabaddi_arena_1796760187357.jpg';
export const CONDITIONING_IMAGE = '/src/assets/images/conditioning_training_ground_1796760188792.jpg';
export const STUDY_LIBRARY_IMAGE = '/src/assets/images/academic_study_library_1796760188002.jpg';
export const HERITAGE_STONE_IMAGE = '/src/assets/images/maharashtra_heritage_stone_1796760188762.jpg';

export const DEFAULT_ACADEMY_DATA: AcademyDatabase = {
  settings: {
    academyName: {
      en: "KrantiJyoti Savitri Women's Kabaddi Academy",
      mr: 'क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी',
    },
    trustName: {
      en: 'Lata Charitable Trust, Pune',
      mr: 'लता चॅरिटेबल ट्रस्ट, पुणे',
    },
    mottoSanskrit: 'क्रीडया शिक्षया च स्वस्थम् उज्ज्वल भविष्य ।',
    directorName: {
      en: 'Mrs. Vrushali Santosh Zhagade',
      mr: 'सौ. वृषाली संतोष झगडे',
    },
    directorPhotoUrl: GENUINE_DIRECTOR_IMAGE,
    directorHeadline: {
      en: "More Than a Director — A Guiding Force Behind Every Girl's Journey.",
      mr: 'केवळ संचालिका नाही — प्रत्येक मुलीच्या प्रवासामागील प्रेरणादायी आधारस्तंभ.',
    },
    directorIntro: {
      en: 'Under the dedicated stewardship of Mrs. Vrushali Santosh Zhagade, KrantiJyoti Savitri Women’s Kabaddi Academy nurtures young women not only as disciplined athletes on the mat, but as confident, educated citizens prepared for life.',
      mr: 'सौ. वृषाली संतोष झगडे यांच्या समर्पित मार्गदर्शनाखाली, क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी तरुणींना केवळ मैदानावरील शिस्तबद्ध खेळाडू म्हणूनच नव्हे, तर आत्मविश्वासपूर्ण आणि सुशिक्षित नागरिक म्हणून घडवते.',
    },
    directorPhilosophy: {
      en: 'Every day at the academy follows a purposeful rhythm designed by the Director: morning physical conditioning before school hours, uninterrupted daytime commitment to school and college academics, and evening tactical kabaddi sessions. Her guidance centers on personal discipline, mutual respect, academic continuity, and unwavering support for girls arriving from rural and economically modest families across Maharashtra.',
      mr: 'अकॅडमीतील प्रत्येक दिवस संचालिकांनी आखलेल्या शिस्तबद्ध वेळापत्रकानुसार चालतो: सकाळी शाळेपूर्वी शारीरिक तंदुरुस्ती सराव, दिवसा शाळा आणि महाविद्यालयीन अभ्यास, आणि संध्याकाळी तांत्रिक कबड्डी व सराव सामने. महाराष्ट्राच्या ग्रामीण आणि आर्थिकदृष्ट्या दुर्बल घटकांतील मुलींना शिस्त, आत्मविश्वास, शैक्षणिक सातत्य आणि वैयक्तिक मार्गदर्शन देणे हे त्यांच्या कार्याचे मुख्य ध्येय आहे.',
    },
    heroHeadline: {
      en: 'Empowering Girls Through Kabaddi, Education and Opportunity.',
      mr: 'कबड्डी, शिक्षण आणि संधीच्या माध्यमातून मुलींचे सक्षमीकरण.',
    },
    heroSubheadline: {
      en: 'Building confident young women through sports, education, discipline and equal opportunities.',
      mr: 'क्रीडा, शिक्षण, शिस्त आणि समान संधीतून आत्मविश्वासपूर्ण तरुणींची घडण.',
    },
    introHeading: {
      en: 'Rooted in Maharashtra’s Heritage of Courage and Reform',
      mr: 'महाराष्ट्राच्या शौर्य आणि समाजसुधारणेच्या परंपरेत रुजलेले कार्य',
    },
    introBody: {
      en: 'Operated by Lata Charitable Trust, Pune, KrantiJyoti Savitri Women’s Kabaddi Academy unites the leadership spirit of Chhatrapati Shivaji Maharaj with the educational awakening pioneered by Mahatma Jyotirao Phule and Krantijyoti Savitribai Phule. Located in Manjri Budruk, Pune, the academy provides free kabaddi training alongside dedicated school and college education support for aspiring girls.',
      mr: 'लता चॅरिटेबल ट्रस्ट, पुणे संचलित क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी छत्रपती शिवाजी महाराजांचे नेतृत्व आणि महात्मा ज्योतिराव फुले व क्रांतिज्योती सावित्रीबाई फुले यांच्या शैक्षणिक विचारांचा वारसा जपते. मांजरी बुद्रुक, पुणे येथे कार्यरत असलेली ही अकॅडमी मुलींना मोफत कबड्डी प्रशिक्षणासोबतच शालेय आणि महाविद्यालयीन शिक्षणासाठी प्रोत्साहन आणि आधार देते.',
    },
    mission: {
      en: 'To create equal opportunities in competitive women’s kabaddi and formal education for talented girls—especially from rural and economically weaker backgrounds—through structured daily training, academic discipline, and values-based mentorship.',
      mr: 'विशेषतः ग्रामीण आणि आर्थिकदृष्ट्या दुर्बल पार्श्वभूमीतील प्रतिभावान मुलींना नियमित क्रीडा प्रशिक्षण, शैक्षणिक शिस्त आणि मूल्याधिष्ठित मार्गदर्शनाद्वारे महिला कबड्डी आणि शिक्षणात समान संधी उपलब्ध करून देणे.',
    },
    vision: {
      en: 'A self-reliant generation of young women who excel on state and national kabaddi mats while completing their education with dignity, confidence, and leadership.',
      mr: 'राज्य आणि राष्ट्रीय स्तरावरील कबड्डी स्पर्धांमध्ये यश मिळवणारी तसेच शिक्षणाच्या बळावर स्वाभिमानाने, आत्मविश्वासाने आणि नेतृत्वाने उभी राहणारी सक्षम युवा महिला पिढी घडवणे.',
    },
    openTrialsHeading: {
      en: 'Who Can Join?',
      mr: 'सहभागी कोण होऊ शकते?',
    },
    openTrialsBody: {
      en: 'Passionate and talented girls from rural and economically weaker backgrounds across Maharashtra who are committed to both kabaddi excellence and education are encouraged to enquire about selection trials.',
      mr: 'कबड्डीची आवड व कौशल्य असलेल्या आणि क्रीडा कौशल्यासोबतच शिक्षणासाठी कटिबद्ध असलेल्या महाराष्ट्रातील ग्रामीण व आर्थिकदृष्ट्या दुर्बल घटकांतील मुलींना निवड चाचण्यांबाबत चौकशी करण्यासाठी प्रोत्साहित केले जाते.',
    },
    address: {
      en: 'Plot No. 50, Vintage Vista Society, Pune-Solapur Highway, Manjri Budruk, Tal. Haveli, Dist. Pune – 412307, Maharashtra, India.',
      mr: 'प्लॉट क्र. ५०, व्हिंटेज व्हिस्टा सोसायटी, पुणे-सोलापूर महामार्ग, मांजरी बुद्रुक, ता. हवेली, जि. पुणे – ४१२३०७, महाराष्ट्र, भारत.',
    },
    phones: ['+91 84214 58383', '+91 88305 41755', '+91 70573 15815'],
    enquiryEmail: 'krantijyotisavitri11@gmail.com',
    instagramUrl: 'https://www.instagram.com/krantijyotisavitri_kabaddi/',
    officialWebsiteUrl: 'https://krantijyotikabaddiacademy.in/',
    donationHeading: {
      en: 'Help Girls Train, Learn & Thrive',
      mr: 'एका मुलीला मैदानापर्यंत पोहोचवा',
    },
    donationBody: {
      en: 'Training at the academy is free. Your contribution to Lata Charitable Trust supports kabaddi training, kits, nutrition, and educational support so girls’ dreams never stop.',
      mr: 'अकॅडमीतील प्रशिक्षण मोफत आहे. तुमची देणगी प्रशिक्षण, किट, पोषण आणि शिक्षण सहाय्यासाठी वापरली जाते, जेणेकरून गावातील मुलींची स्वप्ने थांबणार नाहीत.',
    },
    donationInstructions: {
      en: 'Scan the official Bank of Maharashtra QR code with any UPI app, select an amount on mobile to launch UPI directly, or use NEFT/IMPS bank transfer to Lata Charitable Trust.',
      mr: 'कोणत्याही UPI अ‍ॅपद्वारे बँक ऑफ महाराष्ट्रचा अधिकृत QR कोड स्कॅन करा, मोबाईलवरून थेट रक्कम निवडून UPI अ‍ॅप उघडा किंवा NEFT/IMPS द्वारे लता चॅरिटेबल ट्रस्टच्या खात्यात देणगी पाठवा.',
    },
    donationDetails: {
      accountName: 'Lata Charitable Trust',
      bankName: 'Bank of Maharashtra',
      accountNumber: '60311892058',
      ifscCode: 'MAHB0000131',
      upiId: 'bom260301335276@mahb',
      qrImageUrl: '/assets/lata-trust-bom-qr.jpg',
      whatsappNumber: '918421458383',
    },
    seoTitle: {
      en: "KrantiJyoti Savitri Women's Kabaddi Academy | Pune",
      mr: 'क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमी | पुणे',
    },
    seoDescription: {
      en: 'Empowering girls through kabaddi, education, and discipline. Operated by Lata Charitable Trust in Manjri Budruk, Pune, Maharashtra.',
      mr: 'कबड्डी, शिक्षण आणि शिस्तीच्या माध्यमातून मुलींचे सक्षमीकरण. लता चॅरिटेबल ट्रस्ट संचलित, मांजरी बुद्रुक, पुणे.',
    },
    googleSiteVerification: 'XwsFBETgYTqlXUq4MY7SOxJ1DCnIZZ8KXyUAimHM7WU',
    menuVisibility: {
      about: true,
      director: true,
      programmes: true,
      timings: true,
      gallery: true,
      blog: true,
      donate: true,
      faq: true,
      contact: true,
    },
    impactHighlights: [
      {
        id: 'imp-1',
        value: { en: 'U-17 State', mr: '१७ वर्षांखालील' },
        label: { en: 'Maharashtra National Squad', mr: 'महाराष्ट्र राष्ट्रीय संघ निवड' },
        detail: {
          en: 'Samruddhi Zhagade & Aarti Khandekar',
          mr: 'समृद्धी झगडे आणि आरती खांडेकर',
        },
      },
      {
        id: 'imp-2',
        value: { en: 'District 2026', mr: 'जिल्हास्तरीय २०२६' },
        label: { en: 'Pune School Kabaddi Honours', mr: 'पुणे शालेय कबड्डी स्पर्धा सन्मान' },
        detail: {
          en: 'Maharana Pratap Krida Sangh, Pune',
          mr: 'महाराणा प्रताप क्रीडा संघ, पुणे',
        },
      },
      {
        id: 'imp-3',
        value: { en: '2 Daily', mr: 'दोन सत्रे' },
        label: { en: 'Structured Mat & Conditioning', mr: 'नियमित मॅट व शारीरिक सराव' },
        detail: {
          en: '6:00 AM – 8:00 AM & 4:30 PM – 7:00 PM',
          mr: 'सकाळी ६:०० – ८:०० आणि सायं. ४:३० – ७:००',
        },
      },
      {
        id: 'imp-4',
        value: { en: 'Play • Learn', mr: 'क्रीडा व शिक्षण' },
        label: { en: 'Free Training & Education Support', mr: 'मोफत प्रशिक्षण व शिक्षण सहाय्य' },
        detail: {
          en: 'Daytime school & college priority',
          mr: 'दिवसाचा पूर्ण वेळ शाळा व अभ्यासासाठी',
        },
      },
    ],
  },
  schedules: [
    {
      id: 'sch-morning',
      slotKey: 'morning',
      title: {
        en: 'Morning Conditioning & Mat Skills',
        mr: 'सकाळचा शारीरिक सराव व मॅट कौशल्य',
      },
      timeLabel: {
        en: '6:00 AM – 8:00 AM',
        mr: 'सकाळी ६:०० – ८:००',
      },
      description: {
        en: 'Morning physical conditioning, fitness development and kabaddi mat skills.',
        mr: 'सकाळचा शारीरिक व्यायाम, तंदुरुस्ती विकास आणि कबड्डी मॅटवरील मूलभूत कौशल्य सराव.',
      },
      icon: 'sun',
    },
    {
      id: 'sch-daytime',
      slotKey: 'daytime',
      title: {
        en: 'School / College & Academic Study',
        mr: 'शाळा / महाविद्यालय व शैक्षणिक अभ्यास',
      },
      timeLabel: {
        en: 'Daytime Focus',
        mr: 'दिवसाचा मुख्य वेळ',
      },
      description: {
        en: 'Dedicated time for school, college, academic learning and personal study.',
        mr: 'शाळा, महाविद्यालयीन शिक्षण, शैक्षणिक प्रगती आणि वैयक्तिक अभ्यासासाठी समर्पित वेळ.',
      },
      icon: 'book',
    },
    {
      id: 'sch-evening',
      slotKey: 'evening',
      title: {
        en: 'Evening Tactical Raids & Practice Matches',
        mr: 'सायंकाळचा डावपेच सराव व सामने',
      },
      timeLabel: {
        en: '4:30 PM – 7:00 PM',
        mr: 'सायं. ४:३० – ७:००',
      },
      description: {
        en: 'Focused kabaddi practice, tactical raids, match preparation and team development.',
        mr: 'लक्ष्यकेंद्रित कबड्डी सराव, चढाई व पकडीचे डावपेच, सामना तयारी आणि संघबांधणी.',
      },
      icon: 'flame',
    },
  ],
  programmes: [
    {
      id: 'prog-1',
      number: '01',
      pillar: 'kabaddi',
      title: { en: 'Kabaddi Mat Skills & Footwork', mr: 'कबड्डी मॅट कौशल्य आणि पादहालचाल' },
      summary: {
        en: 'Foundational and competitive mat techniques taught with disciplined repetition.',
        mr: 'नियमित आणि शिस्तबद्ध सरावातून मॅटवरील मूलभूत व स्पर्धात्मक तंत्रांचे शिक्षण.',
      },
      details: {
        en: 'Morning and evening sessions develop balance, raid entry timing, toe-touch reach, defensive chain coordination, and safe mat landing techniques.',
        mr: 'सकाळ व संध्याकाळच्या सत्रांत समतोल, चढाईची अचूक वेळ, बचाव फळीतील समन्वय आणि सुरक्षित मॅट तंत्र यावर भर दिला जातो.',
      },
    },
    {
      id: 'prog-2',
      number: '02',
      pillar: 'kabaddi',
      title: { en: 'Physical Conditioning & Fitness', mr: 'शारीरिक तंदुरुस्ती आणि क्षमता विकास' },
      summary: {
        en: 'Structured morning endurance, agility, and core strength development.',
        mr: 'सकाळच्या सत्रात दमसास, चपळता आणि शारीरिक ताकद वाढवणारा नियोजित सराव.',
      },
      details: {
        en: 'Warm-ups, agility ladder drills, hurdle conditioning, breathing stamina, and injury-prevention workouts designed specifically for growing women athletes.',
        mr: 'लॅडर ड्रिल्स, हर्डल्स, स्टॅमिना, वेग, लवचिकता आणि दुखापत टाळण्यासाठी आवश्यक शारीरिक तंदुरुस्ती सराव.',
      },
    },
    {
      id: 'prog-3',
      number: '03',
      pillar: 'kabaddi',
      title: { en: 'Tactical Raids & Practice Matches', mr: 'डावपेच प्रशिक्षण आणि सराव सामने' },
      summary: {
        en: 'Match-situation awareness, raid strategy, and team defence systems.',
        mr: 'सामन्यातील परिस्थितीनुसार चढाईची रणनीती आणि सांघिक बचावाचा सराव.',
      },
      details: {
        en: 'Evening ground sessions emphasise do-or-die raid planning, corner-cover teamwork, score management, and competitive practice matches.',
        mr: 'सायंकाळच्या सत्रांत करो या मरो चढाई, कॉर्नर-कव्हर समन्वय, गुण नियंत्रण आणि प्रत्यक्ष सराव सामन्यांचा अनुभव दिला जातो.',
      },
    },
    {
      id: 'prog-4',
      number: '04',
      pillar: 'education',
      title: { en: 'Academic Support & Education Continuity', mr: 'शैक्षणिक पाठबळ आणि अभ्यास सातत्य' },
      summary: {
        en: 'Daytime hours strictly protected for school, college, and personal study.',
        mr: 'दिवसाचा संपूर्ण वेळ शाळा, महाविद्यालय आणि अभ्यासासाठी राखून ठेवला जातो.',
      },
      details: {
        en: 'Guided by Savitribai Phule’s educational ideal, the academy ensures training schedules never replace school or college attendance, reinforcing homework, exams, and long-term educational goals.',
        mr: 'सावित्रीबाई फुले यांच्या शैक्षणिक आदर्शाप्रमाणे प्रशिक्षणामुळे शिक्षण बाधित होऊ न देता शालेय व महाविद्यालयीन उपस्थिती आणि परीक्षेच्या तयारीला प्राधान्य दिले जाते.',
      },
    },
    {
      id: 'prog-5',
      number: '05',
      pillar: 'empowerment',
      title: { en: 'Personal Development & Leadership', mr: 'व्यक्तिमत्त्व विकास आणि नेतृत्वगुण' },
      summary: {
        en: 'Building confidence, communication, and self-reliance beyond the court.',
        mr: 'मैदानापलीकडे आत्मविश्वास, संवाद कौशल्य आणि स्वावलंबन विकसित करणे.',
      },
      details: {
        en: 'Mentorship encourages discipline, mutual respect, teamwork, mental composure under match pressure, and pride in Maharashtra’s cultural heritage.',
        mr: 'खेळाडूंमध्ये शिस्त, परस्पर आदर, संघभावना, दबावाखाली शांत राहण्याची क्षमता आणि महाराष्ट्राच्या सांस्कृतिक मूल्यांचा अभिमान रुजवला जातो.',
      },
    },
    {
      id: 'prog-6',
      number: '06',
      pillar: 'empowerment',
      title: { en: 'Opportunities for Rural & Underprivileged Girls', mr: 'ग्रामीण व गरजू मुलींसाठी संधी' },
      summary: {
        en: 'Opening structured athletic pathways for girls across Maharashtra.',
        mr: 'महाराष्ट्रातील ग्रामीण आणि आर्थिकदृष्ट्या दुर्बल घटकांतील मुलींसाठी क्रीडा मार्ग खुला करणे.',
      },
      details: {
        en: 'Operated under Lata Charitable Trust, Pune, the academy welcomes enquiries from committed girls across Maharashtra’s rural and economically weaker communities.',
        mr: 'लता चॅरिटेबल ट्रस्ट, पुणे अंतर्गत चालवल्या जाणाऱ्या या उपक्रमात ग्रामीण व गरजू कुटुंबांतील गुणवंत मुलींना पुढे येण्यासाठी संधी दिली जाते.',
      },
    },
  ],
  blogs: [
    {
      id: 'blog-1',
      slug: 'u17-national-kabaddi-maharashtra-squad-selection',
      title: {
        en: 'Samruddhi Zhagade and Aarti Khandekar Selected for Maharashtra Under-17 National Kabaddi Squad',
        mr: '१७ वर्षांखालील राष्ट्रीय कबड्डी स्पर्धेसाठी समृद्धी झगडे आणि आरती खांडेकर यांची महाराष्ट्र संघात निवड',
      },
      summary: {
        en: 'A proud milestone for KrantiJyoti Savitri Women’s Kabaddi Academy as two academy athletes earn selection to represent Maharashtra at the Under-17 National Kabaddi Championship.',
        mr: 'क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमीच्या शिरपेचात मानाचा तुरा — १७ वर्षांखालील राष्ट्रीय कबड्डी स्पर्धेसाठी समृद्धी झगडे आणि आरती खांडेकर यांची महाराष्ट्र संघात निवड.',
      },
      body: {
        en: `KrantiJyoti Savitri Women’s Kabaddi Academy, operated by Lata Charitable Trust, Pune, celebrates the selection of academy athletes Samruddhi Zhagade and Aarti Khandekar into the Maharashtra state team for the Under-17 National Kabaddi Championship.

This achievement reflects consistent daily commitment on the mat—balancing 6:00 AM morning conditioning, full daytime academic studies, and intensive evening tactical practice in Manjri Budruk.

Under the guidance of Director Mrs. Vrushali Santosh Zhagade, the academy continues its mission of helping determined young women from Maharashtra turn discipline and education into state and national representation.`,
        mr: `लता चॅरिटेबल ट्रस्ट, पुणे संचलित क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमीसाठी अत्यंत अभिमानाची बातमी आहे. १७ वर्षांखालील राष्ट्रीय कबड्डी स्पर्धेसाठी अकॅडमीच्या खेळाडू समृद्धी झगडे आणि आरती खांडेकर यांची महाराष्ट्र राज्य संघात निवड झाली आहे.

मांजरी बुद्रुक येथील मैदानावर सकाळी ६:०० वाजताचा शारीरिक सराव, दिवसाचा शालेय अभ्यास आणि सायंकाळचा तांत्रिक कबड्डी सराव या नियमित शिस्तीचे हे फलित आहे.

संचालिका सौ. वृषाली संतोष झगडे यांच्या मार्गदर्शनाखाली, महाराष्ट्रातील तरुणी क्रीडा आणि शिक्षणाच्या जोरावर राज्य व राष्ट्रीय स्तरावर आपली ओळख निर्माण करत आहेत.`,
      },
      featuredImage: GENUINE_SELECTION_IMAGE,
      category: { en: 'Selection & Milestones', mr: 'निवड व यश' },
      status: 'published',
      publishedAt: '2026-10-15',
      authorName: 'Academy Editorial Desk',
      featured: true,
    },
    {
      id: 'blog-2',
      slug: 'district-school-kabaddi-tournament-pune-recognition',
      title: {
        en: 'Academy Squad Honoured at Pune District School Kabaddi Tournament 2026',
        mr: 'पुणे जिल्हास्तरीय शालेय कबड्डी स्पर्धा २०२६ मध्ये अकॅडमीच्या खेळाडूंचा गौरव',
      },
      summary: {
        en: 'Young athletes of KrantiJyoti Savitri Women’s Kabaddi Academy represented Pune with distinction at the District School Kabaddi Tournament organized by Maharana Pratap Krida Sangh, Pune.',
        mr: 'महाराणा प्रताप क्रीडा संघ, पुणे आयोजित शालेय जिल्हास्तरीय कबड्डी स्पर्धा २०२६ मध्ये अकॅडमीच्या खेळाडूंनी उल्लेखनीय कामगिरी करत सन्मानचिन्ह पटकावले.',
      },
      body: {
        en: `Young women athletes from KrantiJyoti Savitri Women’s Kabaddi Academy participated in the Pune District School-Level Kabaddi Tournament 2026, organized jointly with Pune Municipal Corporation Education Department and District Sports Council Pune at Maharana Pratap Krida Sangh.

Joined on the field by Director Mrs. Vrushali Santosh Zhagade and academy mentors, the squad celebrated team unity, competitive experience, and disciplined sportsmanship.`,
        mr: `शिक्षण विभाग पुणे महानगरपालिका व जिल्हा क्रीडा परिषद पुणे यांच्या संयुक्त विद्यमाने महाराणा प्रताप क्रीडा संघ, पुणे येथे आयोजित शालेय जिल्हास्तरीय कबड्डी स्पर्धा २०२६ मध्ये क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमीच्या संघाने प्रभावी सहभाग नोंदवला.

अकॅडमीच्या संचालिका सौ. वृषाली संतोष झगडे व मार्गदर्शकांच्या उपस्थितीत खेळाडूंचा सन्मानचिन्ह देऊन गौरव करण्यात आला.`,
      },
      featuredImage: GENUINE_DISTRICT_TROPHY_IMAGE,
      category: { en: 'Tournaments', mr: 'स्पर्धा व यश' },
      status: 'published',
      publishedAt: '2026-10-10',
      authorName: 'Academy Editorial Desk',
      featured: false,
    },
    {
      id: 'blog-3',
      slug: 'balancing-kabaddi-training-and-academic-education',
      title: {
        en: 'Balancing Daily Kabaddi Conditioning with School and College Education',
        mr: 'कबड्डी सराव आणि शालेय-महाविद्यालयीन शिक्षण यांचा समतोल',
      },
      summary: {
        en: 'How the academy’s three-part Daily Ground Routine ensures young athletes never have to choose between their education and their sport.',
        mr: 'अकॅडमीचे तीन टप्प्यांतील दैनंदिन वेळापत्रक खेळाडूंना शिक्षण आणि क्रीडा या दोन्ही क्षेत्रांत प्रगती करण्यास कसे मदत करते.',
      },
      body: {
        en: `At KrantiJyoti Savitri Women’s Kabaddi Academy, our motto drawn from our official trust emblem states: "क्रीडया शिक्षया च स्वस्थम् उज्ज्वल भविष्य ।" — Through sports and education, a healthy and bright future.

Inspired by Mahatma Jyotirao Phule and Krantijyoti Savitribai Phule, the academy treats formal education as non-negotiable. Training is deliberately structured into early morning conditioning (6:00 AM – 8:00 AM) and evening tactical sessions (4:30 PM – 7:00 PM), leaving the daytime hours completely open for school, college, and personal study.`,
        mr: `क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमीच्या अधिकृत बोधचिन्हावरील वचन आहे — "क्रीडया शिक्षया च स्वस्थम् उज्ज्वल भविष्य ।" म्हणजेच क्रीडा आणि शिक्षणातून निरोगी व उज्ज्वल भविष्य.

महात्मा ज्योतिराव फुले आणि क्रांतिज्योती सावित्रीबाई फुले यांच्या विचारांपासून प्रेरणा घेऊन अकॅडमीमध्ये शिक्षणाला अनन्यसाधारण महत्त्व दिले जाते. सकाळी ६:०० ते ८:०० शारीरिक सराव आणि सायंकाळी ४:३० ते ७:०० तांत्रिक सराव अशा वेळांमुळे दिवसाचा संपूर्ण वेळ शाळा, महाविद्यालय आणि अभ्यासासाठी खुला राहतो.`,
      },
      featuredImage: GENUINE_OFFICE_SQUAD_IMAGE,
      category: { en: 'Education & Culture', mr: 'शिक्षण व संस्कृती' },
      status: 'published',
      publishedAt: '2026-10-01',
      authorName: 'Academy Editorial Desk',
      featured: false,
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: {
        en: 'Under-17 National Championship Maharashtra Squad Selection',
        mr: '१७ वर्षांखालील राष्ट्रीय कबड्डी स्पर्धा महाराष्ट्र संघ निवड',
      },
      description: {
        en: 'Academy athletes Samruddhi Zhagade and Aarti Khandekar honoured for selection to the Maharashtra Under-17 National Kabaddi Championship squad.',
        mr: '१७ वर्षांखालील राष्ट्रीय कबड्डी स्पर्धेसाठी महाराष्ट्र संघात निवड झाल्याबद्दल समृद्धी झगडे आणि आरती खांडेकर यांचा गौरव.',
      },
      category: 'Awards',
      imageUrl: GENUINE_SELECTION_IMAGE,
      isPlaceholder: false,
      createdAt: '2026-10-15',
    },
    {
      id: 'gal-2',
      title: {
        en: 'Pune District School Kabaddi Tournament 2026 Honours',
        mr: 'पुणे जिल्हास्तरीय शालेय कबड्डी स्पर्धा २०२६ गौरव क्षण',
      },
      description: {
        en: 'Academy athletes with Director Mrs. Vrushali Santosh Zhagade holding the tournament trophy at Maharana Pratap Krida Sangh, Pune.',
        mr: 'महाराणा प्रताप क्रीडा संघ, पुणे येथील शालेय जिल्हास्तरीय कबड्डी स्पर्धेतील ट्रॉफीसह संचालिका सौ. वृषाली संतोष झगडे आणि खेळाडू.',
      },
      category: 'Matches',
      imageUrl: GENUINE_DISTRICT_TROPHY_IMAGE,
      isPlaceholder: false,
      createdAt: '2026-10-10',
    },
    {
      id: 'gal-3',
      title: {
        en: 'Free Training, Conditioning & Outdoor Endurance',
        mr: 'मोफत प्रशिक्षण, लॅडर सराव आणि डोंगर चढण उपक्रम',
      },
      description: {
        en: 'Academy highlights across competitive kabaddi matches, indoor agility ladder conditioning, hill fitness treks, and team bonding.',
        mr: 'स्पर्धात्मक कबड्डी सामने, इनडोअर लॅडर तंदुरुस्ती सराव, डोंगर ट्रेकिंग आणि सांघिक एकतेची झलक.',
      },
      category: 'Training',
      imageUrl: GENUINE_COLLAGE_IMAGE,
      isPlaceholder: false,
      createdAt: '2026-10-08',
    },
    {
      id: 'gal-4',
      title: {
        en: 'Indoor Mat Conditioning Equipment & Full Squad',
        mr: 'इनडोअर मॅट प्रशिक्षण साधने आणि अकॅडमी संघ',
      },
      description: {
        en: 'Athletes and mentors inside the indoor kabaddi training hall alongside agility hurdles, cones, ladders, and medicine balls.',
        mr: 'इनडोअर प्रशिक्षण सभागृहात हर्डल्स, कोन्स, लॅडर्स आणि मेडिसीन बॉल्स या क्रीडा साधनांसह संपूर्ण संघ व मार्गदर्शक.',
      },
      category: 'Training',
      imageUrl: GENUINE_INDOOR_MAT_IMAGE,
      isPlaceholder: false,
      createdAt: '2026-10-20',
    },
    {
      id: 'gal-5',
      title: {
        en: 'Athletes in Academy Kit Beneath Savitribai Phule Portrait',
        mr: 'ज्ञानज्योती सावित्रीबाई फुले यांच्या प्रतिमेसमोर अकॅडमी संघ',
      },
      description: {
        en: 'Young athletes wearing KrantiJyoti jerseys alongside Director Mrs. Vrushali Santosh Zhagade at the academy office.',
        mr: 'क्रांतिज्योती जर्सी परिधान केलेल्या खेळाडू आणि संचालिका सौ. वृषाली संतोष झगडे अकॅडमी कार्यालयात.',
      },
      category: 'Education',
      imageUrl: GENUINE_OFFICE_SQUAD_IMAGE,
      isPlaceholder: false,
      createdAt: '2026-10-01',
    },
    {
      id: 'gal-6',
      title: {
        en: 'Evening Clay Court Session & Community Felicitation',
        mr: 'सायंकाळचा मैदान सराव आणि मान्यवरांच्या उपस्थितीत सत्कार',
      },
      description: {
        en: 'Evening ground gathering at KrantiJyoti Savitri Women’s Kabaddi Academy with athletes, coaches, and Trust guests.',
        mr: 'क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमीच्या मैदानावर सायंकाळच्या सत्रात खेळाडू आणि मान्यवर.',
      },
      category: 'Events',
      imageUrl: GENUINE_EVENING_GROUND_IMAGE,
      isPlaceholder: false,
      createdAt: '2026-09-27',
    },
    {
      id: 'gal-7',
      title: {
        en: 'Academy Gathering Beneath Official Trust Banner',
        mr: 'लता चॅरिटेबल ट्रस्ट संचलित अकॅडमी फलकाखालील एकत्रित क्षण',
      },
      description: {
        en: 'Squad portrait in front of the official academy backdrop inspiring girls across sports, education, and public service.',
        mr: 'क्रीडा, शिक्षण व करिअर क्षेत्रात मुलींना प्रेरित करणाऱ्या अधिकृत फलकासमोर खेळाडूंचा समूह.',
      },
      category: 'Events',
      imageUrl: GENUINE_BANNER_SQUAD_IMAGE,
      isPlaceholder: false,
      createdAt: '2026-09-26',
    },
    {
      id: 'gal-8',
      title: {
        en: 'Cultural & Navratri Celebration at the Training Hall',
        mr: 'प्रशिक्षण सभागृहातील सांस्कृतिक व नवरात्रोत्सव सोहळा',
      },
      description: {
        en: 'Athletes, families, and mentors celebrating Maharashtra’s cultural traditions together inside the training hall.',
        mr: 'प्रशिक्षण सभागृहात खेळाडू, पालक आणि मार्गदर्शकांसोबत साजरा झालेला सांस्कृतिक सोहळा.',
      },
      category: 'Events',
      imageUrl: GENUINE_FESTIVAL_HALL_IMAGE,
      isPlaceholder: false,
      createdAt: '2026-09-26',
    },
    {
      id: 'gal-9',
      title: {
        en: 'Official Trust & Academy Crest',
        mr: 'लता चॅरिटेबल ट्रस्ट व अकॅडमीचे अधिकृत बोधचिन्ह',
      },
      description: {
        en: 'The official emblem depicting Krantijyoti Savitribai Phule, athletes holding torches, and the motto “क्रीडया शिक्षया च स्वस्थम् उज्ज्वल भविष्य ।”.',
        mr: 'ज्ञानज्योती सावित्रीबाई फुले, मशाल घेतलेल्या खेळाडू आणि “क्रीडया शिक्षया च स्वस्थम् उज्ज्वल भविष्य ।” हे ब्रीदवाक्य असलेले बोधचिन्ह.',
      },
      category: 'Events',
      imageUrl: GENUINE_CREST_IMAGE,
      isPlaceholder: false,
      createdAt: '2026-01-15',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      category: 'about',
      question: {
        en: 'Who operates KrantiJyoti Savitri Women’s Kabaddi Academy?',
        mr: 'क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमीचे संचालन कोण करते?',
      },
      answer: {
        en: 'The academy is operated by Lata Charitable Trust, Pune, under the leadership of Director Mrs. Vrushali Santosh Zhagade at Manjri Budruk, Pune.',
        mr: 'ही अकॅडमी लता चॅरिटेबल ट्रस्ट, पुणे यांच्यामार्फत संचालिका सौ. वृषाली संतोष झगडे यांच्या नेतृत्वाखाली मांजरी बुद्रुक, पुणे येथे चालवली जाते.',
      },
    },
    {
      id: 'faq-2',
      category: 'training',
      question: {
        en: 'What are the daily kabaddi training timings?',
        mr: 'कबड्डी सरावाच्या दैनंदिन वेळा कोणत्या आहेत?',
      },
      answer: {
        en: 'Morning conditioning and mat skills take place from 6:00 AM to 8:00 AM, and evening tactical raids and practice matches take place from 4:30 PM to 7:00 PM.',
        mr: 'सकाळी ६:०० ते ८:०० या वेळेत शारीरिक तंदुरुस्ती व मॅट कौशल्य सराव होतो, तर सायंकाळी ४:३० ते ७:०० या वेळेत तांत्रिक चढाई व सराव सामने घेतले जातात.',
      },
    },
    {
      id: 'faq-3',
      category: 'education',
      question: {
        en: 'How does the academy balance kabaddi with school or college education?',
        mr: 'कबड्डी सरावासोबत मुलींचे शालेय आणि महाविद्यालयीन शिक्षण कसे सांभाळले जाते?',
      },
      answer: {
        en: 'Training is scheduled strictly in early morning and evening hours so the entire daytime remains dedicated to school, college attendance, and personal academic study.',
        mr: 'सकाळ व संध्याकाळच्या वेळेतच सराव ठेवला जातो, जेणेकरून दिवसाचा संपूर्ण वेळ शाळा, महाविद्यालय आणि वैयक्तिक अभ्यासासाठी वापरता येतो.',
      },
    },
    {
      id: 'faq-4',
      category: 'trials',
      question: {
        en: 'Who can enquire about open selection trials?',
        mr: 'निवड चाचण्यांसाठी कोण चौकशी करू शकते?',
      },
      answer: {
        en: 'Passionate and talented girls from rural and economically weaker backgrounds across Maharashtra who are committed to both kabaddi excellence and education are encouraged to enquire using the Contact & Selection Trials form.',
        mr: 'कबड्डीची आवड व कौशल्य असलेल्या आणि क्रीडा व शिक्षण या दोन्हींसाठी कटिबद्ध असलेल्या महाराष्ट्रातील ग्रामीण व आर्थिकदृष्ट्या दुर्बल घटकांतील मुली संपर्क व निवड चाचणी अर्जाद्वारे चौकशी करू शकतात.',
      },
    },
    {
      id: 'faq-5',
      category: 'facilities',
      question: {
        en: 'How can families check details about accommodation, training facilities, or admission procedures?',
        mr: 'निवास व्यवस्था, प्रशिक्षण सुविधा आणि प्रवेश प्रक्रियेबद्दल माहिती कशी मिळेल?',
      },
      answer: {
        en: 'Specific details regarding facilities, residential arrangements, or trial schedules are shared directly by the academy office. Please call +91 84214 58383, +91 88305 41755, or +91 70573 15815, or submit an enquiry on the Contact page.',
        mr: 'प्रशिक्षण सुविधा, निवास व्यवस्था आणि निवड चाचण्यांच्या वेळापत्रकाची अचूक माहिती अकॅडमी कार्यालयाकडून थेट दिली जाते. कृपया +91 84214 58383, +91 88305 41755 किंवा +91 70573 15815 वर संपर्क साधावा किंवा संपर्क पानावर चौकशी नोंदवावी.',
      },
    },
    {
      id: 'faq-6',
      category: 'contact',
      question: {
        en: 'Where is the academy located and how can we reach you?',
        mr: 'अकॅडमीचा पत्ता काय आहे आणि संपर्क कसा साधावा?',
      },
      answer: {
        en: 'Plot No. 50, Vintage Vista Society, Pune-Solapur Highway, Manjri Budruk, Tal. Haveli, Dist. Pune – 412307, Maharashtra, India. Phone: +91 84214 58383, +91 88305 41755, +91 70573 15815.',
        mr: 'प्लॉट क्र. ५०, व्हिंटेज व्हिस्टा सोसायटी, पुणे-सोलापूर महामार्ग, मांजरी बुद्रुक, ता. हवेली, जि. पुणे – ४१२३०७, महाराष्ट्र. संपर्क: +91 84214 58383, +91 88305 41755, +91 70573 15815.',
      },
    },
  ],
  enquiries: [],
};
