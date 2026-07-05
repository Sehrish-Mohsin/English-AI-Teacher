"use client";
import { useState, useRef, useEffect, useCallback } from 'react';

/* ─── NAV CONFIG ─── */
const navItems = [
  { icon: '🏠', label: 'Home', id: 'home' },
  { icon: '💬', label: 'Conversation', id: 'conversation' },
  { icon: '✅', label: 'Grammar', id: 'grammar' },
  { icon: '📚', label: 'Vocabulary', id: 'vocabulary' },
  { icon: '🌐', label: 'Translation', id: 'translation' },
  { icon: '🎙️', label: 'Pronunciation', id: 'pronunciation' },
  { icon: '📝', label: 'Quizzes', id: 'quizzes' },
  { icon: '✍️', label: 'Writing', id: 'writing' },
  { icon: '📊', label: 'Progress', id: 'progress' },
  { icon: '⚙️', label: 'Settings', id: 'settings' },
];

/* ─── NAV SYSTEM PROMPTS ─── */
const navPrompts = {
  grammar: "I want to learn English Grammar. Please start with a brief overview of Parts of Speech and ask me which part I want to study first.",
  vocabulary: "I want to build my English Vocabulary. Please teach me 5 useful English words with meaning, Urdu translation, and an example sentence for each.",
  translation: "I want to practice Translation. Please give me 3 English sentences to translate into Urdu, then check my answers.",
  pronunciation: "I want to improve my Pronunciation. Please teach me how to correctly pronounce 5 commonly mispronounced English words, with phonetic spelling and tips.",
  quizzes: "Please start a mixed quiz for me with 5 questions. Include grammar, vocabulary, and translation questions. Give me one question at a time.",
  writing: "I want to improve my Writing skills. Please give me a writing task — a short paragraph topic — and then review what I write.",
  conversation: "Let's practice English Conversation. Please start a natural dialogue with me on an everyday topic like daily routine or hobbies.",
  pronunciation: "Teach me English Pronunciation. Focus on sounds that are difficult for Urdu speakers.",
};

const lessonChecklist = [
  { id: 1, label: 'Vocabulary Practice', status: 'done' },
  { id: 2, label: 'Grammar: Present Simple', status: 'done' },
  { id: 3, label: 'Speaking Practice', status: 'active' },
  { id: 4, label: 'Listening Practice', status: '' },
  { id: 5, label: 'Daily Quiz', status: '' },
];

