import React from 'react';
import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

const MissionSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <img  
              className="rounded-2xl shadow-2xl w-full h-80 object-cover"
              alt="Mission du MEC - Formation et éducation civique"
             src="https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/19c1f832b70cab06a130657286b83d24.jpg" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center">
                <Target className="text-white" size={24} />
              </div>
              <h2 className="text-3xl font-bold gradient-text">Notre mission</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <p className="text-lg text-foreground/80">
                  <strong>Éduquer</strong> les citoyens sur leurs droits et devoirs constitutionnels
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-3"></div>
                <p className="text-lg text-foreground/80">
                  <strong>Sensibiliser</strong> aux enjeux démocratiques et de gouvernance
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <p className="text-lg text-foreground/80">
                  <strong>Accompagner</strong> l'engagement citoyen et les initiatives communautaires
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-3"></div>
                <p className="text-lg text-foreground/80">
                  <strong>Promouvoir</strong> la participation active à la vie démocratique
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;