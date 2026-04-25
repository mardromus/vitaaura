import { Atom, Leaf, Fingerprint, Cpu, ShieldCheck, Wind, Flame, Mountain } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import './About.css';

const approach = [
  { title: 'Research-Based Assessments', desc: 'Our dosha analysis is grounded in classical Ayurvedic texts (Charaka Samhita, Sushruta Samhita) combined with modern wellness research.' },
  { title: 'Transparent AI', desc: 'Our AI uses your assessment responses to generate insights. It does not make medical diagnoses — it offers wellness guidance for self-awareness.' },
  { title: 'Continuous Learning', desc: 'Our algorithms are periodically updated based on user feedback and evolving wellness science to improve recommendation quality.' },
  { title: 'Open About Limitations', desc: 'We clearly state what our platform can and cannot do. We are a wellness tool, not a medical device or diagnostic system.' },
];

export default function About() {
  return (
    <div className="about">
      {/* Hero */}
      <section className="about-hero section">
        <div className="bg-mesh-1" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">Our Science</span>
              <h1 className="section-title" style={{ fontSize: 'var(--fs-6xl)' }}>
                Where <span className="text-gradient">Quantum Science</span> Meets Ancient Wisdom
              </h1>
              <p className="section-subtitle">We bridge the gap between cutting-edge bioenergetics and time-tested holistic healing traditions to deliver a truly personalized wellness experience.</p>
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
                <h2 className="section-title">Bioenergetic <span className="text-gradient">Science</span></h2>
                <p>Modern physics confirms that at the most fundamental level, humans are made of energy. Every cell produces electromagnetic fields — your heart generates the strongest, measurable several feet from the body.</p>
                <p>Our scanning approach is inspired by emerging concepts in bioenergetics. We analyze patterns in your self-reported data and assessment responses to identify areas where your wellness may benefit from attention.</p>
                <p><strong>Note:</strong> Our platform provides wellness guidance based on holistic principles. It is not a medical device and does not diagnose, treat, or cure any medical condition.</p>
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
                <h2 className="section-title">Ayurvedic <span className="text-gradient-warm">Intelligence</span></h2>
                <p>Ayurveda — "the science of life" — has mapped human constitution through doshas for over 5,000 years. Modern AI platforms now apply machine learning to analyze dosha imbalance, eating habits, and lifestyle to give tailored wellness solutions.</p>
                <p>Our 40-question assessment uses data-driven algorithms to map your responses to Ayurvedic profiles, determining your unique Prakriti (constitution) and Vikriti (current imbalance).</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="dosha-cards">
                <div className="dosha-card" style={{ '--dc': 'var(--clr-vata)' }}>
                  <Wind size={28} />
                  <h3>Vata</h3>
                  <p>Air + Ether</p>
                </div>
                <div className="dosha-card" style={{ '--dc': 'var(--clr-pitta)' }}>
                  <Flame size={28} />
                  <h3>Pitta</h3>
                  <p>Fire + Water</p>
                </div>
                <div className="dosha-card" style={{ '--dc': 'var(--clr-kapha)' }}>
                  <Mountain size={28} />
                  <h3>Kapha</h3>
                  <p>Earth + Water</p>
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
              <span className="section-label">Technology</span>
              <h2 className="section-title">AI-Powered <span className="text-gradient">Wellness Engine</span></h2>
              <p className="section-subtitle">Our technology stack combines modern AI/ML, secure cloud infrastructure, and validated health algorithms.</p>
            </div>
          </ScrollReveal>
          <div className="tech__grid">
            {[
              { icon: Cpu, title: 'Machine Learning', desc: 'TensorFlow & PyTorch models trained on wellness datasets for personalized recommendations.' },
              { icon: Fingerprint, title: 'Biometric Analysis', desc: 'Non-invasive scanning technology that reads electromagnetic and bioenergetic signatures.' },
              { icon: ShieldCheck, title: 'Security First', desc: 'End-to-end encryption for all health data. Your information is stored securely with Firebase and never shared with third parties.' },
              { icon: Atom, title: 'Quantum-Inspired', desc: 'Algorithms inspired by quantum coherence principles for holistic pattern recognition.' },
            ].map((t, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="tech-card glass">
                  <t.icon size={28} className="tech-card__icon" />
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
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
              <span className="section-label">Our Approach</span>
              <h2 className="section-title">Built on <span className="text-gradient">Integrity</span></h2>
              <p className="section-subtitle">We believe wellness technology should be honest about what it offers.</p>
            </div>
          </ScrollReveal>
          <div className="team__grid">
            {approach.map((a, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="team-card glass">
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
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
            <h3>Important Disclaimer</h3>
            <p>VitaAura provides wellness guidance and educational content only. Our assessments and recommendations are not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical concerns.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
