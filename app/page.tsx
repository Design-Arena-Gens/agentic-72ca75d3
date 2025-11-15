'use client'

import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef } from 'react'

const AnimatedSection = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100, rotate: -5 }}
      animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: 100, rotate: -5 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const FloatingCard = ({ children, delay = 0, color = 'bg-neon-pink' }: { children: React.ReactNode, delay?: number, color?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      whileHover={{ scale: 1.05, rotate: 2 }}
      transition={{ duration: 0.5, delay }}
      className={`${color} border-brutal shadow-brutal-lg p-8 transform transition-all`}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  const { scrollYProgress } = useScroll()
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    ['#FFFF00', '#FF10F0', '#00FFFF', '#39FF14', '#FF10F0', '#FFFF00']
  )

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [1, 1.5])
  const rotateProgress = useTransform(scrollYProgress, [0, 1], [0, 360])

  return (
    <motion.main style={{ backgroundColor }} className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden p-4">
        <div className="absolute inset-0 grid grid-cols-12 gap-4 opacity-10">
          {[...Array(144)].map((_, i) => (
            <motion.div
              key={i}
              className="border-brutal bg-black"
              animate={{
                opacity: [0.1, 0.3, 0.1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.02,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10"
        >
          <motion.h1
            className="text-6xl md:text-9xl font-black text-brutal-black text-center mb-8"
            style={{ scale: scaleProgress }}
          >
            <span className="inline-block bg-neon-cyan border-brutal shadow-brutal-xl px-8 py-4 -rotate-2 hover:rotate-2 transition-transform">
              DORK
            </span>
            <br />
            <span className="inline-block bg-neon-pink border-brutal shadow-brutal-xl px-8 py-4 rotate-2 hover:-rotate-2 transition-transform mt-4">
              SENSE
            </span>
          </motion.h1>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-center"
          >
            <div className="inline-block bg-neon-yellow border-brutal shadow-brutal px-8 py-4 text-2xl font-bold">
              ↓ SCROLL FOR CHAOS ↓
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Marquee Section */}
      <section className="bg-neon-green border-y-brutal py-8 overflow-hidden">
        <div className="flex whitespace-nowrap animate-slide">
          {[...Array(20)].map((_, i) => (
            <span key={i} className="text-4xl md:text-6xl font-black mx-8 text-brutal-black">
              ★ NEOBRUTALISM ★ CHAOS ★ DESIGN ★
            </span>
          ))}
        </div>
      </section>

      {/* Grid Cards Section */}
      <section className="py-20 px-4 bg-neon-yellow">
        <AnimatedSection>
          <h2 className="text-5xl md:text-7xl font-black text-center mb-16 text-brutal-black text-shadow-brutal">
            FEATURES THAT SLAP
          </h2>
        </AnimatedSection>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FloatingCard delay={0} color="bg-neon-pink">
            <div className="text-6xl mb-4">🎨</div>
            <h3 className="text-3xl font-black mb-4 text-brutal-black">BOLD COLORS</h3>
            <p className="text-xl font-bold text-brutal-black">Eye-melting neon vibes that assault your retinas in the best way possible</p>
          </FloatingCard>

          <FloatingCard delay={0.1} color="bg-neon-cyan">
            <div className="text-6xl mb-4">⚡</div>
            <h3 className="text-3xl font-black mb-4 text-brutal-black">BRUTAL BORDERS</h3>
            <p className="text-xl font-bold text-brutal-black">Thick black outlines that don't apologize for existing</p>
          </FloatingCard>

          <FloatingCard delay={0.2} color="bg-neon-green">
            <div className="text-6xl mb-4">🔥</div>
            <h3 className="text-3xl font-black mb-4 text-brutal-black">CHAOS ENERGY</h3>
            <p className="text-xl font-bold text-brutal-black">Rotated elements and shadows that break all the rules</p>
          </FloatingCard>

          <FloatingCard delay={0.3} color="bg-neon-yellow">
            <div className="text-6xl mb-4">💥</div>
            <h3 className="text-3xl font-black mb-4 text-brutal-black">ANIMATIONS</h3>
            <p className="text-xl font-bold text-brutal-black">Smooth scroll animations that make you feel things</p>
          </FloatingCard>

          <FloatingCard delay={0.4} color="bg-neon-pink">
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="text-3xl font-black mb-4 text-brutal-black">RESPONSIVE</h3>
            <p className="text-xl font-bold text-brutal-black">Works on all screens because we're not monsters</p>
          </FloatingCard>

          <FloatingCard delay={0.5} color="bg-neon-cyan">
            <div className="text-6xl mb-4">✨</div>
            <h3 className="text-3xl font-black mb-4 text-brutal-black">EXTRA AF</h3>
            <p className="text-xl font-bold text-brutal-black">Maximum effort, maximum impact, zero subtlety</p>
          </FloatingCard>
        </div>
      </section>

      {/* Rotating Circle Section */}
      <section className="min-h-screen bg-neon-pink flex items-center justify-center py-20 px-4">
        <motion.div style={{ rotate: rotateProgress }} className="relative">
          <div className="w-64 h-64 md:w-96 md:h-96 bg-neon-cyan border-brutal shadow-brutal-xl rounded-full flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-48 h-48 md:w-72 md:h-72 bg-neon-yellow border-brutal rounded-full flex items-center justify-center"
            >
              <motion.div
                animate={{ rotate: [0, -360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="text-4xl md:text-6xl font-black text-brutal-black"
              >
                SPIN
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Text Reveal Section */}
      <section className="py-20 px-4 bg-neon-cyan">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="bg-neon-yellow border-brutal shadow-brutal-xl p-8 md:p-12 -rotate-1">
              <h2 className="text-4xl md:text-6xl font-black mb-8 text-brutal-black">
                WHY BE NORMAL?
              </h2>
              <p className="text-xl md:text-2xl font-bold text-brutal-black leading-relaxed">
                Life's too short for minimalism. We're here to make your eyes dance,
                your brain tingle, and your design sensibilities question everything.
                This is neobrutalism pushed to its absolute limits. We've got borders
                thicker than your morning coffee, shadows deeper than your existential
                dread, and colors brighter than your future.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection className="mt-12">
            <div className="bg-neon-pink border-brutal shadow-brutal-xl p-8 md:p-12 rotate-1">
              <p className="text-xl md:text-2xl font-bold text-brutal-black leading-relaxed">
                Every scroll reveals something new. Every hover brings joy. Every
                animation is buttery smooth. This isn't just a website—it's an
                experience, a statement, a manifesto. Welcome to DORKSENSE, where
                subtle design goes to die.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stacked Cards Section */}
      <section className="py-20 px-4 bg-neon-green">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <h2 className="text-5xl md:text-7xl font-black text-center mb-16 text-brutal-black">
              LAYER UPON LAYER
            </h2>
          </AnimatedSection>

          <div className="relative h-96 md:h-[500px]">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`absolute ${
                  i === 0 ? 'bg-neon-yellow' :
                  i === 1 ? 'bg-neon-pink' :
                  i === 2 ? 'bg-neon-cyan' :
                  i === 3 ? 'bg-neon-green' :
                  'bg-neon-yellow'
                } border-brutal shadow-brutal-lg p-8 w-full md:w-96`}
                style={{
                  top: `${i * 60}px`,
                  left: `${i * 40}px`,
                  zIndex: 5 - i,
                }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
              >
                <h3 className="text-3xl font-black text-brutal-black mb-4">
                  CARD {i + 1}
                </h3>
                <p className="text-lg font-bold text-brutal-black">
                  Stacked and offset for maximum visual chaos
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="min-h-screen bg-brutal-black flex items-center justify-center py-20 px-4">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-8xl font-black text-neon-yellow text-shadow-neon mb-8">
              YOU MADE IT!
            </h2>
            <p className="text-2xl md:text-4xl font-bold text-neon-cyan text-shadow-neon mb-12">
              Congrats on scrolling through pure chaos
            </p>
          </motion.div>

          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <button className="bg-neon-pink border-brutal shadow-brutal-xl px-12 py-6 text-3xl font-black text-brutal-black hover:bg-neon-yellow hover:scale-110 transition-all duration-300">
              START OVER ↑
            </button>
          </motion.div>

          <motion.div
            className="mt-16 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {['#NEOBRUTALISM', '#DESIGN', '#CHAOS', '#DORKSENSE'].map((tag, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="bg-neon-cyan border-brutal px-6 py-3 text-xl font-black text-brutal-black inline-block"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.main>
  )
}
