import React from 'react';
import { Helmet } from 'react-helmet';
import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import MissionsSection from '@/components/home/MissionsSection';
import ValuesSection from '@/components/home/ValuesSection';
import ImpactSection from '@/components/home/ImpactSection';
import PartnersSection from '@/components/home/PartnersSection';
import JoinUsSection from '@/components/home/JoinUsSection';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Accueil - MEC | Mouvement pour l’Education à la Citoyenneté</title>
        <meta name="description" content="Découvrez le MEC, organisation ivoirienne dédiée à l'éveil des consciences et au renforcement de l'engagement citoyen en Côte d'Ivoire." />
      </Helmet>

      <HeroSection />
      <AboutSection />
      <MissionsSection />
      <ValuesSection />
      <ImpactSection />
      <PartnersSection />
      <JoinUsSection />
    </>
  );
};

export default Home;