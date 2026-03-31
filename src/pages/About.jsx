import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import VisionSection from '@/components/about/VisionSection';
import MissionSection from '@/components/about/MissionSection';
import TargetGroupSection from '@/components/about/TargetGroupSection';
import PresidentWordSection from '@/components/about/TeamSection';

const About = () => {
  return (
    <>
      <Helmet>
        <title>À propos - MEC | Mouvement pour l'Éducation à la Citoyenneté</title>
        <meta name="description" content="Découvrez notre vision, mission, et l'équipe qui œuvre pour l'éveil des consciences citoyennes en Côte d'Ivoire." />
      </Helmet>

      <section className="relative pt-32 pb-16 page-banner-bg text-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              À propos du MEC
            </h1>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
              Découvrez notre vision, notre mission et l'équipe qui œuvre quotidiennement pour l'éveil des consciences citoyennes
            </p>
          </motion.div>
        </div>
      </section>

      <VisionSection />
      <MissionSection />
      <PresidentWordSection />
      <TargetGroupSection />
    </>
  );
};

export default About;