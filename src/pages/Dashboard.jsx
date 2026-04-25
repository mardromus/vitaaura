import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, AlertTriangle, Zap, Activity, Brain, MessageCircle, Calendar, CheckCircle2, Circle, Clock, Loader2, ArrowRight, BarChart3, History } from 'lucide-react';
import { Line, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, RadialLinearScale, ArcElement, Filler, Tooltip, Legend } from 'chart.js';
import { useAuth } from '../contexts/AuthContext';
import { getUserAssessments, getUserBookings, getRoutineProgress, saveRoutineProgress, getRoutineHistory } from '../services/firestoreService';
import ScrollReveal from '../components/ScrollReveal';
import './Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, RadialLinearScale, ArcElement, Filler, Tooltip, Legend);

const doshaRoutines = {
  vata: [
    { id: 1, time: '6:30 AM', task: 'Wake up gently' },
    { id: 2, time: '6:45 AM', task: 'Warm sesame oil massage (Abhyanga)' },
    { id: 3, time: '7:15 AM', task: 'Warm grounding breakfast (e.g. oatmeal)' },
    { id: 4, time: '8:00 AM', task: 'Gentle stretching / slow yoga' },
    { id: 5, time: '1:00 PM', task: 'Warm, nourishing lunch' },
    { id: 6, time: '3:00 PM', task: 'Mindful breathing break (5 min)' },
    { id: 7, time: '6:30 PM', task: 'Light, cooked dinner' },
    { id: 8, time: '9:30 PM', task: 'Warm milk with nutmeg' },
    { id: 9, time: '10:00 PM', task: 'Lights out, sleep' }
  ],
  pitta: [
    { id: 1, time: '6:00 AM', task: 'Wake up' },
    { id: 2, time: '6:15 AM', task: 'Coconut oil pulling' },
    { id: 3, time: '6:30 AM', task: 'Cooling breathwork (Sheetali)' },
    { id: 4, time: '7:30 AM', task: 'Cooling breakfast (e.g. fresh fruit)' },
    { id: 5, time: '12:30 PM', task: 'Largest meal of the day (Lunch)' },
    { id: 6, time: '4:00 PM', task: 'Cooling tea (mint or fennel)' },
    { id: 7, time: '6:30 PM', task: 'Evening walk in nature' },
    { id: 8, time: '7:30 PM', task: 'Light dinner' },
    { id: 9, time: '10:00 PM', task: 'Meditation & sleep' }
  ],
  kapha: [
    { id: 1, time: '5:30 AM', task: 'Wake up early' },
    { id: 2, time: '5:45 AM', task: 'Vigorous exercise or HIIT' },
    { id: 3, time: '6:30 AM', task: 'Dry brushing (Garshana)' },
    { id: 4, time: '7:30 AM', task: 'Hot ginger tea (light/no breakfast)' },
    { id: 5, time: '1:00 PM', task: 'Spiced, warm lunch' },
    { id: 6, time: '3:00 PM', task: 'Brisk walk break' },
    { id: 7, time: '6:00 PM', task: 'Light, early dinner (soup)' },
    { id: 8, time: '9:00 PM', task: 'Stimulating reading or activity' },
    { id: 9, time: '10:30 PM', task: 'Sleep' }
  ],
  default: [
    { id: 1, time: '6:00 AM', task: 'Wake up & tongue scraping' },
    { id: 2, time: '6:15 AM', task: 'Oil pulling (5 min)' },
    { id: 3, time: '6:30 AM', task: 'Morning meditation' },
    { id: 4, time: '7:00 AM', task: 'Yoga / stretching' },
    { id: 5, time: '8:00 AM', task: 'Balanced breakfast' },
    { id: 6, time: '12:30 PM', task: 'Mindful lunch (largest meal)' },
    { id: 7, time: '6:00 PM', task: 'Light dinner' },
    { id: 8, time: '9:30 PM', task: 'Evening self-massage' },
    { id: 9, time: '10:00 PM', task: 'Sleep' }
  ]
};

