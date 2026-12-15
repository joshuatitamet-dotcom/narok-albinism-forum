import { FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from 'react-icons/fa6'

const socials = [
  { name: 'Instagram', href: 'https://instagram.com/your-handle', Icon: FaInstagram },
  { name: 'TikTok', href: 'https://tiktok.com/@your-handle', Icon: FaTiktok },
  { name: 'X', href: 'https://x.com/your-handle', Icon: FaXTwitter },
  { name: 'YouTube', href: 'https://youtube.com/@your-handle', Icon: FaYoutube },
]

const styles = {
  light: 'bg-brand-800 text-white hover:bg-brand-900',
  dark: 'bg-white text-brand-900 hover:bg-brand-100',
}

export default function SocialLinks({ variant = 'light' }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {socials.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 rounded-lg px-4 py-3 font-semibold ${styles[variant]}`}
          >
            <Icon aria-hidden="true" className="text-xl" />
            <span>{name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}