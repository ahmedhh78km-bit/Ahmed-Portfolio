import { Briefcase, CodeXml, Mail, MessageCircle, Phone } from 'lucide-react'

/**
 * Contact channels — all verified links.
 * Brand icons (GitHub/LinkedIn) are unavailable in lucide-react,
 * so generic icons are used instead.
 */
export const contactLinks = [
  {
    id: 'email',
    icon: Mail,
    label: 'Email',
    value: 'ahmedhh.78km@gmail.com',
    href: 'mailto:ahmedhh.78km@gmail.com',
    external: false,
  },
  {
    id: 'phone',
    icon: Phone,
    label: 'Phone',
    value: '01145238131',
    href: 'tel:+201145238131',
    external: false,
  },
  {
    id: 'whatsapp',
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat on WhatsApp',
    href: 'https://wa.me/201145238131',
    external: true,
  },
  {
    id: 'github',
    icon: CodeXml,
    label: 'GitHub',
    value: 'ahmedhh78km-bit',
    href: 'https://github.com/ahmedhh78km-bit',
    external: true,
  },
  {
    id: 'linkedin',
    icon: Briefcase,
    label: 'LinkedIn',
    value: 'ahmed-khairy',
    href: 'https://www.linkedin.com/in/ahmed-khairy-344950365',
    external: true,
  },
]
