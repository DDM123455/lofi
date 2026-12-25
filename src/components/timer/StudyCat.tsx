/** The "study cat" scene: a drawn cat that reads while you focus and naps on your break. */
export function StudyCat({ mood }: { mood: 'idle' | 'study' | 'sleep' | 'done' }) {
  const asleep = mood === 'sleep'
  return (
    <svg viewBox="0 0 240 150" className="h-28 w-auto sm:h-36" aria-hidden data-cat={mood}>
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .sc-tail { animation: sc-tail 2.6s ease-in-out infinite alternate; transform-origin: 176px 112px }
          .sc-blink { animation: sc-blink 4.5s infinite; transform-box: fill-box; transform-origin: center }
          .sc-breathe { animation: sc-breathe 3.2s ease-in-out infinite; transform-origin: 120px 120px }
          .sc-hop { animation: sc-hop .6s ease-in-out infinite alternate }
          .sc-z { animation: sc-z 3s ease-in-out infinite }
        }
        @keyframes sc-tail { from { transform: rotate(-6deg) } to { transform: rotate(10deg) } }
        @keyframes sc-blink { 0%, 94%, 100% { transform: scaleY(1) } 97% { transform: scaleY(.1) } }
        @keyframes sc-breathe { 50% { transform: scaleY(1.025) } }
        @keyframes sc-hop { to { transform: translateY(-5px) } }
        @keyframes sc-z { 0% { opacity: 0; transform: translateY(6px) } 40% { opacity: 1 } 100% { opacity: 0; transform: translateY(-8px) } }
      `}</style>
      <ellipse cx="120" cy="138" rx="96" ry="7" fill="#000" opacity=".22" />
      <g className={mood === 'done' ? 'sc-hop' : 'sc-breathe'}>
        <path className="sc-tail" d="M172 118c26 4 34-14 26-30" fill="none" stroke="#f2b880" strokeWidth="13" strokeLinecap="round" />
        <path d="M70 132c-4-34 16-54 50-54s56 20 52 54z" fill="#f6c79a" />
        <path d="M82 52 78 20l26 16zM158 52l4-32-26 16z" fill="#f6c79a" stroke="#f6c79a" strokeWidth="5" strokeLinejoin="round" />
        <path d="m86 42-2-13 11 7zM154 42l2-13-11 7z" fill="#f19aa6" />
        <ellipse cx="120" cy="62" rx="46" ry="36" fill="#f6c79a" />
        <path d="M120 27v13M107 30l3 10M133 30l-3 10" stroke="#e09a5c" strokeWidth="4" strokeLinecap="round" />
        {asleep || mood === 'done'
          ? <path d={asleep ? 'M94 62q7 6 14 0M132 62q7 6 14 0' : 'M94 64q7-8 14 0M132 64q7-8 14 0'} fill="none" stroke="#4a2f2a" strokeWidth="3.5" strokeLinecap="round" />
          : <g className="sc-blink" fill="#4a2f2a"><circle cx="101" cy="62" r="5.5" /><circle cx="139" cy="62" r="5.5" /><circle cx="103" cy="60" r="1.8" fill="#fff" /><circle cx="141" cy="60" r="1.8" fill="#fff" /></g>}
        <ellipse cx="90" cy="74" rx="7" ry="4" fill="#f19aa6" opacity=".6" /><ellipse cx="150" cy="74" rx="7" ry="4" fill="#f19aa6" opacity=".6" />
        <path d="m117 71 3 3 3-3zM120 74q-5 7-9 2M120 74q5 7 9 2" fill="#c9676f" stroke="#7a4a40" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {asleep ? (
        <g fill="#d9ccff" fontWeight="700" fontFamily="sans-serif"><text className="sc-z" x="170" y="42" fontSize="16">z</text><text className="sc-z" x="184" y="26" fontSize="22" style={{ animationDelay: '.8s' }}>z</text></g>
      ) : (
        <g>
          <path d="M120 112c-16-9-34-9-48-3v26c14-6 32-6 48 3 16-9 34-9 48-3v-26c-14-6-32-6-48 3z" fill="#fdf6ea" stroke="#8b6bd6" strokeWidth="4" strokeLinejoin="round" />
          <path d="M120 112v25M82 116q14-3 28 2M82 124q14-3 28 2M158 116q-14-3-28 2M158 124q-14-3-28 2" fill="none" stroke="#c9b8ec" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="74" cy="122" rx="9" ry="7" fill="#f6c79a" /><ellipse cx="166" cy="122" rx="9" ry="7" fill="#f6c79a" />
        </g>
      )}
    </svg>
  )
}
