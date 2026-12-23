import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { DROPS } from '../../../data/drops';
import { assetUrl } from '../../../lib/files';
import { FadeImage } from '../../ui/FadeImage';
import { TabPills } from '../../ui/Primitives';
import { DossierPanel, PdfEmbed, SplitLayout } from '../InspectionPrimitives';

const IDENTITY_CARDS = [
  {
    src: assetUrl('/assets/xenie/xenie-icon-fit.jpg'),
    title: 'Verified Fit',
    sub: "Every video shows the creator's height and size",
    glow: 'hover:shadow-[0_0_24px_rgba(184,255,0,0.35)] hover:border-xn-lime',
  },
  {
    src: assetUrl('/assets/xenie/xenie-icon-payout.jpg'),
    title: 'Earn on Kept Orders',
    sub: '+€3.50 released once the return window closes',
    glow: 'hover:shadow-[0_0_24px_rgba(255,62,165,0.35)] hover:border-xn-pink',
  },
  {
    src: assetUrl('/assets/xenie/xenie-icon-bag.jpg'),
    title: 'Shoppable Video',
    sub: 'Tap or scan to buy the exact item on screen',
    glow: 'hover:shadow-[0_0_24px_rgba(184,255,0,0.35)] hover:border-xn-lime',
  },
];

function fmtEur(n: number, showSign = false): string {
  const abs = Math.abs(n).toFixed(2);
  if (n < 0) return `-€${abs}`;
  if (showSign && n > 0) return `+€${abs}`;
  return `€${abs}`;
}

