import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, AlertTriangle, Zap, Moon, Activity, Brain, MessageCircle, Calendar, CheckCircle2, Circle, Clock, Loader2, ArrowRight } from 'lucide-react';
import { Line, Radar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, RadialLinearScale, ArcElement, Filler, Tooltip, Legend } from 'chart.js';
import { useAuth } from '../contexts/AuthContext';
import { getUserAssessments, getUserBookings, getRoutineProgress, saveRoutineProgress } from '../services/firestoreService';
import { dailyRoutine } from '../data/mockDashboardData';
import ScrollReveal from '../components/ScrollReveal';
import './Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, RadialLinearScale, ArcElement, Filler, Tooltip, Legend);

export default function Dashboard() {
  const { currentUser, userProfile } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [routineState, setRoutineState] = useState([]);
  const [loading, setLoading] = useState(true);
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!currentUser) return;
    async function load() {
      try {
        const [a, b, r] = await Promise.all([
          getUserAssessments(currentUser.uid),
          getUserBookings(currentUser.uid),
          getRoutineProgress(currentUser.uid, today),
        ]);
        setAssessments(a);
        setBookings(b);
        setRoutineState(r);
      } catch (err) {
        console.error('Dashboard load error:', err);
      }
      setLoading(false);
    }
    load();
  }, [currentUser]);

  const toggleRoutine = async (taskId) => {
    const newState = routineState.includes(taskId) ? routineState.filter(id => id !== taskId) : [...routineState, taskId];
    setRoutineState(newState);
    try { await saveRoutineProgress(currentUser.uid, today, newState); } catch (e) { console.error(e); }
  };

  if (loading) {
    return (
      <div className="dash" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <Loader2 size={40} className="spin-icon" style={{ color: 'var(--clr-primary-light)' }} />
      </div>
    );
  }

  const latest = assessments[0]?.results;
  const hasData = assessments.length > 0 && latest;

  // Build chart data from real assessments (newest first → reverse for chronological)
  const chartAssessments = [...assessments].reverse().slice(-15);
  const chartLabels = chartAssessments.map((a) => {
    const d = a.createdAt?.toDate ? a.createdAt.toDate() : new Date();
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  });

  const generateInsights = () => {
    if (!hasData) return [];
    const ins = [];
    if (latest.physical >= 70) ins.push({ type: 'success', title: 'Physical Score Strong', text: `Your physical wellness is at ${latest.physical}/100. Keep it up!` });
    else ins.push({ type: 'warning', title: 'Physical Score Needs Attention', text: `Your physical score is ${latest.physical}/100. Consider adding exercise.` });
    if (latest.mental < 60) ins.push({ type: 'warning', title: 'Mental Wellness Alert', text: `Mental score at ${latest.mental}/100. Try meditation or journaling.` });
    else ins.push({ type: 'success', title: 'Mental Wellness Good', text: `Your mental wellness is at ${latest.mental}/100.` });
    if (latest.energy < 50) ins.push({ type: 'info', title: 'Energy Needs Boost', text: `Energy at ${latest.energy}/100. Pranayama and proper sleep can help.` });
    if (assessments.length >= 2) {
      const prev = assessments[1].results;
      const diff = latest.overall - prev.overall;
      if (diff > 0) ins.push({ type: 'success', title: 'Overall Improving!', text: `Your overall score improved by ${diff} points since last assessment.` });
      else if (diff < 0) ins.push({ type: 'warning', title: 'Score Dipped', text: `Overall score dropped ${Math.abs(diff)} points. Let's get back on track.` });
    }
    return ins;
  };

  const insights = generateInsights();
  const iconMap = { success: TrendingUp, warning: AlertTriangle, info: Zap };
  const chartOpts = { responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748B', font: { size: 10 } } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748B', font: { size: 10 } }, min: 30, max: 100 } } };

  // No data state
  if (!hasData) {
    return (
      <div className="dash">
        <div className="container">
          <div className="dash__empty glass" style={{ textAlign: 'center', padding: '5rem 2rem', maxWidth: '600px', margin: '4rem auto' }}>
            <Activity size={48} style={{ color: 'var(--clr-primary-light)', marginBottom: '1.5rem' }} />
            <h1 className="section-title">Welcome, {userProfile?.name?.split(' ')[0] || 'there'}!</h1>
            <p className="section-subtitle" style={{ margin: '1rem auto 2rem' }}>Take your first wellness assessment to unlock your personalized dashboard with scores, insights, and recommendations.</p>
            <Link to="/assessment" className="btn btn-glow btn-lg">Start Assessment <ArrowRight size={20} /></Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dash">
      <div className="bg-mesh-2" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollReveal>
          <div className="dash__header">
            <div>
              <h1 className="section-title">Welcome back, <span className="text-gradient">{userProfile?.name?.split(' ')[0] || 'User'}</span></h1>
              <p className="section-subtitle">Your holistic wellness overview · {assessments.length} assessment{assessments.length !== 1 ? 's' : ''} recorded</p>
            </div>
            <div className="dash__quick-actions">
              <Link to="/assessment" className="btn btn-sm btn-secondary"><Activity size={16} /> New Assessment</Link>
              <Link to="/healer" className="btn btn-sm btn-secondary"><MessageCircle size={16} /> Chat</Link>
              <Link to="/booking" className="btn btn-sm btn-primary"><Calendar size={16} /> Book Scan</Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Score Cards */}
        <div className="dash__scores">
          {[
            { label: 'Physical', val: latest.physical, color: '#14B8A6' },
            { label: 'Mental', val: latest.mental, color: '#A78BFA' },
            { label: 'Energy', val: latest.energy, color: '#22D3EE' },
            { label: 'Overall', val: latest.overall, color: '#FBBF24' },
          ].map((s, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="dash__score-card glass">
                <div className="dash__score-label">{s.label}</div>
                <div className="dash__score-ring">
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                    <circle cx="50" cy="50" r="42" fill="none" stroke={s.color} strokeWidth="6" strokeLinecap="round"
                      strokeDasharray={`${(s.val / 100) * 264} 264`}
                      style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dasharray 1.5s ease' }} />
                  </svg>
                  <span className="dash__score-val" style={{ color: s.color }}>{s.val}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Charts */}
        {chartAssessments.length >= 2 && (
          <div className="dash__charts">
            <ScrollReveal>
              <div className="dash__chart-card glass">
                <h3>Wellness Over Time</h3>
                <Line data={{
                  labels: chartLabels,
                  datasets: [
                    { label: 'Physical', data: chartAssessments.map(a => a.results.physical), borderColor: '#14B8A6', backgroundColor: 'rgba(20,184,166,0.1)', fill: true, tension: 0.4, pointRadius: 3 },
                    { label: 'Mental', data: chartAssessments.map(a => a.results.mental), borderColor: '#A78BFA', tension: 0.4, pointRadius: 3 },
                    { label: 'Energy', data: chartAssessments.map(a => a.results.energy), borderColor: '#22D3EE', tension: 0.4, pointRadius: 3 },
                  ]
                }} options={chartOpts} />
              </div>
            </ScrollReveal>
            <div className="dash__charts-side">
              <ScrollReveal delay={100}>
                <div className="dash__chart-card glass">
                  <h3>Dosha Distribution</h3>
                  <Doughnut data={{
                    labels: ['Vata', 'Pitta', 'Kapha'],
                    datasets: [{ data: [latest.vata, latest.pitta, latest.kapha], backgroundColor: ['#22D3EE', '#F97316', '#22C55E'], borderWidth: 0 }]
                  }} options={{ cutout: '65%', plugins: { legend: { position: 'bottom', labels: { color: '#94A3B8', padding: 12, font: { size: 11 } } } } }} />
                </div>
              </ScrollReveal>
            </div>
          </div>
        )}

        {/* Insights, Routine, Activity */}
        <div className="dash__bottom">
          <ScrollReveal>
            <div className="dash__insights glass">
              <h3>AI Insights</h3>
              {insights.map((ins, i) => {
                const Icon = iconMap[ins.type] || Zap;
                return (
                  <div key={i} className={`dash__insight dash__insight--${ins.type}`}>
                    <Icon size={18} />
                    <div><strong>{ins.title}</strong><p>{ins.text}</p></div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="dash__routine glass">
              <h3>Daily Routine (Dinacharya)</h3>
              {dailyRoutine.map((r) => (
                <button key={r.id} className={`dash__routine-item ${routineState.includes(r.id) ? 'dash__routine-item--done' : ''}`} onClick={() => toggleRoutine(r.id)}>
                  {routineState.includes(r.id) ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                  <span className="dash__routine-time">{r.time}</span>
                  <span>{r.task}</span>
                </button>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="dash__activity glass">
              <h3>Assessment History</h3>
              {assessments.slice(0, 5).map((a, i) => {
                const d = a.createdAt?.toDate ? a.createdAt.toDate() : new Date();
                return (
                  <div key={i} className="dash__activity-item">
                    <Activity size={14} />
                    <div>
                      <p>Wellness Assessment · Score: {a.results.overall}</p>
                      <span>{d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {a.results.dominant ? `${a.results.dominant.charAt(0).toUpperCase() + a.results.dominant.slice(1)} dominant` : ''}</span>
                    </div>
                  </div>
                );
              })}
              {bookings.filter(b => b.status === 'confirmed').slice(0, 3).map((b, i) => (
                <div key={`b-${i}`} className="dash__activity-item">
                  <Calendar size={14} />
                  <div>
                    <p>Booking: {b.serviceName || 'Wellness Scan'}</p>
                    <span>{b.time} · {b.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
