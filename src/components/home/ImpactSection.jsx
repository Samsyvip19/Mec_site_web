import React from 'react';
import { motion } from 'framer-motion';

const ImpactSection = () => {
  const stats = [
    { number: "1,000+", label: "Citoyens sensibilisés" },
    { number: "10+", label: "Actions menées" },
    { number: "7+", label: "Partenariats actifs" },
    { number: "2", label: "Années d'expérience" }
  ];

  return (
    <section className="section-padding gradient-bg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Notre impact</h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            Des chiffres qui témoignent de notre engagement et de notre impact sur la société ivoirienne
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
              <div className="text-lg opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;