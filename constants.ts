import { Translations, Service, Testimonial, Stat } from './types';

export const WHATSAPP_NUMBER = "919876543210"; // Replace with actual business number

export const DICTIONARY: Translations = {
  // Navigation
  "nav.home": { EN: "Home", GU: "ઘર", HI: "होम" },
  "nav.services": { EN: "Services", GU: "સેવાઓ", HI: "सेवाएं" },
  "nav.apply": { EN: "Apply Now", GU: "અરજી કરો", HI: "आवेदन करें" },
  "nav.contact": { EN: "Contact", GU: "સંપર્ક", HI: "संपर्क" },

  // Hero
  "hero.title": { 
    EN: "Your Trusted Partner for Government Services", 
    GU: "સરકારી સેવાઓ માટે આપનો વિશ્વાસુ સાથી", 
    HI: "सरकारी सेवाओं के लिए आपका विश्वसनीय साथी" 
  },
  "hero.subtitle": { 
    EN: "We simplify the process of getting certificates, licenses, and legal documents. Fast, secure, and hassle-free.", 
    GU: "અમે પ્રમાણપત્રો, લાઇસન્સ અને કાનૂની દસ્તાવેજો મેળવવાની પ્રક્રિયાને સરળ બનાવીએ છીએ. ઝડપી, સુરક્ષિત અને મુશ્કેલી-મુક્ત.", 
    HI: "हम प्रमाण पत्र, लाइसेंस और कानूनी दस्तावेज प्राप्त करने की प्रक्रिया को सरल बनाते हैं। तेज, सुरक्षित और परेशानी मुक्त।" 
  },
  "hero.cta": { EN: "Get Started", GU: "શરૂ કરો", HI: "शुरू करें" },
  "hero.secondary_cta": { EN: "View Services", GU: "સેવાઓ જુઓ", HI: "सेवाएं देखें" },

  // Sections
  "section.why_choose_us": { EN: "Why Choose Us?", GU: "અમને શા માટે પસંદ કરશો?", HI: "हमें क्यों चुनें?" },
  "section.our_services": { EN: "Our Services", GU: "અમારી સેવાઓ", HI: "हमारी सेवाएं" },
  "section.testimonials": { EN: "What Our Clients Say", GU: "અમારા ગ્રાહકો શું કહે છે", HI: "हमारे ग्राहक क्या कहते हैं" },
  "section.stats": { EN: "Our Impact", GU: "અમારો પ્રભાવ", HI: "हमारा प्रभाव" },
  "section.contact": { EN: "Get in Touch", GU: "સંપર્ક કરો", HI: "संपर्क करें" },

  // Why Choose Us
  "wcu.fast_title": { EN: "Fast Processing", GU: "ઝડપી પ્રક્રિયા", HI: "तेजी से प्रसंस्करण" },
  "wcu.fast_desc": { EN: "We prioritize your time and ensure quick turnarounds.", GU: "અમે તમારા સમયને મહત્વ આપીએ છીએ અને ઝડપી સેવા સુનિશ્ચિત કરીએ છીએ.", HI: "हम आपके समय को प्राथमिकता देते हैं और त्वरित बदलाव सुनिश्चित करते हैं।" },
  "wcu.expert_title": { EN: "Expert Guidance", GU: "નિષ્ણાત માર્ગદર્શન", HI: "विशेषज्ञ मार्गदर्शन" },
  "wcu.expert_desc": { EN: "Our team knows the ins and outs of government paperwork.", GU: "અમારી ટીમ સરકારી દસ્તાવેજોની તમામ બારીકાઈઓ જાણે છે.", HI: "हमारी टीम सरकारी कागजी कार्रवाई की बारीकियों को जानती है।" },
  "wcu.secure_title": { EN: "100% Secure", GU: "૧૦૦% સુરક્ષિત", HI: "१००% सुरक्षित" },
  "wcu.secure_desc": { EN: "Your documents and data are safe with us.", GU: "તમારા દસ્તાવેજો અને ડેટા અમારી સાથે સુરક્ષિત છે.", HI: "आपके दस्तावेज़ और डेटा हमारे पास सुरक्षित हैं।" },

  // Apply Page
  "apply.title": { EN: "Apply for a Service", GU: "સેવા માટે અરજી કરો", HI: "सेवा के लिए आवेदन करें" },
  "apply.subtitle": { EN: "Fill out the form below and we will contact you on WhatsApp immediately.", GU: "નીચે આપેલ ફોર્મ ભરો અને અમે તરત જ WhatsApp પર તમારો સંપર્ક કરીશું.", HI: "नीचे दिया गया फॉर्म भरें और हम तुरंत व्हाट्सएप पर आपसे संपर्क करेंगे।" },
  "form.name": { EN: "Full Name", GU: "પૂરું નામ", HI: "पूरा नाम" },
  "form.phone": { EN: "Phone Number", GU: "ફોન નંબર", HI: "फ़ोन नंबर" },
  "form.service": { EN: "Select Service", GU: "સેવા પસંદ કરો", HI: "सेवा चुनें" },
  "form.message": { EN: "Additional Message (Optional)", GU: "વધારાનો સંદેશ (વૈકલ્પિક)", HI: "अतिरिक्त संदेश (वैकल्पिक)" },
  "form.submit": { EN: "Submit Application", GU: "અરજી સબમિટ કરો", HI: "आवेदन जमा करें" },

  // Footer
  "footer.desc": { EN: "Simplifying government documentation for everyone.", GU: "દરેક માટે સરકારી દસ્તાવેજીકરણ સરળ બનાવવું.", HI: "सभी के लिए सरकारी दस्तावेज़ीकरण को सरल बनाना।" },
  "footer.quick_links": { EN: "Quick Links", GU: "ઝડપી લિંક્સ", HI: "त्वरित लिंक" },
  "footer.contact_info": { EN: "Contact Info", GU: "સંપર્ક માહિતી", HI: "संपर्क जानकारी" },
  "footer.rights": { EN: "All Rights Reserved", GU: "સર્વાધિકાર સુરક્ષિત", HI: "सभी अधिकार सुरक्षित" },
  
  // Common
  "btn.learn_more": { EN: "Learn More", GU: "વધુ જાણો", HI: "अधिक जानें" },
  "btn.apply_now": { EN: "Apply Now", GU: "અરજી કરો", HI: "आवेदन करें" },
};

