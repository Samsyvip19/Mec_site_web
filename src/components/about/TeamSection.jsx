import React from 'react';
import { motion } from 'framer-motion';

const PresidentWordSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              alt="Photo de M. Cone Mamadou, Président du MEC"
              src="https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/85c770e9f1ff3679d224ab58151bef96.png" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="gradient-text">Le mot du Président</span>
            </h2>
            <p className="text-lg text-foreground/80 mb-6">
              "Chers concitoyens, chers amis de la Côte d'Ivoire,
              <br /><br />
              C'est avec une immense fierté que je vous présente le Mouvement pour l'Éducation à la Citoyenneté. Notre nation est à un carrefour de son histoire, et plus que jamais, l'engagement de chaque citoyen est crucial. Le MEC est né d'une conviction profonde : une démocratie forte se construit par des citoyens éclairés, conscients de leurs droits et de leurs devoirs."
            </p>
            <p className="text-lg text-foreground/80 mb-6">
              "Notre mission est de semer les graines d'une citoyenneté active et responsable, de l'école primaire aux plus hautes sphères de la société. Nous croyons en une Côte d'Ivoire solidaire, transparente et juste. Rejoignez-nous dans cette noble quête pour bâtir ensemble l'avenir de notre beau pays."
            </p>
            <div>
              <p className="font-bold text-lg text-foreground">
                M. Mamadou CONÉ
              </p>
              <p className="text-orange-600 font-medium">Président du MEC</p>
              <p className="text-sm text-foreground/70 mt-1">
                Ingénieur en Communication et Marketing, <br /> Diplômé de l’Institut de Formation Politique Amadou Gon Coulibaly
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PresidentWordSection;