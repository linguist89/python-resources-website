import { ThemeToggleHeader } from "@/components/theme-toggle-header"
import { Code2 } from "lucide-react"

export function Header() {
  return (
    <header className="relative bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/50 border border-slate-200 dark:border-slate-700">
              <Code2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Python Resources
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Learn Python Programming
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#"
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 cursor-pointer"
            >
              Lessons
            </a>
            <a
              href="#"
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 cursor-pointer"
            >
              Resources
            </a>
            <a
              href="#"
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 cursor-pointer"
            >
              About
            </a>
          </nav>

          {/* Theme Toggle - positioned relative within header */}
          <div className="relative">
            <ThemeToggleHeader />
          </div>
        </div>
      </div>
    </header>
  )
}
