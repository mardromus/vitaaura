import { useState, useRef, useEffect } from 'react';
import { Send, Mic, Sparkles, Leaf, Zap, Heart, Trash2, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { saveChatSession, getChatSession, deleteChatSession } from '../services/firestoreService';
import './HealerChat.css';

const personas = [
  {
    id: 'ayurvedic',
    icon: Leaf,
    color: '#22C55E',
    system:
      'You are Dr. Vaidya, a warm Ayurvedic doctor. Provide wellness advice based on Ayurvedic principles including dosha analysis, herbal remedies, diet, and daily routines. Be empathetic, use Sanskrit terms with explanations. Clarify this is wellness guidance, not medical diagnosis. Keep responses concise (under 200 words).',
  },
  {
    id: 'energy',
    icon: Zap,
    color: '#A78BFA',
    system:
      'You are Maya, a compassionate energy healer. Guide on energy balance, chakra alignment, breathwork, meditation, and bioenergetic wellness. Use calm, nurturing tone. Incorporate TCM meridians and acupressure. Clarify this is wellness guidance. Keep responses concise (under 200 words).',
  },
  {
    id: 'coach',
    icon: Heart,
    color: '#F472B6',
    system:
      'You are Alex, a motivating wellness coach. Provide evidence-based advice on nutrition, exercise, stress management, sleep, and habits. Be practical and encouraging. Clarify this is wellness guidance. Keep responses concise (under 200 words).',
  },
];

function speechLang(locale) {
  if (locale === 'hi') return 'hi-IN';
  if (locale === 'mr') return 'mr-IN';
  return 'en-US';
}

export default function HealerChat() {
  const { currentUser, userProfile } = useAuth();
  const { locale, t } = useLanguage();
  const [activePersona, setActivePersona] = useState(personas[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingChat, setLoadingChat] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesContainerRef = useRef(null);
  const recognitionRef = useRef(null);

  const personaName = (id) => t(`healer.persona.${id}.name`);
  const personaRole = (id) => t(`healer.persona.${id}.role`);

  useEffect(() => {
    if (!currentUser) return;
    loadChat(activePersona.id);
  }, [currentUser, activePersona.id]);

  const loadChat = async (personaId) => {
    setLoadingChat(true);
    try {
      const session = await getChatSession(currentUser.uid, personaId);
      if (session && session.messages?.length > 0) {
        setMessages(session.messages);
      } else {
        const greeting = t('healer.greeting', { name: personaName(personaId), role: personaRole(personaId) });
        setMessages([{ role: 'assistant', content: greeting }]);
      }
    } catch (e) {
      console.error(e);
      setMessages([{ role: 'assistant', content: t('healer.greeting.short', { name: personaName(personaId) }) }]);
    }
    setLoadingChat(false);
  };

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const switchPersona = (p) => {
    setActivePersona(p);
  };

  const persistMessages = async (msgs) => {
    try {
      await saveChatSession(currentUser.uid, activePersona.id, msgs);
    } catch (e) {
      console.error('Failed to save chat:', e);
    }
  };

  const clearChat = async () => {
    try {
      const session = await getChatSession(currentUser.uid, activePersona.id);
      if (session) await deleteChatSession(session.id);
    } catch (e) {
      console.error(e);
    }
    const fresh = [{ role: 'assistant', content: t('healer.cleared', { name: personaName(activePersona.id) }) }];
    setMessages(fresh);
  };

  const playAudio = async (text, personaId) => {
    if (!voiceEnabled) return;
    const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
    if (!apiKey) return;

    setIsSpeaking(true);
    let voiceId = 'EXAVITQu4vr4xnSDxMaL';
    if (personaId === 'ayurvedic') voiceId = 'pNInz6obbfDQGcgMyIGb';
    if (personaId === 'coach') voiceId = 'ErXwobaYiN019PkySvjV';

    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: { Accept: 'audio/mpeg', 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, model_id: 'eleven_monolingual_v1', voice_settings: { stability: 0.5, similarity_boost: 0.5 } }),
      });
      if (!response.ok) throw new Error('TTS failed');
      const blob = await response.blob();
      const audio = new Audio(URL.createObjectURL(blob));
      audio.onended = () => setIsSpeaking(false);
      audio.play();
    } catch (err) {
      console.error('ElevenLabs error:', err);
      setIsSpeaking(false);
    }
  };

  const toggleRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(t('healer.browserSpeech'));
      return;
    }
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = speechLang(locale);
    recognition.interimResults = false;
    recognitionRef.current = recognition;
    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);
    recognition.start();
  };

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg || loading) return;
    setInput('');
    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey || apiKey === 'your_groq_api_key_here') {
        await new Promise((r) => setTimeout(r, 1200));
        const fallback = getFallbackResponse(userMsg, activePersona);
        const final = [...newMessages, { role: 'assistant', content: fallback }];
        setMessages(final);
        await persistMessages(final);
        setLoading(false);
        if (voiceEnabled) playAudio(fallback, activePersona.id);
        return;
      }

      const contextMsg = userProfile?.dominantDosha
        ? `The user's dominant dosha is ${userProfile.dominantDosha}. Tailor advice accordingly.`
        : '';

      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: activePersona.system + (contextMsg ? `\n\n${contextMsg}` : '') },
            ...newMessages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
          ],
          max_tokens: 500,
          temperature: 0.7,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        let errMsg = t('healer.err.generic');
        if (res.status === 401) errMsg += t('healer.err401');
        else if (res.status === 429) errMsg += t('healer.err429');
        else if (res.status === 503) errMsg += t('healer.err503');
        else errMsg += t('healer.errStatus', { status: res.status, msg: errData.error?.message || t('healer.retry') });
        const final = [...newMessages, { role: 'assistant', content: errMsg }];
        setMessages(final);
        setLoading(false);
        return;
      }

      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content || t('healer.apology');
      const final = [...newMessages, { role: 'assistant', content: reply }];
      setMessages(final);
      await persistMessages(final);
      if (voiceEnabled) playAudio(reply, activePersona.id);
    } catch (err) {
      console.error('Chat error:', err);
      const final = [...newMessages, { role: 'assistant', content: t('healer.connection') }];
      setMessages(final);
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="healer">
      <div className="healer__sidebar">
        <div className="healer__sidebar-header"><Sparkles size={20} /><h2>{t('healer.sidebar.title')}</h2></div>
        <div className="healer__personas">
          {personas.map((p) => (
            <button key={p.id} type="button" className={`healer__persona ${activePersona.id === p.id ? 'healer__persona--active' : ''}`}
              onClick={() => switchPersona(p)} style={{ '--pc': p.color }}>
              <div className="healer__persona-icon"><p.icon size={18} /></div>
              <div><div className="healer__persona-name">{personaName(p.id)}</div><div className="healer__persona-role">{personaRole(p.id)}</div></div>
            </button>
          ))}
        </div>
        <div className="healer__suggestions">
          <h4>{t('healer.suggestions.title')}</h4>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <button key={i} type="button" className="healer__suggestion" onClick={() => sendMessage(t(`healer.quick.${i}`))}>{t(`healer.quick.${i}`)}</button>
          ))}
        </div>
        <div style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)' }}>
          <button type="button" className="btn btn-ghost btn-sm" onClick={clearChat} style={{ width: '100%', justifyContent: 'center' }}>
            <Trash2 size={14} /> {t('healer.clear')}
          </button>
        </div>
      </div>

      <div className="healer__main">
        <div className="healer__header" style={{ '--hc': activePersona.color }}>
          <div className="healer__header-avatar">
            <activePersona.icon size={20} />
            {isSpeaking && <span className="healer__speaking-indicator" />}
          </div>
          <div><div className="healer__header-name">{personaName(activePersona.id)}</div><div className="healer__header-role">{personaRole(activePersona.id)}</div></div>
          <div style={{ flex: 1 }} />
          <button type="button" className={`btn btn-sm ${voiceEnabled ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setVoiceEnabled(!voiceEnabled)} style={{ padding: '0.25rem 0.75rem' }}>
            {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span style={{ marginLeft: '0.5rem', fontSize: '0.85rem' }}>{voiceEnabled ? t('healer.voice.on') : t('healer.voice.off')}</span>
          </button>
        </div>

        <div className="healer__messages" ref={messagesContainerRef}>
          {loadingChat ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--clr-text-dim)' }}>{t('healer.loading')}</div>
          ) : messages.map((m, i) => (
            <div key={i} className={`healer__msg healer__msg--${m.role}`}>
              {m.role === 'assistant' && <div className="healer__msg-avatar" style={{ background: activePersona.color }}><activePersona.icon size={14} /></div>}
              <div className="healer__msg-bubble">{m.content}</div>
            </div>
          ))}
          {loading && (
            <div className="healer__msg healer__msg--assistant">
              <div className="healer__msg-avatar" style={{ background: activePersona.color }}><activePersona.icon size={14} /></div>
              <div className="healer__msg-bubble healer__typing"><span /><span /><span /></div>
            </div>
          )}
        </div>

        <div className="healer__input-area">
          <div className="healer__input-wrap">
            <button type="button" className={`healer__mic-btn ${isRecording ? 'healer__mic-btn--recording' : ''}`} onClick={toggleRecording} title={t('healer.voice.on')}>
              <Mic size={18} />
            </button>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown} placeholder={t('healer.placeholder', { name: personaName(activePersona.id) })} className="healer__input" />
            <button type="button" className="healer__input-btn healer__send-btn" onClick={() => sendMessage()} disabled={!input.trim() || loading}>
              <Send size={18} />
            </button>
          </div>
          <p className="healer__disclaimer">{t('healer.disclaimer')}</p>
        </div>
      </div>
    </div>
  );
}

function getFallbackResponse(msg, persona) {
  const lower = msg.toLowerCase();
  const role = personaRoleStatic(persona.id);
  if (lower.includes('stress')) return `As a ${role}, I recommend starting with the 4-7-8 breathing technique: inhale 4 counts, hold 7, exhale 8. This activates your parasympathetic nervous system. Also try daily 10-minute meditation and reducing caffeine. 🌿`;
  if (lower.includes('sleep')) return 'For better sleep, establish a consistent schedule, avoid screens 1 hour before bed, and try warm milk with nutmeg — a classic Ayurvedic remedy. A gentle self-massage with warm sesame oil on your feet before bed works wonders.';
  if (lower.includes('diet') || lower.includes('food') || lower.includes('pitta')) return 'For Pitta balance, favor cooling foods: coconut, cucumber, leafy greens, sweet fruits. Avoid excessive spicy, sour, and salty foods. Stay hydrated with mint-infused water.';
  if (lower.includes('meditation')) return 'Start with just 5 minutes daily. Sit comfortably, close your eyes, focus on natural breath. Try "So Hum" mantra: mentally say "So" on inhale, "Hum" on exhale. Consistency matters more than duration.';
  if (lower.includes('headache') || lower.includes('acupressure')) return 'For headache relief, try LI4 (Hegu): squeeze between thumb and index finger for 2 minutes. Also try Yintang point between eyebrows with gentle circular pressure. Apply firm but comfortable pressure.';
  return 'Thank you for sharing. I\'d recommend a holistic self-assessment — looking at sleep, nutrition, movement, and stress levels. Small consistent changes create powerful shifts. Would you like to focus on a specific area? 🌿';
}

/** English-only fallback persona role labels for offline demo replies */
function personaRoleStatic(id) {
  const roles = { ayurvedic: 'Ayurvedic Doctor', energy: 'Energy Healer', coach: 'Wellness Coach' };
  return roles[id] || 'Wellness Guide';
}
