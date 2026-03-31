import React from 'react';
import { motion } from 'framer-motion';

const PartnersSection = () => {
  const partners = [
    { name: "MEN", logo: "../images/partner/men.jpeg" },
    { name: "Ministère de l'Intérieur", logo: "https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/f3c3d77e6a1152a49a6b0f3dc1302ef1.webp" },
    { name: "CNJCI", logo: "https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/3e6571e727a65012f5570dc3a1305268.png" }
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
            <span className="gradient-text">Nos partenaires</span>
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            Ils nous font confiance et soutiennent nos actions au quotidien
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8 items-center">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-20 object-contain transition-all duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;