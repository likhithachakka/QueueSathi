import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity, AudioLines, CalendarCheck, Check, ChevronLeft, CircleHelp,
  Clock3, Contrast, HandHelping, Heart, Languages, MapPin, Mic, MicOff, RotateCcw,
  Speaker, Stethoscope, Volume2, VolumeX
} from "lucide-react";

const COPY = {
  en: {
    name: "English", locale: "en-IN",
    languageTitle: "Choose a language", languageInstruction: "Tap the speaker to hear each choice. Then tap the language button to continue.",
    flowRegion: "QueueSathi guided steps",
    touchPrompt: "Touch one choice or say its number.",
    micLabel: "Speak to QueueSathi", stopListening: "Stop listening",
    listening: "Listening now",
    welcome: "Welcome. What would you like to do?",
    homePrompt: "Tap the microphone and say book a token or track a token. Or touch one of the two large picture buttons.",
    book: "Book a token", track: "Track a token", chooseHospital: "Choose a hospital.",
    chooseDepartment: "Choose a department.", confirm: (hospital, department) => `You chose ${hospital}, ${department}. This is a demo token, not a real appointment. Shall I book it?`,
    success: (token) => `Your demo token number is ${token.tokenNumber}. ${token.peopleAhead} people are ahead. Estimated wait is ${token.estimatedWaitMinutes} minutes. This is simulated information.`,
    trackPrompt: "Say your token number, or use the large number buttons. You can also track your last token.",
    tracking: (token) => `Your demo token number ${token.tokenNumber} is waiting. ${token.peopleAhead} people are ahead. Estimated wait is ${token.estimatedWaitMinutes} minutes. This is simulated information.`,
    yes: "Yes, book", no: "No, go back", lastToken: "Track my last token", anotherToken: "Enter another token",
    back: "Back", repeat: "Repeat", slow: "Slow speech", normal: "Normal speech",
    help: "Help", staff: "Ask a staff member", staffMessage: "Please ask the hospital reception or help desk for assistance. QueueSathi cannot call staff. No staff contact service is connected.",
    unavailable: "Voice input is not available in this browser. You can still use the large touch buttons, or ask a staff member for help.",
    speechUnavailable: "Spoken instructions are not available in this browser. Use the large touch buttons, or ask a staff member for help.",
    micPermission: "Microphone access was not allowed. Use the large touch buttons or ask a staff member for help.",
    notHeard: "I did not hear that clearly. Please try again, or use a large touch button.",
    noHospitals: "Demo hospitals could not be loaded. Please try again later or ask a staff member.",
    bookingError: "The demo token could not be booked. Please try again or ask a staff member.",
    trackingError: "That demo token could not be found. Check the number and try again, or ask a staff member.",
    keypadPrompt: "Tap the digits in your token number, then tap track.",
    trackButton: "Track token", clear: "Clear", home: "Start again", confirming: "Booking your demo token…",
    demo: "Demo only. Not connected to a real hospital.", estimated: "Estimated wait",
    ahead: "People ahead", token: "Token number", hospital: "Hospital", department: "Department",
    demoInfo: "Waiting time and queue are simulated. No real appointment is being booked.",
    assistInfo: "Need help? Ask the hospital reception/help desk. This button does not call staff.",
    highContrast: "High contrast", largerText: "Larger text",
    voiceStatus: (input, output) => input && output ? "Voice input and speech available" : input ? "Voice input available · spoken output unavailable" : output ? "Touch choices available · spoken output available" : "Touch choices available · voice features unavailable",
    addDigit: (digit) => `Add digit ${digit}`,
    noRecent: "No saved token yet. Use the number buttons to enter one.",
    languageHear: "Hear language name", selectLanguage: (name) => `Continue in ${name}`,
    deleteDigit: "Delete last digit", emptyNumber: "Please enter your token number using the number buttons.",
    digitSpoken: (digit) => `Digit ${digit}.`,
  },
  te: {
    name: "తెలుగు", locale: "te-IN",
    languageTitle: "భాషను ఎంచుకోండి", languageInstruction: "ప్రతి ఎంపిక వినడానికి స్పీకర్ నొక్కండి. తర్వాత భాష బటన్ నొక్కండి.",
    flowRegion: "QueueSathi మార్గదర్శక దశలు",
    touchPrompt: "ఒక ఎంపికను నొక్కండి లేదా దాని నంబర్ చెప్పండి.",
    micLabel: "QueueSathi తో మాట్లాడండి", stopListening: "వినడం ఆపండి",
    listening: "వింటున్నాను",
    welcome: "నమస్తే. మీకు ఏం కావాలి?",
    homePrompt: "మైక్రోఫోన్ నొక్కి టోకెన్ బుక్ చేయి లేదా టోకెన్ స్థితి చూడు అని చెప్పండి. లేదా రెండు పెద్ద బొమ్మల బటన్లలో ఒకటి నొక్కండి.",
    book: "టోకెన్ బుక్ చేయి", track: "టోకెన్ స్థితి చూడు", chooseHospital: "ఆసుపత్రిని ఎంచుకోండి.",
    chooseDepartment: "విభాగాన్ని ఎంచుకోండి.",
    confirm: (hospital, department) => `మీరు ${hospital}, ${department} ఎంచుకున్నారు. ఇది డెమో టోకెన్ మాత్రమే, నిజమైన అపాయింట్‌మెంట్ కాదు. బుక్ చేయాలా?`,
    success: (token) => `మీ డెమో టోకెన్ నంబర్ ${token.tokenNumber}. మీ ముందు ${token.peopleAhead} మంది ఉన్నారు. అంచనా వేచి ఉండే సమయం ${token.estimatedWaitMinutes} నిమిషాలు. ఇది అనుకరణ సమాచారం మాత్రమే.`,
    trackPrompt: "మీ టోకెన్ నంబర్ చెప్పండి లేదా పెద్ద నంబర్ బటన్లు వాడండి. మీ చివరి టోకెన్‌ను కూడా చూడవచ్చు.",
    tracking: (token) => `మీ డెమో టోకెన్ నంబర్ ${token.tokenNumber} వేచి ఉంది. మీ ముందు ${token.peopleAhead} మంది ఉన్నారు. అంచనా సమయం ${token.estimatedWaitMinutes} నిమిషాలు. ఇది అనుకరణ సమాచారం మాత్రమే.`,
    yes: "అవును, బుక్ చేయి", no: "వద్దు, వెనక్కి", lastToken: "నా చివరి టోకెన్", anotherToken: "మరో టోకెన్ నంబర్",
    back: "వెనక్కి", repeat: "మళ్లీ వినండి", slow: "నెమ్మదిగా", normal: "సాధారణ వేగం",
    help: "సహాయం", staff: "సిబ్బందిని అడగండి", staffMessage: "దయచేసి ఆసుపత్రి రిసెప్షన్ లేదా హెల్ప్ డెస్క్‌ను అడగండి. QueueSathi సిబ్బందికి కాల్ చేయదు. సిబ్బంది సంప్రదింపు సేవ అనుసంధానించలేదు.",
    unavailable: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. పెద్ద బటన్లను వాడండి లేదా సిబ్బందిని అడగండి.",
    speechUnavailable: "ఈ బ్రౌజర్‌లో మాట్లాడే సూచనలు అందుబాటులో లేవు. పెద్ద బటన్లను వాడండి లేదా సిబ్బందిని అడగండి.",
    micPermission: "మైక్రోఫోన్ అనుమతి లేదు. పెద్ద బటన్లను వాడండి లేదా సిబ్బందిని అడగండి.",
    notHeard: "మీ మాట స్పష్టంగా వినిపించలేదు. మళ్లీ ప్రయత్నించండి లేదా పెద్ద బటన్ నొక్కండి.",
    noHospitals: "డెమో ఆసుపత్రుల సమాచారం తెరవలేకపోయాం. తర్వాత ప్రయత్నించండి లేదా సిబ్బందిని అడగండి.",
    bookingError: "డెమో టోకెన్ బుక్ కాలేదు. మళ్లీ ప్రయత్నించండి లేదా సిబ్బందిని అడగండి.",
    trackingError: "ఆ డెమో టోకెన్ కనబడలేదు. నంబర్ సరిచూసి మళ్లీ ప్రయత్నించండి లేదా సిబ్బందిని అడగండి.",
    keypadPrompt: "మీ టోకెన్ నంబర్‌లోని అంకెలను నొక్కి, తర్వాత టోకెన్ స్థితి బటన్ నొక్కండి.",
    trackButton: "టోకెన్ చూడండి", clear: "తొలగించు", home: "మళ్లీ మొదలు", confirming: "మీ డెమో టోకెన్ బుక్ అవుతోంది…",
    demo: "డెమో మాత్రమే. నిజమైన ఆసుపత్రికి అనుసంధానం లేదు.", estimated: "అంచనా వేచి ఉండే సమయం",
    ahead: "మీ ముందు ఉన్నవారు", token: "టోకెన్ నంబర్", hospital: "ఆసుపత్రి", department: "విభాగం",
    demoInfo: "వేచి ఉండే సమయం, క్యూ అనుకరణ సమాచారం. నిజమైన అపాయింట్‌మెంట్ బుక్ కావడం లేదు.",
    assistInfo: "సహాయం కావాలా? ఆసుపత్రి రిసెప్షన్ లేదా హెల్ప్ డెస్క్‌ను అడగండి. ఈ బటన్ సిబ్బందికి కాల్ చేయదు.",
    highContrast: "అధిక కాంట్రాస్ట్", largerText: "పెద్ద అక్షరాలు",
    voiceStatus: (input, output) => input && output ? "వాయిస్, మాట్లాడే సూచనలు అందుబాటులో ఉన్నాయి" : input ? "వాయిస్ ఇన్‌పుట్ ఉంది · మాట్లాడే సూచనలు లేవు" : output ? "బటన్లు అందుబాటులో ఉన్నాయి · మాట్లాడే సూచనలు ఉన్నాయి" : "బటన్లు అందుబాటులో ఉన్నాయి · వాయిస్ సౌకర్యాలు లేవు",
    addDigit: (digit) => `అంకె ${digit} కలపండి`,
    noRecent: "ఇంకా టోకెన్ సేవ్ కాలేదు. నంబర్ బటన్లతో నమోదు చేయండి.",
    languageHear: "భాష పేరు వినండి", selectLanguage: (name) => `${name} లో కొనసాగండి`,
    deleteDigit: "చివరి అంకె తొలగించు", emptyNumber: "నంబర్ బటన్లతో టోకెన్ నంబర్ నమోదు చేయండి.",
    digitSpoken: (digit) => `అంకె ${digit}.`,
  },
  hi: {
    name: "हिन्दी", locale: "hi-IN",
    languageTitle: "भाषा चुनें", languageInstruction: "विकल्प सुनने के लिए स्पीकर दबाएँ। फिर जारी रखने के लिए भाषा का बटन दबाएँ।",
    flowRegion: "QueueSathi के मार्गदर्शित चरण",
    touchPrompt: "एक विकल्प दबाएँ या उसका नंबर बोलें।",
    micLabel: "QueueSathi से बात करें", stopListening: "सुनना बंद करें",
    listening: "सुन रहा हूँ",
    welcome: "नमस्ते। आप क्या करना चाहते हैं?",
    homePrompt: "माइक्रोफ़ोन दबाकर टोकन बुक करें या टोकन देखें बोलें। या दो बड़े चित्र वाले बटनों में से एक दबाएँ।",
    book: "टोकन बुक करें", track: "टोकन देखें", chooseHospital: "अस्पताल चुनें।",
    chooseDepartment: "विभाग चुनें।",
    confirm: (hospital, department) => `आपने ${hospital}, ${department} चुना है। यह डेमो टोकन है, असली अपॉइंटमेंट नहीं। क्या बुक करूँ?`,
    success: (token) => `आपका डेमो टोकन नंबर ${token.tokenNumber} है। आपसे पहले ${token.peopleAhead} लोग हैं। अनुमानित प्रतीक्षा ${token.estimatedWaitMinutes} मिनट है। यह केवल सिम्युलेटेड जानकारी है।`,
    trackPrompt: "अपना टोकन नंबर बोलें या बड़े नंबर बटन इस्तेमाल करें। अपना पिछला टोकन भी देख सकते हैं।",
    tracking: (token) => `आपका डेमो टोकन नंबर ${token.tokenNumber} प्रतीक्षा में है। आपसे पहले ${token.peopleAhead} लोग हैं। अनुमानित प्रतीक्षा ${token.estimatedWaitMinutes} मिनट है। यह केवल सिम्युलेटेड जानकारी है।`,
    yes: "हाँ, बुक करें", no: "नहीं, वापस जाएँ", lastToken: "मेरा पिछला टोकन", anotherToken: "दूसरा टोकन नंबर",
    back: "वापस", repeat: "फिर सुनें", slow: "धीरे बोलें", normal: "सामान्य गति",
    help: "मदद", staff: "कर्मचारी से मदद लें", staffMessage: "कृपया अस्पताल के रिसेप्शन या सहायता डेस्क से पूछें। QueueSathi कर्मचारियों को कॉल नहीं कर सकता। कर्मचारियों से संपर्क की सेवा जुड़ी नहीं है।",
    unavailable: "इस ब्राउज़र में आवाज़ से जानकारी देना उपलब्ध नहीं है। बड़े बटन इस्तेमाल करें या कर्मचारी से मदद लें।",
    speechUnavailable: "इस ब्राउज़र में बोलकर निर्देश देना उपलब्ध नहीं है। बड़े बटन इस्तेमाल करें या कर्मचारी से मदद लें।",
    micPermission: "माइक्रोफ़ोन की अनुमति नहीं मिली। बड़े बटन इस्तेमाल करें या कर्मचारी से मदद लें।",
    notHeard: "आवाज़ साफ़ नहीं सुनाई दी। फिर कोशिश करें या बड़ा बटन दबाएँ।",
    noHospitals: "डेमो अस्पतालों की जानकारी नहीं मिली। बाद में कोशिश करें या कर्मचारी से पूछें।",
    bookingError: "डेमो टोकन बुक नहीं हुआ। फिर कोशिश करें या कर्मचारी से पूछें।",
    trackingError: "यह डेमो टोकन नहीं मिला। नंबर जाँचकर फिर कोशिश करें या कर्मचारी से पूछें।",
    keypadPrompt: "अपने टोकन नंबर के अंक दबाएँ, फिर टोकन देखें दबाएँ।",
    trackButton: "टोकन देखें", clear: "मिटाएँ", home: "फिर से शुरू", confirming: "आपका डेमो टोकन बुक हो रहा है…",
    demo: "केवल डेमो। असली अस्पताल से जुड़ा नहीं है।", estimated: "अनुमानित प्रतीक्षा",
    ahead: "आपसे पहले लोग", token: "टोकन नंबर", hospital: "अस्पताल", department: "विभाग",
    demoInfo: "प्रतीक्षा समय और कतार सिम्युलेटेड हैं। असली अपॉइंटमेंट बुक नहीं हो रहा है।",
    assistInfo: "मदद चाहिए? अस्पताल के रिसेप्शन/सहायता डेस्क से पूछें। यह बटन कर्मचारियों को कॉल नहीं करता।",
    highContrast: "ज़्यादा कंट्रास्ट", largerText: "बड़े अक्षर",
    voiceStatus: (input, output) => input && output ? "आवाज़ और बोले गए निर्देश उपलब्ध हैं" : input ? "आवाज़ से इनपुट है · बोलकर निर्देश उपलब्ध नहीं" : output ? "बटन उपलब्ध हैं · बोले गए निर्देश उपलब्ध हैं" : "बटन उपलब्ध हैं · आवाज़ की सुविधाएँ उपलब्ध नहीं",
    addDigit: (digit) => `अंक ${digit} जोड़ें`,
    noRecent: "अभी कोई टोकन सेव नहीं है। नंबर बटनों से दर्ज करें।",
    languageHear: "भाषा का नाम सुनें", selectLanguage: (name) => `${name} में जारी रखें`,
    deleteDigit: "आख़िरी अंक हटाएँ", emptyNumber: "नंबर बटनों से टोकन नंबर दर्ज करें।",
    digitSpoken: (digit) => `अंक ${digit}।`,
  },
};

