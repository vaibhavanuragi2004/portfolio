import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Achievements() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold font-heading mb-16 text-center"
        >
          Honors & Achievements
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-card/40 backdrop-blur-sm border-border hover:border-primary/50 transition-colors h-full">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">IEEE World Conference</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Presented research on deep learning-based Human Activity Recognition using Hybrid CNN-LSTM model achieving 96% accuracy at IEEE World Conference on Applied Intelligence and Computing, New Delhi.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-card/40 backdrop-blur-sm border-border hover:border-primary/50 transition-colors h-full">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Trophy className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Hackorbit National Hackathon</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Finalist at Hackorbit National Hackathon among 400+ teams nationwide. Recognized for innovative problem solving and rapid prototyping.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
