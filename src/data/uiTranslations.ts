import type { Language } from '../types/academy';

export const UI_COPY: Record<
  Language,
  {
    brandShort: string;
    nav: {
      home: string;
      about: string;
      director: string;
      programmes: string;
      timings: string;
      gallery: string;
      blog: string;
      donate: string;
      faq: string;
      contact: string;
      dashboard: string;
      wordpress: string;
    };
    cta: {
      exploreAcademy: string;
      enquireTrials: string;
      readMoreDirector: string;
      readMore: string;
      viewAllGallery: string;
      viewAllNews: string;
      viewFullSchedule: string;
      submitEnquiry: string;
      submitting: string;
      backToBlog: string;
      openMaps: string;
    };
    sections: {
      heritageEyebrow: string;
      missionTitle: string;
      visionTitle: string;
      impactEyebrow: string;
      impactTitle: string;
      programmesEyebrow: string;
      programmesTitle: string;
      directorEyebrow: string;
      routineEyebrow: string;
      routineTitle: string;
      routineSubtitle: string;
      galleryEyebrow: string;
      galleryTitle: string;
      blogEyebrow: string;
      blogTitle: string;
      trialsEyebrow: string;
      supportEyebrow: string;
      contactEyebrow: string;
      contactTitle: string;
    };
    timingsPage: {
      eyebrow: string;
      heading: string;
      subheading: string;
      openTrialsLabel: string;
    };
    galleryPage: {
      heading: string;
      subheading: string;
      all: string;
      categories: {
        Training: string;
        Matches: string;
        Awards: string;
        Events: string;
        Education: string;
      };
      placeholderNotice: string;
      closeLightbox: string;
    };
    blogPage: {
      heading: string;
      subheading: string;
      featuredLabel: string;
      relatedArticles: string;
      shareArticle: string;
      copyLink: string;
      linkCopied: string;
      noArticles: string;
    };
    contactPage: {
      heading: string;
      subheading: string;
      addressLabel: string;
      phonesLabel: string;
      emailLabel: string;
      socialLabel: string;
      mapTitle: string;
      mapSubtitle: string;
      formTitle: string;
      formSubtitle: string;
      fields: {
        name: string;
        age: string;
        district: string;
        contactNumber: string;
        educationDetails: string;
        preferredLanguage: string;
        message: string;
      };
      placeholders: {
        name: string;
        age: string;
        district: string;
        contactNumber: string;
        educationDetails: string;
        message: string;
      };
      successTitle: string;
      successBody: string;
      submitAnother: string;
    };
    directorPage: {
      eyebrow: string;
      dailyScheduleTitle: string;
      pillarsTitle: string;
      placeholderTitle: string;
      placeholderCaption: string;
    };
    footer: {
      exploreHeading: string;
      institutionalHeading: string;
      contactHeading: string;
      cmsHeading: string;
      rights: string;
    };
  }
