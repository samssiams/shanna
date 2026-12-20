const shapes = {
  heart: <path d="M20.8 8.8c0 5-8.8 11.2-8.8 11.2S3.2 13.8 3.2 8.8a4.8 4.8 0 0 1 8.8-2.6 4.8 4.8 0 0 1 8.8 2.6Z" />,
  sparkle: <path d="M12 2.5c.75 5.2 2.3 6.75 7.5 7.5-5.2.75-6.75 2.3-7.5 7.5-.75-5.2-2.3-6.75-7.5-7.5 5.2-.75 6.75-2.3 7.5-7.5Z" />,
  flower: <g><circle cx="12" cy="6" r="3" /><circle cx="18" cy="11" r="3" /><circle cx="15.5" cy="18" r="3" /><circle cx="8.5" cy="18" r="3" /><circle cx="6" cy="11" r="3" /><circle cx="12" cy="12" r="2.2" fill="white" /></g>,
  sun: <g><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></g>,
  mail: <g><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></g>,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  arrowDownRight: <path d="M7 7 17 17M8 17h9V8" />,
  arrowRight: <path d="M4 12h15m-6-6 6 6-6 6" />,
  arrowLeft: <path d="M20 12H5m6 6-6-6 6-6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  music: <path d="M9 18V5l12-2v13M9 8l12-2M6 21a3 2 0 1 0 0-4 3 2 0 0 0 0 4Zm12-2a3 2 0 1 0 0-4 3 2 0 0 0 0 4Z" />,
  play: <path d="m8 5 11 7-11 7z" />,
  pause: <path d="M8 5v14m8-14v14" />,
}

const filledIcons = new Set(['heart', 'sparkle', 'flower', 'play'])

const UiIcon = ({ name, size = 16, className = '' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filledIcons.has(name) ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    style={{ display: 'inline-block', verticalAlign: 'middle', flex: '0 0 auto', pointerEvents: 'none' }}
  >
    {shapes[name] ?? shapes.sparkle}
  </svg>
)

export default UiIcon
