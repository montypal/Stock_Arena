'use client';
// Adapter over the kit's GlassLayer so a server component can turn any
// existing container into real liquid glass without changing its markup shape:
//   <Glass as="section" className="card">…</Glass>          frosted clear glass
//   <Glass as={Link} href="/x" className="btn primary">…</Glass>   a link
//   <Glass as="button" tintColor="#2ee06f">Green glass</Glass>
// The layer must be the host's first child and the host carries data-glass-host.
// `as` takes a tag name or a component (Link). The host keeps its current CSS
// look until the glass draws, which is the kit's own fallback story (see
// [data-glass-ready] in glass-layer.tsx).
import { GlassLayer } from './glass-layer';

// Surfaces reach for the screens' CSS rim tints to signal state (.rim-accent,
// .rim-gold, …). Those rims vanish once the glass draws, so the same colour
// moves into the glass's own rim line.
const RIMS = [
  ['rim-accent', '#6cf29c'],
  ['rim-ok', '#45ea8f'],
  ['rim-gold', '#f7cb4d'],
  ['rim-bad', '#ff7a6b'],
  ['rim-blue', '#93c4ff'],
];

// On a dark page the kit tints clear glass black, which reads as a solid dark
// panel and loses the green mesh behind it. The design's own glass tint
// (--glass-tint) keeps that colour.
const TINT_COLOR = '#07180e';

export default function Glass({
  as: Tag = 'div',
  // `tinted` paints the glass in the host's own CSS fill instead of frosting
  // the page: that is what a solid button (.btn.primary) wants.
  tinted = false,
  // A colour for the clear glass itself. A filled button (.btn.primary) uses
  // this to keep its green while the glass refracts the page behind it.
  tintColor,
  tint = 0.3,
  blur = 8,
  className = '',
  style,
  children,
  ...rest
}) {
  const rim = RIMS.find(([cls]) => className.split(/\s+/).includes(cls));
  const optics = {
    ...(tinted ? {} : { tintColor: tintColor || TINT_COLOR }),
    ...(rim ? { borderColor: rim[1], borderAlpha: 0.6, borderWidth: 1 } : {}),
  };

  return (
    <Tag data-glass-host="" className={className} style={style} {...rest}>
      <GlassLayer
        material={tinted ? 'tinted' : 'clear'}
        tint={tint}
        blur={blur}
        optics={optics}
        swell={tinted || !!tintColor}
        pull={tinted || !!tintColor}
      />
      {children}
    </Tag>
  );
}
