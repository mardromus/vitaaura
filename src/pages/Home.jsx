import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Brain, MessageCircle, Calendar, BookOpen, Users, Zap, Shield, Award, ChevronRight } from 'lucide-react';
import ParticleCanvas from '../components/ParticleCanvas';
import ScrollReveal from '../components/ScrollReveal';
import { useLanguage } from '../contexts/LanguageContext';
import './Home.css';

const FEATURE_META = [
  { icon: Activity, link: '/assessment', color: '#14B8A6' },
  { icon: Brain, link: '/dashboard', color: '#A78BFA' },
  { icon: MessageCircle, link: '/healer', color: '#22D3EE' },
  { icon: Calendar, link: '/booking', color: '#F59E0B' },
  { icon: BookOpen, link: '/blog', color: '#F472B6' },
  { icon: Users, link: '/services', color: '#22C55E' },
];

const STEP_NUMS = ['01', '02', '03', '04'];

const PRINCIPLE_ICONS = ['🔬', '🌿', '🤖', '🔒'];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <ParticleCanvas />
        <div className="bg-mesh-1" />
        <div className="hero__content container">
          <div className="hero__badge">
            <Zap size={14} /> {t('home.hero.badge')}
          </div>
          <h1 className="hero__title">
            {t('home.hero.titleStart')}
            <span className="text-gradient">{t('home.hero.titleAccent')}</span>
          </h1>
          <p className="hero__subtitle">{t('home.hero.subtitle')}</p>
          <div className="hero__actions">
            <Link to="/assessment" className="btn btn-glow btn-lg">
              {t('home.hero.ctaAssessment')} <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn btn-secondary btn-lg">
              {t('home.hero.ctaScience')}
            </Link>
          </div>
          <div className="hero__trust">
            <span><Shield size={14} /> {t('home.hero.trust.secure')}</span>
            <span><Shield size={14} /> {t('home.hero.trust.privacy')}</span>
            <span><Award size={14} /> {t('home.hero.trust.ai')}</span>
          </div>
        </div>
        <div className="hero__scroll-indicator">
          <div className="hero__scroll-dot" />
        </div>
      </section>

      {/* Features */}
      <section className="section features-section">
        <div className="bg-mesh-2" />
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">{t('home.features.label')}</span>
              <h2 className="section-title">
                {t('home.features.titleStart')}
                <span className="text-gradient">{t('home.features.titleAccent')}</span>
              </h2>
              <p className="section-subtitle">{t('home.features.subtitle')}</p>
            </div>
          </ScrollReveal>
          <div className="features__grid">
            {FEATURE_META.map((f, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <Link to={f.link} className="feature-card glass">
                  <div className="feature-card__icon" style={{ '--fc-color': f.color }}>
                    <f.icon size={24} />
                  </div>
                  <h3 className="feature-card__title">{t(`home.features.f${i}.title`)}</h3>
                  <p className="feature-card__desc">{t(`home.features.f${i}.desc`)}</p>
                  <span className="feature-card__link">{t('btn.learnMore')} <ChevronRight size={16} /></span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section how-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">{t('home.how.label')}</span>
              <h2 className="section-title">
                {t('home.how.titleStart')}
                <span className="text-gradient">{t('home.how.titleAccent')}</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="how__steps">
            {STEP_NUMS.map((num, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <div className="how__step">
                  <div className="how__step-num">{num}</div>
                  <h3>{t(`home.step${i + 1}.title`)}</h3>
                  <p>{t(`home.step${i + 1}.desc`)}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Principles */}
      <section className="section testimonials-section">
        <div className="bg-mesh-1" />
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">{t('home.principles.label')}</span>
              <h2 className="section-title">
                {t('home.principles.titleStart')}
                <span className="text-gradient">{t('home.principles.titleAccent')}</span>
              </h2>
              <p className="section-subtitle">{t('home.principles.subtitle')}</p>
            </div>
          </ScrollReveal>
          <div className="testimonials__grid">
            {PRINCIPLE_ICONS.map((icon, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="testimonial-card glass">
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: '0.5rem' }}>
                    {t(`home.principles.p${i}.title`)}
                  </h3>
                  <p className="testimonial-card__text" style={{ fontStyle: 'normal' }}>
                    {t(`home.principles.p${i}.desc`)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <ScrollReveal>
            <div className="cta-card">
              <div className="cta-card__orbs">
                <div className="cta-orb cta-orb--1" />
                <div className="cta-orb cta-orb--2" />
                <div className="cta-orb cta-orb--3" />
              </div>
              <h2 className="section-title">
                {t('home.cta.titleStart')}
                <span className="text-gradient">{t('home.cta.titleAccent')}</span>
                {t('home.cta.titleEnd')}
              </h2>
              <p className="section-subtitle" style={{ margin: '0 auto 2rem' }}>{t('home.cta.subtitle')}</p>
              <Link to="/assessment" className="btn btn-glow btn-lg">
                {t('home.cta.button')} <ArrowRight size={20} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
