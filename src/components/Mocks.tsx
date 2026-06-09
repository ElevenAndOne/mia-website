// Stylised dark product mockups rebuilt in CSS/SVG (crisper + lighter than
// screenshots, and they scale responsively). They evoke the Figma dashboards
// without shipping heavy raster images.

function WindowChrome({ title }: { title?: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
      <span className="size-2.5 rounded-full bg-[#ff5f57]" />
      <span className="size-2.5 rounded-full bg-[#febc2e]" />
      <span className="size-2.5 rounded-full bg-[#28c840]" />
      {title && (
        <span className="ml-3 font-mono text-[11px] tracking-wide text-white/40">{title}</span>
      )}
    </div>
  )
}

function Bar({ w = '100%', tone = 'bg-white/10', h = 'h-2.5' }: { w?: string; tone?: string; h?: string }) {
  return <div className={`${h} ${tone} rounded-full`} style={{ width: w }} />
}

// The "Hello Greg" hero chat panel.
export function ChatMock({ className = '' }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-[#0c1018] shadow-2xl ring-1 ring-white/10 ${className}`}>
      <WindowChrome title="mia · assistant" />
      <div className="space-y-4 p-5">
        <div className="space-y-1.5">
          <p className="font-serif text-lg text-white/90" style={{ fontStyle: 'italic' }}>
            Hello Greg.
          </p>
          <p className="font-mono text-[12px] text-white/45">What can I help with?</p>
        </div>

        <div className="space-y-2.5 rounded-xl bg-white/[0.04] p-3.5 ring-1 ring-white/5">
          <Bar w="92%" tone="bg-white/15" />
          <Bar w="78%" />
          <Bar w="85%" />
          <div className="flex items-center gap-2 pt-1">
            <span className="rounded-md bg-accent/90 px-2 py-1 font-mono text-[10px] text-night">META ADS</span>
            <span className="rounded-md bg-sky/80 px-2 py-1 font-mono text-[10px] text-night">GA4</span>
            <span className="rounded-md bg-lime/90 px-2 py-1 font-mono text-[10px] text-night">+4.2% ROAS</span>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-white/10 px-3.5 py-3">
          <Bar w="60%" tone="bg-white/8" />
          <span className="ml-auto grid size-7 place-items-center rounded-lg bg-lime text-night">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  )
}

type Accent = 'accent' | 'sky' | 'lime' | 'teal'

// Generic analytics panel used in the product-demo and how-it-works sections.
export function DashboardMock({ className = '', accent = 'accent' }: { className?: string; accent?: Accent }) {
  const accentBg: Record<Accent, string> = {
    accent: 'bg-accent',
    sky: 'bg-sky',
    lime: 'bg-lime',
    teal: 'bg-teal',
  }
  const bg = accentBg[accent]
  return (
    <div className={`overflow-hidden rounded-2xl bg-[#0c1018] shadow-2xl ring-1 ring-white/10 ${className}`}>
      <WindowChrome title="mia · intelligence" />
      <div className="grid grid-cols-[1fr_1.4fr] gap-px bg-white/5">
        {/* sidebar */}
        <div className="space-y-3 bg-[#0c1018] p-4">
          {['Overview', 'Channels', 'Campaigns', 'Reports'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${i === 1 ? bg : 'bg-white/20'}`} />
              <span className={`font-mono text-[11px] ${i === 1 ? 'text-white/80' : 'text-white/35'}`}>{s}</span>
            </div>
          ))}
        </div>
        {/* main */}
        <div className="space-y-3 bg-[#0c1018] p-4">
          <div className="flex items-end gap-1.5">
            {[40, 65, 50, 80, 58, 92, 70].map((barH, i) => (
              <div
                key={i}
                className={`w-full rounded-sm ${i === 5 ? bg : 'bg-white/12'}`}
                style={{ height: `${barH * 0.5}px` }}
              />
            ))}
          </div>
          <Bar w="80%" />
          <Bar w="64%" />
          <div className="flex gap-2 pt-1">
            <span className={`rounded-md px-2 py-1 font-mono text-[10px] text-night ${bg}`}>+18%</span>
            <span className="rounded-md bg-white/10 px-2 py-1 font-mono text-[10px] text-white/60">7d</span>
          </div>
        </div>
      </div>
    </div>
  )
}
