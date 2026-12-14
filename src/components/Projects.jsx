import { motion } from 'framer-motion'
import {
  ExternalLink,
  Monitor,
  Sparkles,
  Utensils,
  GraduationCap,
  Code2,
} from 'lucide-react'

const projects = [
  {
    title: 'Personal IT Portfolio',
    category: 'Web Development',
    description:
      'My first personal portfolio website, created to introduce my background, technical skills, education, and projects.',
    technologies: ['React', 'Vite', 'Tailwind CSS'],
    icon: Monitor,
    status: 'Completed',
    live: 'https://myprofile-one-wine.vercel.app/',
    github: 'https://github.com/markanthonypobeda-ui/myprofile',
  },
  {
    title: 'Professional Animated Portfolio',
    category: 'Personal Project',
    description:
      'My second portfolio website, designed with modern animations and an interactive layout to present my professional journey, IT skills, leadership, and ministry experience.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    icon: Sparkles,
    status: 'Published',
    live: 'https://mark-professional-portfolio.vercel.app/',
    github: 'https://github.com/markanthonypobeda-ui/mark-professional-portfolio',
  },
  {
    title: 'Food Delivery App',
    category: 'Application Concept',
    description:
      'A food delivery application concept designed to make food ordering easier, with features such as order management and real-time order tracking.',
    technologies: ['Web Development', 'UI/UX Design'],
    icon: Utensils,
    status: 'Concept',
    live: '',
    github: '',
  },
  {
    title: 'Student Management System',
    category: 'Application Concept',
    description:
      'A student records management system concept designed to organize student information and make record management more convenient.',
    technologies: ['Web Development', 'Database'],
    icon: GraduationCap,
    status: 'Concept',
    live: '',
    github: '',
  },
]

function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden px-6 py-28 md:px-12">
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
            My Work
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Featured{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            A collection of my web development work, learning experiences,
            and application ideas as I continue growing in technology.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition duration-300 hover:border-purple-400/40"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-purple-300">
                    <Icon size={28} />
                  </div>

                  <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-300">
                    {project.status}
                  </span>
                </div>

                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
                  {project.category}
                </p>

                <h3 className="mb-4 text-2xl font-bold text-white transition group-hover:text-purple-300">
                  {project.title}
                </h3>

                <p className="mb-6 min-h-24 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mb-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-500"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-gray-300 transition hover:border-purple-400 hover:text-white"
                    >
                      <Code2 size={16} />
                      Source Code
                    </a>
                  )}

                  {!project.live && !project.github && (
                    <span className="inline-flex items-center gap-2 text-sm text-gray-500">
                      <Code2 size={16} />
                      Details coming soon
                    </span>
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

export default Projects