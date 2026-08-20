import type {
  Therapist,
  Review,
  Appointment,
  MentalHealthTest,
  WellnessItem,
  SubscriptionPlan,
  User,
  MoodEntry,
  ChatMessage,
} from './types';

const avatars = [
  'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=256&h=256&fit=crop',
  'https://images.pexels.com/photos/5214997/pexels-photo-5214997.jpeg?auto=compress&cs=tinysrgb&w=256&h=256&fit=crop',
  'https://images.pexels.com/photos/5215015/pexels-photo-5215015.jpeg?auto=compress&cs=tinysrgb&w=256&h=256&fit=crop',
  'https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?auto=compress&cs=tinysrgb&w=256&h=256&fit=crop',
  'https://images.pexels.com/photos/5214996/pexels-photo-5214996.jpeg?auto=compress&cs=tinysrgb&w=256&h=256&fit=crop',
  'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=256&h=256&fit=crop',
];

const covers = [
  'https://images.pexels.com/photos/3771074/pexels-photo-3771074.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3771066/pexels-photo-3771066.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3759032/pexels-photo-3759032.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3771087/pexels-photo-3771087.jpeg?auto=compress&cs=tinysrgb&w=800',
];

export const therapists: Therapist[] = [
  {
    id: 't1',
    name: 'Dr. Amira Hassan',
    title: 'Clinical Psychologist',
    specialties: ['Anxiety', 'Depression', 'Stress Management'],
    experienceYears: 12,
    rating: 4.9,
    reviewCount: 248,
    pricePerSession: 65,
    languages: ['English', 'Arabic'],
    avatar: avatars[0],
    bio: 'Dr. Amira is a licensed clinical psychologist with over a decade of experience helping individuals navigate anxiety, depression, and life transitions. She blends evidence-based cognitive behavioral therapy with a warm, person-centered approach.',
    qualifications: ['PhD Clinical Psychology — Cairo University', 'CBT Certified — Beck Institute', 'EMDR Practitioner'],
    availableSlots: ['Today 6:30 PM', 'Tomorrow 11:00 AM', 'Wed 4:00 PM', 'Thu 7:00 PM'],
    nextAvailable: 'Today 6:30 PM',
    verified: true,
    totalSessions: 3200,
  },
  {
    id: 't2',
    name: 'Dr. Omar Khalil',
    title: 'Psychiatrist & Therapist',
    specialties: ['Depression', 'ADHD', 'Bipolar Disorder'],
    experienceYears: 15,
    rating: 4.8,
    reviewCount: 312,
    pricePerSession: 80,
    languages: ['English', 'Arabic', 'French'],
    avatar: avatars[1],
    bio: 'Dr. Omar is a board-certified psychiatrist specializing in mood and attention disorders. He integrates medication management with supportive psychotherapy for holistic care.',
    qualifications: ['MD Psychiatry — Johns Hopkins', 'Board Certified — ABPN', 'Fellowship in Mood Disorders'],
    availableSlots: ['Tomorrow 9:00 AM', 'Wed 1:00 PM', 'Fri 5:00 PM'],
    nextAvailable: 'Tomorrow 9:00 AM',
    verified: true,
    totalSessions: 4100,
  },
  {
    id: 't3',
    name: 'Dr. Lina Farouk',
    title: 'Marriage & Family Therapist',
    specialties: ['Relationships', 'Family', 'Couples Therapy'],
    experienceYears: 9,
    rating: 4.9,
    reviewCount: 187,
    pricePerSession: 55,
    languages: ['English', 'Arabic'],
    avatar: avatars[2],
    bio: 'Dr. Lina helps couples and families rebuild trust, improve communication, and reconnect. Her approach draws on the Gottman Method and emotionally focused therapy.',
    qualifications: ['MA Marriage & Family Therapy', 'Gottman Level 3 Certified', 'EFT Trained'],
    availableSlots: ['Today 8:00 PM', 'Thu 6:00 PM', 'Sat 11:00 AM'],
    nextAvailable: 'Today 8:00 PM',
    verified: true,
    totalSessions: 2100,
  },
  {
    id: 't4',
    name: 'Dr. Sara Mansour',
    title: 'Counseling Psychologist',
    specialties: ['Trauma', 'PTSD', 'Self-Esteem'],
    experienceYears: 7,
    rating: 4.7,
    reviewCount: 142,
    pricePerSession: 50,
    languages: ['English'],
    avatar: avatars[3],
    bio: 'Dr. Sara creates a safe, trauma-informed space for healing. She specializes in PTSD recovery and rebuilding self-worth through strength-based therapy.',
    qualifications: ['MA Counseling Psychology', 'Trauma-Focused CBT Certified', 'Somatic Experiencing Trainee'],
    availableSlots: ['Tomorrow 2:00 PM', 'Fri 10:00 AM', 'Sat 3:00 PM'],
    nextAvailable: 'Tomorrow 2:00 PM',
    verified: true,
    totalSessions: 1600,
  },
  {
    id: 't5',
    name: 'Dr. Karim Adel',
    title: 'Cognitive Behavioral Therapist',
    specialties: ['OCD', 'Phobias', 'Insomnia'],
    experienceYears: 11,
    rating: 4.8,
    reviewCount: 203,
    pricePerSession: 70,
    languages: ['English', 'Arabic'],
    avatar: avatars[4],
    bio: 'Dr. Karim uses structured CBT and exposure therapy to help clients overcome OCD, phobias, and sleep difficulties with measurable progress.',
    qualifications: ['MSc CBT — Oxford', 'ERP Certified', 'Sleep Therapy Specialist'],
    availableSlots: ['Today 5:00 PM', 'Wed 7:00 PM', 'Fri 1:00 PM'],
    nextAvailable: 'Today 5:00 PM',
    verified: true,
    totalSessions: 2800,
  },
  {
    id: 't6',
    name: 'Dr. Nour El-Din',
    title: 'Child & Adolescent Psychologist',
    specialties: ['Teen Counseling', 'School Stress', 'Behavior'],
    experienceYears: 8,
    rating: 4.9,
    reviewCount: 156,
    pricePerSession: 60,
    languages: ['English', 'Arabic'],
    avatar: avatars[5],
    bio: 'Dr. Nour works with children and teens, helping families understand behavior, manage school stress, and build emotional resilience early.',
    qualifications: ['MA Child Psychology', 'Play Therapy Certified', 'ADHD Specialist'],
    availableSlots: ['Tomorrow 4:00 PM', 'Thu 5:00 PM', 'Sat 9:00 AM'],
    nextAvailable: 'Tomorrow 4:00 PM',
    verified: true,
    totalSessions: 1900,
  },
];

