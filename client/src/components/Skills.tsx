import { motion } from "framer-motion";

const skills = {
  "Languages": ["Python", "C++", "JavaScript", "SQL", "HTML/CSS"],
  "Backend": ["Django", "Flask", "Django REST Framework", "FastAPI", "PostgreSQL", "MySQL"],
  "AI & ML": ["LangChain", "TensorFlow", "Keras", "Scikit-learn", "Hugging Face", "ChromaDB", "RAG"],
  "Tools": ["Git", "GitHub", "Docker", "Linux", "Jupyter Notebook", "VS Code"]
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold font-heading mb-16 text-center"
        >
          Technical Arsenal
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(skills).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-bold text-primary font-heading border-b border-border pb-2">
                {category}
              </h3>
              <ul className="space-y-2">
                {items.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group cursor-default">
                    <span className="w-1.5 h-1.5 rounded-full bg-border group-hover:bg-primary transition-colors" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
