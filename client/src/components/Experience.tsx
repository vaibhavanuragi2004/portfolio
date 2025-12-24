import { motion } from "framer-motion";
import { Calendar, Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Research Fellow",
    company: "Cerebras Systems",
    period: "Nov 2024 - Aug 2025",
    location: "Remote / San Francisco",
    description: [
      "Created a novel Retrieval-Augmented Generation (RAG) application enhancing data retrieval performance by 30%.",
      "Developed a generative AI solution tailored for Llama-3.1-70B, achieving Time to First Token (TTFT) latency < 0.30 seconds.",
      "Worked on n8n workflows for automated AI pipelines."
    ],
    tech: ["RAG", "LLMs", "Llama-3.1", "n8n"]
  },
  {
    role: "IT Intern",
    company: "Morgan Soft Innovations Pvt. Ltd.",
    period: "May 2025 - Aug 2025",
    location: "On-site",
    description: [
      "Developed an Employee Monitoring System with Python desktop app & Django web platform.",
      "Implemented semantic resume parsing for ATS using embedding-based retrieval.",
      "Designed secure REST APIs and WebSockets for real-time screen streaming.",
      "Handled 40+ concurrent users with role-based JWT authentication."
    ],
    tech: ["Django", "Python", "WebSockets", "REST API"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
       {/* Background accent */}
       <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold font-heading mb-16 text-center"
        >
          Professional Experience
        </motion.h2>

        <div className="max-w-3xl mx-auto space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Line */}
              <div className="hidden md:block absolute left-[-29px] top-0 bottom-0 w-px bg-border" />
              <div className="hidden md:block absolute left-[-35px] top-1 w-3 h-3 rounded-full bg-primary border-4 border-background" />

              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:border-primary/30 transition-colors">
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-3 py-1 rounded-full w-fit">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-muted-foreground text-sm leading-relaxed flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span key={t} className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