> = {
  en: {
    brandShort: 'KrantiJyoti Savitri',
    nav: {
      home: 'Home',
      about: 'About',
      director: 'Director',
      programmes: 'Programmes',
      timings: 'Timings',
      gallery: 'Gallery',
      blog: 'Blog',
      donate: 'Donate',
      faq: 'FAQ',
      contact: 'Contact',
      dashboard: 'Academy Dashboard',
      wordpress: 'WordPress Package',
    },
    cta: {
      exploreAcademy: 'Explore the Academy',
      enquireTrials: 'Enquire for Selection Trials',
      readMoreDirector: 'Read More About Her',
      readMore: 'Read Article',
      viewAllGallery: 'Explore Full Gallery',
      viewAllNews: 'All News & Updates',
      viewFullSchedule: 'View Daily Routine',
      submitEnquiry: 'Submit Selection Enquiry',
      submitting: 'Submitting...',
      backToBlog: 'Back to All Articles',
      openMaps: 'Open in Google Maps',
    },
    sections: {
      heritageEyebrow: 'Lata Charitable Trust, Pune',
      missionTitle: 'Our Mission',
      visionTitle: 'Our Vision',
      impactEyebrow: 'Academy Discipline & Milestones',
      impactTitle: 'Where Athletic Discipline Meets Classroom Continuity',
      programmesEyebrow: 'Training & Education',
      programmesTitle: 'Integrated Development on the Mat and in School',
      directorEyebrow: 'Academy Leadership',
      routineEyebrow: 'Daily Ground Routine',
      routineTitle: 'Training & Study Rhythm',
      routineSubtitle:
        'Our daily schedule balances high-intensity mat work with school and study commitments, helping young athletes pursue kabaddi excellence alongside their education.',
      galleryEyebrow: 'Academy Visual Archive',
      galleryTitle: 'Moments of Dedication & Pride',
      blogEyebrow: 'News & Announcements',
      blogTitle: 'Stories from the Mat and Classroom',
      trialsEyebrow: 'Open Trials',
      supportEyebrow: 'Support Our Mission',
      contactEyebrow: 'Reach the Academy',
      contactTitle: 'Visit or Connect with Us in Pune',
    },
    timingsPage: {
      eyebrow: 'Daily Ground Routine',
      heading: 'Training & Study Rhythm',
      subheading:
        'Our daily schedule balances high-intensity mat work with school and study commitments, helping young athletes pursue kabaddi excellence alongside their education.',
      openTrialsLabel: 'Open Trials',
    },
    galleryPage: {
      heading: 'Academy Photo Gallery',
      subheading:
        'Verified academy milestones, official emblem, and training ground archives. Unpopulated categories hold clearly marked placeholders ready for genuine uploads.',
      all: 'All',
      categories: {
        Training: 'Training',
        Matches: 'Matches',
        Awards: 'Awards',
        Events: 'Events',
        Education: 'Education',
      },
      placeholderNotice: 'Illustrative Slot — Ready for Genuine Academy Upload',
      closeLightbox: 'Close preview',
    },
    blogPage: {
      heading: 'Academy News & Editorial',
      subheading:
        'Verified announcements, state-level selections, and educational reflections from KrantiJyoti Savitri Women’s Kabaddi Academy.',
      featuredLabel: 'Featured Story',
      relatedArticles: 'Related Articles',
      shareArticle: 'Share This Story',
      copyLink: 'Copy Article Link',
      linkCopied: 'Link copied',
      noArticles: 'No published articles available yet.',
    },
    contactPage: {
      heading: 'Contact & Selection Trials Enquiry',
      subheading:
        'Connect with KrantiJyoti Savitri Women’s Kabaddi Academy in Manjri Budruk, Pune regarding open selection trials, academic support, or community collaboration.',
      addressLabel: 'Academy Address',
      phonesLabel: 'Official Contact Numbers',
      emailLabel: 'Official Email (Enquiries)',
      socialLabel: 'Official Digital Channels',
      mapTitle: 'Manjri Budruk, Pune Location',
      mapSubtitle: 'Plot No. 50, Vintage Vista Society, Pune-Solapur Highway, Tal. Haveli, Dist. Pune – 412307',
      formTitle: 'Selection Trials & General Enquiry Form',
      formSubtitle:
        'Submit your details directly to our academy administration (routed to krantijyotisavitri11@gmail.com & stored securely).',
      fields: {
        name: 'Full Name of Athlete / Guardian',
        age: 'Athlete Age (Years)',
        district: 'Home District (Maharashtra)',
        contactNumber: 'Mobile / Contact Number',
        educationDetails: 'Current School / College & Class',
        preferredLanguage: 'Preferred Communication Language',
        message: 'Message / Kabaddi Experience',
      },
      placeholders: {
        name: 'Enter full name',
        age: 'e.g. 15',
        district: 'e.g. Pune, Satara, Solapur',
        contactNumber: '+91 XXXXX XXXXX',
        educationDetails: 'e.g. Class 10, ZP High School',
        message: 'Share your interest in selection trials, position played, or questions for the academy...',
      },
      successTitle: 'Selection Enquiry Recorded Successfully',
      successBody:
        'Thank you for reaching out to KrantiJyoti Savitri Women’s Kabaddi Academy. Your enquiry has been stored with our administration team.',
      submitAnother: 'Submit Another Enquiry',
    },
    directorPage: {
      eyebrow: 'Director’s Profile',
      dailyScheduleTitle: 'Structured Daily Routine Under Her Guidance',
      pillarsTitle: 'Core Pillars of Mentorship',
      placeholderTitle: 'Official Director Portrait',
      placeholderCaption:
        'No replacement face is generated. Administrators can upload the authentic photograph of Mrs. Vrushali Santosh Zhagade via the Academy Dashboard.',
    },
    footer: {
      exploreHeading: 'Academy',
      institutionalHeading: 'Resources',
      contactHeading: 'Pune Campus',
      cmsHeading: 'Administration',
      rights: 'Operated by Lata Charitable Trust, Pune. All verified content maintained by the Academy.',
    },
  },
  mr: {
    brandShort: 'क्रांतिज्योती सावित्री',
    nav: {
      home: 'मुख्यपृष्ठ',
      about: 'परिचय',
      director: 'संचालिका',
      programmes: 'प्रशिक्षण',
      timings: 'वेळापत्रक',
      gallery: 'गॅलरी',
      blog: 'ब्लॉग',
      donate: 'देणगी',
      faq: 'प्रश्नोत्तरे',
      contact: 'संपर्क',
      dashboard: 'अकॅडमी डॅशबोर्ड',
      wordpress: 'वर्डप्रेस पॅकेज',
    },
    cta: {
      exploreAcademy: 'अकॅडमीबद्दल जाणून घ्या',
      enquireTrials: 'निवड चाचणीसाठी चौकशी करा',
      readMoreDirector: 'त्यांच्याबद्दल अधिक वाचा',
      readMore: 'संपूर्ण लेख वाचा',
      viewAllGallery: 'संपूर्ण गॅलरी पहा',
      viewAllNews: 'सर्व बातम्या पहा',
      viewFullSchedule: 'दैनंदिन वेळापत्रक पहा',
      submitEnquiry: 'निवड चाचणी अर्ज पाठवा',
      submitting: 'नोंदवत आहोत...',
      backToBlog: 'सर्व लेखांकडे परत जा',
      openMaps: 'Google Maps मध्ये पहा',
    },
    sections: {
      heritageEyebrow: 'लता चॅरिटेबल ट्रस्ट, पुणे',
      missionTitle: 'आमचे ध्येय',
      visionTitle: 'आमची दृष्टी',
      impactEyebrow: 'शिस्त आणि यशोगाथा',
      impactTitle: 'क्रीडा मैदानातील शिस्त आणि शिक्षणातील सातत्य',
      programmesEyebrow: 'प्रशिक्षण व शिक्षण',
      programmesTitle: 'मॅटवर आणि वर्गात सर्वांगीण विकास',
      directorEyebrow: 'अकॅडमी नेतृत्व',
      routineEyebrow: 'दैनंदिन सराव वेळापत्रक',
      routineTitle: 'प्रशिक्षण आणि अभ्यासाचा समतोल',
      routineSubtitle:
        'आमचे दैनंदिन वेळापत्रक सकाळ-संध्याकाळचा सराव आणि दिवसाच्या शालेय-महाविद्यालयीन अभ्यासामध्ये उत्तम समतोल राखते, ज्यामुळे मुली शिक्षण आणि कबड्डी या दोन्ही क्षेत्रांत प्रगती करू शकतात.',
      galleryEyebrow: 'छायाचित्र संग्रह',
      galleryTitle: 'समर्पण आणि अभिमानाचे क्षण',
      blogEyebrow: 'बातम्या व उपक्रम',
      blogTitle: 'मैदानावरून आणि वर्गातून प्रेरणादायी नोंदी',
      trialsEyebrow: 'खुली निवड चाचणी',
      supportEyebrow: 'कार्याला हातभार लावा',
      contactEyebrow: 'अकॅडमीशी संपर्क साधा',
      contactTitle: 'पुणे येथील केंद्रास भेट द्या किंवा संपर्क साधा',
    },
    timingsPage: {
      eyebrow: 'दैनंदिन मैदान वेळापत्रक',
      heading: 'प्रशिक्षण आणि अभ्यासाचा समतोल',
      subheading:
        'आमचे दैनंदिन वेळापत्रक सकाळ-संध्याकाळचा सराव आणि दिवसाच्या शालेय-महाविद्यालयीन अभ्यासामध्ये उत्तम समतोल राखते, ज्यामुळे तरुण खेळाडू शिक्षणासोबतच कबड्डीतही प्राविण्य मिळवू शकतात.',
      openTrialsLabel: 'खुली निवड चाचणी',
    },
    galleryPage: {
      heading: 'अकॅडमी छायाचित्र दालन',
      subheading:
        'अधिकृत बोधचिन्ह, महाराष्ट्र संघ निवड व अकॅडमीची छायाचित्रे. इतर विभागांत अधिकृत अपलोडसाठी स्पष्ट प्रतीकात्मक जागा राखीव ठेवलेल्या आहेत.',
      all: 'सर्व',
      categories: {
        Training: 'सराव',
        Matches: 'सामने',
        Awards: 'पुरस्कार व निवड',
        Events: 'उपक्रम',
        Education: 'शिक्षण',
      },
      placeholderNotice: 'प्रतीकात्मक जागा — अधिकृत छायाचित्र अपलोडसाठी उपलब्ध',
      closeLightbox: 'बंद करा',
    },
    blogPage: {
      heading: 'अकॅडमी बातम्या व लेख',
      subheading:
        'क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमीच्या अधिकृत घडामोडी, राज्यस्तरीय निवडी आणि शैक्षणिक लेख.',
      featuredLabel: 'विशेष लेख',
      relatedArticles: 'संबंधित लेख',
      shareArticle: 'हा लेख शेअर करा',
      copyLink: 'लिंक कॉपी करा',
      linkCopied: 'लिंक कॉपी झाली',
      noArticles: 'सध्या कोणतेही प्रकाशित लेख उपलब्ध नाहीत.',
    },
    contactPage: {
      heading: 'संपर्क आणि निवड चाचणी चौकशी',
      subheading:
        'मांजरी बुद्रुक, पुणे येथील क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमीशी निवड चाचण्या, शैक्षणिक सहकार्य किंवा भेटीसाठी संपर्क साधा.',
      addressLabel: 'अकॅडमीचा पत्ता',
      phonesLabel: 'अधिकृत संपर्क क्रमांक',
      emailLabel: 'अधिकृत ईमेल (चौकशीसाठी)',
      socialLabel: 'अधिकृत डिजिटल माध्यमे',
      mapTitle: 'मांजरी बुद्रुक, पुणे स्थान',
      mapSubtitle: 'प्लॉट क्र. ५०, व्हिंटेज व्हिस्टा सोसायटी, पुणे-सोलापूर महामार्ग, ता. हवेली, जि. पुणे – ४१२३०७',
      formTitle: 'निवड चाचणी व चौकशी अर्ज',
      formSubtitle:
        'तुमची माहिती थेट अकॅडमी प्रशासनाकडे (krantijyotisavitri11@gmail.com) पाठवली जाईल व सुरक्षितरीत्या जतन केली जाईल.',
      fields: {
        name: 'खेळाडूचे / पालकाचे पूर्ण नाव',
        age: 'खेळाडूचे वय (वर्षे)',
        district: 'जिल्हा (महाराष्ट्र)',
        contactNumber: 'मोबाईल / संपर्क क्रमांक',
        educationDetails: 'सध्याची शाळा / महाविद्यालय व इयत्ता',
        preferredLanguage: 'संवादाची पसंतीची भाषा',
        message: 'संदेश / कबड्डी सरावाची माहिती',
      },
      placeholders: {
        name: 'पूर्ण नाव लिहा',
        age: 'उदा. १५',
        district: 'उदा. पुणे, सातारा, सोलापूर',
        contactNumber: '+91 XXXXX XXXXX',
        educationDetails: 'उदा. इयत्ता १० वी',
        message: 'निवड चाचणीबाबत माहिती, खेळण्याची भूमिका किंवा प्रश्न लिहा...',
      },
      successTitle: 'तुमची चौकशी यशस्वीरीत्या नोंदवली गेली आहे',
      successBody:
        'क्रांतिज्योती सावित्री महिला कबड्डी अकॅडमीशी संपर्क साधल्याबद्दल धन्यवाद. तुमचा तपशील आमच्या प्रशासनाकडे सुरक्षितरीत्या जतन झाला आहे.',
      submitAnother: 'नवीन चौकशी नोंदवा',
    },
    directorPage: {
      eyebrow: 'संचालिका परिचय',
      dailyScheduleTitle: 'त्यांच्या मार्गदर्शनाखालील दैनंदिन वेळापत्रक',
      pillarsTitle: 'मार्गदर्शनाची मुख्य मूल्ये',
      placeholderTitle: 'संचालिका अधिकृत छायाचित्र',
      placeholderCaption:
        'कोणताही बनावट चेहरा वापरलेला नाही. प्रशासक अकॅडमी डॅशबोर्डद्वारे सौ. वृषाली संतोष झगडे यांचे मूळ छायाचित्र अपलोड करू शकतात.',
    },
    footer: {
      exploreHeading: 'अकॅडमी',
      institutionalHeading: 'माहिती दालन',
      contactHeading: 'पुणे केंद्र',
      cmsHeading: 'प्रशासन व प्रणाली',
      rights: 'लता चॅरिटेबल ट्रस्ट, पुणे संचलित. सर्व अधिकृत माहिती अकॅडमी प्रशासनाद्वारे अद्ययावत.',
    },
  },
};
