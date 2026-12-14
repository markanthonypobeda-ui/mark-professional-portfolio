import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, School } from 'lucide-react'

const education = [
  {
    icon: GraduationCap,
    school: 'Cavite State University – Bacoor Campus',
    program: 'Bachelor of Science in Information Technology',
    status: 'Third-Year Student',
    category: 'Current Education',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    icon: BookOpen,
    school: 'International School of Ministry (ISOM)',
    program: 'Ministry Studies',
    status: 'First-Year Student',
    category: 'Current Education',
    color: 'from-purple-500 to-pink-400',
  },
  {
    icon: School,
    school: 'Bible Baptist College Asia',
    program: 'Theological Studies',
    status: '2 Years of Studies',
    note: 'For Future Completion',
    category: 'Previous Theological Studies',
    color: 'from-blue-500 to-purple-500',
  },
  {
    icon: School,
    school: 'International Reformed Theological Seminary',
    program: 'Theological Studies',
    status: '4 Years of Studies',
    note: 'For Future Completion',
    category: 'Previous Theological Studies',
    color: 'from-purple-500 to-indigo-400',
  },
]

function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden px-6 py-28 md:px-12"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-purple-400">
            My Academic Journey
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Education &{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Studies
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </motion.div>

        {/* Education Cards */}
        <div className="grid gap-7 md:grid-cols-2">
          {education.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.school}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition hover:border-purple-400/40"
              >
                <div className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${item.color}`} />

                <div className="mb-6 flex items-start justify-between">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} bg-opacity-20 text-white`}>
                    <Icon size={28} />
                  </div>

                  <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                    {item.category}
                  </span>
                </div>

                <h3 className="mb-3 text-xl font-bold text-white">
                  {item.school}
                </h3>

                <p className="mb-5 text-sm leading-7 text-gray-400">
                  {item.program}
                </p>

                <div className="border-t border-white/10 pt-5">
                  <p className="font-semibold text-blue-300">
                    {item.status}
                  </p>

                  {item.note && (
                    <p className="mt-2 text-sm text-gray-500">
                      {item.note}
                    </p>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Education