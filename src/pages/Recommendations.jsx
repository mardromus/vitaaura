import { Utensils, Dumbbell, Leaf, Brain, Hand, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import './Recommendations.css';

const recommendations = [
  { category: 'Diet & Nutrition', icon: Utensils, color: '#22C55E', items: [
    { title: 'Favor Cooling Foods', desc: 'Based on your Pitta tendencies, include more cucumber, coconut, leafy greens, and sweet fruits.', difficulty: 'Easy', time: 'Daily' },
    { title: 'Reduce Spicy & Sour', desc: 'Minimize hot spices, vinegar, and fermented foods that aggravate Pitta fire.', difficulty: 'Medium', time: 'Daily' },
    { title: 'Add Turmeric Tea', desc: 'Golden milk with turmeric, cardamom, and warm milk supports digestion and reduces inflammation.', difficulty: 'Easy', time: '10 min' },
    { title: 'Eat Largest Meal at Lunch', desc: 'Your digestive fire (Agni) peaks at noon. Make lunch your most substantial meal.', difficulty: 'Easy', time: 'Daily' },
  ]},
  { category: 'Exercise & Yoga', icon: Dumbbell, color: '#3B82F6', items: [
    { title: 'Moon Salutation (Chandra Namaskar)', desc: 'A cooling yoga sequence that calms the nervous system and balances Pitta energy.', difficulty: 'Medium', time: '15 min' },
    { title: 'Swimming or Water Activities', desc: 'Water-based exercise naturally cools Pitta and provides full-body conditioning.', difficulty: 'Easy', time: '30 min' },
    { title: 'Evening Walk in Nature', desc: 'A gentle 20-minute walk during the cooling evening hours reduces accumulated heat.', difficulty: 'Easy', time: '20 min' },
  ]},
  { category: 'Herbal Supplements', icon: Leaf, color: '#14B8A6', items: [
    { title: 'Brahmi (Bacopa)', desc: 'Supports cognitive function, reduces anxiety, and calms Pitta-related mental intensity.', difficulty: 'Easy', time: 'Daily' },
    { title: 'Amalaki (Indian Gooseberry)', desc: 'Rich in vitamin C, balances all three doshas, and supports healthy digestion.', difficulty: 'Easy', time: 'Daily' },
    { title: 'Shatavari', desc: 'Cooling adaptogen that nourishes tissues, supports hormonal balance, and calms inflammation.', difficulty: 'Easy', time: 'Daily' },
  ]},
  { category: 'Mindfulness & Meditation', icon: Brain, color: '#A78BFA', items: [
    { title: 'Sheetali Pranayama (Cooling Breath)', desc: 'Curl your tongue, inhale through it, and exhale through the nose. Instantly cools the body and mind.', difficulty: 'Easy', time: '5 min' },
    { title: 'Loving-Kindness Meditation', desc: 'Cultivate compassion and patience to counter Pitta\'s tendency toward criticism and perfectionism.', difficulty: 'Medium', time: '15 min' },
    { title: 'Moonlight Meditation', desc: 'Practice meditation during the cooling evening hours, ideally facing the moon for Pitta balance.', difficulty: 'Easy', time: '10 min' },
  ]},
  { category: 'Acupressure Points', icon: Hand, color: '#F472B6', items: [
    { title: 'Pericardium 6 (Inner Gate)', desc: 'Three finger-widths below the wrist crease. Calms the heart, reduces anxiety, and aids digestion.', difficulty: 'Easy', time: '3 min' },
    { title: 'Liver 3 (Great Surge)', desc: 'Between big toe and second toe on top of foot. Smooths energy flow, reduces irritability.', difficulty: 'Easy', time: '3 min' },
    { title: 'Large Intestine 4 (Joining Valley)', desc: 'Web between thumb and index finger. Master point for pain relief and tension release.', difficulty: 'Easy', time: '3 min' },
  ]},
];

export default function Recommendations() {
  const [expandedCat, setExpandedCat] = useState(0);

  return (
    <div className="recs">
      <div className="bg-mesh-1" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollReveal>
          <div className="section-header" style={{ paddingTop: '2rem' }}>
            <span className="section-label">Personalized Plan</span>
            <h1 className="section-title">Your Wellness <span className="text-gradient">Recommendations</span></h1>
            <p className="section-subtitle">AI-generated guidance based on your assessment results and dosha profile.</p>
          </div>
        </ScrollReveal>

        <div className="recs__list">
          {recommendations.map((cat, ci) => (
            <ScrollReveal key={ci} delay={ci * 60}>
              <div className="recs__category glass">
                <button className="recs__cat-header" onClick={() => setExpandedCat(expandedCat === ci ? -1 : ci)}>
                  <div className="recs__cat-icon" style={{ '--rc': cat.color }}><cat.icon size={22} /></div>
                  <h2>{cat.category}</h2>
                  <span className="recs__cat-count">{cat.items.length} recommendations</span>
                  {expandedCat === ci ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedCat === ci && (
                  <div className="recs__items">
                    {cat.items.map((item, ii) => (
                      <div key={ii} className="recs__item">
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                        <div className="recs__item-meta">
                          <span className="badge badge-primary">{item.difficulty}</span>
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
