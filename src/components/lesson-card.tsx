import { LucideIcon } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface LessonCardProps {
  title: string
  description: string
  icon: LucideIcon
  href?: string
  className?: string
}

export function LessonCard({ title, description, icon: Icon, href, className }: LessonCardProps) {
  const CardWrapper = href ? 'a' : 'div'
  
  return (
    <CardWrapper
      href={href}
      className={cn(
        "group block transition-all duration-300 hover:-translate-y-1 cursor-pointer",
        className
      )}
    >
      <Card className="h-full border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/50 border border-slate-200 dark:border-slate-700 group-hover:bg-blue-500 transition-colors duration-300">
            <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400 group-hover:text-white transition-colors duration-300" />
          </div>
        </CardHeader>
        <CardContent>
          <CardTitle className="text-xl text-slate-900 dark:text-slate-100 mb-2">
            {title}
          </CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            {description}
          </CardDescription>
        </CardContent>
      </Card>
    </CardWrapper>
  )
}
