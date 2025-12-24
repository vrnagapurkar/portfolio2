import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"

export function Education() {
  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "University of Minnesota - Twin Cities",
      location: "Minneapolis, MN",
      period: "2023 - 2025",
      description:
        "Relevant coursework: Data Structures, Algorithms, Database Systems, Software Development, Computer Vision, Machine Learning, Operating Systems.",
    },
    // Add more education entries as needed
  ]

  return (
    <section id="education" className="px-6 py-20 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <GraduationCap className="w-8 h-8 text-accent" />
          <h2 className="text-3xl md:text-4xl font-bold">Education</h2>
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{edu.degree}</CardTitle>
                <CardDescription className="text-base">
                  {edu.school} • {edu.location}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">{edu.period}</p>
                <p className="text-foreground/80 leading-relaxed">{edu.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
