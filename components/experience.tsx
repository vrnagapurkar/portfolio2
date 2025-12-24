import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "Senior Software Engineer",
      company: "Tech Company",
      location: "San Francisco, CA",
      period: "2023 - Present",
      description:
        "Lead development of microservices architecture serving 1M+ users. Implemented CI/CD pipelines reducing deployment time by 60%.",
      technologies: ["React", "TypeScript", "Node.js", "AWS", "PostgreSQL"],
    },
    {
      title: "Software Engineer",
      company: "Startup Inc",
      location: "Remote",
      period: "2022 - 2023",
      description:
        "Built and maintained full-stack web applications. Collaborated with designers to create responsive, accessible user interfaces.",
      technologies: ["Next.js", "Python", "MongoDB", "Docker"],
    },
  ]

  return (
    <section id="experience" className="px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="w-8 h-8 text-accent" />
          <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{exp.title}</CardTitle>
                <CardDescription className="text-base">
                  {exp.company} • {exp.location}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{exp.period}</p>
                <p className="text-foreground/80 leading-relaxed">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
