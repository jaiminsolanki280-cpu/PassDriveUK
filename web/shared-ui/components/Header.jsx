import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const Header = () => {
  const [open, setOpen] = useState(false)

  const links = [
    ['Home', '#home'],
    ['Our Philosophy', '#philosophy'],
    ['Lessons', '#packages'],
    ['Why PassDrive', '#why-us'],
  ]

  return (
    <header className="absolute top-0 z-50 w-full border-b border-white/15 bg-[#082F2B]/30 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1450px] items-center justify-between px-6 py-5 lg:px-16">

        <a href="#home" className="text-white">
          <div className="font-display text-3xl tracking-[3px]">
            PASSDRIVE<span className="text-champagne">.</span>
          </div>
          <div className="mt-1 text-[9px] font-semibold tracking-[5px] text-champagne">
            DRIVING ACADEMY · UK
          </div>
        </a>

        <nav className="hidden items-center gap-10 lg:flex">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-[10px] font-semibold uppercase tracking-[1.7px] text-white/85 transition hover:text-champagne"
            >
              {name}
            </a>
          ))}
        </nav>

        <a
          href="#packages"
          className="hidden items-center gap-3 border border-champagne/70 px-6 py-4 text-[10px] font-bold uppercase tracking-[1.5px] text-white transition hover:bg-champagne hover:text-deep-forest lg:flex"
        >
          Book a Lesson <ArrowUpRight size={15} />
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-deep-forest px-7 py-7 lg:hidden">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/10 py-4 text-xs uppercase tracking-widest text-white"
            >
              {name}
            </a>
          ))}

          <a
            href="#packages"
            onClick={() => setOpen(false)}
            className="mt-6 inline-block bg-premium-gold px-6 py-4 text-xs font-bold uppercase tracking-widest text-white"
          >
            Book a Lesson
          </a>
        </div>
      )}
    </header>
  )
}

export default Header