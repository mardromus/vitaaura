import { Link } from 'react-router-dom';
import { Sparkles, Heart, Shield, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer__gradient-top" />
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="navbar__logo-icon"><Sparkles size={20} /></div>
              <span className="navbar__logo-text">Vita<span className="text-gradient">Aura</span></span>
            </div>
            <p className="footer__desc">{t('footer.tagline')}</p>
            <div className="footer__badges">
              <span className="footer__badge"><Shield size={14} /> {t('footer.encrypted')}</span>
              <span className="footer__badge"><Shield size={14} /> {t('footer.secure')}</span>
              <span className="footer__badge"><Shield size={14} /> {t('footer.private')}</span>
            </div>
          </div>

          <div className="footer__col">
            <h4>{t('footer.platform')}</h4>
            <Link to="/assessment">{t('footer.link.wellnessAssessment')}</Link>
            <Link to="/dashboard">{t('footer.link.dashboard')}</Link>
            <Link to="/healer">{t('footer.link.healerChat')}</Link>
            <Link to="/recommendations">{t('footer.link.recommendations')}</Link>
            <Link to="/booking">{t('footer.link.bookScan')}</Link>
          </div>

          <div className="footer__col">
            <h4>{t('footer.resources')}</h4>
            <Link to="/blog">{t('footer.link.knowledgeHub')}</Link>
            <Link to="/about">{t('footer.link.science')}</Link>
            <Link to="/services">{t('footer.link.services')}</Link>
            <a href="#">{t('footer.privacyPolicy')}</a>
            <a href="#">{t('footer.terms')}</a>
          </div>

          <div className="footer__col">
            <h4>{t('footer.contact')}</h4>
            <a href="mailto:contact@vitaaura.in"><Mail size={14} /> contact@vitaaura.in</a>
            <Link to="/about">{t('footer.aboutUs')}</Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            {t('footer.copy.before')} <Heart size={14} className="footer__heart" /> {t('footer.copy.after')}
          </p>
          <p className="footer__disclaimer">{t('footer.disclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}
