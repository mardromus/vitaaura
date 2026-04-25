export const quizQuestions = [
  // Physical Health (10)
  { id: 1, category: 'Physical Health', question: 'How would you describe your body frame?', type: 'choice', options: [
    { text: 'Thin, light, tall or short', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Medium, athletic build', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Broad, solid, sturdy', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 2, category: 'Physical Health', question: 'How is your skin typically?', type: 'choice', options: [
    { text: 'Dry, rough, cool to touch', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Warm, slightly oily, prone to redness', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Soft, smooth, slightly oily', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 3, category: 'Physical Health', question: 'How would you describe your appetite?', type: 'choice', options: [
    { text: 'Irregular — sometimes hungry, sometimes not', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Strong — I get irritable if I skip meals', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Steady — I can skip meals without much issue', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 4, category: 'Physical Health', question: 'How is your digestion?', type: 'choice', options: [
    { text: 'Tends to be gassy or bloated', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Strong but can cause heartburn', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Slow and heavy after meals', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 5, category: 'Physical Health', question: 'How do you sleep?', type: 'choice', options: [
    { text: 'Light sleeper, wake up easily', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Moderate — need 6-7 hours', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Deep, heavy sleeper — love sleeping in', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 6, category: 'Physical Health', question: 'How often do you exercise?', type: 'choice', options: [
    { text: 'Rarely or very light activity', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Regularly with competitive intensity', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Occasionally, prefer gentle movement', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 7, category: 'Physical Health', question: 'How is your body temperature preference?', type: 'choice', options: [
    { text: 'I feel cold easily and prefer warmth', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'I run hot and prefer cool environments', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'I tolerate most temperatures well', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 8, category: 'Physical Health', question: 'How would you describe your energy levels?', type: 'choice', options: [
    { text: 'Bursts of energy, then fatigued', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'High and focused throughout the day', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Steady but slow to start', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 9, category: 'Physical Health', question: 'How is your hair naturally?', type: 'choice', options: [
    { text: 'Dry, frizzy, or thin', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Fine, prone to early greying', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Thick, wavy, lustrous', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 10, category: 'Physical Health', question: 'Rate your overall physical vitality (1-10)', type: 'slider', min: 1, max: 10, defaultValue: 5, scores: { physical: 1 } },

  // Mental & Emotional (10)
  { id: 11, category: 'Mental & Emotional', question: 'How would you describe your mind?', type: 'choice', options: [
    { text: 'Quick, restless, imaginative', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Sharp, focused, analytical', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Calm, steady, contemplative', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 12, category: 'Mental & Emotional', question: 'When stressed, you tend to feel:', type: 'choice', options: [
    { text: 'Anxious, worried, fearful', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Irritable, frustrated, angry', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Withdrawn, unmotivated, stubborn', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 13, category: 'Mental & Emotional', question: 'How do you handle change?', type: 'choice', options: [
    { text: 'Embrace it but feel scattered', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Adapt if it makes logical sense', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Resist — I prefer routine', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 14, category: 'Mental & Emotional', question: 'Your memory is best described as:', type: 'choice', options: [
    { text: 'Quick to learn, quick to forget', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Sharp and precise', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Slow to learn, but never forget', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 15, category: 'Mental & Emotional', question: 'How would you describe your emotional baseline?', type: 'choice', options: [
    { text: 'Enthusiastic but prone to mood swings', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Passionate and driven', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Content, nurturing, patient', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 16, category: 'Mental & Emotional', question: 'How often do you feel overwhelmed?', type: 'choice', options: [
    { text: 'Frequently — my mind races', score: { vata: 3, pitta: 1, kapha: 0 } },
    { text: 'Sometimes — mainly under pressure', score: { vata: 1, pitta: 2, kapha: 0 } },
    { text: 'Rarely — I stay grounded', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 17, category: 'Mental & Emotional', question: 'Your decision-making style:', type: 'choice', options: [
    { text: 'Indecisive, change my mind often', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Quick, confident decisions', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Slow and deliberate', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 18, category: 'Mental & Emotional', question: 'How is your creativity?', type: 'choice', options: [
    { text: 'Highly creative but unfocused', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Creative with practical execution', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Prefer structure over creativity', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 19, category: 'Mental & Emotional', question: 'Your social style is:', type: 'choice', options: [
    { text: 'Talkative, makes friends easily, scattered', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Selective, goal-oriented relationships', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Loyal, few but deep friendships', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 20, category: 'Mental & Emotional', question: 'Rate your current stress level (1-10)', type: 'slider', min: 1, max: 10, defaultValue: 5, scores: { mental: 1 } },

  // Lifestyle & Diet (10)
  { id: 21, category: 'Lifestyle & Diet', question: 'Your daily routine is:', type: 'choice', options: [
    { text: 'Irregular — no fixed schedule', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Organized and time-managed', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Fixed routine, slow-paced', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 22, category: 'Lifestyle & Diet', question: 'What food do you naturally crave?', type: 'choice', options: [
    { text: 'Warm, comforting, soupy foods', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Cool, fresh, salads and raw foods', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Rich, sweet, heavy foods', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 23, category: 'Lifestyle & Diet', question: 'How much water do you drink daily?', type: 'choice', options: [
    { text: 'Often forget to drink water', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Plenty — always thirsty', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Moderate — drink when needed', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 24, category: 'Lifestyle & Diet', question: 'Your caffeine consumption:', type: 'choice', options: [
    { text: 'Need it to function but it makes me jittery', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Enjoy it, handle it well', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Can take it or leave it', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 25, category: 'Lifestyle & Diet', question: 'How many hours do you spend on screens daily?', type: 'choice', options: [
    { text: '8+ hours', score: { vata: 2, pitta: 1, kapha: 0 } },
    { text: '4-8 hours', score: { vata: 1, pitta: 1, kapha: 1 } },
    { text: 'Less than 4 hours', score: { vata: 0, pitta: 0, kapha: 2 } }
  ]},
  { id: 26, category: 'Lifestyle & Diet', question: 'Do you practice any mindfulness or meditation?', type: 'choice', options: [
    { text: 'Tried but can\'t sit still', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Yes, focused sessions', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Yes, naturally calm and reflective', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 27, category: 'Lifestyle & Diet', question: 'Your relationship with food:', type: 'choice', options: [
    { text: 'Eat irregularly, forget meals', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Eat on time, enjoy cooking', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Love food, tend to overeat', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 28, category: 'Lifestyle & Diet', question: 'How often do you spend time in nature?', type: 'choice', options: [
    { text: 'Rarely', score: { vata: 2, pitta: 1, kapha: 0 } },
    { text: 'Weekly', score: { vata: 0, pitta: 2, kapha: 1 } },
    { text: 'Daily', score: { vata: 0, pitta: 0, kapha: 2 } }
  ]},
  { id: 29, category: 'Lifestyle & Diet', question: 'Your sleep schedule is:', type: 'choice', options: [
    { text: 'Inconsistent — different every night', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Late to bed, moderate sleep', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Early to bed, long sleep', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 30, category: 'Lifestyle & Diet', question: 'Rate your diet quality (1-10)', type: 'slider', min: 1, max: 10, defaultValue: 5, scores: { lifestyle: 1 } },

  // Energy & Spiritual (10)
  { id: 31, category: 'Energy & Spiritual', question: 'How connected do you feel to your body?', type: 'choice', options: [
    { text: 'Often feel disconnected or "in my head"', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Very aware of my body signals', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Deeply grounded in my body', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 32, category: 'Energy & Spiritual', question: 'Do you experience energy fluctuations during the day?', type: 'choice', options: [
    { text: 'Yes — energy spikes and crashes', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Consistent high energy', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Consistently low-moderate energy', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 33, category: 'Energy & Spiritual', question: 'How often do you feel a sense of purpose?', type: 'choice', options: [
    { text: 'Searching for it constantly', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Strong sense of mission', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Content with where I am', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 34, category: 'Energy & Spiritual', question: 'Your relationship with nature/universe:', type: 'choice', options: [
    { text: 'Feel small and scattered in it', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Want to understand and master it', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Feel deeply connected to it', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 35, category: 'Energy & Spiritual', question: 'Do you practice breathing exercises (pranayama)?', type: 'choice', options: [
    { text: 'No, but I know I should', score: { vata: 2, pitta: 1, kapha: 0 } },
    { text: 'Sometimes, energizing ones', score: { vata: 0, pitta: 2, kapha: 1 } },
    { text: 'Yes, calming and regular', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 36, category: 'Energy & Spiritual', question: 'How sensitive are you to environments (noise, crowds)?', type: 'choice', options: [
    { text: 'Very sensitive — easily overstimulated', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Moderate — can handle most settings', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Not very — I\'m unflappable', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 37, category: 'Energy & Spiritual', question: 'How would you describe your intuition?', type: 'choice', options: [
    { text: 'Strong but hard to trust', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Logical — prefer facts over feelings', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Deep and reliable', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 38, category: 'Energy & Spiritual', question: 'Your dreams are usually:', type: 'choice', options: [
    { text: 'Vivid, flying, or fearful', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Intense, fiery, or competitive', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Calm, watery, or romantic', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 39, category: 'Energy & Spiritual', question: 'How do you recharge your energy?', type: 'choice', options: [
    { text: 'Solitude, rest, warm baths', score: { vata: 3, pitta: 0, kapha: 0 } },
    { text: 'Achievement, cool activities, nature', score: { vata: 0, pitta: 3, kapha: 0 } },
    { text: 'Socializing, music, gentle walks', score: { vata: 0, pitta: 0, kapha: 3 } }
  ]},
  { id: 40, category: 'Energy & Spiritual', question: 'Rate your spiritual/inner peace level (1-10)', type: 'slider', min: 1, max: 10, defaultValue: 5, scores: { energy: 1 } }
];

export const categories = ['Physical Health', 'Mental & Emotional', 'Lifestyle & Diet', 'Energy & Spiritual'];

export const doshaDescriptions = {
  vata: {
    name: 'Vata',
    element: 'Air + Ether',
    color: '#22D3EE',
    traits: 'Creative, quick-thinking, energetic, adaptable',
    imbalance: 'Anxiety, dry skin, irregular digestion, insomnia',
    advice: 'Warm foods, regular routine, grounding practices, oil massage'
  },
  pitta: {
    name: 'Pitta',
    element: 'Fire + Water',
    color: '#F97316',
    traits: 'Focused, ambitious, intelligent, strong digestion',
    imbalance: 'Inflammation, irritability, heartburn, skin rashes',
    advice: 'Cooling foods, moderate exercise, nature time, stress management'
  },
  kapha: {
    name: 'Kapha',
    element: 'Earth + Water',
    color: '#22C55E',
    traits: 'Stable, nurturing, patient, strong endurance',
    imbalance: 'Weight gain, lethargy, congestion, attachment',
    advice: 'Light & warm foods, vigorous exercise, new experiences, dry brushing'
  }
};
