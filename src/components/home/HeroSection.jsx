import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/32916a4acfefc5ebf24613aa3242d18f.jpg" alt="Fond d'écran de la page d'accueil" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float hidden sm:block"></div>
      <div className="absolute bottom-32 right-16 w-16 h-16 bg-white/10 rounded-full animate-float hidden sm:block" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-20 w-12 h-12 bg-white/10 rounded-full animate-float hidden sm:block" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6">
            Mouvement pour l’Education
            <br />
            <span className="text-orange-300">à la Citoyenneté</span>
          </h1>
          <p className="text-lg sm:text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Éveiller les consciences, renforcer l'engagement citoyen et construire ensemble une Côte d'Ivoire plus démocratique
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="btn-primary text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4">
              <a href="/about">
                Découvrir notre histoire
                <ArrowRight className="ml-2" size={20} />
              </a>
            </Button>
            <Button asChild variant="outline" className="text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4 border-white text-white bg-transparent hover:bg-white hover:text-gray-900">
              <a target="_blank" href="https://docs.google.com/forms/d/e/1FAIpQLSfdP4VhbvDj2F50bveXYkNI5FbM1KmiO24yuERq8QOzsy3cKg/viewform" rel="noopener noreferrer">
                Nous rejoindre
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;