import { Utensils, Dumbbell, Leaf, Brain, Hand, Clock, ChevronDown, ChevronUp, AlertCircle, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { doshaRecommendations } from '../data/recommendationsData';
import { mergeDoshaRecommendations } from '../data/recommendationsLocales';
import ScrollReveal from '../components/ScrollReveal';
import './Recommendations.css';

function translateDifficulty(d, t) {
  const k = String(d || '').toLowerCase();
  const key = `difficulty.${k}`;
  const out = t(key);
  return out === key ? d : out;
}

export default function Recommendations() {
  const { userProfile } = useAuth();
  const { locale, t } = useLanguage();
  const [expandedCat, setExpandedCat] = useState(0);

  const dominantDosha = userProfile?.dominantDosha || null;
  const baseRec = dominantDosha ? doshaRecommendations[dominantDosha] : null;
  const userRecommendations = dominantDosha && baseRec
    ? mergeDoshaRecommendations(locale, dominantDosha, baseRec)
    : null;

  if (!dominantDosha) {
    return (
      <div className="recs">
        <div className="container">
          <div className="recs__empty glass" style={{ textAlign: 'center', padding: '5rem 2rem', maxWidth: '600px', margin: '4rem auto' }}>
            <AlertCircle size={48} style={{ color: 'var(--clr-primary-light)', marginBottom: '1.5rem', display: 'inline-block' }} />
            <h1 className="section-title">{t('rec.empty.title')}</h1>
            <p className="section-subtitle" style={{ margin: '1rem auto 2rem' }}>{t('rec.empty.desc')}</p>
            <Link to="/assessment" className="btn btn-glow btn-lg">{t('rec.empty.cta')} <ArrowRight size={20} /></Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="recs">
      <div className="bg-mesh-1" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollReveal>
          <div className="section-header" style={{ paddingTop: '2rem' }}>
            <span className="section-label">{t('rec.header.label')}</span>
            <h1 className="section-title">
              {t('rec.header.titleStart')}
              <span className="text-gradient">{t('rec.header.titleAccent')}</span>
            </h1>
            <p className="section-subtitle">
              {t('rec.header.linePrefix')}
              <strong style={{ color: 'var(--clr-primary-light)', textTransform: 'capitalize' }}>
                {t(`dosha.short.${dominantDosha}`)}
              </strong>
              {t('rec.header.lineSuffix')}
            </p>
          </div>
        </ScrollReveal>

        <div className="recs__list">
          {userRecommendations.map((cat, ci) => (
            <ScrollReveal key={ci} delay={ci * 60}>
              <div className="recs__category glass">
                <button className="recs__cat-header" onClick={() => setExpandedCat(expandedCat === ci ? -1 : ci)}>
                  <div className="recs__cat-icon" style={{ '--rc': cat.color }}><cat.icon size={22} /></div>
                  <h2>{cat.category}</h2>
                  <span className="recs__cat-count">{t('rec.category.count', { count: cat.items.length })}</span>
                  {expandedCat === ci ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedCat === ci && (
                  <div className="recs__items">
                    {cat.items.map((item, ii) => (
                      <div key={ii} className="recs__item">
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                        <div className="recs__item-meta">
                          <span className="badge badge-primary">{translateDifficulty(item.difficulty, t)}</span>
                          <span className="recs__item-time"><Clock size={12} /> {item.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
