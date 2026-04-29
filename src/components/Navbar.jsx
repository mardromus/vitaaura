import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sparkles, User, LogOut, ChevronDown, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import './Navbar.css';

const publicLinks = [
  { path: '/', key: 'nav.home' },
  { path: '/about', key: 'nav.science' },
  { path: '/services', key: 'nav.services' },
  { path: '/blog', key: 'nav.blog' },
];

const authLinks = [
  { path: '/assessment', key: 'nav.assessment' },
  { path: '/dashboard', key: 'nav.dashboard' },
  { path: '/healer', key: 'nav.healer' },
  { path: '/recommendations', key: 'nav.recommendations' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, userProfile, logout } = useAuth();
  const { t } = useLanguage();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setDropdownOpen(false); }, [location]);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navLinks = currentUser ? [...publicLinks, ...authLinks] : publicLinks;
  const initials = userProfile?.name
    ? userProfile.name.split(' ').map(n => n[0]).join('').toUpperCase()
    : currentUser?.email?.[0]?.toUpperCase() || 'U';

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <div className="navbar__start">
          <Link to="/" className="navbar__logo">
            <div className="navbar__logo-icon"><Sparkles size={22} /></div>
            <span className="navbar__logo-text">Vita<span className="text-gradient">Aura</span></span>
          </Link>
          <LanguageSwitcher />
        </div>

        <div className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map((l) => (
            <Link key={l.path} to={l.path}
              className={`navbar__link ${location.pathname === l.path ? 'navbar__link--active' : ''}`}>
              {t(l.key)}
            </Link>
          ))}

          {currentUser ? (
            <>
              <Link to="/booking" className="btn btn-primary btn-sm navbar__cta">{t('nav.bookScan')}</Link>
              {/* Mobile-only profile links */}
              <div className="navbar__mobile-auth">
                <Link to="/profile" className="navbar__link">{t('nav.profile')}</Link>
                <button type="button" className="navbar__link" onClick={handleLogout}>{t('nav.logout')}</button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm navbar__cta">{t('nav.signIn')}</Link>
              <Link to="/register" className="btn btn-primary btn-sm navbar__cta">{t('nav.getStarted')}</Link>
            </>
          )}
        </div>

        {/* Desktop user menu */}
        {currentUser && (
          <div className="navbar__user" ref={dropdownRef}>
            <button type="button" className="navbar__user-btn" onClick={() => setDropdownOpen(!dropdownOpen)}>
              <div className="navbar__avatar">{initials}</div>
              <ChevronDown size={14} className={`navbar__chevron ${dropdownOpen ? 'navbar__chevron--open' : ''}`} />
            </button>
            {dropdownOpen && (
              <div className="navbar__dropdown glass">
                <div className="navbar__dropdown-header">
                  <strong>{userProfile?.name || t('nav.user')}</strong>
                  <span>{currentUser.email}</span>
                </div>
                <div className="navbar__dropdown-divider" />
                <Link to="/profile" className="navbar__dropdown-item"><User size={16} /> {t('nav.profile')}</Link>
                <Link to="/dashboard" className="navbar__dropdown-item"><LayoutDashboard size={16} /> {t('nav.dashboard')}</Link>
                <div className="navbar__dropdown-divider" />
                <button type="button" className="navbar__dropdown-item navbar__dropdown-logout" onClick={handleLogout}><LogOut size={16} /> {t('nav.signOut')}</button>
              </div>
            )}
          </div>
        )}

        <button type="button" className="navbar__toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={t('nav.toggleMenu')}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
