const textureMask =
  'linear-gradient(to right, #000 0%, rgb(0 0 0 / 0.5) 22%, rgb(0 0 0 / 0.35) 50%, rgb(0 0 0 / 0.5) 78%, #000 100%)'

export function PaperSurface() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-paper">
      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id="paper-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="7" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="0.9" intercept="0.05" />
              <feFuncG type="linear" slope="0.9" intercept="0.06" />
              <feFuncB type="linear" slope="0.9" intercept="0.03" />
            </feComponentTransfer>
          </filter>
          <filter id="paper-fibres" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035 0.75" numOctaves="2" seed="3" result="dark" />
            <feColorMatrix
              in="dark"
              type="matrix"
              values="0 0 0 0 0.5  0 0 0 0 0.52  0 0 0 0 0.45  16 0 0 0 -11.8"
              result="darkFibres"
            />
            <feTurbulence type="fractalNoise" baseFrequency="0.75 0.04" numOctaves="2" seed="11" result="light" />
            <feColorMatrix
              in="light"
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.97  16 0 0 0 -11.4"
              result="lightFibres"
            />
            <feMerge>
              <feMergeNode in="darkFibres" />
              <feMergeNode in="lightFibres" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60vw 45vh at 18% 12%, rgb(250 249 243 / 0.9), transparent 70%), radial-gradient(55vw 50vh at 85% 30%, rgb(234 231 218 / 0.75), transparent 70%), radial-gradient(70vw 50vh at 40% 85%, rgb(238 236 225 / 0.8), transparent 70%), radial-gradient(40vw 35vh at 90% 90%, rgb(249 248 241 / 0.7), transparent 70%)',
        }}
      />

      <div
        className="absolute inset-0"
        style={{ maskImage: textureMask, WebkitMaskImage: textureMask }}
      >
        <svg className="absolute inset-0 h-full w-full" style={{ opacity: 'var(--grain-opacity)', mixBlendMode: 'multiply' }}>
          <rect width="100%" height="100%" filter="url(#paper-grain)" />
        </svg>
        <svg className="absolute inset-0 h-full w-full" style={{ opacity: 'var(--fibre-opacity)' }}>
          <rect width="100%" height="100%" filter="url(#paper-fibres)" />
        </svg>
      </div>
    </div>
  )
}
