import { BookOpenCheck, Brain, RectangleEllipsis } from 'lucide-react';

/**
 * INFO_LAYOUT is an array of objects that contains the title, icon, and paragraph for the info layout.
 * @type {Object[]}
 * @property {string} title - The title of the info layout.
 * @property {React.ReactNode} icon - The icon of the info layout.
 * @property {string} paragraph - The paragraph of the info layout.
 */

export const INFO_LAYOUT = [
  {
    title: 'Tailored Diplomas',
    icon: Brain,
    paragraph: 'Choose from specialized tracks like Frontend, Backend, and Mobile Development.',
  },
  {
    title: 'Focused Exams',
    icon: BookOpenCheck,
    paragraph: 'Access topic-specific tests including HTML, CSS, JavaScript, and more.',
  },
  {
    title: 'Smart Multi-Step Forms',
    icon: RectangleEllipsis,
    paragraph: 'Choose from specialized tracks like Frontend, Backend, and Mobile Development.',
  },
];