export const reviews: Review[] = [
  { id: 'r1', therapistId: 't1', author: 'Mona A.', avatar: avatars[2], rating: 5, date: '2 days ago', comment: 'Dr. Amira completely changed how I handle anxiety. I finally feel in control of my thoughts again.' },
  { id: 'r2', therapistId: 't1', author: 'Yousef K.', avatar: avatars[1], rating: 5, date: '1 week ago', comment: 'Warm, attentive, and incredibly insightful. Best therapy experience I have had.' },
  { id: 'r3', therapistId: 't1', author: 'Salma R.', avatar: avatars[3], rating: 4, date: '2 weeks ago', comment: 'Very professional. Sessions are structured but never feel rushed.' },
  { id: 'r4', therapistId: 't2', author: 'Ahmed T.', avatar: avatars[4], rating: 5, date: '3 days ago', comment: 'Dr. Omar helped me find the right balance with medication. Life-changing.' },
  { id: 'r5', therapistId: 't2', author: 'Reem S.', avatar: avatars[0], rating: 5, date: '1 week ago', comment: 'Knowledgeable and compassionate. Highly recommend for mood disorders.' },
  { id: 'r6', therapistId: 't3', author: 'Hana & Omar', avatar: avatars[5], rating: 5, date: '5 days ago', comment: 'Saved our marriage. We learned how to actually listen to each other.' },
  { id: 'r7', therapistId: 't3', author: 'Layla M.', avatar: avatars[2], rating: 5, date: '2 weeks ago', comment: 'Dr. Lina is a miracle for families. So patient and fair.' },
];

