import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "Cyber Analyst",
      company: "Deloitte",
      location: "Minneapolis, MN",
      period: "Aug 2025 - Present",
      description:
        "Designed and implemented role-based access control (RBAC) and segregation-of-duties (SoD) logic within Oracle Fusion Cloud ERP/EPM, supporting production systems subject to SOX compliance.\nBuilt and automated access provisioning and validation workflows through Pathlock and Oracle RMC, reducing manual configuration and improving consistency across environments.\nLed internal initiative for automated security tool development for cybersecurity regulatory frameworks.\nDeveloped an internal SoD analysis tool in Python that allows users to upload access data files and generates structured Excel reports identifying SoD conflicts.\nLead development of microservices architecture serving 1M+ users. Implemented CI/CD pipelines reducing deployment time by 60%.",
      // technologies: ["React", "TypeScript", "Node.js", "AWS", "PostgreSQL"],
    }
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
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
