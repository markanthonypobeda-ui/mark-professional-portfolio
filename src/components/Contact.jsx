import { motion } from 'framer-motion'
import {
  Mail,
  Send,
  MessageCircle,
  Code2,
  BriefcaseBusiness,
} from 'lucide-react'

function Contact() {
  const email = 'markpobeda010@gmail.com'

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-28 md:px-12">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-purple-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Let's{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            I'm always open to opportunities, collaborations, meaningful
            conversations, and learning experiences. Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl md:p-12"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-purple-300">
            <MessageCircle size={32} />
          </div>

          <h3 className="mb-4 text-2xl font-bold text-white md:text-3xl">
            Have a Project or Opportunity?
          </h3>

          <p className="mx-auto mb-8 max-w-xl leading-7 text-gray-400">
            Let's work together, exchange ideas, and create something
            meaningful through technology and service.
          </p>

          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-4 font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:scale-105 hover:shadow-purple-500/40"
          >
            <Mail size={20} />
            Contact Me
            <Send size={18} />
          </a>

          <p className="mt-5 text-sm text-gray-400">{email}</p>

          <div className="mt-10 flex justify-center gap-5">
            <a
              href="https://github.com/markanthonypobeda-ui"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-xl border border-white/10 bg-white/5 p-4 text-gray-300 transition hover:border-purple-400 hover:text-purple-300"
            >
              <Code2 size={23} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl border border-white/10 bg-white/5 p-4 text-gray-300 transition hover:border-blue-400 hover:text-blue-300"
            >
              <BriefcaseBusiness size={23} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact