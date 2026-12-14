import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Award,
  GraduationCap,
  Clock3,
  Check,
  MessageCircle,
  ChevronDown,
} from 'lucide-react'

import Header from '../../shared-ui/components/Header'
import Footer from '../../shared-ui/components/Footer'

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}



function App() {
  const [packages, setPackages] = useState([])
const [loadingPackages, setLoadingPackages] = useState(true)
const [packageError, setPackageError] = useState('')

useEffect(() => {
  const fetchPackages = async () => {
    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/v1/public/packages/'
      )

      if (!response.ok) {
        throw new Error('Unable to load lesson packages.')
      }

      const data = await response.json()
      setPackages(data)
    } catch (error) {
      setPackageError(error.message)
    } finally {
      setLoadingPackages(false)
    } 
  }

  fetchPackages()
}, [])
  return (
    <>
      <Header />

      <main>

        {/* CINEMATIC HERO */}

        <section id="home" className="relative flex min-h-[760px] items-center overflow-hidden bg-[#082F2B] md:min-h-[850px]">

          <div className="absolute inset-0">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=2200&q=90"
              aria-hidden="true"
              className="h-full w-full object-cover object-center opacity-50"
            >
              <source src="/videos/driving-hero.mp4" type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-r from-[#061F1D] via-[#082F2B]/80 to-[#082F2B]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#082F2B] via-transparent to-[#082F2B]/30" />
          </div>

          <div className="relative mx-auto w-full max-w-[1450px] px-7 pb-28 pt-48 lg:px-16">

            <motion.div
              initial="hidden"
              animate="visible"
              variants={reveal}
              className="max-w-4xl"
            >

              <div className="mb-10 flex items-center gap-4">
                <div className="gold-line" />
                <span className="section-label !text-champagne">
                  THE ART OF CONFIDENT DRIVING
                </span>
              </div>

              <h1 className="display-heading max-w-4xl text-6xl leading-[1.13] text-white sm:text-7xl lg:text-[100px]">
                The road to
                <span className="block italic text-champagne">
                  confidence.
                </span>
                Starts here.
              </h1>

              <p className="mt-9 max-w-xl text-base leading-8 text-white/65 md:text-lg">
                Discover a more considered approach to learning to drive.
                Professional tuition, personalised guidance and confidence
                for every journey ahead.
              </p>

              <div className="mt-11 flex flex-wrap gap-5">
                <a href="#packages" className="premium-button">
                  Explore lessons <ArrowUpRight size={17} />
                </a>

                <a href="#philosophy" className="premium-button premium-outline">
                  Discover PassDrive <ArrowRight size={16} />
                </a>
              </div>

            </motion.div>

            <div className="mt-28 flex flex-wrap items-center gap-12 border-t border-white/20 pt-8">

              <div>
                <p className="display-heading text-4xl text-champagne">92%</p>
                <p className="mt-2 text-[9px] uppercase tracking-[2px] text-white/55">
                  Pass Rate
                </p>
              </div>

              <div className="h-12 w-px bg-white/20" />

              <div>
                <p className="display-heading text-4xl text-champagne">A/B</p>
                <p className="mt-2 text-[9px] uppercase tracking-[2px] text-white/55">
                  DVSA Grade
                </p>
              </div>

              <div className="h-12 w-px bg-white/20" />

              <div>
                <p className="display-heading text-4xl text-champagne">01</p>
                <p className="mt-2 text-[9px] uppercase tracking-[2px] text-white/55">
                  Your Journey Starts Here
                </p>
              </div>

            </div>
          </div>

          <div className="absolute bottom-9 right-8 hidden items-center gap-4 text-[9px] uppercase tracking-[3px] text-white/50 md:flex">
            SCROLL TO DISCOVER
            <ChevronDown size={16} />
          </div>

        </section>

        {/* INTRODUCTION */}

        <section id="philosophy" className="bg-ivory px-7 py-28 lg:px-16 lg:py-36">

          <div className="mx-auto grid max-w-[1250px] items-center gap-16 lg:grid-cols-2 lg:gap-24">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1000&q=85"
                alt="Modern car interior"
                className="h-[450px] w-full object-cover md:h-[580px]"
              />

              <div className="absolute -bottom-8 -right-2 bg-deep-forest px-9 py-8 text-white md:-right-8">
                <p className="display-heading text-4xl text-champagne">PD.</p>
                <p className="mt-2 text-[9px] uppercase tracking-[3px] text-white/60">
                  Driven By Confidence
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
            >

              <p className="section-label">OUR PHILOSOPHY</p>

              <div className="gold-line mt-5" />

              <h2 className="display-heading mt-8 text-5xl leading-tight text-deep-forest md:text-6xl">
                More than lessons.
                <span className="block italic text-premium-gold">
                  A better journey.
                </span>
              </h2>

              <p className="mt-8 text-sm leading-8 text-gray-600">
                Learning to drive is about more than passing a test.
                It is about developing awareness, making confident
                decisions and building skills that stay with you for life.
              </p>

              <p className="mt-5 text-sm leading-8 text-gray-600">
                At PassDrive UK, our approach centres on professional
                guidance and personalised learning, helping every pupil
                progress at their own pace.
              </p>

              <a
                href="#why-us"
                className="mt-10 inline-flex items-center gap-4 border-b border-premium-gold pb-3 text-[10px] font-bold uppercase tracking-[2px] text-deep-forest transition hover:gap-7"
              >
                Discover Our Approach <ArrowRight size={16} />
              </a>

            </motion.div>

          </div>
        </section>

        {/* TRUST */}

        <section className="bg-deep-forest px-7 py-16 lg:px-16">

          <div className="mx-auto grid max-w-[1250px] grid-cols-2 gap-10 text-center md:grid-cols-4">

            {[
              ['92%', 'Pass Rate'],
              ['A/B', 'DVSA Grade'],
              ['100%', 'Personalised Learning'],
              ['UK', 'Driving Tuition'],
            ].map(([number, label]) => (

              <div key={label}>
                <p className="display-heading text-5xl text-champagne">
                  {number}
                </p>
                <p className="mt-4 text-[9px] uppercase tracking-[2px] text-white/55">
                  {label}
                </p>
              </div>

            ))}

          </div>

        </section>

        {/* WHY CHOOSE US */}

        <section id="why-us" className="bg-white px-7 py-28 lg:px-16">

          <div className="mx-auto max-w-[1250px]">

            <div className="mb-16 max-w-2xl">

              <p className="section-label">THE PASSDRIVE DIFFERENCE</p>

              <h2 className="display-heading mt-6 text-5xl leading-tight text-deep-forest md:text-6xl">
                Confidence is built.
                <span className="block italic text-premium-gold">
                  Not rushed.
                </span>
              </h2>

            </div>

            <div className="grid gap-12 md:grid-cols-3">

              {[
                {
                  icon: <ShieldCheck size={29} />,
                  number: '01',
                  title: 'Professional Guidance',
                  desc: 'Learn with structured tuition focused on responsible and confident driving.',
                },
                {
                  icon: <GraduationCap size={29} />,
                  number: '02',
                  title: 'Personal Progress',
                  desc: 'A learning experience shaped around your skills, needs and individual pace.',
                },
                {
                  icon: <Award size={29} />,
                  number: '03',
                  title: 'Lasting Confidence',
                  desc: 'Build practical driving knowledge for the road ahead.',
                },
              ].map((item) => (

                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="border-t border-premium-gold/50 pt-8"
                >

                  <div className="flex items-center justify-between">
                    <div className="text-premium-gold">{item.icon}</div>
                    <span className="display-heading text-3xl text-gray-200">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="display-heading mt-9 text-2xl text-deep-forest">
                    {item.title}
                  </h3>

                  <p className="mt-5 text-sm leading-8 text-gray-500">
                    {item.desc}
                  </p>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* PACKAGES */}

        <section id="packages" className="bg-ivory px-7 py-28 lg:px-16">

          <div className="mx-auto max-w-[1250px]">

            <div className="mb-16 text-center">

              <p className="section-label">OUR LESSON PACKAGES</p>

              <h2 className="display-heading mt-6 text-5xl text-deep-forest md:text-6xl">
                Your journey, <span className="italic text-premium-gold">your pace.</span>
              </h2>

              <p className="mt-6 text-sm text-gray-500">
                Choose the learning package that suits your ambitions.
              </p>

            </div>

            <div className="grid gap-7 md:grid-cols-3">

  {loadingPackages && (
    <div className="col-span-full py-16 text-center">
      <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-premium-gold border-t-transparent" />
      <p className="mt-5 text-sm text-gray-500">
        Preparing your lesson packages...
      </p>
    </div>
  )}

  {packageError && (
    <div className="col-span-full border border-red-200 bg-white p-8 text-center">
      <p className="text-sm text-red-600">{packageError}</p>
      <button
        onClick={() => window.location.reload()}
        className="mt-4 text-xs font-bold uppercase tracking-widest text-deep-forest underline"
      >
        Try Again
      </button>
    </div>
  )}

  {!loadingPackages && !packageError && packages.length === 0 && (
    <p className="col-span-full py-12 text-center text-gray-500">
      No lesson packages are currently available.
    </p>
  )}

  {!loadingPackages && !packageError && packages.map((pkg, index) => {
    const featured = index === 1

    return (
      <motion.div
        key={pkg.id}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        className={`relative border p-9 ${
          featured
            ? 'border-premium-gold bg-deep-forest text-white shadow-2xl'
            : 'border-gray-200 bg-white text-deep-forest'
        }`}
      >
        {featured && (
          <span className="absolute right-0 top-0 bg-premium-gold px-5 py-3 text-[9px] font-bold uppercase tracking-[2px] text-white">
            Most Popular
          </span>
        )}

        <p className={`text-xs tracking-[3px] ${
          featured ? 'text-champagne' : 'text-premium-gold'
        }`}>
          PACKAGE {String(index + 1).padStart(2, '0')}
        </p>

        <h3 className="display-heading mt-9 text-3xl">
          {pkg.name}
        </h3>

        <p className={`mt-3 text-xs ${
          featured ? 'text-white/55' : 'text-gray-500'
        }`}>
          {pkg.lessons_count} Driving Lessons
        </p>

        <div className="mt-10 flex items-start gap-1">
          <span className="mt-2 text-lg">£</span>
          <span className="display-heading text-6xl">
            {Number(pkg.price).toFixed(2)}
          </span>
        </div>

        <p className={`mt-6 min-h-[55px] text-sm leading-7 ${
          featured ? 'text-white/60' : 'text-gray-500'
        }`}>
          {pkg.description}
        </p>

        <p className={`mt-3 text-xs ${
          featured ? 'text-champagne' : 'text-premium-gold'
        }`}>
          {pkg.duration_minutes} minutes per lesson
        </p>

        <div className={`my-8 h-px ${
          featured ? 'bg-white/15' : 'bg-gray-200'
        }`} />

        <div className="space-y-5">
          {[
            'Professional tuition',
            'Flexible scheduling',
            'Personal learning support',
          ].map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-3 text-xs"
            >
              <Check size={16} className="text-premium-gold" />
              {feature}
            </div>
          ))}
        </div>

        <a
          href="tel:02033717755"
          className={`mt-10 flex w-full items-center justify-between px-5 py-4 text-[10px] font-bold uppercase tracking-[2px] transition ${
            featured
              ? 'bg-premium-gold text-white hover:bg-champagne hover:text-deep-forest'
              : 'border border-deep-forest text-deep-forest hover:bg-deep-forest hover:text-white'
          }`}
        >
          Enquire Now <ArrowUpRight size={17} />
        </a>
      </motion.div>
    )
  })}

</div>

            <p className="mt-8 text-center text-xs text-gray-400">
              Illustrative prices for the assignment. Confirm actual package
              pricing and lesson duration before publication.
            </p>

          </div>

        </section>

        {/* POSTCODE ENQUIRY */}

        <section className="relative overflow-hidden bg-deep-forest px-7 py-28 text-white lg:px-16">

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-champagne/10" />
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-champagne/10" />

          <div className="relative mx-auto max-w-4xl text-center">

            <p className="section-label !text-champagne">
              YOUR NEXT CHAPTER
            </p>

            <h2 className="display-heading mt-7 text-5xl leading-tight md:text-7xl">
              Every great journey
              <span className="block italic text-champagne">
                begins somewhere.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/60">
              Tell us where you are. Enquire about driving lessons
              and take the first step towards driving independence.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault()

                const postcode = e.currentTarget.postcode.value.trim()

                if (!postcode) return

                const message = `Hello PassDrive UK, I would like to enquire about driving lessons. My postcode is ${postcode}.`

                window.open(
                  `https://wa.me/442033717755?text=${encodeURIComponent(message)}`,
                  '_blank',
                  'noopener,noreferrer'
                )
              }}
              className="mx-auto mt-12 flex max-w-xl flex-col gap-3 bg-white p-3 sm:flex-row"
            >

              <input
                name="postcode"
                required
                placeholder="Enter your UK postcode"
                className="min-w-0 flex-1 px-5 py-4 text-sm text-deep-forest outline-none"
              />

              <button
                type="submit"
                className="flex items-center justify-center gap-3 bg-premium-gold px-7 py-4 text-[10px] font-bold uppercase tracking-[2px] text-white transition hover:bg-champagne hover:text-deep-forest"
              >
                Check Availability <ArrowRight size={16} />
              </button>

            </form>

          </div>

        </section>

      </main>

      <Footer />

      {/* WHATSAPP */}

      <a
        href="https://wa.me/442033717755"
        target="_blank"
        rel="noreferrer"
        aria-label="Contact PassDrive UK on WhatsApp"
        className="fixed bottom-7 right-7 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#168B57] text-white shadow-2xl transition hover:scale-110"
      >
        <MessageCircle size={25} />
      </a>

    </>
  )
}

export default App