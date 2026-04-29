import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import './Auth.css';

export default function Register() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !password) return setError(t('register.err.fillAll'));
    if (password.length < 6) return setError(t('register.err.passLen'));
    if (!agreed) return setError(t('register.err.agree'));
    setError('');
    setLoading(true);
    try {
      await signup(email, password, firstName, lastName);
      navigate('/assessment');
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') setError(t('register.err.emailInUse'));
      else if (err.code === 'auth/weak-password') setError(t('register.err.weak'));
      else setError(t('register.err.generic'));
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate('/assessment');
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(t('register.err.google'));
      }
    }
    setLoading(false);
  };

  return (
    <div className="auth">
      <div className="auth__card glass">
        <div className="auth__logo">
          <div className="navbar__logo-icon"><Sparkles size={20} /></div>
          <span className="navbar__logo-text">Vita<span className="text-gradient">Aura</span></span>
        </div>
        <h1>{t('register.title')}</h1>
        <p>{t('register.subtitle')}</p>

        {error && (
          <div className="auth__error">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form className="auth__form" onSubmit={handleSubmit}>
          <div className="auth__row">
            <div className="input-group">
              <label>{t('register.firstName')}</label>
              <input className="input" placeholder={t('register.placeholder.first')} value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
            </div>
            <div className="input-group">
              <label>{t('register.lastName')}</label>
              <input className="input" placeholder={t('register.placeholder.last')} value={lastName} onChange={(e) => setLastName(e.target.value)} required />
            </div>
          </div>
          <div className="input-group"><label>{t('register.email')}</label><input className="input" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <div className="input-group"><label>{t('register.password')}</label><input className="input" type="password" placeholder={t('register.placeholder.pass')} value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
          <label className="auth__remember">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            {t('register.agree')} <a href="#">{t('register.terms')}</a> {t('register.and')} <a href="#">{t('register.privacy')}</a>
          </label>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? <><Loader2 size={18} className="spin-icon" /> {t('register.submitting')}</> : t('register.submit')}
          </button>
        </form>

        <div className="auth__divider"><span>{t('login.or')}</span></div>
        <div className="auth__social">
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={handleGoogle} disabled={loading}>
            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            {t('login.google')}
          </button>
        </div>

        <p className="auth__switch">{t('register.switch')} <Link to="/login">{t('register.switchLink')}</Link></p>
      </div>
    </div>
  );
}
