import React from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

const VisionSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center">
                <Eye className="text-white" size={24} />
              </div>
              <h2 className="text-3xl font-bold gradient-text">Notre vision</h2>
            </div>
            <p className="text-lg text-foreground/80 mb-6">
              Nous aspirons à une Côte d'Ivoire où chaque citoyen est conscient de ses droits et devoirs, 
              participe activement à la vie démocratique et contribue au développement harmonieux de sa communauté.
            </p>
            <p className="text-lg text-foreground/80">
              Notre vision s'étend sur une génération entière de citoyens éclairés, capables de faire des choix 
              responsables et de construire ensemble une société plus juste et prospère.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img  
              className="rounded-2xl shadow-2xl w-full h-80 object-cover"
              alt="Vision du MEC - Citoyens ivoiriens unis pour la démocratie"
             src="https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/0ac4cc8124cff956ea733f9cd4ee5a1d.jpg" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;