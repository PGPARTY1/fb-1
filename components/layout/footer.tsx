import Link from 'next/link';
import { Github, Mail, Twitter, MessageCircle } from 'lucide-react';

const socials = [
  { name: 'Discord', href: '#', icon: MessageCircle },
  { name: 'Twitter/X', href: 'https://x.com', icon: Twitter },
  { name: 'GitHub', href: 'https://github.com', icon: Github },
  {
    name: 'Email',
    href: 'mailto:help@pookiestudios.in',
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 text-sm text-slate-300">
          <p className="font-semibold text-white">Pookie Studios</p>
          <p>
            © 2025 Pookie Studios. Independent game studio based in India. Built
            with Unreal Engine, late nights, and a lot of coffee.
          </p>
          <p className="text-white">help@pookiestudios.in</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {socials.map(({ name, href, icon: Icon }) => (
            <Link
              key={name}
              href={href}
              className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
            >
              <Icon size={16} />
              <span>{name}</span>
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

