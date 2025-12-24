import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl w-full">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">Your Name</h1>
            <p className="text-xl md:text-2xl text-muted-foreground">Software Engineer</p>
          </div>

          <p className="text-lg md:text-xl leading-relaxed text-foreground/80 max-w-2xl text-pretty">
            I build scalable web applications and elegant user interfaces. Passionate about clean code, modern
            frameworks, and solving complex problems with simple solutions.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button asChild variant="default" size="lg">
              <a href="#contact" className="gap-2">
                <Mail className="w-5 h-5" />
                Get in Touch
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="gap-2">
                <Github className="w-5 h-5" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
