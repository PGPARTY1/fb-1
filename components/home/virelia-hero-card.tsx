'use client';

import { Badge } from '@/components/ui/badge';
import { motion } from '@/lib/motion';

export function VireliaHeroCard() {
  return (
    <motion.div
      className="glass relative overflow-hidden p-6 fade-up-delayed"
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.3 }}
    >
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
          An atmospheric world with responsive combat and layered exploration.
          Built with Lumen, Nanite, and a combat sandbox that never stops
          iterating.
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
    </motion.div>
  );
}


