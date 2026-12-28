import { Footer } from './Footer'
import { Navbar } from './Navbar'

/**
 * Shared application shell wrapping pages with the persistent top navbar and site footer.
 */
export function MainLayout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0b1120]">
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </div>
  )
}
