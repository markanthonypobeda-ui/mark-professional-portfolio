import { motion } from 'framer-motion'
import {
  Code2,
  Palette,
  Database,
  Wrench,
  Users,
  Lightbulb,
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Programming & Web Development',
    icon: Code2,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'],
  },
  {
    title: 'Design & Styling',
    icon: Palette,
    skills: ['Tailwind CSS', 'Responsive Design', 'UI/UX'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MySQL'],
  },
  {
    title: 'Tools & Technologies',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    title: 'Professional Skills',
    icon: Users,
    skills: ['Communication', 'Teamwork', 'Leadership', 'Teaching'],
  },
  {
    title: 'Personal Strengths',
    icon: Lightbulb,
    skills: ['Problem Solving', 'Adaptability', 'Time Management', 'Continuous Learning'],
  },
]

function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-28 md:px-12">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-purple-400">
            What I Can Do
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Skills</span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            A combination of technical knowledge, leadership experience,
            communication, and personal strengths that I continue to develop.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -7 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition hover:border-purple-400/40"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-purple-400">
                  <Icon size={25} />
                </div>

                <h3 className="mb-5 text-lg font-bold text-white">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-2 text-sm text-gray-300 transition hover:border-purple-400 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills