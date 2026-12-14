import { ArrowUpRight, Phone } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-[#082F2B] text-white">

      <div className="mx-auto grid max-w-[1450px] gap-14 px-7 py-20 md:grid-cols-2 lg:grid-cols-4 lg:px-16">

        <div className="lg:col-span-2">
          <h2 className="font-display text-4xl tracking-widest">
            PASSDRIVE<span className="text-champagne">.</span>
          </h2>

          <p className="mt-3 text-[10px] uppercase tracking-[4px] text-champagne">
            Driving Academy · United Kingdom
          </p>

          <p className="mt-7 max-w-sm text-sm leading-8 text-white/60">
            A more considered approach to learning to drive.
            Professional tuition, personal attention and confidence
            for every journey ahead.
          </p>
        </div>

        <div>
          <h3 className="mb-7 text-[11px] font-bold uppercase tracking-[3px] text-champagne">
            Explore
          </h3>

          {[
            ['Home', '#home'],
            ['Our Philosophy', '#philosophy'],
            ['Lesson Packages', '#packages'],
            ['Why PassDrive', '#why-us'],
          ].map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="mb-5 block text-sm text-white/65 transition hover:text-champagne"
            >
              {name}
            </a>
          ))}
        </div>

        <div>
          <h3 className="mb-7 text-[11px] font-bold uppercase tracking-[3px] text-champagne">
            Contact
          </h3>

          <a
            href="tel:02033717755"
            className="flex items-center gap-3 text-sm text-white/70 hover:text-champagne"
          >
            <Phone size={16} />
            020 3371 7755
          </a>

          <a
            href="https://wa.me/442033717755"
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex items-center gap-3 text-sm text-white/70 hover:text-champagne"
          >
            WhatsApp Enquiries <ArrowUpRight size={15} />
          </a>
        </div>

      </div>

      <div className="border-t border-white/10 px-7 py-7 lg:px-16">
        <div className="mx-auto flex max-w-[1450px] flex-col justify-between gap-4 text-[10px] uppercase tracking-widest text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} PassDrive UK. All Rights Reserved.</p>
          <p>Driven By Confidence. Defined By Excellence.</p>
        </div>
      </div>

    </footer>
  )
}

export default Footer