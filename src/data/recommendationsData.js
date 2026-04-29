import { Utensils, Dumbbell, Leaf, Brain, Hand } from 'lucide-react';

/** Base English recommendations — mirrored by locale overlays */
export const doshaRecommendations = {
  vata: [
    { category: 'Diet & Nutrition', icon: Utensils, color: '#22C55E', items: [
      { title: 'Favor Warm, Grounding Foods', desc: 'Include more cooked root vegetables, hearty soups, and stews to balance Vata\'s airy nature.', difficulty: 'Easy', time: 'Daily' },
      { title: 'Healthy Fats', desc: 'Incorporate ghee, olive oil, and avocados to lubricate joints and nourish the nervous system.', difficulty: 'Easy', time: 'Daily' },
      { title: 'Warming Spices', desc: 'Use ginger, cinnamon, cumin, and cardamom to stimulate digestion and warmth.', difficulty: 'Easy', time: 'Daily' },
      { title: 'Avoid Raw & Cold', desc: 'Minimize raw salads and ice-cold drinks which can increase Vata coldness and dryness.', difficulty: 'Medium', time: 'Daily' },
    ]},
    { category: 'Exercise & Yoga', icon: Dumbbell, color: '#3B82F6', items: [
      { title: 'Gentle, Grounding Yoga', desc: 'Focus on slow, steady poses like Mountain Pose, Tree Pose, and seated forward bends.', difficulty: 'Easy', time: '20 min' },
      { title: 'Walking', desc: 'A calm, unhurried walk in a peaceful environment to soothe the mind.', difficulty: 'Easy', time: '30 min' },
      { title: 'Tai Chi or Qigong', desc: 'Slow, fluid movements help center Vata energy without depleting it.', difficulty: 'Medium', time: '20 min' },
    ]},
    { category: 'Herbal Supplements', icon: Leaf, color: '#14B8A6', items: [
      { title: 'Ashwagandha', desc: 'A grounding adaptogen that calms the nervous system and supports stress resilience.', difficulty: 'Easy', time: 'Daily' },
      { title: 'Triphala', desc: 'Supports gentle digestion and regular elimination, which can be irregular in Vata.', difficulty: 'Easy', time: 'Daily' },
      { title: 'Brahmi', desc: 'Promotes mental clarity and calms an overactive, anxious mind.', difficulty: 'Easy', time: 'Daily' },
    ]},
    { category: 'Mindfulness & Meditation', icon: Brain, color: '#A78BFA', items: [
      { title: 'Nadi Shodhana (Alternate Nostril Breathing)', desc: 'Balances the left and right brain, instantly centering scattered Vata energy.', difficulty: 'Medium', time: '5 min' },
      { title: 'Guided Body Scan', desc: 'Brings awareness back to the physical body and grounds racing thoughts.', difficulty: 'Easy', time: '10 min' },
      { title: 'Consistent Routine', desc: 'Meditating at the exact same time every day provides necessary structure for Vata.', difficulty: 'Medium', time: '10 min' },
    ]},
    { category: 'Acupressure Points', icon: Hand, color: '#F472B6', items: [
      { title: 'Kidney 1 (Gushing Spring)', desc: 'On the sole of the foot. Massaging this point grounds energy and calms anxiety.', difficulty: 'Easy', time: '3 min' },
      { title: 'Yintang (Hall of Impression)', desc: 'Between the eyebrows. Gentle pressure here calms the mind and aids sleep.', difficulty: 'Easy', time: '2 min' },
      { title: 'Heart 7 (Spirit Gate)', desc: 'On the wrist crease, pinky side. Relieves insomnia, anxiety, and palpitations.', difficulty: 'Easy', time: '3 min' },
    ]},
  ],
  pitta: [
    { category: 'Diet & Nutrition', icon: Utensils, color: '#22C55E', items: [
      { title: 'Favor Cooling Foods', desc: 'Include more cucumber, coconut, leafy greens, and sweet fruits.', difficulty: 'Easy', time: 'Daily' },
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
  ],
  kapha: [
    { category: 'Diet & Nutrition', icon: Utensils, color: '#22C55E', items: [
      { title: 'Favor Warm, Light Foods', desc: 'Choose baked, broiled, or steamed foods over heavy, fried, or oily meals.', difficulty: 'Medium', time: 'Daily' },
      { title: 'Pungent, Bitter, Astringent', desc: 'Include leafy greens, legumes, and plenty of spices to invigorate Kapha.', difficulty: 'Easy', time: 'Daily' },
      { title: 'Ginger Tea', desc: 'Drink warm ginger tea throughout the day to stimulate sluggish digestion.', difficulty: 'Easy', time: 'Daily' },
      { title: 'Light Breakfast', desc: 'Kapha digestion is slow in the morning. Opt for fresh fruit or just hot tea.', difficulty: 'Medium', time: 'Daily' },
    ]},
    { category: 'Exercise & Yoga', icon: Dumbbell, color: '#3B82F6', items: [
      { title: 'Vigorous Exercise', desc: 'Running, cycling, or high-intensity interval training (HIIT) helps break Kapha stagnation.', difficulty: 'Hard', time: '40 min' },
      { title: 'Sun Salutations (Surya Namaskar)', desc: 'Perform at a brisk pace to generate heat, stimulate circulation, and energize the body.', difficulty: 'Medium', time: '15 min' },
      { title: 'Brisk Walking', desc: 'Walk quickly enough to break a sweat, ideally early in the morning.', difficulty: 'Medium', time: '30 min' },
    ]},
    { category: 'Herbal Supplements', icon: Leaf, color: '#14B8A6', items: [
      { title: 'Triphala', desc: 'Aids in gentle detoxification and supports healthy digestion and elimination.', difficulty: 'Easy', time: 'Daily' },
      { title: 'Tulsi (Holy Basil)', desc: 'Clears congestion, uplifts the mood, and invigorates Kapha energy.', difficulty: 'Easy', time: 'Daily' },
      { title: 'Guggulu', desc: 'Supports healthy weight management, joints, and cardiovascular health.', difficulty: 'Medium', time: 'Daily' },
    ]},
    { category: 'Mindfulness & Meditation', icon: Brain, color: '#A78BFA', items: [
      { title: 'Kapalabhati (Skull Shining Breath)', desc: 'Forceful exhalations clear the mind, energize the body, and remove sluggishness.', difficulty: 'Hard', time: '5 min' },
      { title: 'Walking Meditation', desc: 'Combines physical movement with mindfulness, preventing Kapha lethargy during practice.', difficulty: 'Medium', time: '15 min' },
      { title: 'Stimulating Visualization', desc: 'Visualize fire or bright sunlight to mentally energize and uplift your mood.', difficulty: 'Easy', time: '10 min' },
    ]},
    { category: 'Acupressure Points', icon: Hand, color: '#F472B6', items: [
      { title: 'Stomach 36 (Leg Three Miles)', desc: 'Below the knee. Boosts energy, immunity, and overall vitality.', difficulty: 'Easy', time: '3 min' },
      { title: 'Spleen 6 (Three Yin Intersection)', desc: 'Above the inner ankle. Helps resolve dampness and heaviness in the body.', difficulty: 'Medium', time: '3 min' },
      { title: 'Conception Vessel 17 (Sea of Tranquility)', desc: 'Center of the breastbone. Opens the chest and uplifts emotional heaviness.', difficulty: 'Easy', time: '2 min' },
    ]},
  ],
};
