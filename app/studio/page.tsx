import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const philosophy = [
  {
    title: 'Gameplay first',
    description:
      'We prioritize feel, responsiveness, and clarity before we add new scope. Every change is playtested.',
  },
  {
    title: 'Small, focused team',
    description:
      'Remote-first, senior-heavy, and comfortable owning large surfaces—from prototyping to shippable code.',
  },
  {
    title: 'Iterate in-engine',
    description:
      'We prototype, profile, and tune directly inside Unreal. Short cycles, measurable improvements.',
  },
  {
    title: 'Player experience driven',
    description:
      'Player readability, onboarding, and accessibility guide our decisions as much as visual fidelity.',
  },
];

const tools = [
  'Unreal Engine 5.6',
  'Blender',
  'Substance Painter',
  'VS Code',
  'Figma',
  'Git + GitHub',
  'Discord',
  'Notion',
];

const milestones = [
  {
    label: '2024 Q4',
    text: 'Combat lab prototype validated parry + dodge timing.',
  },
  {
    label: '2025 Q1',
    text: 'Vertical slice of Hollow Bloom with first publisher demos.',
  },
  {
    label: '2025 Q2',
    text: 'Expanded exploration loop, MetaSound-driven ambience.',
  },
  {
    label: '2025 Q3',
    text: 'Press kit refresh and external playtests.',
  },
];

export default function StudioPage() {
  return (
    <div className="space-y-20 pb-20 pt-12">
      <section className="section space-y-5 fade-up">
        <Badge className="bg-white/10 text-white">Remote-first studio</Badge>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">
          How we build at Pookie Studios
        </h1>
        <p className="max-w-3xl text-lg text-slate-200">
          We&apos;re an independent, India-based team building Virelia: Echoes
          of the Hollow Bloom in Unreal Engine 5.6. We stay small, iterate fast,
          and keep gameplay feel at the center of every decision.
        </p>
      </section>

      <section className="section space-y-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Studio philosophy
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Principles we operate on
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {philosophy.map((item) => (
            <Card key={item.title} className="grid-card fade-up">
              <CardHeader>
                <CardTitle className="text-xl text-white">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300">
                {item.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section space-y-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Stack & tools
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            The toolkit we rely on
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <div
              key={tool}
              className="fade-up flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-slate-200"
            >
              <span className="h-2 w-2 rounded-full bg-indigo-400" />
              {tool}
            </div>
          ))}
        </div>
      </section>

      <section className="section space-y-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Milestones
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Recent progress
          </h2>
        </div>
        <div className="glass fade-up grid gap-6 border-white/10 p-6 md:grid-cols-2">
          {milestones.map((milestone) => (
            <div
              key={milestone.label}
              className="rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                {milestone.label}
              </p>
              <p className="text-white">{milestone.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

