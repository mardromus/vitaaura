import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, CheckCircle2, CalendarDays, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { saveBooking } from '../services/firestoreService';
import ScrollReveal from '../components/ScrollReveal';
import './Booking.css';

const services = [
  { id: 'full', name: 'Full Body Energy Scan', desc: 'Comprehensive bioenergetic assessment of all body systems.', duration: '60 min', price: '$149' },
  { id: 'focused', name: 'Focused Assessment', desc: 'Targeted scan for a specific area of concern.', duration: '30 min', price: '$89' },
  { id: 'followup', name: 'Follow-up Session', desc: 'Review progress and adjust your wellness plan.', duration: '45 min', price: '$79' },
];

const practitioners = [
  { id: 1, name: 'Wellness Practitioner A', specialty: 'Bioenergetics' },
  { id: 2, name: 'Wellness Practitioner B', specialty: 'Ayurveda' },
  { id: 3, name: 'Wellness Practitioner C', specialty: 'Energy Wellness' },
];

const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

export default function Booking() {
  const { currentUser } = useAuth();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState({ service: null, date: null, time: null, practitioner: null });
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [saving, setSaving] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  const today = new Date();
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  const monthLabel = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const selectDate = (day) => {
    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    if (d >= new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
      setSelected({ ...selected, date: d });
    }
  };

  const isToday = (day) => day === today.getDate() && currentMonth.getMonth() === today.getMonth() && currentMonth.getFullYear() === today.getFullYear();
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  const canNext = () => {
    if (step === 0) return selected.service;
    if (step === 1) return selected.date && selected.time;
    if (step === 2) return selected.practitioner;
    return false;
  };

  const confirmBooking = async () => {
    setSaving(true);
    try {
      const svc = services.find(s => s.id === selected.service);
      const prac = practitioners.find(p => p.id === selected.practitioner);
      const id = await saveBooking(currentUser.uid, {
        serviceId: selected.service,
        serviceName: svc.name,
        servicePrice: svc.price,
        serviceDuration: svc.duration,
        date: selected.date.toISOString(),
        time: selected.time,
        practitionerId: prac.id,
        practitionerName: prac.name,
      });
      setBookingId(id);
      setStep(3);
    } catch (err) {
      console.error('Booking error:', err);
      alert('Failed to save booking. Please try again.');
    }
    setSaving(false);
  };

  if (step === 3) {
    const svc = services.find(s => s.id === selected.service);
    const prac = practitioners.find(p => p.id === selected.practitioner);
    return (
      <div className="booking">
        <div className="container booking__container">
          <div className="booking__confirmed glass">
            <div className="booking__confirmed-icon"><CheckCircle2 size={48} /></div>
            <h1>Booking Confirmed!</h1>
            <p>Your appointment has been saved. Booking ID: <strong>{bookingId?.slice(0, 8)}</strong></p>
            <div className="booking__summary glass">
              <div><strong>Service:</strong> {svc?.name}</div>
              <div><strong>Date:</strong> {selected.date?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</div>
              <div><strong>Time:</strong> {selected.time}</div>
              <div><strong>Practitioner:</strong> {prac?.name}</div>
              <div><strong>Duration:</strong> {svc?.duration}</div>
              <div><strong>Price:</strong> {svc?.price}</div>
            </div>
            <button className="btn btn-primary btn-lg"><CalendarDays size={18} /> Add to Calendar</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking">
      <div className="bg-mesh-1" />
      <div className="container booking__container" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollReveal>
          <div className="section-header" style={{ paddingTop: '2rem' }}>
            <span className="section-label">Appointment</span>
            <h1 className="section-title">Book Your <span className="text-gradient">Wellness Scan</span></h1>
          </div>
        </ScrollReveal>

        <div className="booking__steps">
          {['Select Service', 'Date & Time', 'Practitioner'].map((s, i) => (
            <div key={i} className={`booking__step ${i === step ? 'booking__step--active' : ''} ${i < step ? 'booking__step--done' : ''}`}>
              <div className="booking__step-num">{i < step ? <CheckCircle2 size={16} /> : i + 1}</div>
              <span>{s}</span>
            </div>
          ))}
        </div>

        <div className="booking__content glass">
          {step === 0 && (
            <div className="booking__services">
              {services.map((s) => (
                <button key={s.id} className={`booking__service ${selected.service === s.id ? 'booking__service--selected' : ''}`}
                  onClick={() => setSelected({ ...selected, service: s.id })}>
                  <h3>{s.name}</h3><p>{s.desc}</p>
                  <div className="booking__service-meta"><span>{s.duration}</span><span className="booking__service-price">{s.price}</span></div>
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="booking__datetime">
              <div className="booking__calendar">
                <div className="cal__header">
                  <button onClick={prevMonth}><ChevronLeft size={18} /></button>
                  <h3>{monthLabel}</h3>
                  <button onClick={nextMonth}><ChevronRight size={18} /></button>
                </div>
                <div className="cal__weekdays">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div key={d}>{d}</div>)}</div>
                <div className="cal__days">
                  {Array(firstDay).fill(null).map((_, i) => <div key={`e-${i}`} />)}
                  {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
                    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
                    const past = d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
                    const sel = selected.date && selected.date.getDate() === day && selected.date.getMonth() === currentMonth.getMonth();
                    return <button key={day} className={`cal__day ${past ? 'cal__day--past' : ''} ${isToday(day) ? 'cal__day--today' : ''} ${sel ? 'cal__day--selected' : ''}`}
                      onClick={() => !past && selectDate(day)} disabled={past}>{day}</button>;
                  })}
                </div>
              </div>
              <div className="booking__times">
                <h3>Available Times</h3>
                <div className="booking__time-grid">
                  {timeSlots.map(t => (
                    <button key={t} className={`booking__time ${selected.time === t ? 'booking__time--selected' : ''}`}
                      onClick={() => setSelected({ ...selected, time: t })}>{t}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="booking__practitioners">
              {practitioners.map((p) => (
                <button key={p.id} className={`booking__prac ${selected.practitioner === p.id ? 'booking__prac--selected' : ''}`}
                  onClick={() => setSelected({ ...selected, practitioner: p.id })}>
                  <div className="booking__prac-avatar">{p.name.split(' ').map(n => n[0]).join('')}</div>
                  <div><h3>{p.name}</h3><p>{p.specialty}</p></div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="booking__nav">
          <button className="btn btn-secondary" onClick={() => setStep(step - 1)} disabled={step === 0}><ChevronLeft size={18} /> Back</button>
          <button className="btn btn-primary" onClick={step === 2 ? confirmBooking : () => setStep(step + 1)} disabled={!canNext() || saving}>
            {saving ? <><Loader2 size={18} className="spin-icon" /> Saving...</> : step === 2 ? 'Confirm Booking' : 'Next'} {!saving && <ChevronRight size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