export default function Dashboard() {
  const { currentUser, userProfile } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [routineState, setRoutineState] = useState([]);
  const [routineHistory, setRoutineHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!currentUser) return;
    async function load() {
      try {
        const [a, b, r, rh] = await Promise.all([
          getUserAssessments(currentUser.uid),
          getUserBookings(currentUser.uid),
          getRoutineProgress(currentUser.uid, today),
          getRoutineHistory(currentUser.uid, 7),
        ]);
        setAssessments(a);
        setBookings(b);
        setRoutineState(r);
        setRoutineHistory(rh);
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
    if (a.createdAt) {
      const d = new Date(a.createdAt);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
    return '—';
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

  // Select routine based on dosha
  const userDosha = userProfile?.dominantDosha || 'default';
  const myRoutine = doshaRoutines[userDosha] || doshaRoutines.default;
  const routineProgress = Math.round((routineState.length / myRoutine.length) * 100) || 0;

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

        {/* Score Cards / Empty State */}
        {!hasData ? (
          <ScrollReveal>
            <div className="dash__empty glass" style={{ textAlign: 'center', padding: '3rem 2rem', margin: '2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Activity size={40} style={{ color: 'var(--clr-primary-light)', marginBottom: '1rem' }} />
              <h2>Unlock Your Wellness Scores</h2>
              <p style={{ color: 'var(--clr-text-dim)', marginBottom: '1.5rem', maxWidth: '500px' }}>Take your first comprehensive wellness assessment to reveal your physical, mental, and energy scores.</p>
              <Link to="/assessment" className="btn btn-primary">Start Assessment <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} /></Link>
            </div>
          </ScrollReveal>
        ) : (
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
        )}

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
          {hasData && (
            <ScrollReveal>
              <div className="dash__insights glass">
                <h3>AI Insights</h3>
                {insights.length > 0 ? insights.map((ins, i) => {
                  const Icon = iconMap[ins.type] || Zap;
                  return (
                    <div key={i} className={`dash__insight dash__insight--${ins.type}`}>
                      <Icon size={18} />
                      <div><strong>{ins.title}</strong><p>{ins.text}</p></div>
                    </div>
                  );
                }) : <p style={{ color: 'var(--clr-text-dim)' }}>Take more assessments to generate insights.</p>}
              </div>
            </ScrollReveal>
          )}
          <ScrollReveal delay={100}>
            <div className="dash__routine glass">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>Daily Routine ({userDosha === 'default' ? 'Dinacharya' : `${userDosha.charAt(0).toUpperCase() + userDosha.slice(1)} Balance`})</h3>
                <span className="badge badge-primary">{routineProgress}%</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginBottom: '1.5rem', overflow: 'hidden' }}>
                <div style={{ height: '100%', background: 'var(--clr-primary)', width: `${routineProgress}%`, transition: 'width 0.3s ease' }} />
              </div>
              {myRoutine.map((r) => (
                <button key={r.id} className={`dash__routine-item ${routineState.includes(r.id) ? 'dash__routine-item--done' : ''}`} onClick={() => toggleRoutine(r.id)}>
                  {routineState.includes(r.id) ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                  <span className="dash__routine-time">{r.time}</span>
                  <span>{r.task}</span>
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Previous Check-in History */}
          <ScrollReveal delay={150}>
            <div className="dash__checkin-history glass">
              <h3><History size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />Check-in History (Last 7 Days)</h3>
              <div className="dash__checkin-grid">
                {routineHistory.map((day) => {
                  const total = myRoutine.length;
                  const done = day.completedTasks.length;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                  const isToday = day.date === today;
                  return (
                    <div key={day.date} className={`dash__checkin-day glass ${isToday ? 'dash__checkin-day--today' : ''}`}>
                      <div className="dash__checkin-label">{isToday ? 'Today' : day.label}</div>
                      <div className="dash__checkin-ring">
                        <svg viewBox="0 0 60 60">
                          <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                          <circle cx="30" cy="30" r="24" fill="none" stroke={pct >= 80 ? '#22C55E' : pct >= 40 ? '#FBBF24' : 'rgba(255,255,255,0.15)'} strokeWidth="4" strokeLinecap="round"
                            strokeDasharray={`${(pct / 100) * 151} 151`}
                            style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }} />
                        </svg>
                        <span className="dash__checkin-pct">{pct}%</span>
                      </div>
                      <div className="dash__checkin-count">{done}/{total}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="dash__activity glass">
              <h3><BarChart3 size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />Assessment History</h3>
              {assessments.length === 0 && bookings.length === 0 ? (
                <p style={{ color: 'var(--clr-text-dim)', fontSize: '0.9rem', marginTop: '1rem' }}>No activity yet.</p>
              ) : null}
              {assessments.slice(0, 5).map((a, i) => {
                const d = a.createdAt ? new Date(a.createdAt) : new Date();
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
