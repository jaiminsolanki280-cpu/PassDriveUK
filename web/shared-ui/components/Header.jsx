import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronRight,
  Phone,
} from 'lucide-react'

const links = [
  ['Home', '#home'],
  ['Our Philosophy', '#philosophy'],
  ['Lessons', '#packages'],
  ['Why PassDrive', '#why-us'],
]

const Header = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 45)

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-0 top-0 z-[100] w-full transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#D8C69A]/20 bg-[#082F2B]/95 shadow-[0_8px_35px_rgba(0,0,0,0.18)] backdrop-blur-xl'
            : 'border-b border-white/15 bg-[#082F2B]/20 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4 md:px-10 lg:px-16">

          {/* BRAND */}
          <a
            href="#home"
            onClick={closeMenu}
            className="group relative z-10 flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center border border-[#D8C69A]/70 transition duration-500 group-hover:rotate-45 group-hover:bg-[#D8C69A]">
              <span className="font-display text-xl text-[#D8C69A] transition group-hover:-rotate-45 group-hover:text-[#082F2B]">
                P
              </span>
            </div>

            <div>
              <div className="font-display text-[25px] tracking-[3px] text-white md:text-[28px]">
                PASSDRIVE<span className="text-[#D8C69A]">.</span>
              </div>
              <div className="mt-0.5 text-[8px] font-semibold tracking-[4px] text-[#D8C69A]">
                DRIVING ACADEMY · UK
              </div>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-9 xl:flex">
            {links.map(([name, href], index) => (
              <motion.a
                key={name}
                href={href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="group relative py-3 text-[10px] font-semibold uppercase tracking-[2px] text-white/80 transition-colors duration-300 hover:text-[#D8C69A]"
              >
                {name}

                <span className="absolute bottom-0 left-0 h-px w-0 bg-[#D8C69A] transition-all duration-500 group-hover:w-full" />
              </motion.a>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-6 xl:flex">
            <a
              href="tel:02033717755"
              className="group flex items-center gap-2 text-[10px] tracking-wider text-white/70 transition hover:text-[#D8C69A]"
            >
              <Phone size={14} />
              020 3371 7755
            </a>

            <a
              href="#packages"
              className="group relative flex items-center gap-3 overflow-hidden border border-[#D8C69A] px-6 py-4 text-[10px] font-bold uppercase tracking-[1.5px] text-white transition duration-500 hover:text-[#082F2B]"
            >
              <span className="absolute inset-0 translate-y-full bg-[#D8C69A] transition-transform duration-500 group-hover:translate-y-0" />

              <span className="relative z-10">Book a Lesson</span>
              <ArrowUpRight
                size={15}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="relative z-[120] flex h-11 w-11 items-center justify-center border border-white/20 text-white transition hover:border-[#D8C69A] hover:text-[#D8C69A] xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* MOBILE FULLSCREEN NAVIGATION */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] flex flex-col justify-center bg-[#082F2B] px-8 pb-12 pt-24 xl:hidden"
          >
            <div className="absolute right-[-80px] top-32 h-72 w-72 rounded-full border border-[#D8C69A]/10" />
            <div className="absolute right-[-40px] top-40 h-52 w-52 rounded-full border border-[#D8C69A]/10" />

            <div className="relative mx-auto w-full max-w-lg">
              <p className="mb-8 text-[10px] font-bold uppercase tracking-[5px] text-[#D8C69A]">
                Discover PassDrive
              </p>

              <nav className="space-y-2">
                {links.map(([name, href], index) => (
                  <motion.a
                    key={name}
                    href={href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: 35 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + index * 0.09 }}
                    className="group flex items-center justify-between border-b border-white/10 py-5 font-display text-3xl text-white transition hover:pl-3 hover:text-[#D8C69A] md:text-4xl"
                  >
                    {name}
                    <ChevronRight
                      size={22}
                      className="text-[#D8C69A] opacity-0 transition-all group-hover:translate-x-2 group-hover:opacity-100"
                    />
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="mt-10 flex flex-col gap-4 sm:flex-row"
              >
                <a
                  href="#packages"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-3 bg-[#D8C69A] px-7 py-5 text-[10px] font-bold uppercase tracking-[2px] text-[#082F2B]"
                >
                  Book Your Lesson <ArrowUpRight size={16} />
                </a>

                <a
                  href="tel:02033717755"
                  className="flex items-center justify-center gap-3 border border-white/20 px-7 py-5 text-[10px] font-bold uppercase tracking-[2px] text-white"
                >
                  <Phone size={15} /> Call Us
                </a>
              </motion.div>

              <p className="mt-12 text-[9px] uppercase tracking-[4px] text-white/30">
                Driven by confidence. Defined by excellence.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Header