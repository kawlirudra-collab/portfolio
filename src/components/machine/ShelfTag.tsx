import { DROPS, type SlotId } from '../../data/drops';
import { usePortfolio } from '../../state/PortfolioContext';

export function ShelfTag({ id }: { id: SlotId }) {
  const { config, hoveredId, setHoveredId, dispense, phase } = usePortfolio();
  const drop = DROPS[id];
  const tag = config.tags[id];
  const isHovered = hoveredId === id && phase === 'idle';

  return (
    <button
      type="button"
      onMouseEnter={() => phase === 'idle' && setHoveredId(id)}
      onMouseLeave={() => setHoveredId(null)}
      onClick={() => dispense(id)}
      disabled={phase !== 'idle'}
      aria-label={`${drop.tagLabel} · ${drop.tagSub}`}
      className="absolute flex -translate-x-1/2 cursor-pointer items-center justify-between gap-1 overflow-hidden border-t px-[calc(var(--su)*0.32)] py-[calc(var(--su)*0.16)] font-mono leading-none transition-colors duration-150 focus:outline-none disabled:cursor-default"
      style={{
        left: `${tag.left}%`,
        top: `${tag.top}%`,
        width: `${tag.width}%`,
        fontSize: 'clamp(8px, calc(var(--su) * 0.46), 13px)',
        letterSpacing: '0.09em',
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
          className="shrink-0 rounded-[2px] px-[calc(var(--su)*0.22)] py-[calc(var(--su)*0.09)] font-bold whitespace-nowrap text-alabaster"
          style={{
            backgroundColor: '#890205',
            fontSize: 'clamp(6.5px, calc(var(--su) * 0.32), 9px)',
            letterSpacing: '0.08em',
          }}
        >
          {drop.tagBadge}
        </span>
      ) : (
        <span
          className="shrink-0 whitespace-nowrap transition-colors"
          style={{
            fontSize: 'clamp(6.5px, calc(var(--su) * 0.32), 9.5px)',
            color: isHovered ? 'rgba(137,2,5,0.8)' : '#A09A94',
          }}
        >
          {drop.tagSub}
        </span>
      )}
    </button>
  );
}
