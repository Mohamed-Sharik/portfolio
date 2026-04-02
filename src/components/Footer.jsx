import { FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-gray-100 dark:border-gray-800">
      <div className="container-max flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
          Built with <FiHeart size={13} className="text-red-400" /> by Mohamed Sharik A
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/mohamed-sharik"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-indigo-500 transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href="mailto:mohamedsharik10@gmail.com"
            className="text-gray-400 hover:text-indigo-500 transition-colors"
            aria-label="Email"
          >
            <FiMail size={18} />
          </a>
        </div>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  )
}
