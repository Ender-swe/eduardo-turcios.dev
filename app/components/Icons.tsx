// A small pixel grid for the wordmark and controls in the skyline.
const pixels = {
  note: 'M6 2h8v10h-1v1h-3v-1H9V9h1V8h2V5H7v8H6v1H3v-1H2v-3h1V9h2V2z',
  home: 'M7 1h2v1h1v1h1v1h1v1h1v1h1v1h1v2h-2v6H3V9H1V7h1V6h1V5h1V4h1V3h1V2h1zm0 3v1H6v1H5v1H4v1h1v5h2V9h2v4h2V8h1V7h-1V6h-1V5H9V4z',
  prompt: 'M5 3h3v2H5zm3 2h2v2H8zm2 2h2v2h-2zM8 9h2v2H8zm-3 2h3v2H5z',
  terminal: 'M1 3h3v2H1zm3 2h2v2H4zm2 2h2v2H6zM4 9h2v2H4zm-3 2h3v2H1zm7 0h7v2H8z',
  folder: (
    <>
      <path d='M1 2h6v1h1v1h7v3.5h-1.5v-2H7v-1H6v-1H2.5V14H1z' />
      <path className='folder-sheet' d='M4 -1h9v8.5H4zm1.5 1.5v1.25h6V.5z' opacity='0' />
      <path className='folder-flap' d='M1 6h14v8H1zm1.5 1.5v5h11v-5z' />
    </>
  ),
  document: (
    <>
      <path d='M2 1h8v1h1v1h1v1h1v1h1v10H2zm1.5 1.5v11h9v-7h-4v-4zm6.5.7V5h1.8z' />
      <path className='document-line' d='M5 8h6v1.3H5z' />
      <path className='document-line' d='M5 10.5h5v1.3H5z' />
    </>
  ),
  pin: 'M5 0h6v1h2v2h1v6h-1v1h-1v1h-1v1h-1v1H9v2H7v-2H6v-1H5v-1H4v-1H3V9H2V3h1V1h2zm1 4v4h4V4z',
  scroll:
    'M1 3h3v2H1zm3 2h3v2H4zm3 2h2v2H7zm2-2h3v2H9zm3-2h3v2h-3zM1 8h3v2H1zm3 2h3v2H4zm3 2h2v2H7zm2-2h3v2H9zm3-2h3v2h-3z',
  sparkle: 'M7 0h2v4h1v2h2v1h4v2h-4v1h-2v2H9v4H7v-4H6v-2H4V9H0V7h4V6h2V4h1z',
  mail: (
    <>
      <path d='M0 2h16v12H0zM2 4h12v8H2z' />
      <path className='mail-flap' d='M0 4h2v1h2v1h2v1h4V6h2V5h2V4h2v3h-4v1h-2v1H6V8H4V7H0z' />
      <path
        className='mail-note'
        d='M5 5.5h6V7H5zM2 6h2v1.5h2V9h4V7.5h2V6h2v3h-2v1h-2v1H6v-1H4V9H2z'
        opacity='0'
      />
    </>
  ),
};

export function Pixel({ icon }: { icon: keyof typeof pixels }) {
  const glyph = pixels[icon];
  return (
    <svg
      className='pixel'
      aria-hidden='true'
      viewBox='0 0 16 16'
      width='1.25rem'
      height='1.25rem'
      fill='currentColor'
      fillRule='evenodd'
    >
      {typeof glyph === 'string' ? <path d={glyph} /> : glyph}
    </svg>
  );
}

export function Monogram() {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 44 24'
      width='3.4375rem'
      height='1.875rem'
      fill='currentColor'
    >
      <path d='M0 0h16v5H6v4h9v5H6v5h10v5H0zM19 0h19v5h-7v19h-6V5h-6z' />
      <path fill='var(--marker)' d='M35 18h6v6h-6z' />
    </svg>
  );
}

export function GitHubIcon() {
  return (
    <svg
      aria-hidden='true'
      width='1.4375rem'
      height='1.4375rem'
      viewBox='0 0 24 24'
      fill='currentColor'
    >
      <path d='M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.41-1.27.74-1.56-2.58-.3-5.29-1.29-5.29-5.74 0-1.27.46-2.31 1.2-3.13-.12-.29-.52-1.47.12-3.07 0 0 .98-.32 3.2 1.19a11.1 11.1 0 0 1 5.81 0c2.22-1.51 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.07.75.82 1.19 1.86 1.19 3.13 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z' />
    </svg>
  );
}

export function LinkedInIcon() {
  return (
    <svg
      aria-hidden='true'
      width='1.375rem'
      height='1.375rem'
      viewBox='0 0 24 24'
      fill='currentColor'
    >
      <path
        fillRule='evenodd'
        d='M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.5 8.5v10h3.2v-10zM6.1 4.3a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7Zm4 5.2v10h3.2v-5.1c0-1.36.42-2.43 1.94-2.43 1.5 0 1.65 1.25 1.65 2.52v5h3.2v-5.62c0-2.75-.59-4.61-3.74-4.61a3.35 3.35 0 0 0-3.1 1.7h-.04V9.5Z'
      />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg
      aria-hidden='true'
      width='1.5rem'
      height='1.5rem'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.8'
    >
      <rect x='2' y='4.5' width='20' height='15' rx='2.4' />
      <path d='m3 6 9 6.5L21 6' />
    </svg>
  );
}
