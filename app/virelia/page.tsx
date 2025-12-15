import Link from 'next/link';
import { ArrowUpRight, Play, ImageIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const pillars = [
  {
    title: 'Responsive combat',
    description:
      'A combat sandbox tuned for readability, parry windows, and weighty hits. Animation, VFX, and audio stay in sync at 60+ FPS.',
  },
  {
    title: 'Atmospheric exploration',
    description:
      'The Hollow Bloom shifts with your actions—layered lighting, diegetic UI, and environmental storytelling that pulls you forward.',
  },
  {
    title: 'Dynamic soundscapes',
    description:
      'Adaptive music and reverb volumes that react to player intent. Subtle cues guide you without HUD clutter.',
  },
  {
    title: 'Strong visual identity',
    description:
      'Stylized materials, controlled color, and silhouettes that read instantly in combat and quiet exploration alike.',
  },
];

const tech = [
  'Unreal Engine 5.6',
  'Lumen for global illumination',
  'Nanite for dense environments',
  'Gameplay Ability System',
  'Substate machines for combat reads',
  'Control Rig + Motion Warping',
  'MetaSounds + procedural layers',
  'Automated perf captures',
];

export default function VireliaPage() {
  return (
    <div className="space-y-20 pb-20 pt-12">
      <section className="section">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-5 fade-up">
            <Badge className="bg-indigo-500/20 text-indigo-100">
              Narrative Action-Adventure
            </Badge>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">
              Virelia: Echoes of the Hollow Bloom
            </h1>
            <p className="text-lg text-slate-200">
              A stylized, atmospheric action-adventure built in Unreal Engine
              5.6. Responsive combat, layered exploration, and a world that
              listens to the way you move through it.
            </p>
            <p className="text-sm text-slate-300">
              Narrative action-adventure · Unreal Engine 5.6 · Remote-first team
              in India
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/contact?reason=press">
                  Request press kit
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Talk publishing</Link>
              </Button>
            </div>
          </div>
          <div className="glass fade-up-delayed relative overflow-hidden p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/10" />
            <div className="relative flex h-full flex-col justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-white/10 p-3">
                  <Play className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                    Now in development
                  </p>
                  <p className="text-lg font-semibold text-white">Virelia</p>
                </div>
              </div>
              <p className="text-slate-200">
                Core loop: discover, engage, adapt. Each encounter reinforces
                traversal tools and rewards exploration with narrative beats,
                ability augments, and lore tucked into the Hollow Bloom.
              </p>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-indigo-500/20 text-indigo-100">Lumen</Badge>
                <Badge className="bg-emerald-500/20 text-emerald-100">
                  GAS-driven combat
                </Badge>
                <Badge className="bg-cyan-500/20 text-cyan-100">
                  Motion warping
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section space-y-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Core pillars
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Why Virelia plays the way it does
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="grid-card fade-up">
              <CardHeader>
                <CardTitle className="text-xl text-white">
                  {pillar.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300">
                {pillar.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section space-y-6">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Tech & tools
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Built in Unreal Engine 5.6
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tech.map((item) => (
            <div
              key={item}
              className="fade-up flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="section space-y-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Media
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Visuals and captures
          </h2>
          <p className="max-w-2xl text-slate-300">
            Placeholder imagery for now—request the press kit for the latest
            builds, captures, and brand assets.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="relative h-64 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/10 via-slate-900 to-emerald-500/10 lg:col-span-2">
            <div className="absolute inset-0 flex items-center justify-center text-slate-400">
              <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">
                <ImageIcon size={16} />
                Hero image placeholder
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="fade-up flex h-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-400"
              >
                Gallery slot {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="glass flex flex-col gap-4 border-white/10 px-8 py-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
              For publishers & press
            </p>
            <h3 className="text-2xl font-semibold text-white">
              We&apos;re open to publishing conversations and press coverage.
            </h3>
            <p className="max-w-2xl text-slate-300">
              Request the press kit or set up a build review. We respond quickly
              to partners, media, and community leads.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/contact?reason=press">Request press kit</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact the team</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

