import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Calendar, Loader2 } from 'lucide-react';
import { actualiteService } from '@/services/actualiteService';
import { fallbackNewsItems } from '@/lib/newsData';

const News = () => {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActualites = async () => {
      try {
        setLoading(true);
        const data = await actualiteService.getAll();
        // S'assurer qu'on récupère un tableau. Si l'API retourne un objet avec une propriété (ex: data.data), adapter ici.
        if (data && (Array.isArray(data) ? data.length > 0 : (data.data && data.data.length > 0))) {
          setNewsItems(Array.isArray(data) ? data : (data.data || []));
        } else {
          // Utiliser les données de secours si l'API retourne un tableau vide ou une erreur silencieuse
          setNewsItems(fallbackNewsItems);
        }
        setError(null);
      } catch (err) {
        console.error("Erreur lors du chargement des actualités, utilisation des données de secours", err);
        setNewsItems(fallbackNewsItems);
        // On ne met pas d'erreur pour ne pas bloquer l'affichage si on a des données de secours
        setError(null);
      } finally {
        setLoading(false);
      }
    };

    fetchActualites();
  }, []);

  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case 'sensibilisation': return 'bg-blue-100 text-blue-800';
      case 'lancement': return 'bg-emerald-100 text-emerald-800';
      case 'partenariat': return 'bg-purple-100 text-purple-800';
      case 'institutionnel': return 'bg-amber-100 text-amber-900';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <>
      <Helmet>
        <title>Actualités - MEC | Mouvement pour l'Éducation à la Citoyenneté</title>
        <meta name="description" content="Suivez les dernières actualités, campagnes et initiatives du Mouvement d'Éducation à la Citoyenneté en Côte d'Ivoire." />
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
              Nos Actualités
            </h1>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
              Suivez nos dernières activités, campagnes et initiatives pour une citoyenneté active
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center h-48">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="text-center text-red-500 py-10">
              <p className="text-xl">{error}</p>
            </div>
          ) : newsItems.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              <p className="text-xl">Aucune actualité disponible pour le moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsItems.map((item, index) => (
                <motion.article
                  key={item.slug || item.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg card-hover flex flex-col group"
                >
                  <Link to={`/actualites/${item.slug || item.id}`} className="flex flex-col flex-grow">
                    <div className="overflow-hidden bg-muted">
                      <img
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                        alt={item.title || "Actualité"}
                        src={item.image || "https://horizons-cdn.hostinger.com/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/0d55b4aa9aa525ce18b16c3d046b58e2.jpg"}
                        onError={(e) => { e.target.src = "https://horizons-cdn.hostinger.com/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/0d55b4aa9aa525ce18b16c3d046b58e2.jpg" }}
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center justify-between mb-4">
                        {item.category && (
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(item.category)}`}>
                            {item.category}
                          </span>
                        )}
                        <div className="flex items-center text-sm text-muted-foreground ml-auto">
                          <Calendar size={14} className="mr-1" />
                          {item.date ? new Date(item.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Date inconnue'}
                        </div>
                      </div>
                      <h3 className="text-lg font-bold mb-3 flex-grow text-card-foreground">{item.title}</h3>
                      <p className="text-card-foreground/80 text-sm line-clamp-3">{item.excerpt}</p>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default News;