export const appointments: Appointment[] = [
  { id: 'a1', therapistId: 't1', therapistName: 'Dr. Amira Hassan', therapistAvatar: avatars[0], date: 'Today', time: '6:30 PM', type: 'video', status: 'upcoming', topic: 'Anxiety management follow-up' },
  { id: 'a2', therapistId: 't5', therapistName: 'Dr. Karim Adel', therapistAvatar: avatars[4], date: 'Aug 22', time: '5:00 PM', type: 'voice', status: 'upcoming', topic: 'Sleep routine review' },
  { id: 'a3', therapistId: 't1', therapistName: 'Dr. Amira Hassan', therapistAvatar: avatars[0], date: 'Aug 12', time: '6:30 PM', type: 'video', status: 'completed', topic: 'CBT session 4' },
  { id: 'a4', therapistId: 't3', therapistName: 'Dr. Lina Farouk', therapistAvatar: avatars[2], date: 'Aug 5', time: '8:00 PM', type: 'chat', status: 'completed', topic: 'Relationship check-in' },
  { id: 'a5', therapistId: 't5', therapistName: 'Dr. Karim Adel', therapistAvatar: avatars[4], date: 'Jul 28', time: '5:00 PM', type: 'video', status: 'completed', topic: 'Exposure therapy' },
];

export const dailyQuote = {
  text: 'You don\'t have to control your thoughts. You just have to stop letting them control you.',
  author: 'Dan Millman',
};

export const moodQuotes: Record<string, string> = {
  great: 'Love that for you. Hold onto this feeling — it\'s worth savoring.',
  good: 'A good day is a win. Let\'s keep the momentum going.',
  okay: 'Okay is enough. Steady days build strong foundations.',
  low: 'Low days are valid too. Be gentle with yourself today.',
  rough: 'Rough days don\'t define you. You\'re still here, and that matters.',
};

export const sampleChat: ChatMessage[] = [
  { id: 'm1', sender: 'therapist', text: 'Hi! I\'m here whenever you\'re ready to talk. How are you feeling today?', time: '6:25 PM' },
  { id: 'm2', sender: 'user', text: 'I\'ve been feeling a bit overwhelmed with work lately.', time: '6:26 PM' },
  { id: 'm3', sender: 'therapist', text: 'That sounds really understandable. Can you tell me more about what\'s been overwhelming you?', time: '6:27 PM' },
  { id: 'm4', sender: 'user', text: 'It\'s just deadlines and pressure from everywhere at once.', time: '6:28 PM' },
  { id: 'm5', sender: 'therapist', text: 'Pressure from every direction is exhausting. Let\'s work on a way to break that down together.', time: '6:29 PM' },
];

