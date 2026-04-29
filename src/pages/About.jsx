import { Atom, Leaf, Fingerprint, Cpu, ShieldCheck, Wind, Flame, Mountain } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useLanguage } from '../contexts/LanguageContext';
import './About.css';

const TECH_ICONS = [Cpu, Fingerprint, ShieldCheck, Atom];

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="about">
      {/* Hero */}
      <section className="about-hero section">
        <div className="bg-mesh-1" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">{t('about.hero.label')}</span>
              <h1 className="section-title" style={{ fontSize: 'var(--fs-6xl)' }}>
                {t('about.hero.titleStart')}
                <span className="text-gradient">{t('about.hero.titleAccent')}</span>
                {t('about.hero.titleMid')}
              </h1>
              <p className="section-subtitle">{t('about.hero.subtitle')}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Bioenergetics */}
      <section className="section">
        <div className="container">
          <div className="about__split">
            <ScrollReveal>
              <div className="about__text">
                <div className="about__icon-badge"><Atom size={24} /></div>
                <h2 className="section-title">
                  {t('about.bio.titleStart')}
                  <span className="text-gradient">{t('about.bio.titleAccent')}</span>
                </h2>
                <p>{t('about.bio.p1')}</p>
                <p>{t('about.bio.p2')}</p>
                <p>{t('about.bio.note')}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="about__visual about__visual--energy">
                <div className="energy-rings">
                  <div className="energy-ring energy-ring--1" />
                  <div className="energy-ring energy-ring--2" />
                  <div className="energy-ring energy-ring--3" />
                  <div className="energy-core" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Ayurveda */}
      <section className="section" style={{ background: 'var(--clr-bg-primary)' }}>
        <div className="container">
          <div className="about__split about__split--reverse">
            <ScrollReveal>
              <div className="about__text">
                <div className="about__icon-badge" style={{ background: 'rgba(245,158,11,0.1)', color: 'var(--clr-secondary)' }}><Leaf size={24} /></div>
                <h2 className="section-title">
                  {t('about.ayurveda.titleStart')}
                  <span className="text-gradient-warm">{t('about.ayurveda.titleAccent')}</span>
                </h2>
                <p>{t('about.ayurveda.p1')}</p>
                <p>{t('about.ayurveda.p2')}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="dosha-cards">
                <div className="dosha-card" style={{ '--dc': 'var(--clr-vata)' }}>
                  <Wind size={28} />
                  <h3>{t('dosha.short.vata')}</h3>
                  <p>{t('about.dosha.vata.elements')}</p>
                </div>
                <div className="dosha-card" style={{ '--dc': 'var(--clr-pitta)' }}>
                  <Flame size={28} />
                  <h3>{t('dosha.short.pitta')}</h3>
                  <p>{t('about.dosha.pitta.elements')}</p>
                </div>
                <div className="dosha-card" style={{ '--dc': 'var(--clr-kapha)' }}>
                  <Mountain size={28} />
                  <h3>{t('dosha.short.kapha')}</h3>
                  <p>{t('about.dosha.kapha.elements')}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">{t('about.tech.label')}</span>
              <h2 className="section-title">
                {t('about.tech.titleStart')}
                <span className="text-gradient">{t('about.tech.titleAccent')}</span>
              </h2>
              <p className="section-subtitle">{t('about.tech.subtitle')}</p>
            </div>
          </ScrollReveal>
          <div className="tech__grid">
            {TECH_ICONS.map((Icon, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="tech-card glass">
                  <Icon size={28} className="tech-card__icon" />
                  <h3>{t(`about.tech.t${i}.title`)}</h3>
                  <p>{t(`about.tech.t${i}.desc`)}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section" style={{ background: 'var(--clr-bg-primary)' }}>
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">{t('about.approach.label')}</span>
              <h2 className="section-title">
                {t('about.approach.titleStart')}
                <span className="text-gradient">{t('about.approach.titleAccent')}</span>
              </h2>
              <p className="section-subtitle">{t('about.approach.subtitle')}</p>
            </div>
          </ScrollReveal>
          <div className="team__grid">
            {[0, 1, 2, 3].map((i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="team-card glass">
                  <h3>{t(`about.approach.a${i}.title`)}</h3>
                  <p>{t(`about.approach.a${i}.desc`)}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="section disclaimer-section">
        <div className="container">
          <div className="disclaimer-card glass">
            <ShieldCheck size={28} />
            <h3>{t('about.disclaimer.title')}</h3>
            <p>{t('about.disclaimer.body')}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
