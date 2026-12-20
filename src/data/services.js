import { Code2, Gauge, MonitorSmartphone, PanelsTopLeft } from 'lucide-react'

/**
 * Services offered — rendered as an alternating editorial timeline.
 * `icon` is the Lucide component used inside each card.
 */
export const services = [
  {
    id: 'frontend-development',
    icon: Code2,
    title: 'Frontend Development',
    description:
      'Building modern, functional, and responsive web interfaces.',
  },
  {
    id: 'responsive-web-design',
    icon: MonitorSmartphone,
    title: 'Responsive Web Design',
    description:
      'Creating consistent experiences across desktop, tablet, and mobile devices.',
  },
  {
    id: 'ui-implementation',
    icon: PanelsTopLeft,
    title: 'UI Implementation',
    description:
      'Turning Figma designs into accurate, functional web interfaces.',
  },
  {
    id: 'website-optimization',
    icon: Gauge,
    title: 'Website Optimization',
    description:
      'Improving website performance and overall user experience.',
  },
]
