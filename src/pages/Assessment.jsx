import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Check, Calendar, Download, Loader2 } from 'lucide-react';
import { quizQuestions, categories, doshaDescriptions } from '../data/quizQuestions';
import { useAuth } from '../contexts/AuthContext';
import { saveAssessment } from '../services/firestoreService';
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

  const question = quizQuestions[currentQ];
  const progress = ((currentQ + 1) / quizQuestions.length) * 100;
  const currentCat = question?.category;
  const catIndex = categories.indexOf(currentCat);

  const handleChoice = (optIndex) => {
    setAnswers({ ...answers, [question.id]: optIndex });
  };

  const handleSlider = (val) => {
    setSliderVals({ ...sliderVals, [question.id]: parseInt(val) });
    setAnswers({ ...answers, [question.id]: parseInt(val) });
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
      // Save to Firestore
      if (currentUser) {
        setSaving(true);
        try {
          const results = computeResults();
          const id = await saveAssessment(currentUser.uid, answers, sliderVals, results);
          await fetchUserProfile(currentUser.uid); // Refresh context!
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

  if (completed && results) {
    return (
      <div className="assessment">
        <div className="bg-mesh-1" />
        <div className="container assessment__results" style={{ position: 'relative', zIndex: 1 }}>
          <div className="results__header">
            <div className="results__check">{saving ? <Loader2 size={32} className="spin-icon" /> : <Check size={32} />}</div>
            <h1 className="section-title">Your Wellness <span className="text-gradient">Profile</span></h1>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              {saving ? 'Saving your results...' : savedId ? 'Results saved to your profile!' : 'Your preliminary wellness analysis.'}
            </p>
          </div>

          <div className="results__scores">
            {[
              { label: 'Physical', val: results.physical, color: '#14B8A6' },
              { label: 'Mental', val: results.mental, color: '#A78BFA' },
              { label: 'Energy', val: results.energy, color: '#22D3EE' },
              { label: 'Overall', val: results.overall, color: '#FBBF24' },
            ].map((s, i) => (
              <div key={i} className="score-ring-card glass">
                <svg className="score-ring" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                  <circle cx="60" cy="60" r="52" fill="none" stroke={s.color} strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={`${(s.val / 100) * 327} 327`}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dasharray 1.5s ease' }} />
                </svg>
                <div className="score-ring__val" style={{ color: s.color }}>{s.val}</div>
                <div className="score-ring__label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="results__dosha glass">
            <h2>Dosha Profile</h2>
            <div className="results__dosha-chart">
              <Radar data={{
                labels: ['Vata', 'Pitta', 'Kapha'],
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
                { name: 'Vata', val: results.vata, color: '#22D3EE' },
                { name: 'Pitta', val: results.pitta, color: '#F97316' },
                { name: 'Kapha', val: results.kapha, color: '#22C55E' },
              ].map((d) => (
                <div key={d.name} className="dosha-bar">
                  <div className="dosha-bar__label"><span style={{ color: d.color }}>{d.name}</span><span>{d.val}%</span></div>
                  <div className="dosha-bar__track"><div className="dosha-bar__fill" style={{ width: `${d.val}%`, background: d.color }} /></div>
                </div>
              ))}
            </div>
            <div className="results__dominant glass">
              <h3>Dominant: <span style={{ color: doshaDescriptions[results.dominant].color }}>{doshaDescriptions[results.dominant].name}</span></h3>
              <p><strong>Elements:</strong> {doshaDescriptions[results.dominant].element}</p>
              <p><strong>Traits:</strong> {doshaDescriptions[results.dominant].traits}</p>
              <p><strong>Watch For:</strong> {doshaDescriptions[results.dominant].imbalance}</p>
              <p><strong>Advice:</strong> {doshaDescriptions[results.dominant].advice}</p>
            </div>
          </div>

          <div className="results__cta">
            <Link to="/booking" className="btn btn-glow btn-lg"><Calendar size={20} /> Book In-Person Scan</Link>
            <Link to="/dashboard" className="btn btn-secondary btn-lg"><Download size={20} /> View Dashboard</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="assessment">
      <div className="bg-mesh-1" />
      <div className="container assessment__container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="quiz__progress">
          <div className="quiz__progress-bar"><div className="quiz__progress-fill" style={{ width: `${progress}%` }} /></div>
          <div className="quiz__progress-info">
            <span>Question {currentQ + 1} of {quizQuestions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>

        <div className="quiz__categories">
          {categories.map((c, i) => (
            <div key={c} className={`quiz__cat ${i === catIndex ? 'quiz__cat--active' : ''} ${i < catIndex ? 'quiz__cat--done' : ''}`}>
              {i < catIndex ? <Check size={14} /> : <span>{i + 1}</span>}
              <span className="quiz__cat-label">{c}</span>
            </div>
          ))}
        </div>

        <div className="quiz__question-card glass" key={question.id}>
          <span className="quiz__q-category">{currentCat}</span>
          <h2 className="quiz__q-text">{question.question}</h2>
          {question.type === 'choice' && (
            <div className="quiz__options">
              {question.options.map((opt, i) => (
                <button key={i} className={`quiz__option ${answers[question.id] === i ? 'quiz__option--selected' : ''}`} onClick={() => handleChoice(i)}>
                  <div className="quiz__option-radio">{answers[question.id] === i && <div className="quiz__option-dot" />}</div>
                  {opt.text}
                </button>
              ))}
            </div>
          )}
          {question.type === 'slider' && (
            <div className="quiz__slider-wrap">
              <input type="range" min={question.min} max={question.max} value={sliderVals[question.id] || question.defaultValue} onChange={(e) => handleSlider(e.target.value)} className="quiz__slider" />
              <div className="quiz__slider-labels">
                <span>{question.min}</span>
                <span className="quiz__slider-val">{sliderVals[question.id] || question.defaultValue}</span>
                <span>{question.max}</span>
              </div>
            </div>
          )}
        </div>

        <div className="quiz__nav">
          <button className="btn btn-secondary" onClick={prev} disabled={currentQ === 0}><ChevronLeft size={18} /> Back</button>
          <button className="btn btn-primary" onClick={next} disabled={answers[question.id] === undefined}>
            {currentQ === quizQuestions.length - 1 ? 'See Results' : 'Next'} <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
