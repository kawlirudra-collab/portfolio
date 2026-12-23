import { DROPS, type SlotId } from '../../data/drops';
import { usePortfolio } from '../../state/PortfolioContext';

export function ShelfTag({ id }: { id: SlotId }) {
  const { config, hoveredId, setHoveredId, dispense, phase, isDesktop } = usePortfolio();
  const drop = DROPS[id];
  const tag = config.tags[id];
  const isHovered = isDesktop && hoveredId === id && phase === 'idle';

  return (
    <button
      type="button"
      onMouseEnter={() => isDesktop && phase === 'idle' && setHoveredId(id)}
      onMouseLeave={() => isDesktop && setHoveredId(null)}
      onClick={() => dispense(id)}
      disabled={phase !== 'idle'}
      aria-label={`${drop.tagLabel} · ${drop.tagSub}`}
      className={`absolute flex -translate-x-1/2 cursor-pointer items-center overflow-hidden border-t py-[calc(var(--su)*0.16)] font-mono leading-none transition-colors duration-150 focus:outline-none disabled:cursor-default ${
        isDesktop
          ? 'justify-between gap-1 px-[calc(var(--su)*0.32)]'
          : drop.tagBadge
            ? 'justify-between gap-[2px] px-[4px]'
            : 'justify-center gap-1 px-[calc(var(--su)*0.32)]'
      }`}
      style={{
        left: `${tag.left}%`,
        top: `${tag.top}%`,
        width: `${tag.width}%`,
        fontSize: isDesktop
          ? 'clamp(8px, calc(var(--su) * 0.46), 13px)'
          : drop.tagBadge
            ? '6px'
            : 'clamp(7px, calc(var(--su) * 0.56), 10px)',
        letterSpacing: isDesktop ? '0.09em' : drop.tagBadge ? '0.01em' : '0.04em',
        background: isHovered
          ? '#F6F3E6'
          : 'linear-gradient(180deg, #1c1d20 0%, #0f1012 100%)',
        borderTopColor: isHovered ? '#890205' : 'rgba(255,255,255,0.18)',
        color: isHovered ? '#890205' : '#F6F3E6',
        boxShadow: '0 2px 6px rgba(0,0,0,0.45)',
      }}
    >
      {/* Keep brand casing exact (never CSS uppercase) */}
      <span className="truncate font-medium whitespace-nowrap">{drop.tagLabel}</span>
      {drop.tagBadge ? (
        <span
          className={`shrink-0 rounded-[2px] font-bold whitespace-nowrap text-alabaster ${
            isDesktop ? 'px-[calc(var(--su)*0.22)] py-[calc(var(--su)*0.09)]' : 'px-[3px] py-[1.5px]'
          }`}
          style={{
            backgroundColor: '#890205',
            fontSize: isDesktop ? 'clamp(6.5px, calc(var(--su) * 0.32), 9px)' : '4.8px',
            letterSpacing: isDesktop ? '0.08em' : '0.02em',
          }}
        >
          {drop.tagBadge}
        </span>
      ) : isDesktop ? (
        <span
          className="shrink-0 whitespace-nowrap transition-colors"
          style={{
            fontSize: 'clamp(6.5px, calc(var(--su) * 0.32), 9.5px)',
            color: isHovered ? 'rgba(137,2,5,0.8)' : '#A09A94',
          }}
        >
          {drop.tagSub}
        </span>
      ) : null}
    </button>
  );
}