export const SERVICES_DATA: Service[] = [
  {
    id: "income-cert",
    iconName: "FileText",
    category: "CERTIFICATE",
    title: { EN: "Income Certificate", GU: "આવકનો દાખલો", HI: "आय प्रमाण पत्र" },
    description: { EN: "Proof of annual income for scholarships and government schemes.", GU: "શિષ્યવૃત્તિ અને સરકારી યોજનાઓ માટે વાર્ષિક આવકનો પુરાવો.", HI: "छात्रवृत्ति और सरकारी योजनाओं के लिए वार्षिक आय का प्रमाण।" }
  },
  {
    id: "caste-cert",
    iconName: "UserCheck",
    category: "CERTIFICATE",
    title: { EN: "Caste Certificate", GU: "જાતિનો દાખલો", HI: "जाति प्रमाण पत्र" },
    description: { EN: "Essential for reservation benefits and admissions.", GU: "અનામત લાભો અને પ્રવેશ માટે આવશ્યક.", HI: "आरक्षण लाभ और प्रवेश के लिए आवश्यक।" }
  },
  {
    id: "non-creamy",
    iconName: "ShieldCheck",
    category: "CERTIFICATE",
    title: { EN: "Non-Creamy Layer", GU: "નોન-ક્રીમી લેયર", HI: "नॉन-क्रीमी लेयर" },
    description: { EN: "Certificate for OBC category reservation benefits.", GU: "OBC કેટેગરી અનામત લાભો માટે પ્રમાણપત્ર.", HI: "ओबीसी श्रेणी आरक्षण लाभ के लिए प्रमाण पत्र।" }
  },
  {
    id: "ews-cert",
    iconName: "Award",
    category: "CERTIFICATE",
    title: { EN: "EWS Certificate", GU: "EWS પ્રમાણપત્ર", HI: "EWS प्रमाण पत्र" },
    description: { EN: "Economically Weaker Section certificate for general category.", GU: "સામાન્ય શ્રેણી માટે આર્થિક રીતે નબળા વર્ગનું પ્રમાણપત્ર.", HI: "सामान्य श्रेणी के लिए आर्थिक रूप से कमजोर वर्ग का प्रमाण पत्र।" }
  },
  {
    id: "domicile",
    iconName: "MapPin",
    category: "CERTIFICATE",
    title: { EN: "Domicile Certificate", GU: "ડોમીસાઇલ પ્રમાણપત્ર", HI: "मूल निवास प्रमाण पत्र" },
    description: { EN: "Proof of residence in the state.", GU: "રાજ્યમાં રહેઠાણનો પુરાવો.", HI: "राज्य में निवास का प्रमाण।" }
  },
  {
    id: "ration-card",
    iconName: "ShoppingBag",
    category: "ID",
    title: { EN: "Ration Card Services", GU: "રેશન કાર્ડ સેવાઓ", HI: "राशन कार्ड सेवाएं" },
    description: { EN: "New card application, name addition/deletion.", GU: "નવું કાર્ડ અરજી, નામ ઉમેરવું/કાઢી નાખવું.", HI: "नया कार्ड आवेदन, नाम जोड़ना/हटाना।" }
  },
  {
    id: "pan-card",
    iconName: "CreditCard",
    category: "ID",
    title: { EN: "PAN Card", GU: "પાન કાર્ડ", HI: "पैन कार्ड" },
    description: { EN: "New PAN application and corrections.", GU: "નવી પાન અરજી અને સુધારાઓ.", HI: "नया पैन आवेदन और सुधार।" }
  },
  {
    id: "udyog-aadhar",
    iconName: "Briefcase",
    category: "OTHER",
    title: { EN: "Udyog Aadhar", GU: "ઉદ્યોગ આધાર", HI: "उद्योग आधार" },
    description: { EN: "Registration for MSME businesses.", GU: "MSME વ્યવસાયો માટે નોંધણી.", HI: "MSME व्यवसायों के लिए पंजीकरण।" }
  },
  {
    id: "food-license",
    iconName: "Utensils",
    category: "OTHER",
    title: { EN: "Food License (FSSAI)", GU: "ફૂડ લાયસન્સ", HI: "खाद्य लाइसेंस" },
    description: { EN: "FSSAI registration for food businesses.", GU: "ખાદ્ય વ્યવસાયો માટે FSSAI નોંધણી.", HI: "खाद्य व्यवसायों के लिए FSSAI पंजीकरण।" }
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh Patel",
    role: "Business Owner",
    rating: 5,
    content: {
      EN: "Excellent service! Got my Udyog Aadhar within 2 days without any hassle.",
      GU: "ઉત્તમ સેવા! કોઈપણ મુશ્કેલી વિના 2 દિવસમાં મારું ઉદ્યોગ આધાર મેળવ્યું.",
      HI: "उत्कृष्ट सेवा! बिना किसी परेशानी के 2 दिनों के भीतर मेरा उद्योग आधार मिल गया।"
    }
  },
  {
    id: 2,
    name: "Sneha Shah",
    role: "Student",
    rating: 5,
    content: {
      EN: "Applying for the Non-Creamy Layer certificate was so easy with Pragalbh Services.",
      GU: "પ્રગલ્ભ સેવાઓ સાથે નોન-ક્રીમી લેયર પ્રમાણપત્ર માટે અરજી કરવી ખૂબ જ સરળ હતી.",
      HI: "प्रगल्भ सर्विसेज के साथ नॉन-क्रीमी लेयर सर्टिफिकेट के लिए आवेदन करना बहुत आसान था।"
    }
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "Private Employee",
    rating: 4,
    content: {
      EN: "Very professional team. Guided me properly for my domicile certificate.",
      GU: "ખૂબ જ પ્રોફેશનલ ટીમ. મારા ડોમીસાઇલ પ્રમાણપત્ર માટે મને યોગ્ય માર્ગદર્શન આપ્યું.",
      HI: "बहुत ही पेशेवर टीम। मेरे मूल निवास प्रमाण पत्र के लिए मेरा सही मार्गदर्शन किया।"
    }
  }
];

export const STATS_DATA: Stat[] = [
  {
    id: 1,
    value: "5000+",
    label: { EN: "Happy Clients", GU: "સંતુષ્ટ ગ્રાહકો", HI: "संतुष्ट ग्राहक" },
    iconName: "Users"
  },
  {
    id: 2,
    value: "8+",
    label: { EN: "Years Experience", GU: "વર્ષોનો અનુભવ", HI: "वर्षों का अनुभव" },
    iconName: "Calendar"
  },
  {
    id: 3,
    value: "50+",
    label: { EN: "Services Offered", GU: "ઉપલબ્ધ સેવાઓ", HI: "उपलब्ध सेवाएं" },
    iconName: "Briefcase"
  }
];