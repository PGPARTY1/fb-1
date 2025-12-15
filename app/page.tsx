import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const capabilities = [
  {
    title: 'Game design & systems',
    description:
      'Combat feel, AI behaviors, encounter pacing, and the invisible glue that makes Virelia responsive and alive.',
  },
  {
    title: 'Unreal Engine engineering',
    description:
      'UE 5.6 with Lumen, Nanite, and deep profiling to keep frame times honest across PC and console targets.',
  },
  {
    title: 'Art direction & UI',
    description:
      'Cinematic mood, readable HUDs, and motion that stays legible even when combat gets chaotic.',
  },
  {
    title: 'Rapid prototyping',
    description:
      'Tight build-measure-learn loops, vertical slices, and weekly playtests to ship what actually feels good.',
  },
];

const projects = [
  {
    name: 'Virelia',
    status: 'In development · Flagship',
    description:
      'Narrative action-adventure set in the Hollow Bloom. Built in UE 5.6 with responsive combat and atmospheric exploration.',
    highlight: true,
  },
  {
    name: 'Combat Lab',
    status: 'Prototype',
    description:
      'Internal arena sandbox to stress-test animation timing, parry windows, and enemy readability.',
  },
  {
    name: 'Asset Pipeline',
    status: 'Internal tool',
    description:
      'Automates ingest, LODs, and texture validation so artists can focus on look, not plumbing.',
  },
  {
    name: 'Unannounced',
    status: 'Pre-production',
    description:
      'Experimental exploration of traversal and diegetic UI for a future project.',
  },
];

export default function Home() {
  return (
    <div className="space-y-24 pb-20 pt-12">
      <section className="section pt-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200">
              <Sparkles size={14} />
              Independent studio from India
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Crafting games that feel alive
              </h1>
              <p className="max-w-xl text-lg text-slate-200">
                Visually striking, mechanically tight games. We obsess over
                gameplay feel, atmospheric worlds, and polished execution—built
                remotely from India, together.
              </p>
              <p className="text-sm text-slate-300">
                Unreal Engine 5.6 · Remote-first · Based in India
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/virelia">
                  Explore Virelia
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>
          </div>
          <div className="glass relative overflow-hidden p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-purple-500/10" />
            <div className="relative space-y-4">
              <Badge variant="secondary" className="bg-white/10 text-white">
                Now in development
              </Badge>
              <h3 className="text-2xl font-semibold text-white">
                Virelia: Echoes of the Hollow Bloom
              </h3>
              <p className="text-slate-200">
                Narrative action-adventure · Unreal Engine 5.6
              </p>
              <p className="text-sm text-slate-300">
                An atmospheric world with responsive combat and layered
                exploration. Built with Lumen, Nanite, and a combat sandbox that
                never stops iterating.
              </p>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-indigo-500/20 text-indigo-100">
                  Lumen + Nanite
                </Badge>
                <Badge className="bg-emerald-500/20 text-emerald-100">
                  Responsive combat
                </Badge>
                <Badge className="bg-cyan-500/20 text-cyan-100">
                  Atmospheric exploration
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section space-y-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            What we do
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Building responsive, atmospheric games
          </h2>
          <p className="max-w-2xl text-slate-300">
            From first-playable to shippable, we iterate in-engine, test
            relentlessly, and keep the player experience at the center.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {capabilities.map((capability) => (
            <Card key={capability.title} className="grid-card">
              <CardHeader>
                <CardTitle className="text-xl text-white">
                  {capability.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300">
                {capability.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section space-y-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Current projects
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            In motion at Pookie Studios
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Card
              key={project.name}
              className={`grid-card ${project.highlight ? 'border-purple-400/30 bg-purple-500/10 shadow-[0_15px_60px_rgba(118,53,220,0.35)]' : ''}`}
            >
              <CardHeader className="space-y-2">
                <div className="flex items-center gap-3">
                  <CardTitle className="text-xl text-white">
                    {project.name}
                  </CardTitle>
                  {project.highlight && (
                    <Badge className="bg-indigo-500/20 text-indigo-100">
                      Flagship
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-slate-300">{project.status}</p>
              </CardHeader>
              <CardContent className="text-slate-300">
                {project.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="glass flex flex-col items-start gap-4 border-white/10 px-8 py-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
              Stay in the loop
            </p>
            <h3 className="text-2xl font-semibold text-white">
              Explore Virelia or reach out about publishing, press, or
              partnerships.
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/virelia">Dive into Virelia</Link>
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