const LANG_CODES = { en: "en-IN", te: "te-IN", hi: "hi-IN" };
const SPEECH_LINES = {
  en: "Welcome to QueueSathi. Please choose your language. English. Telugu. Hindi.",
  te: "QueueSathi కి స్వాగతం. దయచేసి భాషను ఎంచుకోండి. తెలుగు. హిందీ. ఇంగ్లీష్.",
  hi: "QueueSathi में आपका स्वागत है। कृपया भाषा चुनें। हिन्दी। तेलुगु। अंग्रेज़ी।",
};

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("queuesathi-language") || "");
  const [screen, setScreen] = useState(() => localStorage.getItem("queuesathi-language") ? "home" : "language");
  const [hospitals, setHospitals] = useState([]);
  const [hospitalId, setHospitalId] = useState("");
  const [department, setDepartment] = useState("");
  const [latestToken, setLatestToken] = useState(() => {
    try { return JSON.parse(localStorage.getItem("queuesathi-last-token") || "null"); }
    catch { return null; }
  });
  const [digits, setDigits] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [slowSpeech, setSlowSpeech] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [notice, setNotice] = useState("");
  const [lastSpoken, setLastSpoken] = useState("");
  const [speechOutputAvailable, setSpeechOutputAvailable] = useState(
    () => false
  );
  const [speechInputAvailable, setSpeechInputAvailable] = useState(
    () => typeof window !== "undefined" && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
  );
  const recognitionRef = useRef(null);
  const t = COPY[lang || "en"];
  const selectedHospital = useMemo(
    () => hospitals.find((item) => item.id === hospitalId),
    [hospitals, hospitalId]
  );
  const spokenPrompt = useMemo(() => {
    if (screen === "language") return SPEECH_LINES[lang || "en"];
    if (screen === "home") return t.homePrompt;
    if (screen === "booking-hospital") return `${t.chooseHospital} ${hospitals.map((item, index) => `${index + 1}. ${item.name}, ${item.city}.`).join(" ")}`;
    if (screen === "booking-department") return `${t.chooseDepartment} ${(selectedHospital?.departments || []).map((item, index) => `${index + 1}. ${item}.`).join(" ")}`;
    if (screen === "booking-confirm") return t.confirm(selectedHospital?.name || "", department);
    if (screen === "booking-result" && latestToken) return t.success(latestToken);
    if (screen === "tracking" && latestToken) return `${t.trackPrompt} ${t.lastToken}.`;
    if (screen === "tracking") return t.trackPrompt;
    if (screen === "tracking-keypad") return t.keypadPrompt;
    if (screen === "tracking-result" && latestToken) return t.tracking(latestToken);
    return "";
  }, [screen, lang, t, hospitals, selectedHospital, department, latestToken]);

  useEffect(() => {
    let active = true;
    fetch("/api/hospitals")
      .then((response) => {
        if (!response.ok) throw new Error("Hospital list request failed");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        const list = data.hospitals || [];
        setHospitals(list);
        if (list.length) {
          setHospitalId((current) => current || list[0].id);
          setDepartment((current) => current || list[0].departments?.[0] || "");
        }
      })
      .catch(() => {
        if (active) {
          const selectedLanguage = localStorage.getItem("queuesathi-language") || lang || "en";
          setNotice(COPY[selectedLanguage].noHospitals);
        }
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    document.documentElement.lang = LANG_CODES[lang]?.split("-")[0] || "en";
  }, [lang]);

  useEffect(() => {
    if (screen !== "language") return;
    speakLanguageOffer();
  }, [screen]);

  useEffect(() => {
    if (screen === "language" || !spokenPrompt) return;
    setLastSpoken(spokenPrompt);
    speakText(spokenPrompt, lang || "en", slowSpeech);
  }, [spokenPrompt, screen, lang, slowSpeech]);

  useEffect(() => () => recognitionRef.current?.stop(), []);

  function speakText(text, language = lang || "en", slow = slowSpeech) {
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance === "undefined") {
      setSpeechOutputAvailable(false);
      setNotice((current) => current || COPY[language].speechUnavailable);
      return false;
    }
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = LANG_CODES[language];
    utterance.rate = slow ? 0.72 : 0.92;
    utterance.onstart = () => {
      setSpeechOutputAvailable(true);
      setNotice((current) => current === COPY[language].speechUnavailable ? "" : current);
    };
    utterance.onerror = (event) => {
      if (["canceled", "interrupted"].includes(event.error)) return;
      setSpeechOutputAvailable(false);
      setNotice((current) => current || COPY[language].speechUnavailable);
    };
    window.speechSynthesis.speak(utterance);
    return true;
  }

  function speakLanguageOffer() {
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance === "undefined") {
      setSpeechOutputAvailable(false);
      setNotice((current) => current || COPY.en.speechUnavailable);
      return;
    }
    window.speechSynthesis.cancel();
    ["en", "te", "hi"].forEach((language) => {
      const utterance = new window.SpeechSynthesisUtterance(SPEECH_LINES[language]);
      utterance.lang = LANG_CODES[language];
      utterance.rate = slowSpeech ? 0.72 : 0.88;
      utterance.onstart = () => {
        setSpeechOutputAvailable(true);
        setNotice((current) => current === COPY.en.speechUnavailable ? "" : current);
      };
      utterance.onerror = (event) => {
        if (["canceled", "interrupted"].includes(event.error)) return;
        setSpeechOutputAvailable(false);
        setNotice((current) => current || COPY.en.speechUnavailable);
      };
      window.speechSynthesis.speak(utterance);
    });
    setLastSpoken(SPEECH_LINES.en);
  }

  function chooseLanguage(nextLanguage) {
    localStorage.setItem("queuesathi-language", nextLanguage);
    setLang(nextLanguage);
    setNotice("");
    setScreen("home");
  }

  function announceNotice(message) {
    setNotice(message);
    speakText(message);
  }

  function goBack() {
    setNotice("");
    if (screen === "booking-hospital" || screen === "tracking") setScreen("home");
    else if (screen === "booking-department") setScreen("booking-hospital");
    else if (screen === "booking-confirm") setScreen("booking-department");
    else if (screen === "booking-result" || screen === "tracking-result") setScreen("home");
    else if (screen === "tracking-keypad") setScreen("tracking");
  }

  function startBooking() {
    if (!hospitals.length) {
      announceNotice(t.noHospitals);
      return;
    }
    setNotice("");
    setHospitalId(hospitals[0].id);
    setDepartment(hospitals[0].departments?.[0] || "");
    setScreen("booking-hospital");
  }

  function chooseHospital(id) {
    const selected = hospitals.find((item) => item.id === id);
    if (!selected) return;
    setHospitalId(id);
    setDepartment(selected.departments?.[0] || "");
    setNotice("");
    setScreen("booking-department");
  }

  function chooseDepartment(value) {
    setDepartment(value);
    setNotice("");
    setScreen("booking-confirm");
  }

  async function confirmBooking() {
    if (busy) return;
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch("/api/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hospitalId, department }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(t.bookingError);
      setLatestToken(data.token);
      localStorage.setItem("queuesathi-last-token", JSON.stringify(data.token));
      setScreen("booking-result");
    } catch {
      announceNotice(t.bookingError);
    } finally {
      setBusy(false);
    }
  }

  async function checkToken(id) {
    const cleaned = id.trim();
    if (!cleaned) {
      announceNotice(t.emptyNumber);
      return;
    }
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch(`/api/tokens/${encodeURIComponent(cleaned)}/status`);
      const data = await response.json();
      if (!response.ok) throw new Error(t.trackingError);
      setLatestToken(data.token);
      localStorage.setItem("queuesathi-last-token", JSON.stringify(data.token));
      setScreen("tracking-result");
    } catch {
      announceNotice(t.trackingError);
    } finally {
      setBusy(false);
    }
  }

  function beginTracking() {
    setNotice("");
    setDigits("");
    setScreen("tracking");
  }

  function chooseLastToken() {
    if (latestToken?.id) checkToken(latestToken.id);
    else setScreen("tracking-keypad");
  }

  function selectSpokenOption(text) {
    const normalized = text.toLowerCase();
    const number = normalized.match(/\b([1-9])\b/);
    if (screen === "language") {
      if (/telugu|తెలుగు/.test(normalized)) chooseLanguage("te");
      else if (/hindi|हिन्दी|हिंदी/.test(normalized)) chooseLanguage("hi");
      else if (/english|इंग्लिश|अंग्रेज़ी/.test(normalized)) chooseLanguage("en");
      return;
    }
    if (screen === "home") {
      if (/book|appointment|token|బుక్|అపాయింట్|టోకెన్|बुक|टोकन/.test(normalized)) startBooking();
      else if (/track|status|check|స్థితి|చెక్|देख|स्थिति/.test(normalized)) beginTracking();
      else announceNotice(t.notHeard);
      return;
    }
    if (screen === "booking-hospital") {
      const match = hospitals.find((item) => normalized.includes(item.name.toLowerCase()) || normalized.includes(item.city.toLowerCase()));
      const selected = match || (number ? hospitals[Number(number[1]) - 1] : null);
      if (selected) chooseHospital(selected.id);
      else announceNotice(t.notHeard);
      return;
    }
    if (screen === "booking-department") {
      const options = selectedHospital?.departments || [];
      const match = options.find((item) => normalized.includes(item.toLowerCase()));
      const selected = match || (number ? options[Number(number[1]) - 1] : null);
      if (selected) chooseDepartment(selected);
      else announceNotice(t.notHeard);
      return;
    }
    if (screen === "booking-confirm") {
      if (/yes|confirm|book|అవును|చేయి|हाँ|बुक/.test(normalized)) confirmBooking();
      else if (/no|cancel|వద్దు|వెనక్కి|नहीं|वापस/.test(normalized)) goBack();
      else announceNotice(t.notHeard);
      return;
    }
    if (screen === "tracking" || screen === "tracking-keypad") {
      const tokenDigits = normalized.match(/\d+/)?.[0];
      if (tokenDigits) checkToken(`QS-${tokenDigits}`);
      else if (/last|నా చివరి|पिछला/.test(normalized)) chooseLastToken();
      else announceNotice(t.notHeard);
    }
  }

  function startListening() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setSpeechInputAvailable(false);
      announceNotice(t.unavailable);
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    try {
      window.speechSynthesis?.cancel();
      const recognition = new Recognition();
      recognition.lang = LANG_CODES[lang || "en"];
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => { setListening(true); setNotice(""); };
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || "";
        if (transcript.trim()) selectSpokenOption(transcript);
        else announceNotice(t.notHeard);
      };
      recognition.onerror = (event) => {
        setListening(false);
        if (["not-allowed", "service-not-allowed"].includes(event.error)) announceNotice(t.micPermission);
        else if (event.error === "language-not-supported" || event.error === "not-supported") {
          setSpeechInputAvailable(false);
          announceNotice(t.unavailable);
        } else announceNotice(t.notHeard);
      };
      recognition.onend = () => setListening(false);
      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setListening(false);
      setSpeechInputAvailable(false);
      announceNotice(t.unavailable);
    }
  }

  function openHelp() {
    announceNotice(t.staffMessage);
  }

  function trackEnteredDigits() {
    if (!digits) {
      announceNotice(t.emptyNumber);
      return;
    }
    checkToken(`QS-${digits}`);
  }

  function renderToken(token) {
    if (!token) return null;
    return (
      <article className="token-card" aria-label={`${t.token} ${token.tokenNumber}`}>
        <div className="token-icon"><CalendarCheck size={34} aria-hidden="true" /></div>
        <span className="token-label">{t.token}</span>
        <strong className="token-number">#{token.tokenNumber}</strong>
        <p><Stethoscope size={19} aria-hidden="true" /> {token.department}</p>
        <p><MapPin size={19} aria-hidden="true" /> {token.hospital}</p>
        <div className="token-stats">
          <div><strong>{token.peopleAhead}</strong><span>{t.ahead}</span></div>
          <div><strong>{token.estimatedWaitMinutes} min</strong><span>{t.estimated}</span></div>
        </div>
        <p className="demo-explainer"><Activity size={17} aria-hidden="true" /> {t.demoInfo}</p>
      </article>
    );
  }

  return (
    <div className={`app-shell${highContrast ? " high-contrast" : ""}${largeText ? " large-text" : ""}`}>
      <header className="topbar">
        <a className="brand" href="#" aria-label="QueueSathi home" onClick={(event) => { event.preventDefault(); setScreen("home"); }}>
          <span className="brand-mark"><AudioLines size={26} aria-hidden="true" /></span>
          <span>Queue<span className="brand-accent">Sathi</span></span>
        </a>
        <div className="accessibility-controls" aria-label="Accessibility settings">
          <button type="button" className={`utility-button${highContrast ? " selected" : ""}`} onClick={() => setHighContrast((value) => !value)} aria-pressed={highContrast} aria-label={t.highContrast}>
          <Contrast size={20} aria-hidden="true" /><span>{t.highContrast}</span>
          </button>
          <button type="button" className={`utility-button${largeText ? " selected" : ""}`} onClick={() => setLargeText((value) => !value)} aria-pressed={largeText} aria-label={t.largerText}>
            <span className="text-size-icon" aria-hidden="true">A+</span><span>{t.largerText}</span>
          </button>
          <label className="language-control">
            <Languages size={21} aria-hidden="true" />
            <select value={lang || ""} onChange={(event) => chooseLanguage(event.target.value)} aria-label="Choose spoken language">
              <option value="" disabled>Language</option>
              <option value="te">తెలుగు</option><option value="hi">हिन्दी</option><option value="en">English</option>
            </select>
          </label>
        </div>
      </header>

      <main className="layout">
        <section className="intro" aria-labelledby="page-title">
          <div className="eyebrow"><span className="pulse-dot" /> QUEUESATHI · DEMO SERVICE</div>
          <h1 id="page-title">{screen === "language" ? "Choose a language" : t.welcome}</h1>
          <p>{t.demo}</p>
        </section>

        <section className="guided-panel" role="region" aria-label={t.flowRegion} aria-live="polite">
          <div className="step-toolbar">
            {screen !== "language" && screen !== "home" && (
              <button type="button" className="control-button back-button" onClick={goBack} aria-label={t.back}>
                <ChevronLeft size={24} aria-hidden="true" /><span>{t.back}</span>
              </button>
            )}
            <span className={`capability-pill ${speechInputAvailable && speechOutputAvailable ? "available" : "limited"}`} role="status">
              {speechInputAvailable ? <Mic size={17} aria-hidden="true" /> : <HandHelping size={17} aria-hidden="true" />}
              {t.voiceStatus(speechInputAvailable, speechOutputAvailable)}
            </span>
            <button type="button" className="control-button" onClick={() => {
              if (screen === "language") {
                speakLanguageOffer();
              }
              else if (lastSpoken) speakText(lastSpoken);
            }} aria-label={t.repeat}>
              <RotateCcw size={21} aria-hidden="true" /><span>{t.repeat}</span>
            </button>
            <button type="button" className={`control-button speed-control${slowSpeech ? " active" : ""}`} onClick={() => setSlowSpeech((value) => !value)} aria-pressed={slowSpeech} aria-label={slowSpeech ? t.normal : t.slow}>
              {slowSpeech ? <VolumeX size={21} aria-hidden="true" /> : <Volume2 size={21} aria-hidden="true" />}<span>{slowSpeech ? t.normal : t.slow}</span>
            </button>
          </div>

          {screen === "language" && (
            <div className="screen-content language-screen">
              <div className="illustration language-illustration" aria-hidden="true"><Languages size={58} /></div>
              <h2>{t.languageTitle}</h2>
              <p className="instruction">{t.languageInstruction}</p>
              <div className="language-options">
                {["te", "hi", "en"].map((key) => (
                  <div className="language-option" key={key}>
                    <button type="button" className="language-hear" onClick={() => speakText(COPY[key].selectLanguage(COPY[key].name), key)} aria-label={`${COPY[key].languageHear}: ${COPY[key].name}`}>
                      <Speaker size={22} aria-hidden="true" />
                    </button>
                    <button type="button" className="language-choice" onClick={() => chooseLanguage(key)}>
                      <span className="language-symbol" aria-hidden="true">{key === "te" ? "తె" : key === "hi" ? "हि" : "EN"}</span>
                      <span>{COPY[key].name}</span>
                    </button>
                  </div>
                ))}
              </div>
              {!speechOutputAvailable && <div className="language-fallback" role="note">{t.speechUnavailable} {t.assistInfo}</div>}
            </div>
          )}

          {screen === "home" && (
            <div className="screen-content">
              <div className="illustration home-illustration" aria-hidden="true"><Heart size={54} /></div>
              <h2>{t.welcome}</h2>
              <p className="instruction">{t.homePrompt}</p>
              <div className="action-grid">
                <button type="button" className="action-card booking-action" onClick={startBooking}>
                  <span className="action-icon"><CalendarCheck size={42} aria-hidden="true" /></span>
                  <span className="action-title">{t.book}</span>
                  <span className="action-hint" aria-hidden="true">1</span>
                </button>
                <button type="button" className="action-card tracking-action" onClick={beginTracking}>
                  <span className="action-icon"><Clock3 size={44} aria-hidden="true" /></span>
                  <span className="action-title">{t.track}</span>
                  <span className="action-hint" aria-hidden="true">2</span>
                </button>
              </div>
            </div>
          )}

          {screen === "booking-hospital" && (
            <div className="screen-content">
              <div className="illustration" aria-hidden="true"><MapPin size={52} /></div>
              <h2>{t.chooseHospital}</h2>
              <p className="instruction">{t.touchPrompt}</p>
              <div className="choice-list">
                {hospitals.map((hospital, index) => (
                  <button type="button" className="choice-card" key={hospital.id} onClick={() => chooseHospital(hospital.id)}>
                    <span className="choice-number" aria-hidden="true">{index + 1}</span>
                    <span className="choice-illustration" aria-hidden="true"><Activity size={28} /></span>
                    <span className="choice-copy"><strong>{hospital.name}</strong><small>{hospital.city}</small></span>
                    <Speaker size={21} aria-hidden="true" />
                  </button>
                ))}
              </div>
              {hospitals.length === 0 && <p className="notice" role="status">{t.noHospitals}</p>}
            </div>
          )}

          {screen === "booking-department" && (
            <div className="screen-content">
              <div className="illustration" aria-hidden="true"><Stethoscope size={52} /></div>
              <h2>{t.chooseDepartment}</h2>
              <p className="instruction">{t.touchPrompt}</p>
              <div className="choice-list">
                {(selectedHospital?.departments || []).map((item, index) => (
                  <button type="button" className="choice-card" key={item} onClick={() => chooseDepartment(item)}>
                    <span className="choice-number" aria-hidden="true">{index + 1}</span>
                    <span className="choice-illustration" aria-hidden="true"><Stethoscope size={27} /></span>
                    <span className="choice-copy"><strong>{item}</strong></span>
                    <Speaker size={21} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {screen === "booking-confirm" && (
            <div className="screen-content">
              <div className="illustration confirm-illustration" aria-hidden="true"><CalendarCheck size={54} /></div>
              <h2>{t.confirm(selectedHospital?.name || "", department)}</h2>
              <div className="summary-card">
                <p><MapPin size={21} aria-hidden="true" /><span>{selectedHospital?.name}</span></p>
                <p><Stethoscope size={21} aria-hidden="true" /><span>{department}</span></p>
                <small>{t.demoInfo}</small>
              </div>
              <div className="confirm-actions">
                <button type="button" className="large-action-button confirm-button" onClick={confirmBooking} disabled={busy}>
                  <Check size={30} aria-hidden="true" /><span>{busy ? t.confirming : t.yes}</span>
                </button>
                <button type="button" className="large-action-button cancel-button" onClick={goBack} disabled={busy}>
                  <ChevronLeft size={28} aria-hidden="true" /><span>{t.no}</span>
                </button>
              </div>
            </div>
          )}

          {screen === "booking-result" && (
            <div className="screen-content result-screen">
              <div className="illustration success-illustration" aria-hidden="true"><Check size={54} /></div>
              <h2>{t.success(latestToken || { tokenNumber: "", peopleAhead: "", estimatedWaitMinutes: "" })}</h2>
              {renderToken(latestToken)}
              <div className="confirm-actions">
                <button type="button" className="large-action-button confirm-button" onClick={beginTracking}><Clock3 size={28} aria-hidden="true" /><span>{t.track}</span></button>
                <button type="button" className="large-action-button cancel-button" onClick={() => setScreen("home")}><Heart size={26} aria-hidden="true" /><span>{t.home}</span></button>
              </div>
            </div>
          )}

          {screen === "tracking" && (
            <div className="screen-content">
              <div className="illustration tracking-illustration" aria-hidden="true"><Clock3 size={54} /></div>
              <h2>{t.track}</h2>
              <p className="instruction">{t.trackPrompt}</p>
              <div className="confirm-actions">
                {latestToken && <button type="button" className="large-action-button confirm-button" onClick={chooseLastToken} disabled={busy}>
                  <RotateCcw size={28} aria-hidden="true" /><span>{t.lastToken}</span>
                </button>}
                <button type="button" className="large-action-button cancel-button" onClick={() => setScreen("tracking-keypad")}>
                  <Activity size={28} aria-hidden="true" /><span>{t.anotherToken}</span>
                </button>
              </div>
              {!latestToken && <p className="notice" role="note">{t.noRecent}</p>}
            </div>
          )}

          {screen === "tracking-keypad" && (
            <div className="screen-content keypad-screen">
              <div className="illustration tracking-illustration" aria-hidden="true"><Clock3 size={50} /></div>
              <h2>{t.keypadPrompt}</h2>
              <div className="digit-display" aria-live="polite" aria-label={`QS ${digits || "blank"}`}>QS - {digits || "?"}</div>
              <div className="number-pad" aria-label="Token number keypad">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((digit) => (
                  <button type="button" key={digit} onClick={() => { setDigits((current) => `${current}${digit}`); speakText(t.digitSpoken(digit)); }} aria-label={t.addDigit(digit)}>{digit}</button>
                ))}
                <button type="button" className="delete-digit" onClick={() => setDigits((current) => current.slice(0, -1))} aria-label={t.deleteDigit}>⌫</button>
                <button type="button" className="clear-digit" onClick={() => setDigits("")} aria-label={t.clear}>{t.clear}</button>
              </div>
              <button type="button" className="large-action-button confirm-button full-button" onClick={trackEnteredDigits} disabled={busy || !digits}>
                <Activity size={27} aria-hidden="true" /><span>{busy ? t.confirming : t.trackButton}</span>
              </button>
            </div>
          )}

          {screen === "tracking-result" && (
            <div className="screen-content result-screen">
              <div className="illustration tracking-illustration" aria-hidden="true"><Clock3 size={54} /></div>
              <h2>{latestToken ? t.tracking(latestToken) : t.track}</h2>
              {renderToken(latestToken)}
              <div className="confirm-actions">
                <button type="button" className="large-action-button confirm-button" onClick={() => setScreen("tracking-keypad")}><Activity size={28} aria-hidden="true" /><span>{t.anotherToken}</span></button>
                <button type="button" className="large-action-button cancel-button" onClick={() => setScreen("home")}><Heart size={26} aria-hidden="true" /><span>{t.home}</span></button>
              </div>
            </div>
          )}

          <div className="voice-controls">
            <button type="button" className={`mic-button${listening ? " listening" : ""}`} onClick={startListening} aria-label={listening ? t.stopListening : t.micLabel} aria-pressed={listening}>
              {listening ? <MicOff size={35} aria-hidden="true" /> : <Mic size={37} aria-hidden="true" />}
            </button>
            <button type="button" className="speaker-button" onClick={() => {
              if (screen === "language") speakLanguageOffer();
              else if (lastSpoken) speakText(lastSpoken);
            }} aria-label={t.repeat}><Speaker size={27} aria-hidden="true" /></button>
            <div className="voice-instruction">
              <strong>{listening ? t.listening : t.micLabel}</strong>
              <span>{t.voiceStatus(speechInputAvailable, speechOutputAvailable)}</span>
            </div>
          </div>
          {notice && <div className="notice" role="alert" aria-live="assertive">{notice}</div>}
          <button type="button" className="staff-button" onClick={openHelp}>
            <HandHelping size={25} aria-hidden="true" /><span>{t.staff}</span>
          </button>
          <p className="staff-explainer"><CircleHelp size={17} aria-hidden="true" />{t.assistInfo}</p>
        </section>

        <footer className="footer-note">
          <Volume2 size={20} aria-hidden="true" />
          <span>{t.demoInfo}</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
