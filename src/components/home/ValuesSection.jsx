import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Scale, Heart, Users } from 'lucide-react';

const ValuesSection = () => {
  const values = [
    { icon: Shield, title: "Intégrité", description: "Agir avec transparence et honnêteté" },
    { icon: Scale, title: "Transparence", description: "Promouvoir la clarté dans toutes nos actions" },
    { icon: Heart, title: "Engagement", description: "Dédier nos efforts au service de la citoyenneté" },
    { icon: Users, title: "Solidarité", description: "Construire ensemble une société plus juste" }
  ];

  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="gradient-text">Nos valeurs</span>
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            Les valeurs fondamentales qui guident notre action quotidienne
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-xl hover:bg-secondary transition-colors duration-300"
              >
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                <p className="text-foreground/80 text-sm">{value.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;