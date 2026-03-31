import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Calendar } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const News = () => {
  const newsItems = [
    {
      title: "Lancement de la campagne d'éducation civique 2024",
      date: "2024-01-15",
      excerpt: "Le MEC lance sa grande campagne nationale d'éducation civique dans toutes les régions de Côte d'Ivoire.",
      category: "Campagne",
      image: "Groupe de jeunes participant à un atelier d'éducation civique"
    },
    {
      title: "Partenariat avec l'Université de Cocody",
      date: "2024-01-10",
      excerpt: "Signature d'un accord de partenariat pour la formation de jeunes ambassadeurs de la citoyenneté.",
      category: "Partenariat",
      image: "Poignée de main entre deux responsables devant un bâtiment universitaire"
    },
    {
      title: "Formation de 500 animateurs communautaires",
      date: "2024-01-05",
      excerpt: "Programme intensif de formation pour renforcer les capacités de nos animateurs sur le terrain.",
      category: "Formation",
      image: "Salle de formation avec des participants attentifs"
    },
    {
      title: "Atelier sur les droits de la femme",
      date: "2023-12-20",
      excerpt: "Organisation d'ateliers de sensibilisation sur les droits des femmes dans 10 communes d'Abidjan.",
      category: "Atelier",
      image: "Groupe de femmes discutant lors d'un atelier"
    },
    {
      title: "Le MEC publie son rapport annuel d'activités",
      date: "2023-12-15",
      excerpt: "Découvrez le bilan de nos actions et notre impact au cours de l'année écoulée.",
      category: "Rapport",
      image: "Couverture d'un rapport annuel avec des graphiques"
    },
    {
      title: "Conférence-débat sur la participation citoyenne",
      date: "2023-11-25",
      excerpt: "Un débat animé sur l'importance de la participation citoyenne pour une démocratie forte.",
      category: "Conférence",
      image: "Podium avec des intervenants lors d'une conférence"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Actualités - MEC | Mouvement d'Éducation à la Citoyenneté</title>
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

      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.map((item, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-lg card-hover cursor-pointer flex flex-col"
                onClick={() => toast({
                  title: "🚧 Article en développement",
                  description: "La lecture complète des articles n'est pas encore implémentée—mais n'hésitez pas à la demander dans votre prochaine requête ! 🚀",
                })}
              >
                <img  className="w-full h-48 object-cover" alt={item.image} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.category === 'Campagne' ? 'bg-orange-100 text-orange-800' :
                      item.category === 'Partenariat' ? 'bg-blue-100 text-blue-800' :
                      item.category === 'Formation' ? 'bg-green-100 text-green-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {item.category}
                    </span>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar size={14} className="mr-1" />
                      {new Date(item.date).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-3 flex-grow text-card-foreground">{item.title}</h3>
                  <p className="text-card-foreground/80">{item.excerpt}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default News;