// Comprehensive service data derived directly from the physical shop signboard
export const serviceCategories = [
  {
    id: 'gov-cert',
    titleHi: 'सरकारी योजनाएं एवं प्रमाण पत्र',
    titleEn: 'Govt Schemes & Certificates',
    badge: 'शासकीय सेवाएं',
    colorTheme: 'red', // red accent
    items: [
      { nameHi: 'आय प्रमाण पत्र', nameEn: 'Income Certificate', tag: 'तहसील सेवा' },
      { nameHi: 'मूल निवास प्रमाण पत्र', nameEn: 'Domicile Certificate', tag: 'तहसील सेवा' },
      { nameHi: 'जाति प्रमाण पत्र', nameEn: 'Caste Certificate', tag: 'आवेदन सहायता' },
      { nameHi: 'समग्र आईडी एवं संशोधन', nameEn: 'Samagra ID / Correction', tag: 'SPRN पोर्टल' },
      { nameHi: 'संबल कार्ड (योजना)', nameEn: 'Sambal Card Registration', tag: 'जनकल्याण' },
      { nameHi: 'वृद्धावस्था / विधवा पेंशन', nameEn: 'Social Security Pension', tag: 'पेंशन फॉर्म' },
    ]
  },
  {
    id: 'id-docs',
    titleHi: 'पहचान पत्र एवं जरूरी दस्तावेज़',
    titleEn: 'Identity Cards & Documents',
    badge: 'ID कार्ड्स',
    colorTheme: 'navy', // navy accent
    items: [
      { nameHi: 'आधार कार्ड सेवाएं', nameEn: 'Aadhaar Card Services', tag: 'अपडेट / प्रिंट' },
      { nameHi: 'नया पैन कार्ड / सुधार', nameEn: 'PAN Card (New / Correction)', tag: 'NSDL / UTI' },
      { nameHi: 'आयुष्मान गोल्डन कार्ड', nameEn: 'Ayushman Bharat Card', tag: '5 लाख फ्री इलाज' },
      { nameHi: 'वोटर पहचान पत्र', nameEn: 'Voter ID Card Apply / Fix', tag: 'NVSP पोर्टल' },
      { nameHi: 'ई-श्रम कार्ड', nameEn: 'E-Shram Card Registration', tag: 'श्रमिक सेवा' },
      { nameHi: 'उद्यम आधार (MSME)', nameEn: 'Udyam Aadhaar Registration', tag: 'व्यापार पंजीयन' },
      { nameHi: 'PVC प्लास्टिक कार्ड प्रिंटिंग', nameEn: 'PVC Smart Card Printing', tag: 'HD प्रिंट' },
      { nameHi: 'पासपोर्ट साइज तत्काल फोटो', nameEn: 'Instant Passport Photos', tag: 'तुरंत उपलब्ध' }
    ]
  },
  {
    id: 'edu-jobs',
    titleHi: 'शिक्षा, कॉलेज एवं भर्ती फॉर्म',
    titleEn: 'Education & Govt Exam Forms',
    badge: 'विद्यार्थी सेवाएं',
    colorTheme: 'green', // green accent
    items: [
      { nameHi: 'सरकारी नौकरी / भर्ती फॉर्म', nameEn: 'Govt Job Application Forms', tag: 'All India & MP' },
      { nameHi: 'छात्रवृत्ति फॉर्म (स्कॉलरशिप)', nameEn: 'MP / National Scholarship', tag: 'Scholarship' },
      { nameHi: 'कॉलेज एडमिशन एवं काउंसलिंग', nameEn: 'College Admission & Counseling', tag: 'e-Pravesh' },
      { nameHi: 'NSP OTR वन टाइम रजिस्ट्रेशन', nameEn: 'NSP OTR Registration', tag: 'National Portal' },
      { nameHi: 'बोर्ड / यूनिवर्सिटी परीक्षा फॉर्म', nameEn: 'Board & University Exam Forms', tag: 'MPBSE / Uni' },
      { nameHi: 'एडमिट कार्ड एवं रिजल्ट प्रिंट', nameEn: 'Admit Card & Result Print', tag: 'तुरंत प्रिंट' }
    ]
  },
  {
    id: 'travel-bills',
    titleHi: 'टिकट बुकिंग, बिल एवं भुगतान',
    titleEn: 'Travel Tickets & Bill Payments',
    badge: 'यात्रा एवं बिल',
    colorTheme: 'yellow', // yellow/amber accent
    items: [
      { nameHi: 'रेलवे टिकट बुकिंग (IRCTC)', nameEn: 'Train Ticket Reservation', tag: 'कन्फर्म टिकट' },
      { nameHi: 'बस एवं एयर टिकट बुकिंग', nameEn: 'Bus & Flight Ticket Booking', tag: 'तत्काल सेवा' },
      { nameHi: 'बिजली बिल भुगतान', nameEn: 'Electricity Bill Payment', tag: 'MPPKVVCL' },
      { nameHi: 'नल एवं अन्य बिल भुगतान', nameEn: 'Water & Municipal Bills', tag: 'Online Pay' },
      { nameHi: 'मनी ट्रांसफर (AEPS / DMT)', nameEn: 'Domestic Money Transfer', tag: 'सुरक्षित ट्रांसफर' }
    ]
  },
  {
    id: 'print-tech',
    titleHi: 'प्रिंटिंग, फोटोकॉपी एवं डिजिटल वर्क',
    titleEn: 'Printing, Photocopy & Digital Work',
    badge: 'दुकान सेवाएं',
    colorTheme: 'magenta', // pink/magenta accent
    items: [
      { nameHi: 'कलर एवं B/W फोटोकॉपी (Xerox)', nameEn: 'Color & B/W Photocopy', tag: 'हाई क्वालिटी' },
      { nameHi: 'दस्तावेज़ प्रिंट एवं लेमिनेशन', nameEn: 'Document Print & Lamination', tag: 'लेमिनेशन' },
      { nameHi: 'ड्राइविंग लाइसेंस ऑनलाइन सहायता', nameEn: 'Driving Licence Assistance', tag: 'सारथी पोर्टल' },
      { nameHi: 'दस्तावेज़ स्कैनिंग एवं ईमेल', nameEn: 'Document Scanning & Emailing', tag: 'पीडीएफ' },
      { nameHi: 'बायोडाटा / रिज्यूमे मेकिंग', nameEn: 'Resume & Bio-data Making', tag: 'टाइपिंग' }
    ]
  }
];

