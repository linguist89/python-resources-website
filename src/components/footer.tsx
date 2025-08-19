import { Github, BookOpen, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-sm border-t border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Brand Section */}
          <div className="space-y-4 flex-1">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <span className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Python Resources
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm">
              Master Python programming through interactive lessons, practical examples, 
              and hands-on exercises designed for learners of all levels.
            </p>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wide">
              Connect
            </h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 cursor-pointer"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Questions? Feedback? We&apos;d love to hear from you!
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              © {currentYear} Python Resources. All rights reserved.
            </p>
            <div className="flex items-center space-x-1 text-sm text-slate-600 dark:text-slate-400">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500" />
              <span>for Python learners</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
