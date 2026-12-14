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
    <section id="experience" className="relative overflow-hidden px-6 py-28 md:px-12">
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

        <div className="relative">
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-transparent md:left-1/2" />

          <div className="space-y-10">
            {experiences.map((item, index) => {
              const Icon = item.icon
              const isRight = index % 2 !== 0

              return (
                <motion.div
                  key={`${item.organization}-${item.period}`}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex pl-14 md:w-1/2 md:pl-0 ${
                    isRight
                      ? 'md:ml-auto md:justify-start md:pl-12'
                      : 'md:justify-end md:pr-12'
                  }`}
                >
                  <div className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-purple-400/40 bg-slate-950 text-purple-400 md:left-auto md:right-[-20px]">
                    <Icon size={19} />
                  </div>

                  {isRight && (
                    <div className="absolute left-[-20px] top-6 z-10 hidden h-10 w-10 items-center justify-center rounded-full border border-purple-400/40 bg-slate-950 text-purple-400 md:flex">
                      <Icon size={19} />
                    </div>
                  )}

                  <motion.div
                    whileHover={{ y: -6 }}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-purple-400/40"
                  >
                    <span className="mb-3 inline-block rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-300">
                      {item.period}
                    </span>

                    <h3 className="mb-2 text-xl font-bold text-white">
                      {item.organization}
                    </h3>

                    <h4 className="mb-3 font-semibold text-blue-300">
                      {item.role}
                    </h4>

                    <p className="mb-4 text-sm leading-7 text-gray-400">
                      {item.description}
                    </p>

                    <span className="text-xs uppercase tracking-wider text-gray-500">
                      {item.category}
                    </span>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience