import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, FileText, Code } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 border-t border-border/10 bg-black/20 backdrop-blur-sm">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Let's Build The Future</h2>
          <p className="text-muted-foreground text-lg mb-10">
            I'm currently looking for new opportunities in AI, Full Stack Development, and Robotics. 
            Whether you have a question or just want to say hi, my inbox is always open.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Button size="lg" className="gap-2" asChild>
              <a href="mailto:vaibhavanuragi02@gmail.com">
                <Mail className="w-4 h-4" /> Say Hello
              </a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <a href="https://www.linkedin.com/in/vaibhav-anuragi-793b57216/" target="_blank">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <a href="#" target="_blank">
                <Github className="w-4 h-4" /> GitHub
              </a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <a href="https://leetcode.com/u/Vaibhav_Anuragi/" target="_blank">
                <Code className="w-4 h-4" /> LeetCode
              </a>
            </Button>
            <Button size="lg" variant="secondary" className="gap-2" asChild>
              <a href="#" download>
                <FileText className="w-4 h-4" /> Download Resume
              </a>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Vaibhav Anuragi. Built with React, Tailwind & Framer Motion.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
