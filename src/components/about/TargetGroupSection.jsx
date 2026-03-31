import React from 'react';
import { motion } from 'framer-motion';
import { Users, User, Building } from 'lucide-react';

const TargetGroupSection = () => {
  const targetGroups = [
    {
      title: "Jeunes (8-18 ans)",
      description: "Élèves, collégiens et lycéens, la future génération de citoyens.",
      icon: Users,
      percentage: "45%"
    },
    {
      title: "Jeunes Adultes (18-35 ans)",
      description: "Étudiants, jeunes professionnels et entrepreneurs.",
      icon: User,
      percentage: "40%"
    },
    {
      title: "Partenaires & Leaders",
      description: "ONG, médias, leaders d'opinion et institutions.",
      icon: Building,
      percentage: "15%"
    }
  ];

  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="gradient-text">Notre cible</span>
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            Nous nous adressons à différents segments de la population ivoirienne pour maximiser notre impact
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {targetGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-secondary rounded-2xl p-8 text-center card-hover"
              >
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">{group.title}</h3>
                <p className="text-foreground/80 mb-4">{group.description}</p>
                <div className="text-2xl font-bold gradient-text">{group.percentage}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TargetGroupSection;