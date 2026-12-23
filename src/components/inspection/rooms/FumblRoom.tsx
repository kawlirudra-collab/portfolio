import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DROPS, FUMBL_OBJECTS } from '../../../data/drops';
import { assetUrl } from '../../../lib/files';
import { FadeImage } from '../../ui/FadeImage';
import { TabPills } from '../../ui/Primitives';
import { DossierPanel, LiveFrame, SplitLayout } from '../InspectionPrimitives';

export function FumblRoom() {
  const drop = DROPS.A1;
  const [leftTab, setLeftTab] = useState<'demo' | 'objects' | 'live'>('demo');
  const [objIdx, setObjIdx] = useState(0);
  const [logoCutoutOk, setLogoCutoutOk] = useState(true);

  const currentObj = FUMBL_OBJECTS[objIdx];
  const isDarkStage = leftTab === 'objects';

  return (
    <SplitLayout
      stageBg={isDarkStage ? '#000000' : '#F6F3E6'}
      left={
        <div className="flex flex-col desk:h-full">
          <div
            className={`px-4 pt-2 desk:px-6 ${
              isDarkStage ? 'bg-black text-white' : 'bg-alabaster text-obsidian'
            }`}
          >
            <TabPills
              tabs={[
                { id: 'demo', label: 'Demo Loop' },
                { id: 'objects', label: '7 Objects' },
                { id: 'live', label: 'Interact Live' },
              ]}
              active={leftTab}
              onChange={setLeftTab}
              accent="#890205"
              layoutGroup="fumbl-left-tabs"
              dark={isDarkStage}
            />
          </div>

          <div className="scroll-panel relative desk:min-h-0 desk:flex-1 desk:overflow-y-auto">
            <AnimatePresence mode="wait">
              {leftTab === 'demo' && (
                <motion.div
                  key="demo"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col items-center justify-center p-4 desk:h-full desk:p-8"
                >
                  <div className="relative w-full max-w-[740px] overflow-hidden rounded-xl border border-obsidian/10 bg-cream shadow-[0_24px_60px_-20px_rgba(20,21,23,0.22)]">
                    <video
                      src={assetUrl('/assets/fumbl/fumbl-demo.mp4')}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      className="block aspect-video w-full object-cover"
                    />
                    <div className="pointer-events-none absolute left-4 top-4 flex items-center rounded-md border border-obsidian/10 bg-alabaster/95 px-2.5 py-1.5 shadow-md backdrop-blur-sm">
                      {logoCutoutOk ? (
                        <img
                          src={assetUrl('/assets/fumbl/fumbl-logo-cutout.png')}
                          alt="fumbl."
                          onError={() => setLogoCutoutOk(false)}
                          className="h-5 w-auto object-contain"
                        />
                      ) : (
                        <div className="h-5 w-16 overflow-hidden bg-white">
                          <img
                            src={assetUrl('/assets/fumbl/fumbl-logo.png')}
                            alt="fumbl."
                            className="h-full w-full scale-[2.2] object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 font-sans text-[12.5px] font-medium tracking-normal text-stone">
                    Spatial 3D Preorder Site · fumbl.fr
                  </div>
                </motion.div>
              )}

              {leftTab === 'objects' && (
                <motion.div
                  key="objects"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col items-center justify-between bg-black px-4 py-6 text-alabaster desk:h-full desk:p-8"
                >
                  <div className="flex w-full max-w-[520px] flex-1 flex-col items-center justify-center">
                    <div className="relative flex w-full items-center justify-center">
                      <button
                        type="button"
                        aria-label="Previous object"
                        onClick={() =>
                          setObjIdx((i) => (i - 1 + FUMBL_OBJECTS.length) % FUMBL_OBJECTS.length)
                        }
                        className="absolute left-0 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-enamel hover:bg-enamel"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentObj.src}
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.2 }}
                          className="mx-11 flex aspect-[4/5] w-full max-w-[240px] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white p-4 shadow-2xl desk:mx-12 desk:max-w-[340px]"
                        >
                          <FadeImage
                            src={currentObj.src}
                            alt={currentObj.title}
                            className="h-full w-full object-contain"
                          />
                        </motion.div>
                      </AnimatePresence>

                      <button
                        type="button"
                        aria-label="Next object"
                        onClick={() => setObjIdx((i) => (i + 1) % FUMBL_OBJECTS.length)}
                        className="absolute right-0 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-enamel hover:bg-enamel"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-5 font-sans text-[14px] font-medium tracking-normal text-alabaster">
                      {currentObj.title}
                    </div>
                  </div>

                  {/* Thumbnail strip */}
                  <div className="mt-4 flex w-full max-w-[540px] items-center justify-start gap-2 overflow-x-auto pb-1 sm:justify-center">
                    {FUMBL_OBJECTS.map((obj, idx) => (
                      <button
                        key={obj.num}
                        type="button"
                        onClick={() => setObjIdx(idx)}
                        aria-label={obj.title}
                        className={`h-14 w-12 shrink-0 cursor-pointer overflow-hidden rounded border bg-white p-0.5 transition-all ${
                          idx === objIdx
                            ? 'border-enamel ring-2 ring-enamel'
                            : 'border-white/15 opacity-55 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={obj.src}
                          alt={obj.title}
                          className="h-full w-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {leftTab === 'live' && (
                <motion.div
                  key="live"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="desk:h-full"
                >
                  <LiveFrame
                    url="https://fumbl.fr"
                    title="fumbl. live website"
                    accent="#890205"
                    dark={false}
                  />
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
