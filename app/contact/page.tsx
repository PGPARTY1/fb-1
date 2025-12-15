import Link from 'next/link';
import { Mail, MessageCircle, Twitter, Github } from 'lucide-react';
import { ContactForm } from '@/components/forms/contact-form';

type SearchParams = { reason?: string };

const reasonMap: Record<string, 'Publisher' | 'Press' | 'Career' | 'General'> =
  {
    publisher: 'Publisher',
    partnership: 'Publisher',
    press: 'Press',
    media: 'Press',
    career: 'Career',
  };

export default function ContactPage({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  const presetReason =
    (searchParams?.reason &&
      reasonMap[searchParams.reason.toLowerCase()] as
        | 'Publisher'
        | 'Press'
        | 'Career'
        | 'General') ||
    undefined;

  return (
    <div className="space-y-12 pb-20 pt-12">
      <section className="section space-y-4 fade-up">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
          Contact
        </p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">
          Business inquiries, press, partnerships
        </h1>
        <p className="max-w-3xl text-lg text-slate-200">
          Publishers, partners, press, and collaborators—tell us what you need
          and we&apos;ll respond quickly from help@pookiestudios.in.
        </p>
      </section>

      <section className="section grid gap-10 lg:grid-cols-[2fr_1fr] fade-up">
        <ContactForm presetReason={presetReason} />
        <div className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Direct line
          </p>
          <Link
            href="mailto:help@pookiestudios.in"
            className="inline-flex items-center gap-3 text-lg font-semibold text-white"
          >
            <Mail size={18} />
            help@pookiestudios.in
          </Link>
          <div className="space-y-3 text-slate-300">
            <p>We usually respond within one business day.</p>
            <p>For press, include your outlet and deadline. For publishing or partnerships, share your goals and timelines.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#"
              className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              <MessageCircle size={16} />
              Discord
            </Link>
            <Link
              href="https://x.com"
              className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              <Twitter size={16} />
              Twitter/X
            </Link>
            <Link
              href="https://github.com"
              className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              <Github size={16} />
              GitHub
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

