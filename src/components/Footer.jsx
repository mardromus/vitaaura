import { Link } from 'react-router-dom';
import { Sparkles, Heart, Shield, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

export default function Footer() {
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
            <p className="footer__desc">Where cutting-edge science meets ancient wisdom. Your personalized path to holistic wellness, powered by AI and rooted in Ayurveda.</p>
            <div className="footer__badges">
              <span className="footer__badge"><Shield size={14} /> Encrypted</span>
              <span className="footer__badge"><Shield size={14} /> Secure</span>
              <span className="footer__badge"><Shield size={14} /> Private</span>
            </div>
          </div>

          <div className="footer__col">
            <h4>Platform</h4>
            <Link to="/assessment">Wellness Assessment</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/healer">AI Healer Chat</Link>
            <Link to="/recommendations">Recommendations</Link>
            <Link to="/booking">Book a Scan</Link>
          </div>

          <div className="footer__col">
            <h4>Resources</h4>
            <Link to="/blog">Knowledge Hub</Link>
            <Link to="/about">Our Science</Link>
            <Link to="/services">Services</Link>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>

          <div className="footer__col">
            <h4>Contact</h4>
            <a href="mailto:contact@vitaaura.in"><Mail size={14} /> contact@vitaaura.in</a>
            <Link to="/about">About Us</Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 VitaAura. All rights reserved. Made with <Heart size={14} className="footer__heart" /> for your well-being.</p>
          <p className="footer__disclaimer">This platform provides wellness guidance only and is not a substitute for professional medical advice, diagnosis, or treatment.</p>
        </div>
      </div>
    </footer>
  );
}
