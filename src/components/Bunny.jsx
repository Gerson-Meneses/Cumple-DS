export default function Bunny() {
  return (
    <svg className="bunny" viewBox="0 0 320 360" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="bunny-fur" cx="50%" cy="35%" r="68%">
          <stop stopColor="#eadcff" />
          <stop offset="0.58" stopColor="#c9b0ec" />
          <stop offset="1" stopColor="#9c78c9" />
        </radialGradient>
        <linearGradient id="bunny-hoodie" x1="90" y1="250" x2="230" y2="350">
          <stop stopColor="#352047" />
          <stop offset="1" stopColor="#160d20" />
        </linearGradient>
        <linearGradient id="bunny-heart" x1="135" y1="278" x2="190" y2="323">
          <stop stopColor="#e9d5ff" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
        <radialGradient id="bunny-halo" cx="50%" cy="50%" r="50%">
          <stop stopColor="#8b5cf6" stopOpacity="0.4" />
          <stop offset="0.72" stopColor="#6d28d9" stopOpacity="0.12" />
          <stop offset="1" stopColor="#6d28d9" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="160" cy="178" r="142" fill="url(#bunny-halo)" />
      <circle cx="160" cy="178" r="112" stroke="#c4a0ff" strokeOpacity="0.13" />
      <circle cx="160" cy="178" r="133" stroke="#c4a0ff" strokeOpacity="0.07" strokeDasharray="3 12" />

      <g className="bunny__ears">
        <g transform="rotate(-13 118 102)">
          <ellipse cx="118" cy="102" rx="32" ry="78" fill="url(#bunny-fur)" />
          <ellipse cx="118" cy="105" rx="14" ry="57" fill="#77439f" opacity="0.82" />
          <ellipse cx="112" cy="79" rx="5" ry="22" fill="#c084fc" opacity="0.45" />
        </g>
        <g transform="rotate(13 202 102)">
          <ellipse cx="202" cy="102" rx="32" ry="78" fill="url(#bunny-fur)" />
          <ellipse cx="202" cy="105" rx="14" ry="57" fill="#77439f" opacity="0.82" />
          <ellipse cx="208" cy="79" rx="5" ry="22" fill="#c084fc" opacity="0.45" />
        </g>
      </g>

      <path
        d="M94 292c7-36 34-52 66-52s59 16 66 52l6 46H88l6-46Z"
        fill="url(#bunny-hoodie)"
      />
      <path
        d="M93 292c20-16 43-22 67-22 24 0 47 6 67 22"
        stroke="#a855f7"
        strokeOpacity="0.55"
        strokeWidth="2"
      />
      <path
        d="M124 296c1 13 4 24 10 34M196 296c-1 13-4 24-10 34"
        stroke="#e9d5ff"
        strokeOpacity="0.7"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="124" cy="334" r="4" fill="#a855f7" />
      <circle cx="196" cy="334" r="4" fill="#a855f7" />

      <ellipse cx="160" cy="207" rx="76" ry="69" fill="url(#bunny-fur)" />
      <path
        d="M91 190c3-31 28-48 69-48 42 0 67 17 69 49-11-9-23-13-32-8-8-13-21-19-37-19s-29 6-37 19c-10-5-22-1-32 7Z"
        fill="#2a183b"
      />
      <path
        d="M98 186c8-20 20-25 31-25 1 11 0 21-4 30-9-7-18-8-27-5ZM222 186c-8-20-20-25-31-25-1 11 0 21 4 30 9-7 18-8 27-5Z"
        fill="#241433"
        opacity="0.8"
      />

      <path
        d="M115 211c7 8 17 8 24 0M181 211c7 8 17 8 24 0"
        stroke="#2a183b"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cx="111" cy="226" rx="16" ry="9" fill="#d985b4" opacity="0.42" />
      <ellipse cx="209" cy="226" rx="16" ry="9" fill="#d985b4" opacity="0.42" />
      <path
        d="M160 223c-4-2-9-5-9-9 0-3 3-5 5-5 2 0 4 2 4 4 1-2 2-4 5-4 3 0 5 2 5 5 0 4-5 7-10 9Z"
        fill="#a855f7"
      />
      <path
        d="M160 226v4m0 0c-3 4-7 4-10 1m10-1c3 4 7 4 10 1"
        stroke="#2a183b"
        strokeWidth="2.3"
        strokeLinecap="round"
      />

      <g className="bunny__heart">
        <path
          d="M160 322c-4-3-30-20-30-39 0-12 9-20 20-20 6 0 10 3 12 7 2-4 6-7 12-7 11 0 20 8 20 20 0 19-27 36-34 39Z"
          fill="url(#bunny-heart)"
        />
        <path
          d="M151 276c-4 1-7 5-7 9"
          stroke="#f5edff"
          strokeOpacity="0.8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      <path d="M100 252c-9 10-13 22-13 35" stroke="#c9b0ec" strokeWidth="18" strokeLinecap="round" />
      <path d="M220 252c9 10 13 22 13 35" stroke="#c9b0ec" strokeWidth="18" strokeLinecap="round" />
      <path d="M94 300c4 8 10 13 17 15M226 300c-4 8-10 13-17 15" stroke="#c9b0ec" strokeWidth="14" strokeLinecap="round" />
      <circle cx="94" cy="304" r="3" fill="#c084fc" />
      <circle cx="226" cy="304" r="3" fill="#c084fc" />

      <g fill="#e9d5ff">
        <path d="M47 120l2.2 5.8L55 128l-5.8 2.2L47 136l-2.2-5.8L39 128l5.8-2.2L47 120Z" />
        <path d="M268 172l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6 1.6-4.4Z" opacity="0.7" />
        <circle cx="278" cy="125" r="2.5" opacity="0.7" />
        <circle cx="52" cy="236" r="2.5" opacity="0.5" />
      </g>
    </svg>
  )
}
