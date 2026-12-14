import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Phone,
  MapPin,
  Camera,
    Users,
  MessageCircle,
  MoveUpRight,
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
}

const Footer = () => {
  const exploreLinks = [
    ['Home', '#home'],
    ['Our Philosophy', '#philosophy'],
    ['Lesson Packages', '#packages'],
    ['Why PassDrive', '#why-us'],
  ]

  return (
    <footer className="relative overflow-hidden bg-[#061F1D] text-white">

      {/* DECORATIVE BACKGROUND */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full border border-[#D8C69A]/[0.07]" />
      <div className="pointer-events-none absolute -right-20 top-20 h-[350px] w-[350px] rounded-full border border-[#D8C69A]/[0.07]" />

      {/* TOP BRAND STATEMENT */}
      <div className="relative border-b border-white/10">
        <div className="mx-auto max-w-[1500px] px-7 py-20 md:px-12 lg:px-16 lg:py-28">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mb-7 flex items-center gap-4 text-[10px] font-bold uppercase tracking-[5px] text-[#D8C69A]"
            >
              <span className="h-px w-10 bg-[#D8C69A]" />
              The PassDrive Standard
            </motion.p>

            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="max-w-5xl font-display text-5xl leading-[1.15] tracking-tight text-[#F7F5EF] sm:text-6xl lg:text-8xl"
            >
              Every great journey
              <br />
              <span className="italic text-[#D8C69A]">begins with confidence.</span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-10"
            >
              <a
                href="#packages"
                className="group inline-flex items-center gap-5 border-b border-[#D8C69A]/50 pb-4 text-[10px] font-bold uppercase tracking-[2px] text-white transition hover:border-[#D8C69A] hover:text-[#D8C69A]"
              >
                Find Your Perfect Lesson
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C69A]/50 transition duration-500 group-hover:rotate-45 group-hover:bg-[#D8C69A] group-hover:text-[#082F2B]">
                  <ArrowUpRight size={16} />
                </span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="relative mx-auto grid max-w-[1500px] gap-14 px-7 py-20 md:grid-cols-2 md:px-12 lg:grid-cols-12 lg:gap-10 lg:px-16 lg:py-24">

        {/* BRAND COLUMN */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <a href="#home" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center border border-[#D8C69A]/70">
              <span className="font-display text-2xl text-[#D8C69A]">P</span>
            </div>

            <div>
              <h2 className="font-display text-3xl tracking-[3px]">
                PASSDRIVE<span className="text-[#D8C69A]">.</span>
              </h2>
              <p className="mt-1 text-[8px] font-semibold tracking-[4px] text-[#D8C69A]">
                DRIVING ACADEMY · UK
              </p>
            </div>
          </a>

          <p className="mt-8 max-w-md text-sm leading-8 text-white/50">
            A more considered approach to learning to drive.
            Professional tuition, personal attention and confidence
            for every journey ahead.
          </p>

          <div className="mt-9 flex items-center gap-3">
            <a
              href="https://wa.me/442033717755"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp PassDrive"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition duration-300 hover:-translate-y-1 hover:border-[#D8C69A] hover:bg-[#D8C69A] hover:text-[#082F2B]"
            >
              <MessageCircle size={17} />
            </a>

            <a
              href="tel:02033717755"
              aria-label="Call PassDrive"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition duration-300 hover:-translate-y-1 hover:border-[#D8C69A] hover:bg-[#D8C69A] hover:text-[#082F2B]"
            >
              <Phone size={17} />
            </a>
          </div>
        </motion.div>

        {/* EXPLORE */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-2 lg:col-start-7"
        >
          <h3 className="mb-8 text-[10px] font-bold uppercase tracking-[3px] text-[#D8C69A]">
            Explore
          </h3>

          <div className="space-y-5">
            {exploreLinks.map(([name, href]) => (
              <a
                key={name}
                href={href}
                className="group flex items-center gap-2 text-sm text-white/55 transition duration-300 hover:translate-x-2 hover:text-[#D8C69A]"
              >
                <span>{name}</span>
                <ArrowUpRight
                  size={13}
                  className="opacity-0 transition group-hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </motion.div>

        {/* CONTACT */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <h3 className="mb-8 text-[10px] font-bold uppercase tracking-[3px] text-[#D8C69A]">
            Get In Touch
          </h3>

          <a
            href="tel:02033717755"
            className="group mb-6 flex items-start gap-4"
          >
            <Phone
              size={17}
              className="mt-1 text-[#D8C69A]"
            />
            <div>
              <p className="text-[9px] uppercase tracking-[2px] text-white/35">
                Speak to our team
              </p>
              <p className="mt-2 text-sm text-white/75 transition group-hover:text-[#D8C69A]">
                020 3371 7755
              </p>
            </div>
          </a>

          <a
            href="https://wa.me/442033717755"
            target="_blank"
            rel="noreferrer"
            className="group mb-6 flex items-start gap-4"
          >
            <MessageCircle
              size={17}
              className="mt-1 text-[#D8C69A]"
            />
            <div>
              <p className="text-[9px] uppercase tracking-[2px] text-white/35">
                Quick enquiries
              </p>
              <p className="mt-2 text-sm text-white/75 transition group-hover:text-[#D8C69A]">
                Chat on WhatsApp
              </p>
            </div>
          </a>

          <div className="flex items-start gap-4">
            <MapPin
              size={17}
              className="mt-1 text-[#D8C69A]"
            />
            <div>
              <p className="text-[9px] uppercase tracking-[2px] text-white/35">
                Our presence
              </p>
              <p className="mt-2 text-sm text-white/55">
                United Kingdom
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-5 px-7 py-7 md:flex-row md:items-center md:px-12 lg:px-16">

          <p className="text-[9px] uppercase tracking-[1.5px] text-white/35">
            © {new Date().getFullYear()} PassDrive UK. All Rights Reserved.
          </p>

          <p className="font-display text-sm italic tracking-wide text-[#D8C69A]/75">
            Driven by confidence. Defined by excellence.
          </p>

          <a
            href="#home"
            className="group flex items-center gap-3 text-[9px] font-bold uppercase tracking-[2px] text-white/50 transition hover:text-[#D8C69A]"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition group-hover:-translate-y-1 group-hover:border-[#D8C69A]">
              <MoveUpRight size={13} />
            </span>
          </a>
        </div>
      </div>

    </footer>
  )
}

export default Footer