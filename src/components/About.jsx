import { motion } from 'framer-motion'
import {
  Code2,
  Heart,
  GraduationCap,
  Guitar,
  Compass,
  Users,
} from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Technology & Innovation',
    description:
      'Developing my skills in web development and modern technologies to create useful digital solutions.',
  },
  {
    icon: Heart,
    title: 'Faith & Ministry',
    description:
      'Serving through pastoral ministry, worship leadership, evangelism, and sharing the Word of God.',
  },
  {
    icon: Users,
    title: 'Leadership & Teaching',
    description:
      'Guiding, mentoring, and teaching others through leadership and community service.',
  },
  {
    icon: GraduationCap,
    title: 'Lifelong Learning',
    description:
      'Continuously pursuing education, personal growth, and opportunities to improve my abilities.',
  },
  {
    icon: Guitar,
    title: 'Music & Creativity',
    description:
      'Enjoying music, playing guitar, and expressing creativity through worship.',
  },
  {
    icon: Compass,
    title: 'Travel & Exploration',
    description:
      'Exploring the Philippines, discovering new places, and enjoying beaches, mountains, and nature.',
  },
]

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-28 md:px-12"
    >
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
            Get to Know Me
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            About{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </motion.div>

        <div className="mb-20 grid items-center gap-12 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="mb-6 text-2xl font-bold text-white md:text-3xl">
              My Journey, Purpose, and Passion
            </h3>

            <p className="mb-5 leading-8 text-gray-400">
              I am Mark Anthony Pobeda, an aspiring IT professional,
              a lifelong learner, and a person whose journey is guided
              by faith, perseverance, and service.
            </p>

            <p className="mb-5 leading-8 text-gray-400">
              Coming from a humble background, I have learned that
              success is not determined by wealth or social status,
              but by character, determination, and the willingness to
              keep moving forward. Balancing education, work, family
              responsibilities, and personal growth has taught me
              the value of hard work, discipline, and responsibility.
            </p>

            <p className="mb-5 leading-8 text-gray-400">
              My experiences extend beyond technology. I have been
              involved in leadership, teaching, mentoring, pastoral
              ministry, worship leadership, and community service.
              Through these opportunities, I have developed
              communication, teamwork, leadership, and people skills.
            </p>

            <p className="mb-5 leading-8 text-gray-400">
              Today, I continue to pursue my education in Information
              Technology while developing my knowledge of web
              development and modern technologies. I want to use
              what I learn to create meaningful digital solutions
              and contribute to the world around me.
            </p>

            <p className="mb-5 leading-8 text-gray-400">
              Beyond my professional goals, I enjoy playing guitar,
              traveling around the Philippines, exploring nature,
              visiting beaches and mountains, and spending time with
              cats and dogs.
            </p>

            <p className="leading-8 text-gray-400">
              My greatest passion is sharing the Good News of Jesus
              Christ and encouraging others through faith and service.
              My journey is still growing, and I believe every
              experience, challenge, and opportunity helps shape
              the person I am becoming.
            </p>

            <div className="mt-8 border-l-4 border-purple-500 pl-5">
              <p className="text-lg font-semibold italic text-white">
                "Driven by Technology, Guided by Faith, Committed to Service."
              </p>
            </div>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-colors hover:border-purple-500/40 hover:bg-white/10"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-purple-400">
                    <Icon size={25} />
                  </div>

                  <h4 className="mb-3 text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About