import Link from 'next/link';
import { ArrowDownCircle, Rocket } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ApplicationForm } from '@/components/forms/application-form';

const roles = [
  {
    title: 'Gameplay Programmer',
    type: 'Remote · Full-time',
    bullets: [
      'Own combat feel, input buffering, and animation sync.',
      'Profile and optimize UE 5.6 builds across PC/console targets.',
      'Partner with design on encounter pacing and AI behaviors.',
    ],
  },
  {
    title: 'Technical Artist',
    type: 'Remote · Contract / Full-time',
    bullets: [
      'Build shaders, materials, and VFX that remain readable in combat.',
      'Support rigging, retargeting, and motion warping setups.',
      'Create performant pipelines with Lumen + Nanite.',
    ],
  },
  {
    title: '3D Environment Artist',
    type: 'Remote · Contract',
    bullets: [
      'Craft stylized, atmospheric environments for the Hollow Bloom.',
      'Ensure silhouettes and lighting aid player navigation.',
      'Collaborate on modular kits and trim sheet workflows.',
    ],
  },
];

type SearchParams = { role?: string };

export default function CareersPage({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  const defaultRole = searchParams?.role;

  return (
    <div className="space-y-16 pb-20 pt-12">
      <section className="section space-y-5 fade-up">
        <Badge className="bg-emerald-500/20 text-emerald-100">
          We&apos;re hiring
        </Badge>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">
          Join Pookie Studios
        </h1>
        <p className="max-w-3xl text-lg text-slate-200">
          Remote-first, small team, real ownership. Help us shape Virelia:
          Echoes of the Hollow Bloom and the tools that power it.
        </p>
        <div className="flex items-center gap-3 text-slate-300">
          <Rocket className="h-5 w-5 text-indigo-300" />
          <span>Core team roles across gameplay, tech art, and environments.</span>
        </div>
      </section>

      <section className="section space-y-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Open roles
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Build with us
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {roles.map((role) => (
            <Card key={role.title} className="grid-card flex flex-col justify-between fade-up">
              <div>
                <CardHeader className="space-y-2">
                  <CardTitle className="text-xl text-white">
                    {role.title}
                  </CardTitle>
                  <p className="text-sm text-slate-300">{role.type}</p>
                </CardHeader>
                <CardContent className="space-y-2 text-slate-300">
                  {role.bullets.map((bullet) => (
                    <div key={bullet} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" />
                      <p>{bullet}</p>
                    </div>
                  ))}
                </CardContent>
              </div>
              <CardFooter className="pt-4">
                <Button asChild className="w-full">
                  <Link href={`/careers?role=${encodeURIComponent(role.title)}#apply`}>
                    Apply
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="section space-y-6" id="apply">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
            Apply
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Tell us about your craft
          </h2>
          <p className="max-w-2xl text-slate-300">
            Share what you want to build with us. We read every application and
            reply from help@pookiestudios.in.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200">
            <ArrowDownCircle className="h-4 w-4" />
            Application form
          </div>
        </div>
        <ApplicationForm defaultRole={defaultRole} />
      </section>
    </div>
  );
}

