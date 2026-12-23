import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DROPS, YELLOW_TAG_PRODUCTS } from '../../../data/drops';
import { assetUrl } from '../../../lib/files';
import { FadeImage } from '../../ui/FadeImage';
import { TabPills } from '../../ui/Primitives';
import { DossierPanel, LiveFrame, PdfEmbed, SplitLayout } from '../InspectionPrimitives';

export function YellowTagRoom() {
  const drop = DROPS.A2;
  const [leftTab, setLeftTab] = useState<'hardware' | 'live' | 'deck'>('hardware');
  const [prodIdx, setProdIdx] = useState(0);
  const [qaMode, setQaMode] = useState<'studio' | 'morph'>('studio');

  const product = YELLOW_TAG_PRODUCTS[prodIdx];
  const isMorph = qaMode === 'morph';

  return (
    <SplitLayout
      stageBg="#E5E7EB"
      left={
        <div className="flex flex-col desk:h-full">
          <div className="bg-[#D9DCE1] px-4 pt-2 desk:px-6">
            <TabPills
              tabs={[
                { id: 'hardware', label: 'Hardware & Campaign' },
                { id: 'live', label: 'Interact Live' },
                { id: 'deck', label: 'Pitch Deck' },
              ]}
              active={leftTab}
              onChange={setLeftTab}
              accent="#141517"
              layoutGroup="yt-left-tabs"
            />
          </div>

          <div className="scroll-panel relative desk:min-h-0 desk:flex-1 desk:overflow-y-auto">
            <AnimatePresence mode="wait">
              {leftTab === 'hardware' && (
                <motion.div
                  key="hardware"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-center justify-center px-4 py-5 desk:h-full desk:p-8"
                >
                  {/* Product selector pills */}
                  <div className="mb-4 flex flex-wrap justify-center gap-1.5">
                    {YELLOW_TAG_PRODUCTS.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setProdIdx(idx)}
                        className={`cursor-pointer rounded-full px-3 py-1.5 font-sans text-[12.5px] font-medium tracking-normal transition-colors ${
                          idx === prodIdx
                            ? 'bg-obsidian text-yt'
                            : 'bg-white/75 text-obsidian hover:bg-white'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  {/* Product / With mascot scan card */}
                  <div className="relative flex w-full max-w-[540px] flex-row items-end justify-center gap-3 desk:gap-4">
                    <div className="relative aspect-[4/5] w-full max-w-[215px] overflow-hidden rounded-xl border border-obsidian/15 bg-white shadow-2xl desk:max-w-[330px]">
                      {/* Base studio object render */}
                      <FadeImage
                        src={product.studioSrc}
                        alt={product.label}
                        className="absolute inset-0 h-full w-full scale-[1.06] object-cover"
                      />

                      {/* Morph render revealed via horizontal scanner sweep */}
                      <motion.img
                        key={`morph-${product.id}`}
                        src={product.morphSrc}
                        alt={`${product.label} with the banana mascot`}
                        initial={false}
                        animate={{
                          clipPath: isMorph
                            ? 'inset(0% 0% 0% 0%)'
                            : 'inset(0% 0% 100% 0%)',
                        }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 h-full w-full scale-[1.06] object-cover"
                      />

                      {/* Glowing #FFD100 scanner bar */}
                      <motion.div
                        key={`scan-${product.id}-${qaMode}`}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 z-20 h-[2px]"
                        style={{
                          backgroundColor: '#FFD100',
                          boxShadow: '0 0 24px 4px rgba(255, 209, 0, 0.9)',
                        }}
                        initial={{ top: '0%', opacity: 0 }}
                        animate={
                          isMorph
                            ? { top: ['0%', '100%'], opacity: [1, 1, 0] }
                            : { top: '0%', opacity: 0 }
                        }
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      />

                      {/* Mascot caption badge */}
                      <AnimatePresence>
                        {isMorph && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: 0.35, duration: 0.25 }}
                            className="absolute inset-x-3 bottom-3 z-30 rounded bg-obsidian px-2.5 py-1.5 text-center font-sans text-[12px] font-medium tracking-normal text-yt shadow-lg"
                          >
                            {product.caption}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Small inset mascot reference card */}
                    <div className="flex w-[88px] shrink-0 flex-col overflow-hidden rounded-lg border border-obsidian/15 bg-white shadow-md desk:mb-1 desk:w-32">
                      <div className="aspect-[3/4] w-full overflow-hidden bg-[#EDEDED]">
                        <img
                          src={assetUrl('/assets/yellow-tag/yt-mascot-solo.jpg')}
                          alt="The weary banana mascot"
                          className="h-full w-full scale-[1.06] object-cover"
                        />
                      </div>
                      <div className="bg-obsidian px-2 py-1.5 text-center font-mono text-[7.5px] tracking-[0.08em] text-yt">
                        MASCOT · THE WEARY BANANA
                      </div>
                    </div>
                  </div>

                  {/* Product / With mascot toggle pill */}
                  <div className="mt-5 inline-flex overflow-hidden rounded-full border border-obsidian/20 bg-white p-1 shadow-sm">
                    <button
                      type="button"
                      onClick={() => setQaMode('studio')}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 font-sans text-[12.5px] font-semibold tracking-normal transition-colors ${
                        !isMorph ? 'bg-obsidian text-alabaster' : 'text-stone hover:text-obsidian'
                      }`}
                    >
                      Studio Product
                    </button>
                    <button
                      type="button"
                      onClick={() => setQaMode('morph')}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 font-sans text-[12.5px] font-semibold tracking-normal transition-colors ${
                        isMorph ? 'bg-yt text-obsidian' : 'text-stone hover:text-obsidian'
                      }`}
                    >
                      With Mascot
                    </button>
                  </div>

                  <div className="mt-3 text-center font-sans text-[12.5px] tracking-normal text-stone">
                    {product.spec}
                  </div>
                </motion.div>
              )}

              {leftTab === 'live' && (
                <motion.div
                  key="live"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="desk:h-full"
                >
                  <LiveFrame
                    url="https://kawlirudra-collab.github.io/THE-YELLOW-TAG/"
                    title="The Yellow Tag live storefront"
                    accent="#FFD100"
                    dark={false}
                  />
                </motion.div>
              )}

              {leftTab === 'deck' && (
                <motion.div
                  key="deck"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="desk:h-full"
                >
                  <PdfEmbed
                    url={assetUrl('/decks/yellow-tag-pitch-deck.pdf')}
                    label="Open Pitch Deck (14 Slides)"
                    accent="#FFD100"
                    dark={false}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      }
      right={
        <DossierPanel
          drop={drop}
          onOpenExternal={() => setLeftTab('live')}
          onOpenDeck={() => setLeftTab('deck')}
        />
      }
    />
  );
}
