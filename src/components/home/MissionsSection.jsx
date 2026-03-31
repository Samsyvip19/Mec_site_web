import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, HeartHandshake as Handshake, Zap } from 'lucide-react';

const MissionsSection = () => {
  const missions = [
    {
      icon: BookOpen,
      title: "Éducation Civique",
      description: "Former les citoyens aux valeurs démocratiques et aux droits civiques"
    },
    {
      icon: Users,
      title: "Sensibilisation",
      description: "Éveiller les consciences sur les enjeux citoyens et sociétaux"
    },
    {
      icon: Handshake,
      title: "Accompagnement",
      description: "Soutenir l'engagement citoyen et les initiatives communautaires"
    },
    {
      icon: Zap,
      title: "Engagement",
      description: "Faire de la jeunesse une force de proposition stratégique"
    }
  ];

  return (
    <section className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="gradient-text">Nos missions & engagements</span>
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            Nous nous engageons à travers quatre missions principales pour transformer la société ivoirienne
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {missions.map((mission, index) => {
            const Icon = mission.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 shadow-lg card-hover"
              >
                <div className="w-16 h-16 gradient-bg rounded-xl flex items-center justify-center mb-6">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-card-foreground">{mission.title}</h3>
                <p className="text-card-foreground/80">{mission.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissionsSection;