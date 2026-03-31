import React from 'react';
import { motion } from 'framer-motion';

const PartnersSection = () => {
  const partners = [
    { name: "METFPA", logo: "https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/2bd15294b94731abc1c2b65507cc21f3.png" },
    { name: "Enseignement Supérieur", logo: "https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/ec35533332ef81f747a25952edc94302.jpg" },
    { name: "Conseil Constitutionnel", logo: "https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/4580ddd2189dfc3ab3b7355ca9a01bcf.png" },
    { name: "CEI", logo: "https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/0976f5ed88bf8f1115e1e3f7a5797b24.png" },
    { name: "MEN", logo: "https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/3f1af89a9e467d0c4259c500d7047e8c.jpg" },
    { name: "Ministère de l'Intérieur", logo: "https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/f3c3d77e6a1152a49a6b0f3dc1302ef1.webp" },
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
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center">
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
                className="h-20 object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;