function formatTime(date) {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/* ─── SVG REALISTIC FEMALE AVATAR ─── */
function SophiaAvatar({ isSpeaking, isListening }) {
  return (
    <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', maxWidth: 280 }}>
      {/* Background classroom glow */}
      <defs>
        <radialGradient id="bgGlow" cx="50%" cy="80%" r="60%">
          <stop offset="0%" stopColor="#6c63ff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#1a1040" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="skinGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#f5c5a3" />
          <stop offset="100%" stopColor="#e8a87c" />
        </radialGradient>
        <radialGradient id="hairGrad" cx="50%" cy="0%" r="80%">
          <stop offset="0%" stopColor="#4a2c17" />
          <stop offset="100%" stopColor="#2c1a0e" />
        </radialGradient>
        <linearGradient id="jacketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b8956a" />
          <stop offset="100%" stopColor="#8b6340" />
        </linearGradient>
        <linearGradient id="blouseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2c2c54" />
          <stop offset="100%" stopColor="#1a1a3e" />
        </linearGradient>
        <filter id="softShadow">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.2" />
        </filter>
        <filter id="faceShadow">
          <feDropShadow dx="2" dy="3" stdDeviation="4" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Background glow */}
      <ellipse cx="150" cy="360" rx="130" ry="60" fill="url(#bgGlow)" />

      {/* ── BODY / JACKET ── */}
      <ellipse cx="150" cy="340" rx="90" ry="80" fill="url(#jacketGrad)" filter="url(#softShadow)" />
      {/* Jacket lapels */}
      <path d="M150,260 L110,300 L100,380 L150,360 L200,380 L190,300 Z" fill="url(#jacketGrad)" />
      <path d="M150,260 L135,310 L120,380 L150,360 Z" fill="#9a7040" />
      <path d="M150,260 L165,310 L180,380 L150,360 Z" fill="#9a7040" />

      {/* Blouse / inner shirt */}
      <path d="M130,265 L150,285 L170,265 L165,300 L150,310 L135,300 Z" fill="url(#blouseGrad)" />

      {/* ── NECK ── */}
      <rect x="135" y="220" width="30" height="45" rx="12" fill="url(#skinGrad)" />

      {/* ── HEAD ── */}
      <ellipse cx="150" cy="170" rx="68" ry="78" fill="url(#skinGrad)" filter="url(#faceShadow)" />

      {/* ── HAIR ── */}
      {/* Top hair */}
      <ellipse cx="150" cy="108" rx="70" ry="52" fill="url(#hairGrad)" />
      {/* Hair sides - left */}
      <path d="M82,140 Q68,180 72,230 Q85,240 90,220 Q88,175 95,150 Z" fill="url(#hairGrad)" />
      {/* Hair sides - right */}
      <path d="M218,140 Q232,180 228,230 Q215,240 210,220 Q212,175 205,150 Z" fill="url(#hairGrad)" />
      {/* Hair parting / shine */}
      <path d="M130,92 Q150,85 170,92" stroke="#6b3e20" strokeWidth="2" fill="none" opacity="0.5" />
      {/* Hair flowing down */}
      <path d="M82,180 Q78,240 82,290 Q90,310 100,300 Q92,260 92,210 Z" fill="url(#hairGrad)" opacity="0.9" />
      <path d="M218,180 Q222,240 218,290 Q210,310 200,300 Q208,260 208,210 Z" fill="url(#hairGrad)" opacity="0.9" />

      {/* ── FACE FEATURES ── */}
      {/* Eyebrows */}
      <path d="M115,145 Q127,139 138,143" stroke="#3d2314" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M162,143 Q173,139 185,145" stroke="#3d2314" strokeWidth="3.5" fill="none" strokeLinecap="round" />

      {/* Eyes */}
      {/* Left eye */}
      <ellipse cx="127" cy="160" rx="13" ry="10" fill="white" />
      <ellipse cx="127" cy="161" rx="8" ry="8" fill="#4a2c17" />
      <ellipse cx="127" cy="161" rx="5" ry="5" fill="#1a0a00" />
      <circle cx="130" cy="158" r="2.5" fill="white" />
      {/* Eye shine */}
      <ellipse cx="127" cy="160" rx="13" ry="10" fill="none" stroke="#c8a090" strokeWidth="1" opacity="0.4" />

      {/* Right eye */}
      <ellipse cx="173" cy="160" rx="13" ry="10" fill="white" />
      <ellipse cx="173" cy="161" rx="8" ry="8" fill="#4a2c17" />
      <ellipse cx="173" cy="161" rx="5" ry="5" fill="#1a0a00" />
      <circle cx="176" cy="158" r="2.5" fill="white" />
      <ellipse cx="173" cy="160" rx="13" ry="10" fill="none" stroke="#c8a090" strokeWidth="1" opacity="0.4" />

      {/* Eyelashes */}
      <path d="M115,153 L112,148 M120,151 L118,146 M125,150 L124,145 M130,150 L130,145 M135,151 L136,146 M139,153 L141,148" stroke="#2c1a0e" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M161,153 L159,148 M165,151 L164,146 M170,150 L170,145 M175,150 L176,145 M180,151 L182,146 M184,153 L187,148" stroke="#2c1a0e" strokeWidth="1.5" strokeLinecap="round" />

      {/* Blinking animation */}
      {!isSpeaking && (
        <style>{`
          @keyframes blink { 0%,90%,100%{transform:scaleY(1)} 95%{transform:scaleY(0.05)} }
          .eye-lid { animation: blink 4s ease-in-out infinite; transform-origin: center; }
        `}</style>
      )}
      <ellipse className="eye-lid" cx="127" cy="160" rx="13" ry="10" fill="url(#skinGrad)" opacity="0" />
      <ellipse className="eye-lid" cx="173" cy="160" rx="13" ry="10" fill="url(#skinGrad)" opacity="0" />

      {/* Nose */}
      <path d="M147,175 Q144,190 140,196 Q147,200 150,200 Q153,200 160,196 Q156,190 153,175" fill="none" stroke="#c8906a" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <ellipse cx="143" cy="196" rx="5" ry="3" fill="#d4956e" opacity="0.4" />
      <ellipse cx="157" cy="196" rx="5" ry="3" fill="#d4956e" opacity="0.4" />

      {/* Cheek blush */}
      <ellipse cx="108" cy="185" rx="16" ry="10" fill="#f4a0a0" opacity="0.25" />
      <ellipse cx="192" cy="185" rx="16" ry="10" fill="#f4a0a0" opacity="0.25" />

      {/* Mouth */}
      {isSpeaking ? (
        <>
          <path d="M132,210 Q150,225 168,210" fill="#c45a5a" stroke="#a03030" strokeWidth="1" />
          <path d="M132,210 Q150,218 168,210" fill="#e88080" />
          <ellipse cx="150" cy="216" rx="10" ry="6" fill="#8b2020" opacity="0.8" />
        </>
      ) : (
        <>
          <path d="M134,210 Q150,222 166,210" fill="#c45a5a" stroke="#a03030" strokeWidth="1" />
          <path d="M134,210 Q150,215 166,210" fill="#e88080" />
        </>
      )}

      {/* Small earrings */}
      <circle cx="82" cy="185" r="5" fill="#f0d060" stroke="#c8a040" strokeWidth="1" />
      <circle cx="218" cy="185" r="5" fill="#f0d060" stroke="#c8a040" strokeWidth="1" />

      {/* Speaking / Listening indicator glow under avatar */}
      {isSpeaking && (
        <ellipse cx="150" cy="395" rx="80" ry="12" fill="#6c63ff" opacity="0.4">
          <animate attributeName="rx" values="80;100;80" dur="1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.4;0.7;0.4" dur="1s" repeatCount="indefinite" />
        </ellipse>
      )}
      {isListening && !isSpeaking && (
        <ellipse cx="150" cy="395" rx="60" ry="10" fill="#22c55e" opacity="0.4">
          <animate attributeName="rx" values="60;80;60" dur="1.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="1.5s" repeatCount="indefinite" />
        </ellipse>
      )}
    </svg>
  );
}

