import { Atom, Blocks, Braces, GitBranch, PenTool } from 'lucide-react'

/**
 * Learning journey milestones — horizontal timeline (desktop) / vertical (mobile).
 * Journey started in 2024; no individual completion dates are claimed.
 */
export const journey = {
  startYear: 2024,
  milestones: [
    {
      id: 'foundations',
      icon: Blocks,
      title: 'Frontend Foundations',
      technology: 'HTML5 & CSS3',
      description:
        'Started learning the fundamentals of building and styling web interfaces.',
    },
    {
      id: 'javascript',
      icon: Braces,
      title: 'JavaScript Development',
      technology: 'JavaScript',
      description:
        'Learned programming fundamentals and how to create interactive web experiences.',
    },
    {
      id: 'react',
      icon: Atom,
      title: 'Modern Frontend Development',
      technology: 'React',
      description:
        'Expanded into component-based development and building reusable user interfaces.',
    },
    {
      id: 'styling-types',
      icon: PenTool,
      title: 'Styling & Type Safety',
      technology: 'Tailwind CSS & TypeScript',
      description:
        'Explored efficient styling workflows and stronger type-safe development.',
    },
    {
      id: 'workflow',
      icon: GitBranch,
      title: 'Development Workflow',
      technology: 'Git & GitHub',
      description:
        'Learned version control and project management workflows.',
    },
  ],
}
