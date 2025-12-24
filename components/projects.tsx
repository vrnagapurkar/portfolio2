import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, FolderGit2 } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "Self-Service API Gateway with Dynamic Routing",
      description:
        "Built a lightweight API Gateway in Go that dynamically routes HTTP requests to backend services using path- and header-based routing",
      technologies: ["Go", "Kubernetes", "Terraform", "Helm"],
      github: "https://github.com/vrnagapurkar/api-gateway",
    },
    {
      title: "Serverless File Storage Platform",
      description:
        "Built a full-stack serverless file management platform using AWS Lambda, API Gateway, Cognito, S3, and DynamoDB, supporting secure authentication, file upload/download, and metadata tracking.",
      technologies: ["AWS API Gateway", "S3", "Lambda", "DynamoDB", "Cognito"],
      github: "https://github.com/vrnagapurkar/VarunDrive",
    }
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
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
