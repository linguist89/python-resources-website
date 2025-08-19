import { Header, Footer, LessonCard } from "@/components"
import { FolderOpen, CheckCircle, ArrowRight } from "lucide-react"

export default function Home() {
  const lessons = [
    {
      title: "Variables & Data Types",
      description: "Learn how to store, reference, and manipulate data using variables. Understand fundamental types like integers, strings, and booleans.",
      icon: FolderOpen,
      href: "#"
    },
    {
      title: "Conditionals",
      description: "Control the decisions your programs make. Master `if`, `elif`, and `else` statements to create logic-driven applications.",
      icon: CheckCircle,
      href: "#"
    },
    {
      title: "Control Flow & Loops",
      description: "Automate repetitive tasks and iterate over data collections. Explore the power of `for` and `while` loops to make your code efficient.",
      icon: ArrowRight,
      href: "#"
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 antialiased flex flex-col">
      <Header />
      
      {/* Main Container */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 pb-24">
        <div className="w-full max-w-4xl">
          
          {/* Hero Section */}
          <section className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl font-bold text-blue-600 dark:text-blue-400 tracking-tight">
              Python Fundamentals
            </h1>
            <p className="mt-3 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Select a topic to begin your journey into Python programming. These foundational lessons will set you up for success.
            </p>
          </section>

          {/* Grid for Lesson Panels */}
          <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lessons.map((lesson, index) => (
              <LessonCard
                key={index}
                title={lesson.title}
                description={lesson.description}
                icon={lesson.icon}
                href={lesson.href}
              />
            ))}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  )
}
