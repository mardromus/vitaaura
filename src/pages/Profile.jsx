import { useState, useEffect } from 'react';
import { User, Activity, Shield, Bell, Calendar, Loader2, Save, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { localeTag } from '../i18n/localeTag';
import { updateUserProfile, getUserAssessments, getUserBookings, cancelBooking } from '../services/firestoreService';
import ScrollReveal from '../components/ScrollReveal';
import './Profile.css';

export default function Profile() {
  const { currentUser, userProfile, fetchUserProfile } = useAuth();
  const { locale, t } = useLanguage();
  const locTag = localeTag(locale);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [healthGoals, setHealthGoals] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [assessments, setAssessments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name || '');
      setAge(userProfile.age || '');
      setHealthGoals(userProfile.healthGoals || '');
      setNotifications(userProfile.notificationsEnabled ?? true);
    }
  }, [userProfile]);

  useEffect(() => {
    if (!currentUser) return;
    async function load() {
      try {
        const [a, b] = await Promise.all([
          getUserAssessments(currentUser.uid, 10),
          getUserBookings(currentUser.uid),
        ]);
        setAssessments(a);
        setBookings(b);
      } catch (e) { console.error(e); }
      setLoading(false);
    }
    load();
  }, [currentUser]);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    try {
      await updateUserProfile(currentUser.uid, {
        name,
        age: age ? parseInt(age, 10) : null,
        healthGoals,
        notificationsEnabled: notifications,
      });
      await fetchUserProfile(currentUser.uid);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) { console.error(e); }
    setSaving(false);
  };

  const handleCancelBooking = async (id) => {
    if (!confirm(t('profile.cancelBooking'))) return;
    try {
      await cancelBooking(id);
      setBookings(bookings.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)));
    } catch (e) { console.error(e); }
  };

  const initials = name ? name.split(' ').map((n) => n[0]).join('').toUpperCase() : 'U';
  const memberSince = userProfile?.createdAt?.toDate
    ? userProfile.createdAt.toDate().toLocaleDateString(locTag, { month: 'long', year: 'numeric' })
    : t('profile.recently');

  const displayName = name || t('nav.user');

  return (
    <div className="profile">
      <div className="bg-mesh-2" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollReveal>
          <div className="profile__header glass">
            <div className="profile__avatar">{initials}</div>
            <div className="profile__info">
              <h1>{displayName}</h1>
              <p>{t('profile.memberSince')} {memberSince}</p>
              <div className="profile__badges">
                {userProfile?.dominantDosha && (
                  <span className="badge badge-primary">{t(`dosha.short.${userProfile.dominantDosha}`)}</span>
                )}
                <span className="badge badge-secondary">{t('profile.assessmentsBadge', { count: assessments.length })}</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="profile__grid">
          <ScrollReveal>
            <div className="profile__section glass">
              <h2><User size={18} /> {t('profile.personal.title')}</h2>
              <div className="profile__form">
                <div className="input-group"><label>{t('profile.label.fullName')}</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
                <div className="input-group"><label>{t('profile.label.email')}</label><input className="input" value={currentUser?.email || ''} disabled style={{ opacity: 0.5 }} /></div>
                <div className="input-group"><label>{t('profile.label.age')}</label><input className="input" value={age} onChange={(e) => setAge(e.target.value)} type="number" /></div>
                <div className="input-group"><label>{t('profile.label.goals')}</label><textarea className="input" rows={3} value={healthGoals} onChange={(e) => setHealthGoals(e.target.value)} placeholder={t('profile.placeholder.goals')} /></div>
                <button type="button" className="btn btn-primary" onClick={handleSave} disabled={saving}>
                  {saving ? <><Loader2 size={16} className="spin-icon" /> {t('profile.save.saving')}</> : saved ? <><Save size={16} /> {t('profile.save.saved')}</> : <><Save size={16} /> {t('profile.save.button')}</>}
                </button>
              </div>
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal delay={100}>
              <div className="profile__section glass">
                <h2><Activity size={18} /> {t('profile.history.title')}</h2>
                {loading ? <p style={{ color: 'var(--clr-text-dim)', fontSize: 'var(--fs-sm)' }}>{t('profile.history.loading')}</p> :
                  assessments.length === 0 ? <p style={{ color: 'var(--clr-text-dim)', fontSize: 'var(--fs-sm)' }}>{t('profile.history.none')}</p> :
                  assessments.map((a, i) => {
                    const d = a.createdAt?.toDate ? a.createdAt.toDate() : new Date();
                    return (
                      <div key={i} className="profile__history-item">
                        <div>
                          <strong>{t('profile.history.rowTitle')}</strong>
                          <span>{d.toLocaleDateString(locTag, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          {a.results.dominant && <span style={{ marginLeft: '0.5rem', color: 'var(--clr-primary-light)' }}>· {t(`dosha.short.${a.results.dominant}`)}</span>}
                        </div>
                        <div className="profile__history-score">{a.results.overall}</div>
                      </div>
                    );
                  })}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="profile__section glass">
                <h2><Calendar size={18} /> {t('profile.bookings.title')}</h2>
                {loading ? <p style={{ color: 'var(--clr-text-dim)', fontSize: 'var(--fs-sm)' }}>{t('profile.history.loading')}</p> :
                  bookings.length === 0 ? <p style={{ color: 'var(--clr-text-dim)', fontSize: 'var(--fs-sm)' }}>{t('profile.bookings.none')}</p> :
                  bookings.map((b, i) => (
                    <div key={i} className="profile__history-item">
                      <div>
                        <strong>{b.serviceName || t('profile.bookings.scanDefault')}</strong>
                        <span>{b.time} · {b.practitionerName}</span>
                        <span className={`profile__booking-status profile__booking-status--${b.status}`}>{b.status}</span>
                      </div>
                      {b.status === 'confirmed' && (
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleCancelBooking(b.id)} style={{ color: 'var(--clr-error)' }}>
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="profile__section glass">
                <h2><Shield size={18} /> {t('profile.settings.title')}</h2>
                <div className="profile__setting">
                  <span><Bell size={14} /> {t('profile.settings.notifications')}</span>
                  <label className="profile__toggle">
                    <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
                    <span />
                  </label>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
