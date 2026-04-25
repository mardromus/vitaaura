import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Brain, MessageCircle, Calendar, BookOpen, Users, Zap, Shield, Award, ChevronRight } from 'lucide-react';
import ParticleCanvas from '../components/ParticleCanvas';
import ScrollReveal from '../components/ScrollReveal';
import AnimatedCounter from '../components/AnimatedCounter';
import './Home.css';

const features = [
  { icon: Activity, title: 'Wellness Assessment', desc: '40-question guided quiz mapping your unique dosha constitution and energy profile.', link: '/assessment', color: '#14B8A6' },
  { icon: Brain, title: 'Smart Dashboard', desc: 'Real-time charts, scores, and AI-generated insights tracking your wellness journey.', link: '/dashboard', color: '#A78BFA' },
  { icon: MessageCircle, title: 'AI Healer Chat', desc: 'Converse with AI personas — Ayurvedic doctor, energy healer, or wellness coach.', link: '/healer', color: '#22D3EE' },
  { icon: Calendar, title: 'Book a Scan', desc: 'Schedule in-person wellness scans and consultations with our practitioners.', link: '/booking', color: '#F59E0B' },
  { icon: BookOpen, title: 'Knowledge Hub', desc: 'Expert-curated articles on Ayurveda, nutrition, acupressure, and energy medicine.', link: '/blog', color: '#F472B6' },
  { icon: Users, title: 'Org Wellness', desc: 'Wellness Index for teams — aggregate scores, leaderboards, and culture insights.', link: '/services', color: '#22C55E' },
];

const steps = [
  { num: '01', title: 'Create Profile', desc: 'Sign up and tell us about your health goals and lifestyle.' },
  { num: '02', title: 'Take Assessment', desc: 'Complete our guided 40-question dosha and energy quiz.' },
  { num: '03', title: 'Get Scanned', desc: 'Book a non-invasive bioenergetic scan at a center near you.' },
  { num: '04', title: 'Track & Thrive', desc: 'View your dashboard, follow AI recommendations, and grow.' },
];

const principles = [
  { icon: '🔬', title: 'Science-Backed', desc: 'Our assessments draw from established wellness research, Ayurvedic principles, and modern AI analysis.' },
  { icon: '🌿', title: 'Holistic Approach', desc: 'We consider physical, mental, emotional, and energetic dimensions of your well-being.' },
  { icon: '🤖', title: 'AI-Powered Insights', desc: 'Advanced algorithms analyze your responses to generate personalized wellness recommendations.' },
  { icon: '🔒', title: 'Privacy Focused', desc: 'Your health data is encrypted and stored securely. We never share your personal information.' },
];

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <ParticleCanvas />
        <div className="bg-mesh-1" />
        <div className="hero__content container">
          <div className="hero__badge">
            <Zap size={14} /> Quantum-Inspired Wellness Technology
          </div>
          <h1 className="hero__title">
            Discover Your <span className="text-gradient">Energy Blueprint</span>
          </h1>
          <p className="hero__subtitle">
            Where cutting-edge bioenergetics meets ancient Ayurvedic wisdom. Get personalized wellness insights through AI-powered assessments and non-invasive energy scans.
          </p>
          <div className="hero__actions">
            <Link to="/assessment" className="btn btn-glow btn-lg">
              Start Assessment <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn btn-secondary btn-lg">
              Explore the Science
            </Link>
          </div>
          <div className="hero__trust">
            <span><Shield size={14} /> Secure & Encrypted</span>
            <span><Shield size={14} /> Privacy First</span>
            <span><Award size={14} /> AI-Powered</span>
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
              <span className="section-label">Features</span>
              <h2 className="section-title">Everything You Need for <span className="text-gradient">Holistic Wellness</span></h2>
              <p className="section-subtitle">A comprehensive platform blending AI diagnostics, ancient healing modalities, and personalized guidance.</p>
            </div>
          </ScrollReveal>
          <div className="features__grid">
            {features.map((f, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <Link to={f.link} className="feature-card glass">
                  <div className="feature-card__icon" style={{ '--fc-color': f.color }}>
                    <f.icon size={24} />
                  </div>
                  <h3 className="feature-card__title">{f.title}</h3>
                  <p className="feature-card__desc">{f.desc}</p>
                  <span className="feature-card__link">Learn more <ChevronRight size={16} /></span>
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
              <span className="section-label">How It Works</span>
              <h2 className="section-title">Your Wellness Journey in <span className="text-gradient">4 Steps</span></h2>
            </div>
          </ScrollReveal>
          <div className="how__steps">
            {steps.map((s, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <div className="how__step">
                  <div className="how__step-num">{s.num}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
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
              <span className="section-label">Our Principles</span>
              <h2 className="section-title">What Sets Us <span className="text-gradient">Apart</span></h2>
              <p className="section-subtitle">Our platform is built on transparency, real science, and genuine care for your well-being.</p>
            </div>
          </ScrollReveal>
          <div className="testimonials__grid">
            {principles.map((p, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="testimonial-card glass">
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{p.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: '0.5rem' }}>{p.title}</h3>
                  <p className="testimonial-card__text" style={{ fontStyle: 'normal' }}>{p.desc}</p>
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
              <h2 className="section-title">Ready to Discover Your <span className="text-gradient">True Balance</span>?</h2>
              <p className="section-subtitle" style={{ margin: '0 auto 2rem' }}>Begin your personalized wellness journey today. No commitments, just insight.</p>
              <Link to="/assessment" className="btn btn-glow btn-lg">
                Start Free Assessment <ArrowRight size={20} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