export const mentalHealthTests: MentalHealthTest[] = [
  {
    id: 'anxiety',
    title: 'Anxiety Assessment',
    description: 'Understand your anxiety levels over the past two weeks.',
    icon: 'Brain',
    color: 'from-primary-400 to-primary-600',
    scoring: { min: 0, max: 21, bands: [
      { label: 'Minimal', range: [0, 4], color: '#1bb35f' },
      { label: 'Mild', range: [5, 9], color: '#fbbf24' },
      { label: 'Moderate', range: [10, 14], color: '#f59e0b' },
      { label: 'Severe', range: [15, 21], color: '#ef4444' },
    ] },
    questions: [
      { id: 'q1', text: 'Feeling nervous, anxious, or on edge', options: problemOptions() },
      { id: 'q2', text: 'Not being able to stop or control worrying', options: problemOptions() },
      { id: 'q3', text: 'Worrying too much about different things', options: problemOptions() },
      { id: 'q4', text: 'Trouble relaxing', options: problemOptions() },
      { id: 'q5', text: 'Being so restless that it\'s hard to sit still', options: problemOptions() },
      { id: 'q6', text: 'Becoming easily annoyed or irritable', options: problemOptions() },
      { id: 'q7', text: 'Feeling afraid as if something awful might happen', options: problemOptions() },
    ],
  },
  {
    id: 'stress',
    title: 'Stress Level Test',
    description: 'Measure your perceived stress over the last month.',
    icon: 'Activity',
    color: 'from-teal-400 to-teal-600',
    scoring: { min: 0, max: 40, bands: [
      { label: 'Low', range: [0, 13], color: '#1bb35f' },
      { label: 'Moderate', range: [14, 26], color: '#fbbf24' },
      { label: 'High', range: [27, 40], color: '#ef4444' },
    ] },
    questions: [
      { id: 'q1', text: 'How often have you felt unable to control important things?', options: frequencyOptions() },
      { id: 'q2', text: 'How often have you felt confident about your ability to handle problems?', options: frequencyOptionsReversed() },
      { id: 'q3', text: 'How often have you felt things were going your way?', options: frequencyOptionsReversed() },
      { id: 'q4', text: 'How often have you felt difficulties piling up so high you couldn\'t overcome them?', options: frequencyOptions() },
      { id: 'q5', text: 'How often have you been angered by things outside your control?', options: frequencyOptions() },
      { id: 'q6', text: 'How often have you felt nervous or stressed?', options: frequencyOptions() },
      { id: 'q7', text: 'How often have you been able to control irritations in your life?', options: frequencyOptionsReversed() },
      { id: 'q8', text: 'How often have you felt on top of things?', options: frequencyOptionsReversed() },
    ],
  },
  {
    id: 'mood',
    title: 'Mood Assessment',
    description: 'Reflect on your emotional wellbeing this week.',
    icon: 'Smile',
    color: 'from-primary-300 to-teal-500',
    scoring: { min: 0, max: 27, bands: [
      { label: 'Low mood', range: [0, 9], color: '#ef4444' },
      { label: 'Moderate mood', range: [10, 18], color: '#fbbf24' },
      { label: 'Good mood', range: [19, 27], color: '#1bb35f' },
    ] },
    questions: [
      { id: 'q1', text: 'I have felt cheerful and in good spirits', options: moodOptions() },
      { id: 'q2', text: 'I have felt calm and relaxed', options: moodOptions() },
      { id: 'q3', text: 'I have felt active and vigorous', options: moodOptions() },
      { id: 'q4', text: 'I woke up feeling fresh and rested', options: moodOptions() },
      { id: 'q5', text: 'My daily life has been filled with things that interest me', options: moodOptions() },
      { id: 'q6', text: 'I have felt optimistic about the future', options: moodOptions() },
      { id: 'q7', text: 'I have felt useful and needed', options: moodOptions() },
      { id: 'q8', text: 'I have felt close to people around me', options: moodOptions() },
      { id: 'q9', text: 'I have felt able to handle problems', options: moodOptions() },
    ],
  },
];

function problemOptions() {
  return [
    { label: 'Not at all', value: 0 },
    { label: 'Several days', value: 1 },
    { label: 'More than half the days', value: 2 },
    { label: 'Nearly every day', value: 3 },
  ];
}
function frequencyOptions() {
  return [
    { label: 'Never', value: 0 },
    { label: 'Almost never', value: 1 },
    { label: 'Sometimes', value: 2 },
    { label: 'Fairly often', value: 3 },
    { label: 'Very often', value: 4 },
  ];
}
function frequencyOptionsReversed() {
  return [
    { label: 'Never', value: 4 },
    { label: 'Almost never', value: 3 },
    { label: 'Sometimes', value: 2 },
    { label: 'Fairly often', value: 1 },
    { label: 'Very often', value: 0 },
  ];
}
function moodOptions() {
  return [
    { label: 'At no time', value: 0 },
    { label: 'Some of the time', value: 1 },
    { label: 'Less than half', value: 2 },
    { label: 'More than half', value: 3 },
    { label: 'All of the time', value: 4 },
  ];
}

