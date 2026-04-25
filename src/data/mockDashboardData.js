export const generateDashboardData = () => {
  const days = 30;
  const labels = [], physical = [], mental = [], energy = [], overall = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now); d.setDate(d.getDate() - i);
    labels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    const p = Math.min(55 + Math.floor(Math.random() * 25) + (i < 10 ? 10 : 0), 98);
    const m = Math.min(50 + Math.floor(Math.random() * 20) + (i < 15 ? 8 : 0), 95);
    const e = Math.min(45 + Math.floor(Math.random() * 30) + (i < 12 ? 12 : 0), 96);
    physical.push(p); mental.push(m); energy.push(e);
    overall.push(Math.min(Math.round((p + m + e) / 3), 97));
  }
  return { labels, physical, mental, energy, overall };
};

export const currentScores = {
  physical: 78, mental: 72, energy: 65, overall: 74,
  dosha: { vata: 35, pitta: 40, kapha: 25 }
};

export const radarData = {
  labels: ['Strength', 'Flexibility', 'Endurance', 'Mental Clarity', 'Emotional Balance', 'Energy Flow'],
  values: [72, 58, 80, 75, 63, 68]
};

export const insights = [
  { id: 1, type: 'success', icon: 'TrendingUp', title: 'Physical Score Improved', text: 'Your physical wellness score increased by 12% this month.' },
  { id: 2, type: 'warning', icon: 'AlertTriangle', title: 'Stress Levels Elevated', text: 'Stress indicators are 18% above baseline. Try evening pranayama.' },
  { id: 3, type: 'info', icon: 'Zap', title: 'Energy Pattern Detected', text: 'Energy dips at 2-3 PM. A short walk could help.' },
  { id: 4, type: 'success', icon: 'Moon', title: 'Sleep Quality Up', text: 'Sleep consistency improved by 20%.' },
];

export const dailyRoutine = [
  { id: 1, time: '6:00 AM', task: 'Wake up & tongue scraping', done: true },
  { id: 2, time: '6:15 AM', task: 'Oil pulling (5 min)', done: true },
  { id: 3, time: '6:30 AM', task: 'Morning meditation (15 min)', done: false },
  { id: 4, time: '7:00 AM', task: 'Yoga / stretching (20 min)', done: false },
  { id: 5, time: '7:30 AM', task: 'Warm water with lemon', done: true },
  { id: 6, time: '8:00 AM', task: 'Balanced breakfast', done: false },
  { id: 7, time: '12:30 PM', task: 'Mindful lunch (largest meal)', done: false },
  { id: 8, time: '6:00 PM', task: 'Light dinner', done: false },
  { id: 9, time: '9:30 PM', task: 'Evening self-massage', done: false },
  { id: 10, time: '10:00 PM', task: 'Sleep', done: false }
];

export const recentActivity = [
  { id: 1, type: 'assessment', text: 'Completed Full Wellness Assessment', date: '2 days ago', score: 74 },
  { id: 2, type: 'chat', text: 'Chatted with Ayurvedic Healer', date: '3 days ago' },
  { id: 3, type: 'booking', text: 'Booked Energy Scan — Apr 28', date: '5 days ago' },
  { id: 4, type: 'recommendation', text: 'Started Pitta-balancing diet', date: '1 week ago' },
];
