import {
  Building2,
  ChartNoAxesCombined,
  GraduationCap,
  School,
  Timer,
  UserRoundCheck,
  Users,
  Library,
  type LucideIcon,
} from 'lucide-react';

export const LANDING_NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Who joins us', href: '#community' },
  { label: 'Plans', href: '#plans' },
  { label: 'Feedback', href: '#feedback' },
];

export const LANDING_STATS = [
  { value: '10K+', label: 'Active learners' },
  { value: '500+', label: 'Practice exams' },
  { value: '120+', label: 'Partner institutions' },
  { value: '98%', label: 'Report better scores' },
];

export const LANDING_FEATURES: { title: string; paragraph: string; icon: LucideIcon }[] = [
  {
    title: 'Timed, real-feel exams',
    paragraph: 'Practice under the same time pressure you will face on exam day.',
    icon: Timer,
  },
  {
    title: 'Instant results',
    paragraph: 'Get graded the moment you finish, with a clear breakdown of every answer.',
    icon: UserRoundCheck,
  },
  {
    title: 'Track your progress',
    paragraph: 'Charts show your strengths and weak spots so you know what to study next.',
    icon: ChartNoAxesCombined,
  },
];

export const LANDING_AUDIENCES: { title: string; paragraph: string; icon: LucideIcon }[] = [
  {
    title: 'Teachers',
    paragraph: 'Build exams in minutes, assign them to your class, and see results instantly.',
    icon: GraduationCap,
  },
  {
    title: 'Schools',
    paragraph: 'Run consistent assessments across grades and departments from one place.',
    icon: School,
  },
  {
    title: 'Academies',
    paragraph: 'Offer diplomas and tracks with exams that match your curriculum.',
    icon: Library,
  },
  {
    title: 'Students',
    paragraph: 'Practice at your own pace and walk into every exam prepared.',
    icon: Users,
  },
  {
    title: 'Companies',
    paragraph: 'Screen candidates and upskill teams with skill-based assessments.',
    icon: Building2,
  },
];

export const LANDING_PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'For students getting started.',
    features: ['Limited practice exams', 'Instant grading', 'Basic progress tracking'],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: 'per month',
    description: 'For serious learners and teachers.',
    features: [
      'Unlimited practice exams',
      'Detailed analytics',
      'Create and share your own exams',
      'Priority support',
    ],
    highlighted: true,
  },
  {
    name: 'Institution',
    price: 'Custom',
    period: 'contact us',
    description: 'For schools, academies, and companies.',
    features: [
      'Everything in Pro',
      'Unlimited teachers and students',
      'Class and department management',
      'Dedicated onboarding',
    ],
    highlighted: false,
  },
];

export const LANDING_FEEDBACK = [
  {
    quote:
      'My students finally enjoy practicing. I set an exam up in ten minutes and had results before the bell rang.',
    name: 'Sara Ahmed',
    role: 'Math teacher',
  },
  {
    quote:
      'The progress charts showed me exactly which topics to review. My score went up two grades in a month.',
    name: 'Omar Khaled',
    role: 'Student',
  },
  {
    quote:
      'We moved all of our diploma assessments here. Consistent, fast, and easy for our staff to manage.',
    name: 'Nadia Hassan',
    role: 'Academy director',
  },
];
