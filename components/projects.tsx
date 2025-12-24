import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, FolderGit2 } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce application with payment integration, inventory management, and admin dashboard.",
      technologies: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
      github: "https://github.com/yourusername/project",
      demo: "https://project-demo.com",
    },
    {
      title: "Task Management App",
      description:
        "Collaborative task management tool with real-time updates, drag-and-drop interface, and team workspaces.",
      technologies: ["React", "Firebase", "TypeScript", "Zustand"],
      github: "https://github.com/yourusername/project2",
      demo: "https://project2-demo.com",
    },
    {
      title: "Weather Dashboard",
      description:
        "Weather forecasting application with location-based predictions, interactive maps, and historical data visualization.",
      technologies: ["Vue.js", "OpenWeather API", "Chart.js", "Node.js"],
      github: "https://github.com/yourusername/project3",
      demo: "https://project3-demo.com",
    },
  ]

  return (
    <section id="projects" className="px-6 py-20 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <FolderGit2 className="w-8 h-8 text-accent" />
          <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription className="leading-relaxed">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="gap-2">
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                </Button>
                <Button asChild variant="default" size="sm" className="flex-1">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
