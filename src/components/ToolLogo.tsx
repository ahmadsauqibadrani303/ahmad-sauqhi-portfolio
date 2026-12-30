import { matchToolAssets } from '../data/toolAssets';

export function ToolBadges({
  label,
  size = 'sm',
}: {
  label: string;
  size?: 'xs' | 'sm';
}) {
  const assets = matchToolAssets(label);
  if (assets.length === 0) return null;
  const cls = size === 'xs' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <span className="inline-flex shrink-0 items-center gap-1">
      {assets.map((asset) => (
        <img
          key={asset.id}
          src={asset.src}
          alt={asset.label}
          title={asset.label}
          className={`${cls} object-contain`}
        />
      ))}
    </span>
  );
}
