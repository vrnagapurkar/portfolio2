import { Button } from "@/components/ui/button"
import { Mail, Github, Linkedin } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Let&apos;s Connect</h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
          I&apos;m always interested in hearing about new opportunities and collaborations. Feel free to reach out!
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" variant="default">
            <a href="mailto:vrnagapurkar@gmail.com" className="gap-2">
              <Mail className="w-5 h-5" />
              vrnagapurkar@gmail.com
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="https://github.com/vrnagapurkar" target="_blank" rel="noopener noreferrer" className="gap-2">
              <Github className="w-5 h-5" />
              GitHub
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="https://www.linkedin.com/in/varun-nagapurkar/" target="_blank" rel="noopener noreferrer" className="gap-2">
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
          </Button>
        </div>

        <footer className="mt-20 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Varun Nagapurkar. Built with Next.js and Tailwind CSS.
          </p>
        </footer>
      </div>
    </section>
  )
}
