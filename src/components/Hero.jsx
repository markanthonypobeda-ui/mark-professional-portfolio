import { motion } from 'framer-motion'
import { ArrowRight, Download, Code2 } from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 md:px-12"
    >
      <div className="absolute left-10 top-32 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-5 font-semibold uppercase tracking-[0.3em] text-purple-400">
            Welcome to My Portfolio
          </p>

          <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-7xl">
            Hi, I'm
            <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Mark Anthony
            </span>
            <span className="block text-white">Pobeda</span>
          </h1>

          <h2 className="mb-6 text-xl font-medium text-gray-300 md:text-2xl">
            Aspiring Full-Stack Web Developer
          </h2>

          <p className="mb-8 max-w-xl leading-8 text-gray-400">
            An aspiring IT professional passionate about technology,
            continuous learning, leadership, and serving others.
            Driven by faith and perseverance, I aim to create meaningful
            digital solutions while making a positive difference.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-7 py-3 font-semibold text-white transition hover:scale-105"
            >
              View My Projects <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition hover:border-purple-400 hover:bg-white/10"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative flex h-72 w-72 items-center justify-center rounded-full border border-purple-400/30 bg-gradient-to-br from-blue-500/20 to-purple-600/20 shadow-2xl shadow-purple-500/20 md:h-96 md:w-96"
          >
            <div className="absolute inset-5 rounded-full border border-blue-400/30" />

            <Code2 size={130} className="text-purple-300" />

            <div className="absolute -right-3 top-10 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-blue-300 backdrop-blur-xl">
              Creative
            </div>

            <div className="absolute -bottom-3 left-0 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-purple-300 backdrop-blur-xl">
              Passionate
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero