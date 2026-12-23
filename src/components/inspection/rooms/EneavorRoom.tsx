import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Layers, Network } from 'lucide-react';
import { DROPS } from '../../../data/drops';
import { assetUrl } from '../../../lib/files';
import { TabPills } from '../../ui/Primitives';
import { DossierPanel, LiveFrame, SplitLayout } from '../InspectionPrimitives';

const PILLARS = [
  {
    num: '01',
    title: 'Corporate Website & Brand Guidelines',
    desc: 'Designed and launched eneavor.com, then documented the colour, type and tone rules so every touchpoint reads as one company.',
    icon: Globe,
  },
  {
    num: '02',
    title: 'Logos, Brochures & Banners',
    desc: 'A complete sales collateral kit covering logos, service brochures and banners for events and social.',
    icon: Layers,
  },
  {
    num: '03',
    title: 'LinkedIn Outreach Playbook',
    desc: "Repositioned the team's LinkedIn presence and set up a consistent weekly outreach cadence.",
    icon: Network,
  },
];

export function EneavorRoom() {
  const drop = DROPS.B2;
  const [leftTab, setLeftTab] = useState<'live' | 'deliverables'>('live');

  return (
    <SplitLayout
      stageBg="#15263C"
      left={
        <div className="flex flex-col text-en-paper desk:h-full">
          <div className="bg-[#112033] px-4 pt-2 desk:px-6">
            <TabPills
              tabs={[
                { id: 'live', label: 'Interact Live' },
                { id: 'deliverables', label: 'Deliverables' },
              ]}
              active={leftTab}
              onChange={setLeftTab}
              accent="#F6F6F4"
              layoutGroup="eneavor-left-tabs"
              dark
            />
          </div>

          <div className="scroll-panel relative desk:min-h-0 desk:flex-1 desk:overflow-y-auto">
            <AnimatePresence mode="wait">
              {leftTab === 'live' && (
                <motion.div
                  key="live"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col desk:h-full"
                >
                  <div className="flex-1">
                    <LiveFrame
                      url="https://eneavor.com/"
                      title="Eneavor Tech Services live website"
                      accent="#F6F6F4"
                      fallbackImage={assetUrl('/assets/eneavor/eneavor-preview.png')}
                      fallbackImage2={assetUrl('/assets/eneavor/eneavor-preview.jpg')}
                      autoFallbackMs={9000}
                      dark
                    />
                  </div>
                </motion.div>
              )}

              {leftTab === 'deliverables' && (
                <motion.div
                  key="deliverables"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col justify-center gap-4 p-4 desk:h-full desk:p-10"
                >
                  <div className="mb-1 font-mono text-[10px] tracking-[0.16em] text-en-paper/65">
                    DELIVERABLES · JUL 2025 – JAN 2026
                  </div>
                  {PILLARS.map((p) => {
                    const Icon = p.icon;
                    return (
                      <div
                        key={p.num}
                        className="flex items-start gap-4 rounded-xl border border-obsidian/10 bg-en-paper p-5 text-obsidian shadow-xl"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-en-navy text-en-paper">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-mono text-[9.5px] font-bold tracking-[0.14em] text-en-navy/65">
                            {p.num}
                          </div>
                          <h3 className="mt-1 font-display text-[20px] font-medium leading-tight text-obsidian">
                            {p.title}
                          </h3>
                          <p className="mt-2 font-sans text-[13.5px] leading-relaxed text-stone">
                            {p.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      }
      right={<DossierPanel drop={drop} onOpenExternal={() => setLeftTab('live')} />}
    />
  );
}