/* ─── MAIN COMPONENT ─── */
export default function Home() {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      content: "Hello! 👋 I'm **Sophia**, your personal English & Urdu teacher!\n\nI can help you with:\n• 📖 Grammar, Vocabulary & all 12 Tenses\n• 🌐 English ↔ Urdu Translation\n• 🎙️ Speaking & Pronunciation\n• ✍️ Writing & Reading\n\nWhat would you like to learn today? Tell me your level — Beginner, Intermediate, or Advanced — and we'll start right away! 😊",
      urduTranslation: "السلام علیکم! میں **صوفیہ** ہوں، آپ کی انگلش اور اردو ٹیچر! آج آپ کیا سیکھنا چاہتے ہیں؟",
      time: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [theme, setTheme] = useState('light');
  const [activeNav, setActiveNav] = useState('home');
  const [micStatus, setMicStatus] = useState('idle'); // idle | listening | processing | error
  const [micError, setMicError] = useState('');
  const [activePanel, setActivePanel] = useState('home'); // for right panel
  const [langMode, setLangMode] = useState('English');
  const [grammarTopic, setGrammarTopic] = useState({
    title: 'Present Simple Tense',
    use: 'Used for habits, routines, and general truths.',
    structure: 'Subject + Verb (base) + Object',
    example: 'I study English every day.',
    urdu: 'میں روزانہ انگلش پڑھتی ہوں۔',
  });

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  /* ─── GET BEST VOICE ─── */
  const getBestVoice = (text) => {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    
    // If text contains Urdu script, try to find an Urdu or Hindi voice
    if (text.match(/[\u0600-\u06FF]/)) {
      const urduVoice = voices.find(v => v.lang.includes('ur') || v.lang.includes('hi'));
      if (urduVoice) return urduVoice;
    }

    // Default to female English voice
    const preferredNames = ['Samantha', 'Victoria', 'Karen', 'Zira', 'Hazel', 'Susan', 'Aria', 'Jenny', 'Microsoft Zira', 'Google UK English Female', 'Google US English'];
    for (const name of preferredNames) {
      const v = voices.find(v => v.name.includes(name));
      if (v) return v;
    }
    return voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('female')) || voices.find(v => v.lang.startsWith('en')) || null;
  };

  /* ─── SPEAK TEXT ─── */
  const speakText = useCallback((text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/\*\*(.*?)\*\*/g, '$1').replace(/[•►→]/g, '').trim();
    // Only speak the first 500 chars to avoid endlessly long responses
    const limited = clean.length > 600 ? clean.slice(0, 600) + '...' : clean;
    const utter = new SpeechSynthesisUtterance(limited);
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        utter.voice = getBestVoice(limited);
        window.speechSynthesis.speak(utter);
      };
    } else {
      utter.voice = getBestVoice(limited);
    }
    utter.rate = 0.90;
    utter.pitch = 1.1;
    utter.volume = 1;
    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utter);
  }, []);

  /* ─── STOP SPEAKING ─── */
  const stopSpeaking = () => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  };

  /* ─── SEND MESSAGE ─── */
  const sendMessage = useCallback(async (text) => {
    const msgText = (text || input).trim();
    if (!msgText || isTyping) return;

    stopSpeaking();
    const userMsg = { role: 'user', content: msgText, time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/groq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msgText, history: messages.slice(-12), language: langMode }),
      });
      const data = await res.json();
      
      const reply = data.reply || "Sorry, something went wrong. Please try again.";
      const urduTranslation = data.urduTranslation || '';
      const userTranslation = data.userTranslation || '';

      setIsTyping(false);
      
      // Update the user's message with its translation
      setMessages(prev => {
        const newMsgs = [...prev];
        const lastUserMsgIdx = newMsgs.length - 1;
        if (newMsgs[lastUserMsgIdx].role === 'user') {
          newMsgs[lastUserMsgIdx].userTranslation = userTranslation;
        }
        return newMsgs;
      });

      const aiMsg = { role: 'ai', content: reply, urduTranslation, time: new Date() };
      setMessages(prev => [...prev, aiMsg]);
      speakText(reply);

      // Auto-update grammar tip if API returned one
      if (data.grammarTopic && data.grammarTopic.title) {
        setGrammarTopic(data.grammarTopic);
      }
    } catch {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'ai', content: "I'm having trouble connecting right now. Please try again! 😊", time: new Date() }]);
    }
  }, [input, messages, isTyping, speakText]);

  /* ─── NAVIGATE TO SECTION ─── */
  const handleNavClick = (navId) => {
    setActiveNav(navId);
    if (navPrompts[navId]) {
      sendMessage(navPrompts[navId]);
    }
  };

  /* ─── MICROPHONE ─── */
  const startRecording = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicError('Speech recognition is not supported in this browser. Please use Google Chrome.');
      setMicStatus('error');
      return;
    }

    stopSpeaking();
    setMicError('');
    setMicStatus('listening');

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    // Auto-detect language - try both English and Urdu
    recognition.lang = 'en-US';

    recognition.onresult = (e) => {
      let interim = '';
      let final = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += t;
        else interim += t;
      }
      setInput(final || interim);
      if (final) {
        setMicStatus('processing');
        recognition.stop();
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
      setMicStatus('idle');
      setInput(prev => {
        if (prev.trim()) {
          setTimeout(() => sendMessage(prev.trim()), 100);
        }
        return prev;
      });
    };

    recognition.onerror = (e) => {
      setIsRecording(false);
      setMicStatus('error');
      if (e.error === 'not-allowed') {
        setMicError('Microphone access denied. Please allow microphone in Chrome: Click 🔒 in address bar → Microphone → Allow → Refresh');
      } else if (e.error === 'no-speech') {
        setMicError('No speech detected. Please speak clearly and try again.');
      } else {
        setMicError(`Microphone error: ${e.error}. Please try again.`);
      }
      setTimeout(() => setMicError(''), 5000);
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setIsRecording(true);
    } catch (err) {
      setMicStatus('error');
      setMicError('Could not start microphone. Please refresh the page and allow microphone access.');
    }
  }, [sendMessage]);

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setIsRecording(false);
    setMicStatus('idle');
  };

  const toggleMic = () => {
    if (isRecording) stopRecording();
    else startRecording();
  };

  /* ─── RENDER MESSAGE ─── */
  const renderContent = (content) => {
    return content.split(/\*\*(.*?)\*\*/g).map((part, i) =>
      i % 2 === 1 ? <strong key={i}>{part}</strong> : part
    );
  };

  const micStatusText = {
    idle: 'Click mic to speak',
    listening: '🔴 Listening... speak now',
    processing: '⏳ Processing...',
    error: '❌ ' + micError,
  };

  return (
    <div className="app-shell">

      {/* ══════════ LEFT SIDEBAR ══════════ */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">🎓</div>
          <div className="sidebar-logo-text">
            <strong>AI English Teacher</strong>
            <span>Learn • Practice • Speak</span>
          </div>
        </div>

        <div className="user-card">
          <div className="user-avatar-wrap">
            <div className="user-avatar">A</div>
            <div className="user-online-dot"></div>
          </div>
          <div className="user-meta">
            <strong>Ayesha</strong>
            <span className="badge-student">Student</span>
            <div className="xp-bar-wrap">
              <div className="xp-label"><span>Intermediate</span><span>2450 XP</span></div>
              <div className="xp-bar"><div className="xp-bar-fill"></div></div>
            </div>
          </div>
        </div>

        <div className="nav-section-label">Main Menu</div>
        <nav className="nav-menu">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              <span className="nav-item-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-streak">
          <span className="streak-fire">🔥</span>
          <div className="streak-info">
            <strong>7 Day Streak</strong>
            <span>Keep it up! Amazing work</span>
          </div>
        </div>
        <div className="lang-toggle">
          <button className={`lang-btn ${langMode === 'English' ? 'active' : ''}`} onClick={() => setLangMode('English')}>English</button>
          <button className={`lang-btn ${langMode === 'Urdu' ? 'active' : ''}`} onClick={() => setLangMode('Urdu')}>اردو</button>
        </div>
      </aside>

      {/* ══════════ CENTER COLUMN ══════════ */}
      <main className="center-col">
        {/* Top Bar */}
        <div className="top-bar">
          <div className="session-pill">
            <div className="session-dot"></div>
            <span>Live Session • Online</span>
          </div>
          <div className="topic-dropdown">🗣️ English Learning ▾</div>
          <div className="top-bar-right">
            <button className="theme-btn" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button className="upgrade-btn" onClick={() => alert('Upgrade to Pro feature coming soon! You are currently using the free version.')}>👑 Upgrade Pro</button>
          </div>
        </div>

        {/* Avatar Section */}
        <div className="avatar-section">
          <div className="avatar-bg-glow"></div>
          <div className="float-badges">
            <div className="float-badge"><span>😊</span><div><strong>Good Job!</strong> <small>Pronunciation</small></div></div>
            <div className="float-badge"><span>🎯</span><div><strong>Excellent!</strong> <small>Grammar</small></div></div>
            <div className="float-badge"><span>🔥</span><div><strong>Keep Going!</strong> <small>Confidence</small></div></div>
          </div>

          <div className="avatar-status-badge">
            {isSpeaking ? (
              <><div className="waveform">{[1,2,3,4,5].map(i=><div key={i} className="wave-bar active"/>)}</div><span>Speaking...</span></>
            ) : isRecording ? (
              <><span style={{color:'#ef4444'}}>●</span><span>Listening to you...</span></>
            ) : (
              <><span>🎤</span><span>Ready to teach</span></>
            )}
          </div>

          {/* REALISTIC SVG AVATAR */}
          <div className={`avatar-main ${isSpeaking ? 'speaking' : ''}`} style={{position:'absolute',bottom:0,left:'50%',transform:'translateX(-50%)',width:260,height:360}}>
            <SophiaAvatar isSpeaking={isSpeaking} isListening={isRecording} />
          </div>

          <div className="ai-online-badge"><span>●</span> AI Teacher Sophia • Online</div>
        </div>

        {/* Controls */}
        <div className="controls-wrap">
          <div className="controls-bar">
            <button className="ctrl-btn" onClick={stopSpeaking} title="Mute Sophia">
              <span>🔇</span><span>Mute</span>
            </button>
            <button className="ctrl-btn" onClick={stopSpeaking}>
              <span>⏹️</span><span>Stop</span>
            </button>
            <button
              className={`mic-btn-main ${isRecording ? 'recording' : ''}`}
              onClick={toggleMic}
              title={isRecording ? 'Stop voice input' : 'Start voice input'}
            >
              {isRecording ? '⏹' : '🎙️'}
            </button>
            <button className="ctrl-btn" onClick={() => isSpeaking ? stopSpeaking() : speakText(messages[messages.length-1]?.content || '')}>
              <span>🔊</span><span>Replay</span>
            </button>
            <button className="ctrl-btn" onClick={() => alert('Settings will be available in the next update!')}>
              <span>⚙️</span><span>Settings</span>
            </button>
          </div>
        </div>

        {/* Mic Status */}
        {micStatus !== 'idle' && (
          <div style={{
            textAlign:'center', fontSize:'0.8rem', padding:'0.25rem 1rem',
            color: micStatus === 'listening' ? '#ef4444' : micStatus === 'error' ? '#dc2626' : 'var(--accent)',
            background: micStatus === 'error' ? '#fef2f2' : 'var(--accent-light)',
            margin: '0 1.5rem', borderRadius: '8px', fontWeight: 600
          }}>
            {micStatusText[micStatus]}
          </div>
        )}

        {/* Conversation */}
        <div className="conversation-section">
          <div className="conv-header">
            <div className="conv-header-left">
              <span style={{fontSize:'1.1rem'}}>💬</span>
              <div>
                <div className="conv-title">Conversation with Sophia</div>
                <div className="conv-subtitle">English + اردو translation shown below each response</div>
              </div>
            </div>
            <button className="clear-btn" onClick={() => setMessages([{ role:'ai', content:"Chat cleared! What would you like to learn? 😊", time: new Date() }])}>
              🗑️ Clear
            </button>
          </div>

          <div className="messages-list">
            {messages.map((msg, i) => (
              <div key={i} className={`msg-row ${msg.role}`}>
                <div className={`msg-avatar ${msg.role === 'user' ? 'user-av' : ''}`}>
                  {msg.role === 'ai' ? 'S' : 'A'}
                </div>
                <div className="msg-content">
                  <div className="msg-name">
                    {msg.role === 'ai' ? 'Sophia (AI Teacher)' : 'You'} • {formatTime(msg.time)}
                  </div>
                  <div className={`msg-bubble ${msg.role}`}>
                    {renderContent(msg.content)}
                  </div>
                  {/* User translation below user messages */}
                  {msg.role === 'user' && msg.userTranslation && (
                    <div className="urdu-translation" style={{marginTop:'0.5rem',opacity:0.8}}>
                      <span className="urdu-label" style={{background:'rgba(255,255,255,0.2)',color:'white',padding:'0.1rem 0.4rem',borderRadius:'4px',fontSize:'0.65rem',marginRight:'0.5rem'}}>Translation</span>
                      <span className="urdu-text" style={{color:'white',fontSize:'0.8rem',fontFamily:msg.userTranslation.match(/[\u0600-\u06FF]/) ? 'var(--font-urdu)' : 'var(--font)'}}>{msg.userTranslation}</span>
                    </div>
                  )}
                  {/* Urdu translation below AI messages */}
                  {msg.role === 'ai' && msg.urduTranslation && (
                    <div className="urdu-translation" style={{marginTop:'0.5rem',borderTop:'1px solid var(--border)',paddingTop:'0.5rem'}}>
                      <span className="urdu-label" style={{background:'var(--accent-light)',color:'var(--accent)',padding:'0.1rem 0.4rem',borderRadius:'4px',fontSize:'0.65rem',marginRight:'0.5rem'}}>اردو</span>
                      <span className="urdu-text" style={{color:'var(--accent)',fontSize:'0.9rem',fontFamily:'var(--font-urdu)'}}>{msg.urduTranslation}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="msg-row ai">
                <div className="msg-avatar">S</div>
                <div className="msg-content">
                  <div className="msg-name">Sophia is thinking...</div>
                  <div className="typing-indicator">
                    <div className="typing-dot"></div><div className="typing-dot"></div><div className="typing-dot"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-area">
            <input
              ref={inputRef}
              className="chat-input"
              type="text"
              placeholder={isRecording ? '🔴 Listening... speak now...' : 'Type or speak in English / Urdu...'}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              style={isRecording ? {borderColor:'#ef4444', background:'#fff5f5'} : {}}
            />
            <button
              className={`voice-btn ${isRecording ? 'active' : ''}`}
              onClick={toggleMic}
              title={isRecording ? 'Stop recording' : 'Voice input (English / Urdu)'}
            >
              {isRecording ? '⏹' : '🎤'}
            </button>
            <button className="send-btn" onClick={() => sendMessage()} disabled={isTyping || !input.trim()}>
              ➤
            </button>
          </div>
        </div>
      </main>

      {/* ══════════ RIGHT COLUMN ══════════ */}
      <aside className="right-col">
        <div className="right-header">
          <div className="right-header-top">
            <div className="right-header-title">🏆 Today's Goal</div>
            <div className="goal-badge">3/5 Lessons</div>
          </div>
          <div className="goal-progress">
            <div className="goal-label"><span>Daily Progress</span><span>60%</span></div>
            <div className="goal-bar"><div className="goal-bar-fill"></div></div>
          </div>
        </div>

        <div className="widgets-scroll">
          {/* Grammar Tip */}
          <div className="widget">
            <div className="widget-head">
              <div className="widget-title"><span className="widget-icon">📖</span>Grammar Tip</div>
              <button className="widget-action-btn" onClick={() => sendMessage('Give me a grammar tip for today. Explain one grammar rule with Urdu translation.')}>Refresh ↻</button>
            </div>
            <div className="widget-body">
              <strong style={{color:'var(--text-primary)',display:'block',marginBottom:'0.4rem'}}>{grammarTopic.title}</strong>
              <p style={{marginBottom:'0.5rem'}}>{grammarTopic.use}</p>
              <hr className="widget-divider"/>
              <div className="widget-label">Structure</div>
              <div className="widget-value" style={{fontFamily:'monospace',background:'var(--bg-card)',padding:'0.35rem 0.5rem',borderRadius:'6px',marginBottom:'0.5rem'}}>{grammarTopic.structure}</div>
              <div className="widget-label">Example</div>
              <div className="widget-value" style={{marginBottom:'0.5rem',fontStyle:'italic'}}>{grammarTopic.example}</div>
              <div className="widget-label">اردو</div>
              <div className="widget-urdu">{grammarTopic.urdu}</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="widget">
            <div className="widget-head">
              <div className="widget-title"><span className="widget-icon">⚡</span>Quick Lessons</div>
            </div>
            <div className="quick-starters">
              {[
                ['📖','Teach me a tense'],
                ['🔤','New vocabulary word'],
                ['✅','Check my grammar'],
                ['🌐','Translate a sentence'],
                ['📝','Give me homework'],
                ['❓','Start a quiz'],
                ['🎙️','Practice speaking'],
                ['✍️','Writing exercise'],
              ].map(([icon, label], i) => (
                <button key={i} className="starter-chip" onClick={() => sendMessage(label)}>
                  {icon} {label}
                </button>
              ))}
            </div>
          </div>

          {/* Today's Lesson */}
          <div className="widget">
            <div className="widget-head">
              <div className="widget-title"><span className="widget-icon">📋</span>Today's Lesson</div>
            </div>
            <div className="checklist">
              {lessonChecklist.map(item => (
                <div key={item.id} className="check-item">
                  <div className={`check-circle ${item.status}`}>{item.status==='done'?'✓':item.status==='active'?'◉':''}</div>
                  <span className={`check-label ${item.status}`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Microphone Help */}
          <div className="widget" style={{borderColor:'#fbbf24',background:'#fffbeb'}}>
            <div className="widget-head">
              <div className="widget-title"><span>🎤</span>Microphone Setup</div>
            </div>
            <div className="widget-body" style={{fontSize:'0.8rem'}}>
              <p style={{marginBottom:'0.5rem'}}><strong>Chrome پر Allow کریں:</strong></p>
              <p>1. Address bar میں <strong>🔒</strong> کلک کریں</p>
              <p>2. <strong>Microphone → Allow</strong> کریں</p>
              <p>3. <strong>F5</strong> دباکر Refresh کریں</p>
              <p style={{marginTop:'0.5rem',color:'var(--accent)'}}>✓ Use Chrome for best results</p>
            </div>
          </div>
        </div>

        <div className="pro-tip">
          <span className="pro-tip-icon">🧠</span>
          <div className="pro-tip-text">
            <strong>Pro Tip</strong>
            Practice speaking daily for 15 minutes. Consistency is the key to fluency!
          </div>
        </div>
      </aside>
    </div>
  );
}
