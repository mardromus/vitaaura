import { Link } from 'react-router-dom';
import { User, Building2, Check, ArrowRight, BarChart3, Users, Trophy, Target, TrendingUp, Sparkles } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import './Services.css';

const individualFeatures = ['Full bioenergetic body scan', 'Personalized dosha analysis', 'AI-generated wellness plan', 'Monthly progress tracking', 'AI Healer chat access', 'Acupressure point mapping'];
const orgFeatures = ['Organization-wide Wellness Index', 'Department-level analytics', 'Team challenges & leaderboards', 'Executive wellness reports', 'Custom survey deployment', 'Dedicated account manager'];

export default function Services() {
  return (
    <div className="services">
      <section className="section" style={{ paddingTop: '4rem' }}>
        <div className="bg-mesh-1" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">Services</span>
              <h1 className="section-title" style={{ fontSize: 'var(--fs-6xl)' }}>
                Wellness Solutions for <span className="text-gradient">Every Scale</span>
              </h1>
              <p className="section-subtitle">From individual health optimization to organization-wide wellness programs, we have you covered.</p>
            </div>
          </ScrollReveal>

          <div className="services__tiers">
            <ScrollReveal>
              <div className="tier-card glass">
                <div className="tier-card__icon" style={{ background: 'var(--clr-primary-subtle)', color: 'var(--clr-primary-light)' }}><User size={28} /></div>
                <h2>Individual Wellness</h2>
                <p className="tier-card__desc">Personalized holistic assessment with in-person energy scan and AI-driven recommendations.</p>
                <div className="tier-card__price"><span className="tier-card__amount">$149</span><span className="tier-card__period">/assessment</span></div>
                <ul className="tier-card__features">
                  {individualFeatures.map((f, i) => <li key={i}><Check size={16} /> {f}</li>)}
                </ul>
                <Link to="/assessment" className="btn btn-primary" style={{ width: '100%' }}>Start Assessment <ArrowRight size={18} /></Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <div className="tier-card tier-card--featured glass">
                <div className="tier-card__badge">Most Popular</div>
                <div className="tier-card__icon" style={{ background: 'rgba(245,158,11,0.1)', color: 'var(--clr-secondary)' }}><Building2 size={28} /></div>
                <h2>Organization Wellness</h2>
                <p className="tier-card__desc">Comprehensive wellness index for teams, departments, and entire organizations.</p>
                <div className="tier-card__price"><span className="tier-card__amount">Custom</span><span className="tier-card__period">pricing</span></div>
                <ul className="tier-card__features">
                  {orgFeatures.map((f, i) => <li key={i}><Check size={16} /> {f}</li>)}
                </ul>
                <Link to="/booking" className="btn btn-glow" style={{ width: '100%' }}>Contact Sales <ArrowRight size={18} /></Link>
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
              <span className="section-label">For Organizations</span>
              <h2 className="section-title">The <span className="text-gradient">Wellness Index</span></h2>
              <p className="section-subtitle">Quantify your organization's health with a single, actionable metric.</p>
            </div>
          </ScrollReveal>
          <div className="wi__grid">
            {[
              { icon: BarChart3, title: 'Aggregate Insights', desc: 'See organization-wide wellness scores with department breakdowns and trend analysis.' },
              { icon: Users, title: 'Team Analytics', desc: 'Compare wellness across teams, identify at-risk groups, and allocate resources effectively.' },
              { icon: Trophy, title: 'Gamification', desc: 'Team challenges, leaderboards, and wellness streaks to boost engagement and participation.' },
              { icon: Target, title: 'Goal Tracking', desc: 'Set organizational wellness targets and track progress with real-time dashboards.' },
              { icon: TrendingUp, title: 'ROI Measurement', desc: 'Correlate wellness improvements with productivity, absenteeism, and satisfaction metrics.' },
              { icon: Sparkles, title: 'AI Recommendations', desc: 'AI-powered suggestions for policies, programs, and interventions based on your data.' },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="wi-card glass">
                  <item.icon size={24} className="wi-card__icon" />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
