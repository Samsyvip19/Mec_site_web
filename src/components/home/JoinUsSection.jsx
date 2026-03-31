import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Users, Heart, HeartHandshake as Handshake } from 'lucide-react';

const JoinUsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="gradient-text">Rejoignez notre mouvement</span>
          </h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
            Ensemble, construisons une Côte d'Ivoire où chaque citoyen est acteur du changement. Votre engagement compte !
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-secondary rounded-xl p-6"
            >
              <Users className="w-12 h-12 gradient-text mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Devenir membre</h3>
              <p className="text-foreground/80 text-sm">Rejoignez notre communauté de citoyens engagés</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-secondary rounded-xl p-6"
            >
              <Heart className="w-12 h-12 gradient-text mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Être bénévole</h3>
              <p className="text-foreground/80 text-sm">Contribuez à nos actions sur le terrain</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-secondary rounded-xl p-6"
            >
              <Handshake className="w-12 h-12 gradient-text mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Partenariat</h3>
              <p className="text-foreground/80 text-sm">Collaborons pour un impact plus grand</p>
            </motion.div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="btn-primary text-lg px-8 py-4">
              <a target="_blank" href="https://docs.google.com/forms/d/e/1FAIpQLSfdP4VhbvDj2F50bveXYkNI5FbM1KmiO24yuERq8QOzsy3cKg/viewform" rel="noopener noreferrer">
                Adhérer maintenant
              </a>
            </Button>
            <Button asChild variant="outline" className="text-lg px-8 py-4">
              <a href="/contact">
                Nous contacter
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default JoinUsSection;