export const wellnessItems: WellnessItem[] = [
  {
    id: 'w1', type: 'article', title: 'Understanding Anxiety: A Gentle Guide', category: 'Anxiety', duration: '7 min read',
    cover: covers[0], author: 'Labeih Care Editorial',
    description: 'A compassionate overview of what anxiety is, why it happens, and practical first steps.',
    body: 'Anxiety is your brain\'s way of reacting to stress and alerting you to danger. Everyone feels anxious now and then — it\'s a natural response. But when those feelings become persistent, overwhelming, or interfere with daily life, it may be time to seek support.\n\nThe good news: anxiety is highly treatable. Therapy, lifestyle changes, and sometimes medication can make a profound difference. The first step is recognizing the signs and giving yourself permission to ask for help.\n\nStart small: name what you\'re feeling, breathe deeply for two minutes, and reach out to someone you trust.',
  },
  {
    id: 'w2', type: 'article', title: '5 Habits That Quietly Build Resilience', category: 'Self-Care', duration: '6 min read',
    cover: covers[1], author: 'Dr. Amira Hassan',
    description: 'Small, repeatable habits that compound into emotional strength over time.',
    body: 'Resilience isn\'t a trait you\'re born with — it\'s a skill you build. Here are five habits that quietly strengthen it:\n\n1. Name your emotions. Labelling reduces their intensity.\n2. Move your body daily. Even 15 minutes helps regulate stress.\n3. Sleep on a schedule. Consistency matters more than total hours.\n4. Reach out weekly. Connection is medicine.\n5. Reframe setbacks as data, not verdicts.',
  },
  {
    id: 'w3', type: 'video', title: 'Guided Meditation for Beginners', category: 'Meditation', duration: '12 min',
    cover: covers[2], author: 'Labeih Care Studio',
    description: 'A calm, beginner-friendly guided meditation to settle your mind.',
  },
  {
    id: 'w4', type: 'meditation', title: 'Body Scan for Deep Relaxation', category: 'Meditation', duration: '15 min',
    cover: covers[3], author: 'Labeih Care Studio',
    description: 'Release tension you didn\'t know you were holding with this full body scan.',
    steps: [
      { title: 'Settle in', detail: 'Lie down comfortably, close your eyes, and take three slow breaths.' },
      { title: 'Bring attention to your feet', detail: 'Notice any sensation, tension, or warmth. Don\'t change anything — just observe.' },
      { title: 'Move upward slowly', detail: 'Let your attention travel from feet to legs, hips, stomach, chest, arms, neck, and head.' },
      { title: 'Release as you go', detail: 'With each exhale, invite the area you\'re focused on to soften.' },
      { title: 'Rest in stillness', detail: 'When you reach the top of your head, rest in the feeling of your whole body at once.' },
    ],
  },
  {
    id: 'w5', type: 'meditation', title: '4-7-8 Breathing for Calm', category: 'Breathing', duration: '5 min',
    cover: covers[4], author: 'Labeih Care Studio',
    description: 'A simple breathing technique that activates your body\'s natural calm response.',
    steps: [
      { title: 'Inhale for 4', detail: 'Breathe in quietly through your nose for 4 seconds.' },
      { title: 'Hold for 7', detail: 'Hold your breath gently for 7 seconds.' },
      { title: 'Exhale for 8', detail: 'Breathe out through your mouth with a soft sound for 8 seconds.' },
      { title: 'Repeat', detail: 'Complete 4 cycles. Notice your body settling with each round.' },
    ],
  },
  {
    id: 'w6', type: 'program', title: '21-Day Stress Reset', category: 'Program', duration: '21 days',
    cover: covers[5], author: 'Labeih Care Team',
    description: 'A guided three-week program to lower stress and rebuild daily balance.',
    steps: [
      { title: 'Week 1 — Awareness', detail: 'Track your stress triggers and learn to recognize your early warning signs.' },
      { title: 'Week 2 — Regulation', detail: 'Introduce breathing, movement, and sleep routines that calm your nervous system.' },
      { title: 'Week 3 — Integration', detail: 'Build sustainable habits and a personalized stress-reduction toolkit.' },
    ],
  },
  {
    id: 'w7', type: 'video', title: 'Understanding Your Triggers', category: 'Self-Care', duration: '18 min',
    cover: covers[0], author: 'Dr. Sara Mansour',
    description: 'Learn to identify emotional triggers and respond instead of react.',
  },
  {
    id: 'w8', type: 'article', title: 'The Science of Sleep and Mood', category: 'Wellbeing', duration: '8 min read',
    cover: covers[1], author: 'Labeih Care Editorial',
    description: 'How sleep and mental health are deeply connected — and what to do about it.',
    body: 'Sleep and mental health share a two-way street. Poor sleep worsens mood, anxiety, and focus — and mental health struggles often disrupt sleep.\n\nAim for 7-9 hours, keep a consistent bedtime, limit screens an hour before sleep, and get morning sunlight. If racing thoughts keep you up, try writing them down before bed to offload them.',
  },
];

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'free', name: 'Basic', priceMonthly: 0, priceYearly: 0, tagline: 'Get started with essential support',
    features: ['1 consultation / month', 'AI assistant (limited)', 'Wellness library access', 'Mood tracking'],
    highlighted: false,
  },
  {
    id: 'plus', name: 'Plus', priceMonthly: 29, priceYearly: 290, tagline: 'For ongoing mental wellness',
    features: ['4 consultations / month', 'Unlimited AI assistant', 'All mental health tests', 'Progress analytics', 'Priority booking'],
    highlighted: true,
  },
  {
    id: 'unlimited', name: 'Unlimited', priceMonthly: 79, priceYearly: 790, tagline: 'Comprehensive care, unlimited',
    features: ['Unlimited consultations', 'Unlimited AI assistant', 'All tests + analytics', 'Exclusive wellness programs', 'Dedicated care coordinator', 'Family sharing (up to 3)'],
    highlighted: false,
  },
];

