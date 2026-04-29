import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Check, Calendar, Download, Loader2 } from 'lucide-react';
import { quizQuestions, categories, doshaDescriptions } from '../data/quizQuestions';
import { doshaDescriptionsLocalized } from '../data/doshaDescriptionsLocale';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { saveAssessment } from '../services/firestoreService';
import { localizeQuizQuestion, localizeCategory, doshaRadarLabels } from '../i18n/quiz/localizeQuiz';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip } from 'chart.js';
import './Assessment.css';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

export default function Assessment() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [sliderVals, setSliderVals] = useState({});
  const [completed, setCompleted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState(null);
  const { currentUser, fetchUserProfile } = useAuth();
  const { locale, t } = useLanguage();

  const rawQ = quizQuestions[currentQ];
  const lq = useMemo(() => (rawQ ? localizeQuizQuestion(locale, rawQ) : null), [locale, rawQ]);

  const localizedCats = useMemo(
    () => categories.map((c) => localizeCategory(locale, c)),
    [locale],
  );

  const progress = ((currentQ + 1) / quizQuestions.length) * 100;
  const catIndex = categories.indexOf(rawQ?.category ?? '');
  const currentCatLabel = rawQ ? localizeCategory(locale, rawQ.category) : '';

  const handleChoice = (optIndex) => {
    setAnswers({ ...answers, [rawQ.id]: optIndex });
  };

  const handleSlider = (val) => {
    setSliderVals({ ...sliderVals, [rawQ.id]: parseInt(val) });
    setAnswers({ ...answers, [rawQ.id]: parseInt(val) });
  };

  const computeResults = () => {
    let vata = 0, pitta = 0, kapha = 0;
    quizQuestions.forEach((q) => {
      if (q.type === 'choice' && answers[q.id] !== undefined) {
        const opt = q.options[answers[q.id]];
        vata += opt.score.vata; pitta += opt.score.pitta; kapha += opt.score.kapha;
      }
    });
    const total = vata + pitta + kapha || 1;
    const vP = Math.round((vata / total) * 100);
    const pP = Math.round((pitta / total) * 100);
    const kP = 100 - vP - pP;
    const dominant = vP >= pP && vP >= kP ? 'vata' : pP >= kP ? 'pitta' : 'kapha';

    const physical = Math.min(50 + Math.floor(Math.random() * 30) + (sliderVals[10] || 5) * 2, 95);
    const mental = Math.min(45 + Math.floor(Math.random() * 25) + (11 - (sliderVals[20] || 5)) * 3, 95);
    const energy = Math.min(40 + Math.floor(Math.random() * 20) + (sliderVals[40] || 5) * 3, 95);
    const overall = Math.round((physical + mental + energy) / 3);

    return { vata: vP, pitta: pP, kapha: kP, dominant, physical, mental, energy, overall };
  };

  const next = async () => {
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setCompleted(true);
      if (currentUser) {
        setSaving(true);
        try {
          const results = computeResults();
          const id = await saveAssessment(currentUser.uid, answers, sliderVals, results);
          await fetchUserProfile(currentUser.uid);
          setSavedId(id);
        } catch (err) {
          console.error('Failed to save assessment:', err);
        }
        setSaving(false);
      }
    }
  };

  const prev = () => { if (currentQ > 0) setCurrentQ(currentQ - 1); };

  const results = useMemo(() => {
    if (!completed) return null;
    return computeResults();
  }, [completed]);

  const radarLabels = doshaRadarLabels(locale, t);

  if (completed && results) {
    const dd = doshaDescriptionsLocalized[locale]?.[results.dominant] ?? doshaDescriptions[results.dominant];

    return (
      <div className="assessment">
        <div className="bg-mesh-1" />
        <div className="container assessment__results" style={{ position: 'relative', zIndex: 1 }}>
          <div className="results__header">
            <div className="results__check">{saving ? <Loader2 size={32} className="spin-icon" /> : <Check size={32} />}</div>
            <h1 className="section-title">{t('assessment.results.titleStart')}<span className="text-gradient">{t('assessment.results.titleAccent')}</span></h1>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              {saving ? t('assessment.results.saving') : savedId ? t('assessment.results.saved') : t('assessment.results.preliminary')}
            </p>
          </div>

          <div className="results__scores">
            {[
              { key: 'physical', val: results.physical, color: '#14B8A6' },
              { key: 'mental', val: results.mental, color: '#A78BFA' },
              { key: 'energy', val: results.energy, color: '#22D3EE' },
              { key: 'overall', val: results.overall, color: '#FBBF24' },
            ].map((s) => (
              <div key={s.key} className="score-ring-card glass">
                <svg className="score-ring" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                  <circle cx="60" cy="60" r="52" fill="none" stroke={s.color} strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={`${(s.val / 100) * 327} 327`}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dasharray 1.5s ease' }} />
                </svg>
                <div className="score-ring__val" style={{ color: s.color }}>{s.val}</div>
                <div className="score-ring__label">{t(`assessment.score.${s.key}`)}</div>
              </div>
            ))}
          </div>

          <div className="results__dosha glass">
            <h2>{t('assessment.dosha.title')}</h2>
            <div className="results__dosha-chart">
              <Radar data={{
                labels: radarLabels,
                datasets: [{
                  data: [results.vata, results.pitta, results.kapha],
                  backgroundColor: 'rgba(13, 147, 115, 0.2)',
                  borderColor: '#14B8A6', borderWidth: 2,
                  pointBackgroundColor: ['#22D3EE', '#F97316', '#22C55E'], pointRadius: 6,
                }]
              }} options={{
                scales: { r: { beginAtZero: true, max: 60, ticks: { display: false }, grid: { color: 'rgba(255,255,255,0.06)' }, pointLabels: { color: '#94A3B8', font: { size: 14, family: 'Outfit' } } } },
                plugins: { legend: { display: false } },
              }} />
            </div>
            <div className="results__dosha-bars">
              {[
                { key: 'vata', val: results.vata, color: '#22D3EE' },
                { key: 'pitta', val: results.pitta, color: '#F97316' },
                { key: 'kapha', val: results.kapha, color: '#22C55E' },
              ].map((d) => (
                <div key={d.key} className="dosha-bar">
                  <div className="dosha-bar__label"><span style={{ color: d.color }}>{t(`dosha.short.${d.key}`)}</span><span>{d.val}%</span></div>
                  <div className="dosha-bar__track"><div className="dosha-bar__fill" style={{ width: `${d.val}%`, background: d.color }} /></div>
                </div>
              ))}
            </div>
            <div className="results__dominant glass">
              <h3>{t('assessment.dosha.dominant')} <span style={{ color: doshaDescriptions[results.dominant].color }}>{dd.name}</span></h3>
              <p><strong>{t('assessment.dosha.elements')}</strong> {dd.element}</p>
              <p><strong>{t('assessment.dosha.traits')}</strong> {dd.traits}</p>
              <p><strong>{t('assessment.dosha.watch')}</strong> {dd.imbalance}</p>
              <p><strong>{t('assessment.dosha.advice')}</strong> {dd.advice}</p>
            </div>
          </div>

          <div className="results__cta">
            <Link to="/booking" className="btn btn-glow btn-lg"><Calendar size={20} /> {t('assessment.cta.book')}</Link>
            <Link to="/dashboard" className="btn btn-secondary btn-lg"><Download size={20} /> {t('assessment.cta.dashboard')}</Link>
          </div>
        </div>
      </div>
    );
  }

  if (!lq || !rawQ) return null;

  return (
    <div className="assessment">
      <div className="bg-mesh-1" />
      <div className="container assessment__container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="quiz__progress">
          <div className="quiz__progress-bar"><div className="quiz__progress-fill" style={{ width: `${progress}%` }} /></div>
          <div className="quiz__progress-info">
            <span>{t('assessment.progress.question')} {currentQ + 1} {t('assessment.progress.of')} {quizQuestions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>

        <div className="quiz__categories">
          {localizedCats.map((c, i) => (
            <div key={categories[i]} className={`quiz__cat ${i === catIndex ? 'quiz__cat--active' : ''} ${i < catIndex ? 'quiz__cat--done' : ''}`}>
              {i < catIndex ? <Check size={14} /> : <span>{i + 1}</span>}
              <span className="quiz__cat-label">{c}</span>
            </div>
          ))}
        </div>

        <div className="quiz__question-card glass" key={rawQ.id}>
          <span className="quiz__q-category">{currentCatLabel}</span>
          <h2 className="quiz__q-text">{lq.question}</h2>
          {lq.type === 'choice' && (
            <div className="quiz__options">
              {lq.options.map((opt, i) => (
                <button key={i} type="button" className={`quiz__option ${answers[rawQ.id] === i ? 'quiz__option--selected' : ''}`} onClick={() => handleChoice(i)}>
                  <div className="quiz__option-radio">{answers[rawQ.id] === i && <div className="quiz__option-dot" />}</div>
                  {opt.text}
                </button>
              ))}
            </div>
          )}
          {lq.type === 'slider' && (
            <div className="quiz__slider-wrap">
              <input type="range" min={lq.min} max={lq.max} value={sliderVals[rawQ.id] ?? lq.defaultValue} onChange={(e) => handleSlider(e.target.value)} className="quiz__slider" />
              <div className="quiz__slider-labels">
                <span>{lq.min}</span>
                <span className="quiz__slider-val">{sliderVals[rawQ.id] ?? lq.defaultValue}</span>
                <span>{lq.max}</span>
              </div>
            </div>
          )}
        </div>

        <div className="quiz__nav">
          <button type="button" className="btn btn-secondary" onClick={prev} disabled={currentQ === 0}><ChevronLeft size={18} /> {t('assessment.nav.back')}</button>
          <button type="button" className="btn btn-primary" onClick={next} disabled={answers[rawQ.id] === undefined}>
            {currentQ === quizQuestions.length - 1 ? t('assessment.nav.results') : t('assessment.nav.next')} <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