export const popularServices = [
  { 
    id: 'pop-1',
    nameHi: 'पैन कार्ड (नया एवं सुधार)', 
    nameEn: 'PAN Card (New & Correction)',
    category: 'दस्तावेज़',
    descHi: 'नया पैन कार्ड बनवाएं या पुराने में नाम/पता सुधारें।'
  },
  { 
    id: 'pop-2',
    nameHi: 'आय, मूल निवास एवं जाति प्रमाण पत्र', 
    nameEn: 'Income, Domicile & Caste Certificate',
    category: 'शासकीय',
    descHi: 'सरकारी योजनाओं व नौकरियों के लिए आवश्यक प्रमाण पत्र।'
  },
  { 
    id: 'pop-3',
    nameHi: 'आधार कार्ड सुधार एवं PVC कार्ड', 
    nameEn: 'Aadhaar Correction & PVC Smart Card',
    category: 'पहचान पत्र',
    descHi: 'ओरिजिनल प्लास्टिक स्मार्ट कार्ड प्रिंटिंग।'
  },
  { 
    id: 'pop-4',
    nameHi: 'समग्र आईडी एवं संबल योजना फॉर्म', 
    nameEn: 'Samagra ID & Sambal Yojana Apply',
    category: 'जनकल्याण',
    descHi: 'समग्र ई-केवाईसी एवं संबल 2.0 पंजीयन।'
  },
  { 
    id: 'pop-5',
    nameHi: 'सरकारी नौकरी एवं परीक्षा फॉर्म', 
    nameEn: 'Govt Job & Exam Online Forms',
    category: 'शिक्षा/भर्ती',
    descHi: 'MPESB, SSC, Railway व सभी ऑनलाइन फॉर्म।'
  },
  { 
    id: 'pop-6',
    nameHi: 'रेलवे, बस एवं एयर टिकट बुकिंग', 
    nameEn: 'Railway, Bus & Flight Ticket Booking',
    category: 'यात्रा',
    descHi: 'कन्फर्म ट्रेन टिकट व तत्काल यात्रा बुकिंग।'
  },
  { 
    id: 'pop-7',
    nameHi: 'बिजली बिल भुगतान एवं मनी ट्रांसफर', 
    nameEn: 'Electricity Bill & Money Transfer',
    category: 'भुगतान',
    descHi: 'तुरंत रसीद के साथ बिजली बिल भरें।'
  },
  { 
    id: 'pop-8',
    nameHi: 'कलर प्रिंटिंग, फोटोकॉपी व लेमिनेशन', 
    nameEn: 'Color Print, Photocopy & Lamination',
    category: 'प्रिंटिंग',
    descHi: 'साफ सुथरी ज़ेरॉक्स व पासपोर्ट साइज फोटो।'
  }
];
