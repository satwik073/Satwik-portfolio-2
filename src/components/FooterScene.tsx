/**
 * Footer illustration: layered mountain ranges at dusk with a low sun and a
 * few stars. Inline SVG, so it costs no request and stays sharp at any width.
 */
export default function FooterScene() {
  return (
    <svg aria-hidden viewBox='0 0 1600 700' preserveAspectRatio='xMidYMax slice' className='absolute inset-0 h-full w-full'>
      <defs>
        <linearGradient id='fs-sky' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#f4f1ff' />
          <stop offset='0.38' stopColor='#ffd9c2' />
          <stop offset='0.62' stopColor='#f7a98c' />
          <stop offset='1' stopColor='#6c5a9c' />
        </linearGradient>
        <radialGradient id='fs-sun' cx='0.5' cy='0.5' r='0.5'>
          <stop offset='0' stopColor='#fff6e0' />
          <stop offset='0.55' stopColor='#ffd2a1' stopOpacity='0.9' />
          <stop offset='1' stopColor='#ffb38a' stopOpacity='0' />
        </radialGradient>
        <linearGradient id='fs-r1' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#b48dbb' />
          <stop offset='1' stopColor='#9a7bb4' />
        </linearGradient>
        <linearGradient id='fs-r2' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#7d63a6' />
          <stop offset='1' stopColor='#5e4d92' />
        </linearGradient>
        <linearGradient id='fs-r3' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#463c7c' />
          <stop offset='1' stopColor='#33306a' />
        </linearGradient>
        <linearGradient id='fs-r4' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#25234f' />
          <stop offset='1' stopColor='#15163a' />
        </linearGradient>
        <linearGradient id='fs-mist' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#ffffff' stopOpacity='0' />
          <stop offset='1' stopColor='#ffe3d3' stopOpacity='0.55' />
        </linearGradient>
      </defs>

      <rect width='1600' height='700' fill='url(#fs-sky)' />
      <circle cx='1060' cy='360' r='190' fill='url(#fs-sun)' />
      <circle cx='1060' cy='360' r='58' fill='#fff3dc' />

      {/* birds */}
      <g fill='none' stroke='#5b4a7e' strokeWidth='2' strokeLinecap='round' opacity='0.55'>
        <path d='M640 250q8-8 16 0q8-8 16 0' />
        <path d='M690 225q6-6 12 0q6-6 12 0' />
        <path d='M610 280q5-5 10 0q5-5 10 0' />
      </g>

      {/* far range */}
      <path
        d='M0 430 L90 400 L170 418 L260 360 L340 395 L420 340 L520 392 L600 372 L690 410 L780 352 L860 380 L950 330 L1040 372 L1130 345 L1220 388 L1300 350 L1390 384 L1480 356 L1600 392 V700 H0Z'
        fill='url(#fs-r1)'
        opacity='0.85'
      />
      <rect y='380' width='1600' height='120' fill='url(#fs-mist)' />
      {/* mid range */}
      <path
        d='M0 480 L120 438 L210 462 L330 400 L430 452 L520 420 L640 470 L760 410 L860 455 L980 398 L1080 448 L1180 420 L1290 462 L1400 418 L1500 450 L1600 428 V700 H0Z'
        fill='url(#fs-r2)'
      />
      <rect y='440' width='1600' height='100' fill='url(#fs-mist)' opacity='0.6' />
      {/* near range */}
      <path
        d='M0 548 L140 500 L260 530 L380 476 L500 528 L620 492 L740 540 L880 486 L1000 532 L1120 498 L1250 545 L1380 500 L1500 530 L1600 510 V700 H0Z'
        fill='url(#fs-r3)'
      />
      {/* foreground hills with pines */}
      <path d='M0 610 Q200 560 420 598 T860 590 T1300 600 T1600 580 V700 H0Z' fill='url(#fs-r4)' />
      <g fill='#15163a'>
        {[60, 92, 118, 300, 330, 1180, 1215, 1250, 1460, 1490, 1530].map((x, i) => {
          const h = 46 + ((i * 17) % 30)
          const base = 600 - ((i * 7) % 14)
          return <path key={x} d={`M${x} ${base - h} L${x - 12} ${base} L${x + 12} ${base}Z`} />
        })}
      </g>
    </svg>
  )
}
