import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Code, Cpu, Database } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-8 text-center">About Me</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                I am a final year B.Tech student in <span className="text-primary font-semibold">Artificial Intelligence and Robotics</span> at Madhav Institute of Technology and Science, Gwalior.
              </p>
              <p>
                My passion lies in bridging the gap between cutting-edge AI research and practical software solutions. Whether it's optimizing LLMs, building autonomous systems, or architecting scalable web platforms, I love tackling complex technical challenges.
              </p>
              <p>
                Currently, I'm focused on Retrieval-Augmented Generation (RAG) systems and deep learning applications for real-world problems.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Brain, label: "AI & ML", desc: "Deep Learning, NLP" },
                { icon: Code, label: "Full Stack", desc: "React, Django, Node" },
                { icon: Cpu, label: "Robotics", desc: "Sensors, Control" },
                { icon: Database, label: "Backend", desc: "SQL, API Design" },
              ].map((item, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors">
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                    <item.icon className="w-8 h-8 text-primary mb-3" />
                    <h3 className="font-bold text-foreground">{item.label}</h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
