export default function manifest() {
  return {
    name: 'ZARRAR', short_name: 'ZARRAR', start_url: '/', display: 'browser',
    background_color: '#070707', theme_color: '#070707',
    icons: [192, 512].map((n) => ({ src: `/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })),
  }
}