function UnitEconLab() {
  const [commissionPct, setCommissionPct] = useState(15);
  const [payoutPct, setPayoutPct] = useState(6);

  const orderValue = 50;
  const variableCost = 1.5;
  const cac = 10;

  const grossCommission = orderValue * (commissionPct / 100);
  const merchantKeeps = orderValue - grossCommission;
  const creatorPayout = orderValue * (payoutPct / 100);
  const netContribution = grossCommission - creatorPayout - variableCost;
  const orderOneAfterCac = netContribution - cac;
  const paybackOrders = netContribution > 0 ? Math.ceil(cac / netContribution) : null;
  const losesOnOrderOne = netContribution < cac;

  // Stacked €50 bar widths (%)
  const wMerchant = Math.max(0, (merchantKeeps / orderValue) * 100);
  const wCreator = Math.max(0, (creatorPayout / orderValue) * 100);
  const wVar = Math.max(0, (variableCost / orderValue) * 100);
  const wNet = Math.max(0, (netContribution / orderValue) * 100);

  return (
    <div className="flex flex-col justify-center p-4 text-alabaster desk:h-full desk:p-8">
      <div className="mx-auto w-full max-w-[540px] rounded-2xl border border-white/12 bg-[#14151A] p-5 shadow-2xl desk:p-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <div className="font-mono text-[9.5px] tracking-[0.16em] text-xn-lime">
              UNIT ECONOMICS
            </div>
            <h3 className="mt-1 font-display text-[22px] font-medium text-white">
              Contribution on a €50 Order
            </h3>
          </div>
          <div className="rounded border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-white/75">
            ORDER: €50
          </div>
        </div>

        {/* Sliders */}
        <div className="mt-5 space-y-5">
          <div>
            <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/75">Platform Commission</span>
              <span className="font-bold text-xn-lime">{commissionPct.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={20}
              step={0.5}
              value={commissionPct}
              aria-label="Platform commission percentage"
              onChange={(e) => setCommissionPct(parseFloat(e.target.value))}
              className="econ-slider"
            />
            <div className="mt-1 flex justify-between font-mono text-[9px] text-white/40">
              <span>10%</span>
              <span>15% default</span>
              <span>20%</span>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/75">Creator Payout</span>
              <span className="font-bold text-xn-pink">{payoutPct.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min={4}
              max={10}
              step={0.5}
              value={payoutPct}
              aria-label="Creator payout percentage"
              onChange={(e) => setPayoutPct(parseFloat(e.target.value))}
              className="econ-slider pink"
            />
            <div className="mt-1 flex justify-between font-mono text-[9px] text-white/40">
              <span>4%</span>
              <span>6% default</span>
              <span>10%</span>
            </div>
          </div>
        </div>

        {/* Stacked €50 Split Bar */}
        <div className="mt-6">
          <div className="mb-1.5 flex justify-between font-mono text-[9px] tracking-[0.12em] text-white/50">
            <span>Order Breakdown</span>
            <span>Variable Cost: €1.50</span>
          </div>
          <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-white/30 transition-all duration-150"
              style={{ width: `${wMerchant}%` }}
              title="Merchant keeps"
            />
            <div
              className="h-full bg-xn-pink transition-all duration-150"
              style={{ width: `${wCreator}%` }}
              title="Creator payout"
            />
            <div
              className="h-full bg-amber-400 transition-all duration-150"
              style={{ width: `${wVar}%` }}
              title="Variable cost"
            />
            <div
              className="h-full bg-xn-lime transition-all duration-150"
              style={{ width: `${wNet}%` }}
              title="Net contribution"
            />
          </div>
        </div>

        {/* Ledger */}
        <div className="mt-5 divide-y divide-white/8 border-t border-white/10 font-mono text-[11.5px]">
          <div className="flex items-center justify-between py-2.5">
            <span className="text-white/70">Merchant Keeps</span>
            <span className="text-white">{fmtEur(merchantKeeps)}</span>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <span className="text-white/70">Platform Commission ({commissionPct.toFixed(1)}%)</span>
            <span className="font-medium text-xn-lime">{fmtEur(grossCommission, true)}</span>
          </div>
          <div className="flex items-center justify-between gap-2 py-2.5">
            <div>
              <span className="text-white/70">Creator Payout ({payoutPct.toFixed(1)}%)</span>
              <span className="block text-[8.5px] tracking-[0.08em] text-xn-pink/85">
                Released after the 14 day return window
              </span>
            </div>
            <span className="shrink-0 text-xn-pink">{fmtEur(-creatorPayout)}</span>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <span className="text-white/70">Variable Platform Cost</span>
            <span className="text-amber-300">{fmtEur(-variableCost)}</span>
          </div>
          <div className="flex items-center justify-between py-3 text-[13px] font-bold">
            <span className="text-white">Net Contribution</span>
            <span className={netContribution >= 0 ? 'text-xn-lime' : 'text-red-400'}>
              {fmtEur(netContribution)}
            </span>
          </div>
        </div>

        {/* First-order payback metrics */}
        <div className="mt-3 grid grid-cols-2 gap-2.5 font-mono">
          <div className="rounded-lg border border-white/10 bg-black/35 px-3 py-2.5">
            <div className="text-[8.5px] tracking-[0.12em] text-white/50">
              FIRST ORDER AFTER €10 CAC
            </div>
            <div
              className={`mt-1 text-[14px] font-bold ${
                orderOneAfterCac < 0 ? 'text-red-400' : 'text-xn-lime'
              }`}
            >
              {fmtEur(orderOneAfterCac, true)}
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/35 px-3 py-2.5">
            <div className="text-[8.5px] tracking-[0.12em] text-white/50">
              ORDERS TO RECOVER CAC
            </div>
            <div className="mt-1 text-[14px] font-bold text-white">
              {paybackOrders === null ? 'Never' : `${paybackOrders} Orders`}
            </div>
          </div>
        </div>

        {/* Warning Badge */}
        {losesOnOrderOne && (
          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-500/45 bg-red-950/60 px-3.5 py-2.5 font-sans text-[13px] leading-snug text-red-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>
              At a €10 acquisition cost, the first order runs at a loss. Repeat purchases are what make the model work.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function XenieRoom() {
  const drop = DROPS.B1;
  const [leftTab, setLeftTab] = useState<'identity' | 'econ' | 'deck'>('identity');

  return (
    <SplitLayout
      stageBg="#0D0D0F"
      left={
        <div className="flex flex-col text-alabaster desk:h-full">
          <div className="bg-[#0D0D0F] px-4 pt-2 desk:px-6">
            <TabPills
              tabs={[
                { id: 'identity', label: '3D Identity & UI' },
                { id: 'econ', label: 'Unit Economics' },
                { id: 'deck', label: 'Pitch Deck' },
              ]}
              active={leftTab}
              onChange={setLeftTab}
              accent="#B8FF00"
              layoutGroup="xenie-left-tabs"
              dark
            />
          </div>

          <div className="scroll-panel relative desk:min-h-0 desk:flex-1 desk:overflow-y-auto">
            <AnimatePresence mode="wait">
              {leftTab === 'identity' && (
                <motion.div
                  key="identity"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mx-auto flex w-full max-w-[680px] flex-col gap-4 p-5 desk:p-6"
                >
                  {/* Hero banner */}
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                    <FadeImage
                      src={assetUrl('/assets/xenie/xenie-hero.jpg')}
                      alt="xenie brand artwork in puffy 3D lettering"
                      className="aspect-[16/9] w-full scale-[1.06] object-cover"
                    />
                  </div>

                  {/* Phone mockup + App icon */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.15fr_0.85fr]">
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141519]">
                      <FadeImage
                        src={assetUrl('/assets/xenie/xenie-phone-mockup.jpg')}
                        alt="xenie mobile feed UI mockup"
                        className="aspect-[4/5] w-full scale-[1.06] object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-1 flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#141519] p-4">
                        <div className="aspect-square w-36 overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                          <img
                            src={assetUrl('/assets/xenie/xenie-app-icon.jpg')}
                            alt="xenie 3D app icon"
                            className="h-full w-full scale-[1.06] object-cover"
                          />
                        </div>
                        <div className="mt-3 font-mono text-[9.5px] tracking-[0.12em] text-white/60">
                          THE APP ICON
                        </div>
                      </div>
                      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#141519] px-4 py-3">
                        <img
                          src={assetUrl('/assets/xenie/xenie-icon-video.png')}
                          alt="xenie play icon"
                          className="h-9 w-9 shrink-0 object-contain"
                        />
                        <div className="font-mono text-[9.5px] leading-snug text-white/75">
                          TRY-ON VIDEO FEED
                          <span className="block text-xn-pink">NO FOLLOWER MINIMUM</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3-card interactive hover strip */}
                  <div className="grid grid-cols-3 gap-3">
                    {IDENTITY_CARDS.map((card) => (
                      <div
                        key={card.title}
                        className={`group overflow-hidden rounded-xl border border-white/10 bg-[#141519] transition-all duration-200 ${card.glow}`}
                      >
                        <div className="aspect-square w-full overflow-hidden bg-black">
                          <img
                            src={card.src}
                            alt={card.title}
                            className="h-full w-full scale-[1.06] object-cover transition-transform duration-300 group-hover:scale-[1.12]"
                          />
                        </div>
                        <div className="p-2.5">
                          <div className="font-sans text-[12.5px] font-semibold leading-tight text-white">
                            {card.title}
                          </div>
                          <div className="mt-1 hidden font-sans text-[11px] leading-tight text-white/55 sm:block">
                            {card.sub}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {leftTab === 'econ' && (
                <motion.div
                  key="econ"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="desk:h-full"
                >
                  <UnitEconLab />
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
                    url={assetUrl('/decks/xenie-pitch-deck.pdf')}
                    label="Open Pitch Deck (17 Slides)"
                    accent="#B8FF00"
                    dark
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      }
      right={<DossierPanel drop={drop} onOpenDeck={() => setLeftTab('deck')} />}
    />
  );
}
