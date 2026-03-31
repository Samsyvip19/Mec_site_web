import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Documents from '@/pages/Documents';
import About from '@/pages/About';
import News from '@/pages/News';
import ArticleDetail from '@/pages/ArticleDetail';
import Contact from '@/pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
        <Helmet>
          <title>MEC - Mouvement pour l’Education à la Citoyenneté</title>
          <meta name="description" content="Le Mouvement pour l’Education à la Citoyenneté (MEC) est une organisation ivoirienne dédiée à l'éveil des consciences et au renforcement de l'engagement citoyen en Côte d'Ivoire." />
          <meta name="keywords" content="MEC, éducation civique, citoyenneté, Côte d'Ivoire, engagement citoyen" />
          <meta property="og:title" content="MEC - Mouvement pour l’Education à la Citoyenneté" />
          <meta property="og:description" content="Organisation ivoirienne dédiée à l'éveil des consciences et au renforcement de l'engagement citoyen" />
          <meta property="og:type" content="website" />
        </Helmet>
        
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/about" element={<About />} />
            <Route path="/actualites" element={<News />} />
            <Route path="/actualites/:slug" element={<ArticleDetail />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;