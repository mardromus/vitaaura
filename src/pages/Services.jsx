import { Link } from 'react-router-dom';
import { User, Building2, Check, ArrowRight, BarChart3, Users, Trophy, Target, TrendingUp, Sparkles } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useLanguage } from '../contexts/LanguageContext';
import './Services.css';

const INDIVIDUAL_KEYS = [
  'services.feature.scan',
  'services.feature.dosha',
  'services.feature.plan',
  'services.feature.tracking',
  'services.feature.chat',
  'services.feature.acupressure',
];

const ORG_KEYS = [
  'services.feature.orgIndex',
  'services.feature.dept',
  'services.feature.challenges',
  'services.feature.reports',
  'services.feature.survey',
  'services.feature.manager',
];

const WI_ICONS = [BarChart3, Users, Trophy, Target, TrendingUp, Sparkles];

export default function Services() {
  const { t } = useLanguage();

  return (
    <div className="services">
      <section className="section" style={{ paddingTop: '4rem' }}>
        <div className="bg-mesh-1" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">{t('services.hero.label')}</span>
              <h1 className="section-title" style={{ fontSize: 'var(--fs-6xl)' }}>
                {t('services.hero.titleStart')}
                <span className="text-gradient">{t('services.hero.titleAccent')}</span>
              </h1>
              <p className="section-subtitle">{t('services.hero.subtitle')}</p>
            </div>
          </ScrollReveal>

          <div className="services__tiers">
            <ScrollReveal>
              <div className="tier-card glass">
                <div className="tier-card__icon" style={{ background: 'var(--clr-primary-subtle)', color: 'var(--clr-primary-light)' }}><User size={28} /></div>
                <h2>{t('services.individual.title')}</h2>
                <p className="tier-card__desc">{t('services.individual.desc')}</p>
                <div className="tier-card__price">
                  <span className="tier-card__amount">{t('services.individual.amount')}</span>
                  <span className="tier-card__period">{t('services.individual.priceNote')}</span>
                </div>
                <ul className="tier-card__features">
                  {INDIVIDUAL_KEYS.map((key, i) => (
                    <li key={i}><Check size={16} /> {t(key)}</li>
                  ))}
                </ul>
                <Link to="/assessment" className="btn btn-primary" style={{ width: '100%' }}>
                  {t('services.individual.cta')} <ArrowRight size={18} />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <div className="tier-card tier-card--featured glass">
                <div className="tier-card__badge">{t('services.org.badge')}</div>
                <div className="tier-card__icon" style={{ background: 'rgba(245,158,11,0.1)', color: 'var(--clr-secondary)' }}><Building2 size={28} /></div>
                <h2>{t('services.org.title')}</h2>
                <p className="tier-card__desc">{t('services.org.desc')}</p>
                <div className="tier-card__price">
                  <span className="tier-card__amount">{t('services.org.price')}</span>
                  <span className="tier-card__period">{t('services.org.priceNote')}</span>
                </div>
                <ul className="tier-card__features">
                  {ORG_KEYS.map((key, i) => (
                    <li key={i}><Check size={16} /> {t(key)}</li>
                  ))}
                </ul>
                <Link to="/booking" className="btn btn-glow" style={{ width: '100%' }}>
                  {t('services.org.cta')} <ArrowRight size={18} />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Wellness Index */}
      <section className="section" style={{ background: 'var(--clr-bg-primary)' }}>
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">{t('services.wi.label')}</span>
              <h2 className="section-title">
                {t('services.wi.titleStart')}
                <span className="text-gradient">{t('services.wi.titleAccent')}</span>
              </h2>
              <p className="section-subtitle">{t('services.wi.subtitle')}</p>
            </div>
          </ScrollReveal>
          <div className="wi__grid">
            {WI_ICONS.map((Icon, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="wi-card glass">
                  <Icon size={24} className="wi-card__icon" />
                  <h3>{t(`services.wi.i${i}.title`)}</h3>
                  <p>{t(`services.wi.i${i}.desc`)}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
