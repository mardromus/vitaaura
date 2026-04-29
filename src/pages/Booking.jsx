import { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, CalendarDays, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { localeTag } from '../i18n/localeTag';
import { saveBooking } from '../services/firestoreService';
import ScrollReveal from '../components/ScrollReveal';
import './Booking.css';

const SERVICES_META = [
  { id: 'full', duration: '60 min', price: '₹12,499' },
  { id: 'focused', duration: '30 min', price: '₹7,499' },
  { id: 'followup', duration: '45 min', price: '₹6,499' },
];

const PRACTITIONERS = [
  { id: 1, key: 'a' },
  { id: 2, key: 'b' },
  { id: 3, key: 'c' },
];

const WEEK_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

export default function Booking() {
  const { currentUser } = useAuth();
  const { locale, t } = useLanguage();
  const locTag = localeTag(locale);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState({ service: null, date: null, time: null, practitioner: null });
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [saving, setSaving] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  const today = new Date();
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  const monthLabel = currentMonth.toLocaleDateString(locTag, { month: 'long', year: 'numeric' });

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
      const svcMeta = SERVICES_META.find((s) => s.id === selected.service);
      const prac = PRACTITIONERS.find((p) => p.id === selected.practitioner);
      const id = await saveBooking(currentUser.uid, {
        serviceId: selected.service,
        serviceName: t(`booking.service.${selected.service}.name`),
        servicePrice: svcMeta.price,
        serviceDuration: svcMeta.duration,
        date: selected.date.toISOString(),
        time: selected.time,
        practitionerId: prac.id,
        practitionerName: t(`booking.prac.${prac.key}.name`),
      });
      setBookingId(id);
      setStep(3);
    } catch (err) {
      console.error('Booking error:', err);
      alert(t('booking.err.save'));
    }
    setSaving(false);
  };

  if (step === 3) {
    const svcMeta = SERVICES_META.find((s) => s.id === selected.service);
    const prac = PRACTITIONERS.find((p) => p.id === selected.practitioner);
    return (
      <div className="booking">
        <div className="container booking__container">
          <div className="booking__confirmed glass">
            <div className="booking__confirmed-icon"><CheckCircle2 size={48} /></div>
            <h1>{t('booking.confirmed.title')}</h1>
            <p>{t('booking.confirmed.line')} <strong>{bookingId?.slice(0, 8)}</strong></p>
            <div className="booking__summary glass">
              <div><strong>{t('booking.summary.service')}</strong> {t(`booking.service.${selected.service}.name`)}</div>
              <div><strong>{t('booking.summary.date')}</strong> {selected.date?.toLocaleDateString(locTag, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</div>
              <div><strong>{t('booking.summary.time')}</strong> {selected.time}</div>
              <div><strong>{t('booking.summary.practitioner')}</strong> {t(`booking.prac.${prac.key}.name`)}</div>
              <div><strong>{t('booking.summary.duration')}</strong> {svcMeta?.duration}</div>
              <div><strong>{t('booking.summary.price')}</strong> {svcMeta?.price}</div>
            </div>
            <button type="button" className="btn btn-primary btn-lg"><CalendarDays size={18} /> {t('booking.summary.calendar')}</button>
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
            <span className="section-label">{t('booking.hero.label')}</span>
            <h1 className="section-title">
              {t('booking.hero.titleStart')}
              <span className="text-gradient">{t('booking.hero.titleAccent')}</span>
            </h1>
          </div>
        </ScrollReveal>

        <div className="booking__steps">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`booking__step ${i === step ? 'booking__step--active' : ''} ${i < step ? 'booking__step--done' : ''}`}>
              <div className="booking__step-num">{i < step ? <CheckCircle2 size={16} /> : i + 1}</div>
              <span>{t(`booking.steps.${i}`)}</span>
            </div>
          ))}
        </div>

        <div className="booking__content glass">
          {step === 0 && (
            <div className="booking__services">
              {SERVICES_META.map((s) => (
                <button key={s.id} type="button" className={`booking__service ${selected.service === s.id ? 'booking__service--selected' : ''}`}
                  onClick={() => setSelected({ ...selected, service: s.id })}>
                  <h3>{t(`booking.service.${s.id}.name`)}</h3><p>{t(`booking.service.${s.id}.desc`)}</p>
                  <div className="booking__service-meta"><span>{s.duration}</span><span className="booking__service-price">{s.price}</span></div>
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="booking__datetime">
              <div className="booking__calendar">
                <div className="cal__header">
                  <button type="button" onClick={prevMonth}><ChevronLeft size={18} /></button>
                  <h3>{monthLabel}</h3>
                  <button type="button" onClick={nextMonth}><ChevronRight size={18} /></button>
                </div>
                <div className="cal__weekdays">{WEEK_KEYS.map((k) => <div key={k}>{t(`booking.week.${k}`)}</div>)}</div>
                <div className="cal__days">
                  {Array(firstDay).fill(null).map((_, i) => <div key={`e-${i}`} />)}
                  {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
                    const past = d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
                    const sel = selected.date && selected.date.getDate() === day && selected.date.getMonth() === currentMonth.getMonth();
                    return (
                      <button key={day} type="button" className={`cal__day ${past ? 'cal__day--past' : ''} ${isToday(day) ? 'cal__day--today' : ''} ${sel ? 'cal__day--selected' : ''}`}
                        onClick={() => !past && selectDate(day)} disabled={past}>{day}</button>
                    );
                  })}
                </div>
              </div>
              <div className="booking__times">
                <h3>{t('booking.times.title')}</h3>
                <div className="booking__time-grid">
                  {timeSlots.map((slot) => (
                    <button key={slot} type="button" className={`booking__time ${selected.time === slot ? 'booking__time--selected' : ''}`}
                      onClick={() => setSelected({ ...selected, time: slot })}>{slot}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="booking__practitioners">
              {PRACTITIONERS.map((p) => (
                <button key={p.id} type="button" className={`booking__prac ${selected.practitioner === p.id ? 'booking__prac--selected' : ''}`}
                  onClick={() => setSelected({ ...selected, practitioner: p.id })}>
                  <div className="booking__prac-avatar">{t(`booking.prac.${p.key}.name`).split(' ').map((n) => n[0]).join('')}</div>
                  <div><h3>{t(`booking.prac.${p.key}.name`)}</h3><p>{t(`booking.prac.${p.key}.spec`)}</p></div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="booking__nav">
          <button type="button" className="btn btn-secondary" onClick={() => setStep(step - 1)} disabled={step === 0}><ChevronLeft size={18} /> {t('btn.back')}</button>
          <button type="button" className="btn btn-primary" onClick={step === 2 ? confirmBooking : () => setStep(step + 1)} disabled={!canNext() || saving}>
            {saving ? <><Loader2 size={18} className="spin-icon" /> {t('booking.nav.saving')}</> : step === 2 ? t('booking.nav.confirm') : t('btn.next')} {!saving && <ChevronRight size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
