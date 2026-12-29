import '@fontsource/anton/400.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/inter-tight/500.css'
import '@fontsource/inter-tight/600.css'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource/instrument-serif/400-italic.css'
import '../styles/index.css'
import '../styles/site.css'
import '../styles/work.css'
import '../styles/founder.css'
import '../styles/reviews.css'
import '../styles/services.css'
import '../styles/servicepage.css'
import '../styles/footer.css'
import '../styles/forms.css'
import '../styles/nav.css'
import '../styles/canvas.css'
import '../components/Loader/Loader.css'
import '../styles/mobile.css'
import Shell from '../components/Shell.jsx'

const title = 'ZARRAR — We build your digital footprint, client pipeline and authority'
const description = 'ZARRAR builds websites that make founders and experts easy to find, easy to trust and easy to choose.'
export const metadata = {
  title, description,
  openGraph: { title: 'ZARRAR — Websites that get you chosen', description, type: 'website' },
  icons: { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23070707'/%3E%3Cpath d='M18 20h28v5L26 41h20v5H18v-5l20-16H18z' fill='%23fff'/%3E%3Ccircle cx='48' cy='47' r='4' fill='%23e5131d'/%3E%3C/svg%3E" },
}
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#070707' }

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="is-loading" suppressHydrationWarning>
      <head>
        <style>{'html.is-loading,html.is-loading body{background:#070707}'}</style>
      </head>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
