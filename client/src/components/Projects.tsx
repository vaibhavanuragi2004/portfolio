import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Layers } from "lucide-react";

const projects = [
  {
    title: "TripCraft (AI Travel Planner)",
    desc: "AI-powered travel planning application generating personalized, budget-aware itineraries with real-time weather updates using Mistral-7B.",
    tech: ["LangChain", "Flask", "ChromaDB", "Mistral-7B", "OpenWeatherMap"],
    link: "#",
    github: "#",
    featured: true
  },
  {
    title: "Human Activity Recognition",
    desc: "Deep learning system using hybrid CNN-LSTM architecture to classify human activities (walking, sitting, etc.) with 96% accuracy using sensor data.",
    tech: ["TensorFlow", "Keras", "CNN-LSTM", "Python", "Pandas"],
    link: "#",
    github: "#",
    featured: true
  },
  {
    title: "CollabChain",
    desc: "Collaborative supply chain platform connecting MSMEs and suppliers. Features order lifecycle management and Razorpay integration.",
    tech: ["Django", "PostgreSQL", "Bootstrap", "Razorpay"],
    link: "#",
    github: "#",
    featured: false
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold font-heading mb-16 text-center"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col bg-card/40 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Layers className="w-8 h-8 text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                    <div className="flex gap-2">
                      <a href={project.github} className="text-muted-foreground hover:text-foreground transition-colors"><Github className="w-5 h-5" /></a>
                      <a href={project.link} className="text-muted-foreground hover:text-foreground transition-colors"><ExternalLink className="w-5 h-5" /></a>
                    </div>
                  </div>
                  <CardTitle className="font-heading text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="font-mono text-xs font-normal">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
