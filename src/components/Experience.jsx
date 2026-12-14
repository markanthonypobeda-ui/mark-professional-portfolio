import { motion } from 'framer-motion'
import {
  Church,
  Music,
  BookOpen,
  Users,
  HeartHandshake,
  GraduationCap,
} from 'lucide-react'

const experiences = [
  {
    icon: Music,
    period: '2008 – 2010',
    organization: 'Han-Gil Presbyterian Church',
    role: 'Guitar Trainee & Backup Singer',
    description: 'Received guitar training and participated in music ministry as a backup singer.',
    category: 'Music Ministry',
  },
  {
    icon: Church,
    period: '2010 – 2012',
    organization: 'Community Baptist Church',
    role: 'Evangelism & Gospel Outreach',
    description: 'Learned evangelism, sharing the Gospel, and participating in Christian ministry activities in Dasmariñas City.',
    category: 'Church Ministry',
  },
  {
    icon: Church,
    period: '2012 – 2014',
    organization: 'Christlife Prayer Ministry International',
    role: 'Youth Pastor, Worship Director & Worship Leader',
    description: 'Served in youth ministry and worship leadership while balancing ministry responsibilities with agricultural work.',
    category: 'Pastoral & Worship Ministry',
  },
  {
    icon: Users,
    period: '2014 – 2016',
    organization: 'One Heart International Ministries',
    role: 'Evangelist, Youth Pastor & Missionary',
    description: 'Participated in evangelism, youth ministry, and missionary activities while also serving as a church caretaker.',
    category: 'Mission & Outreach',
  },
  {
    icon: Music,
    period: '2016 – 2017',
    organization: 'Jesus Our Hope Church',
    role: 'Guitarist, Worship Leader & Youth Pastor',
    description: 'Contributed to worship ministry and helped guide and lead youth activities.',
    category: 'Worship & Youth Ministry',
  },
  {
    icon: Church,
    period: '2017 – 2019',
    organization: 'Word International Ministries',
    role: 'Outreach Pastor',
    description: 'Served in outreach ministry and participated in sharing the Gospel and reaching communities.',
    category: 'Pastoral Ministry',
  },
  {
    icon: GraduationCap,
    period: '2015 – 2018',
    organization: 'Volunteer Values Education',
    role: 'Values Education Teacher',
    description: 'Volunteered in teaching values to elementary, high school, and senior high school students.',
    category: 'Teaching & Education',
  },
  {
    icon: BookOpen,
    period: 'Current Service',
    organization: 'My Brothers Keepers',
    role: 'Values Coach & Biblical Teacher',
    description: 'Shares Biblical teachings and values with police officers, encouraging personal growth, integrity, and positive character.',
    category: 'Values Coaching',
  },
  {
    icon: HeartHandshake,
    period: 'Current Service',
    organization: 'Community & Church Ministry',
    role: 'Worship Leader & Prayer Leader',
    description: 'Participates in worship leadership, prayer, invocations, and community ministry activities, including visits to barangay halls.',
    category: 'Community Service',
  },
]

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden px-6 py-24 md:px-12"
    >
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-purple-400">
            My Journey of Service
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Leadership &{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            A journey of leadership, ministry, teaching, mentoring,
            and community service through different seasons of life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:gap-8">
          {experiences.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={`${item.organization}-${item.period}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                whileHover={{ y: -6 }}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition duration-300 hover:border-purple-400/40 hover:bg-white/[0.08]"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-300">
                    <Icon size={23} />
                  </div>

                  <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-2 text-xs font-semibold text-purple-300">
                    {item.period}
                  </span>
                </div>

                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
                  {item.category}
                </p>

                <h3 className="mb-3 text-xl font-bold leading-snug text-white transition group-hover:text-purple-300">
                  {item.organization}
                </h3>

                <h4 className="mb-4 font-semibold leading-relaxed text-blue-300">
                  {item.role}
                </h4>

                <p className="mt-auto text-sm leading-7 text-gray-400">
                  {item.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-24" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience