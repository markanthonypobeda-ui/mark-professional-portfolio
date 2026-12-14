import { motion } from 'framer-motion'
import {
  Award,
  BookOpen,
  GraduationCap,
  Heart,
  Star,
} from 'lucide-react'

const certificates = [
  {
    icon: Award,
    title: 'Lambat Ministries',
    category: 'Ministry Training',
    description:
      'Training and learning experiences that contributed to my personal and spiritual development.',
  },
  {
    icon: BookOpen,
    title: 'World International Ministries',
    category: 'Ministry Training',
    description:
      'A ministry learning experience that helped strengthen my understanding of Christian service.',
  },
  {
    icon: Star,
    title: 'Building Bridges Leadership Training',
    category: 'Leadership Development',
    description:
      'Leadership training focused on developing character, leadership, and the ability to serve others.',
  },
  {
    icon: Heart,
    title: 'Jesus Our Hope Church',
    category: 'Church Ministry',
    description:
      'Ministry training and learning experiences through church involvement and service.',
  },
]

const achievements = [
  {
    icon: GraduationCap,
    title: "Dean's List",
    level: 'First Year',
    description:
      'Academic recognition received during my first year of college.',
  },
  {
    icon: Award,
    title: "President's List",
    level: 'Second Year',
    description:
      'Academic recognition received during my second year of college.',
  },
]

function Certificates() {
  return (
    <section
      id="certificates"
      className="relative overflow-hidden px-6 py-28 md:px-12"
    >
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-purple-400">
            Learning & Recognition
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Certificates &{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            Every training experience and academic milestone is part of my
            journey of continuous learning, personal growth, and service.
          </p>
        </motion.div>

        <h3 className="mb-7 text-2xl font-bold text-white">
          Training & Certificates
        </h3>

        <div className="mb-16 grid gap-6 md:grid-cols-2">
          {certificates.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-purple-400/40"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-300">
                  <Icon size={25} />
                </div>

                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
                  {item.category}
                </p>

                <h4 className="mb-3 text-xl font-bold text-white">
                  {item.title}
                </h4>

                <p className="text-sm leading-7 text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        <h3 className="mb-7 text-2xl font-bold text-white">
          Academic Achievements
        </h3>

        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                  <Icon size={25} />
                </div>

                <div>
                  <h4 className="mb-1 text-xl font-bold text-white">
                    {item.title}
                  </h4>

                  <p className="mb-2 text-sm font-semibold text-purple-300">
                    {item.level}
                  </p>

                  <p className="text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Certificates