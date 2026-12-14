import {
  Heart,
  ArrowUp,
  Code2,
  BriefcaseBusiness,
} from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-10 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white">
              MARK ANTHONY POBEDA
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Driven by Technology, Guided by Faith, Committed to Service.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-400">
            <a href="#home" className="transition hover:text-purple-400">Home</a>
            <a href="#about" className="transition hover:text-purple-400">About</a>
            <a href="#education" className="transition hover:text-purple-400">Education</a>
            <a href="#skills" className="transition hover:text-purple-400">Skills</a>
            <a href="#projects" className="transition hover:text-purple-400">Projects</a>
            <a href="#contact" className="transition hover:text-purple-400">Contact</a>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/markanthonypobeda-ui"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-400 transition hover:text-purple-400"
            >
              <Code2 size={22} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 transition hover:text-blue-400"
            >
              <BriefcaseBusiness size={22} />
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="text-gray-400 transition hover:text-purple-400"
            >
              <ArrowUp size={22} />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-gray-500">
            © {new Date().getFullYear()} Mark Anthony Pobeda.
            Made with
            <Heart size={14} className="fill-purple-500 text-purple-500" />
            and passion.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer