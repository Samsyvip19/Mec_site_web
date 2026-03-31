import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Users, ChevronRight } from 'lucide-react';

const AboutSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="gradient-text">Qui sommes-nous ?</span>
            </h2>
            <p className="text-lg text-foreground/80 mb-6">Le Mouvement pour l’Education à la Citoyenneté (MEC) est une organisation ivoirienne née de la volonté de promouvoir une citoyenneté active et responsable. Depuis notre création, nous œuvrons pour l'éveil des consciences et le renforcement de l'engagement citoyen à travers tout le territoire ivoirien.</p>
            <p className="text-lg text-foreground/80 mb-8">
              Notre ambition est de contribuer à l'édification d'une société démocratique où chaque citoyen connaît ses droits, assume ses devoirs et participe activement à la vie de sa communauté.
            </p>
            <Button asChild className="btn-primary">
              <Link to="/about">
                En savoir plus
                <ChevronRight className="ml-2" size={18} />
              </Link>
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img class="rounded-2xl shadow-2xl w-full h-96 object-cover" alt="Citoyens ivoiriens engagés dans une activité civique" src="https://images.unsplash.com/photo-1651372381086-9861c9c81db5" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 gradient-bg rounded-full flex items-center justify-center">
              <Users className="text-white" size={32} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;