export const demoUser: User = {
  id: 'u1',
  name: 'Aisha Mahmoud',
  email: 'aisha@example.com',
  phone: '+20 100 555 0199',
  avatar: avatars[2],
  isPremium: true,
  isDemo: false,
  joinedDate: 'March 2025',
};

export const initialMoodEntries: MoodEntry[] = [
  { id: 'me1', level: 'good', note: 'Productive day at work', date: 'Aug 18' },
  { id: 'me2', level: 'okay', note: 'A bit tired', date: 'Aug 17' },
  { id: 'me3', level: 'great', note: 'Loved the morning walk', date: 'Aug 16' },
  { id: 'me4', level: 'low', note: 'Stressful meeting', date: 'Aug 15' },
  { id: 'me5', level: 'good', note: 'Slept well', date: 'Aug 14' },
  { id: 'me6', level: 'okay', note: '', date: 'Aug 13' },
  { id: 'me7', level: 'rough', note: 'Hard day', date: 'Aug 12' },
];

export const initialTestResults = [
  { id: 'tr1', testId: 'anxiety', testTitle: 'Anxiety Assessment', score: 8, band: 'Mild', color: '#fbbf24', date: 'Aug 18' },
  { id: 'tr2', testId: 'anxiety', testTitle: 'Anxiety Assessment', score: 12, band: 'Moderate', color: '#f59e0b', date: 'Aug 4' },
  { id: 'tr3', testId: 'anxiety', testTitle: 'Anxiety Assessment', score: 15, band: 'Severe', color: '#ef4444', date: 'Jul 20' },
  { id: 'tr4', testId: 'stress', testTitle: 'Stress Level Test', score: 22, band: 'Moderate', color: '#fbbf24', date: 'Aug 16' },
  { id: 'tr5', testId: 'stress', testTitle: 'Stress Level Test', score: 29, band: 'High', color: '#ef4444', date: 'Jul 30' },
  { id: 'tr6', testId: 'mood', testTitle: 'Mood Assessment', score: 21, band: 'Good mood', color: '#1bb35f', date: 'Aug 15' },
  { id: 'tr7', testId: 'mood', testTitle: 'Mood Assessment', score: 14, band: 'Moderate mood', color: '#fbbf24', date: 'Aug 1' },
];

// Admin analytics sample
export const adminStats = {
  totalUsers: 48230,
  activeTherapists: 312,
  sessionsThisMonth: 12480,
  revenueThisMonth: 286400,
  userGrowth: [12, 18, 22, 30, 35, 42, 48, 55, 61, 68, 74, 82],
  sessionsByType: { video: 62, voice: 23, chat: 15 },
  topTherapists: [
    { name: 'Dr. Omar Khalil', sessions: 412, rating: 4.8 },
    { name: 'Dr. Amira Hassan', sessions: 389, rating: 4.9 },
    { name: 'Dr. Karim Adel', sessions: 341, rating: 4.8 },
    { name: 'Dr. Lina Farouk', sessions: 298, rating: 4.9 },
  ],
};

export const allSpecialties = [
  'Anxiety', 'Depression', 'Stress Management', 'Relationships', 'Trauma', 'PTSD',
  'OCD', 'Phobias', 'Insomnia', 'ADHD', 'Bipolar Disorder', 'Family', 'Couples Therapy',
  'Teen Counseling', 'Self-Esteem', 'School Stress', 'Behavior',
];
