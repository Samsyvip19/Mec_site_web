import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Search, Filter, Download, Eye, Star, Calendar, FileText, Scale, Users, BookOpen, Shield, Gavel } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Documents = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState([]);

  const categories = [
    { id: 'all', label: 'Tous les documents', icon: FileText },
    { id: 'constitution', label: 'Constitution', icon: Scale },
    { id: 'electoral', label: 'Code électoral', icon: Users },
    { id: 'nationality', label: 'Nationalité', icon: Shield },
    { id: 'laws', label: 'Lois et décrets', icon: Gavel },
    { id: 'guides', label: 'Guides pratiques', icon: BookOpen }
  ];

  const documents = [
    {
      id: 1,
      title: "Constitution de la République de Côte d'Ivoire",
      category: 'constitution',
      date: '2016-11-08',
      description: "Loi fondamentale de la République de Côte d'Ivoire adoptée par référendum",
      size: "2.5 MB",
      pages: 45,
      type: "PDF"
    },
    {
      id: 7,
      title: "Déclaration universelle des droits de l’homme",
      category: 'constitution',
      date: '1948-12-10',
      description: "Document fondateur des droits humains internationaux.",
      size: "0.5 MB",
      pages: 8,
      type: "PDF"
    },
    {
      id: 8,
      title: "Déclaration des droits de l’homme et du citoyen",
      category: 'constitution',
      date: '1789-08-26',
      description: "Texte fondamental de la Révolution française.",
      size: "0.3 MB",
      pages: 4,
      type: "PDF"
    },
    {
      id: 9,
      title: "Pacte international relatif aux droits civiques et politiques",
      category: 'constitution',
      date: '1966-12-16',
      description: "Traité des Nations Unies sur les droits civils et politiques.",
      size: "1.2 MB",
      pages: 25,
      type: "PDF"
    },
    {
      id: 10,
      title: "Pacte international relatif aux droits sociaux, économiques et culturels",
      category: 'constitution',
      date: '1966-12-16',
      description: "Traité des Nations Unies sur les droits économiques, sociaux et culturels.",
      size: "1.1 MB",
      pages: 22,
      type: "PDF"
    },
    {
      id: 11,
      title: "Charte Africaine des Droits de l’homme",
      category: 'constitution',
      date: '1981-06-27',
      description: "Instrument de l'Union Africaine pour la promotion et la protection des droits humains.",
      size: "0.9 MB",
      pages: 18,
      type: "PDF"
    },
    {
      id: 2,
      title: "Code de la nationalité ivoirienne",
      category: 'nationality',
      date: '2013-06-14',
      description: "Dispositions relatives à l'acquisition, la perte et la récupération de la nationalité ivoirienne",
      size: "1.8 MB",
      pages: 32,
      type: "PDF"
    },
    {
      id: 3,
      title: "Code électoral de la Côte d'Ivoire",
      category: 'electoral',
      date: '2019-09-12',
      description: "Ensemble des règles régissant les élections en Côte d'Ivoire",
      size: "3.2 MB",
      pages: 78,
      type: "PDF"
    },
    {
      id: 4,
      title: "Guide pratique du citoyen ivoirien",
      category: 'guides',
      date: '2023-03-15',
      description: "Manuel pratique des droits et devoirs du citoyen ivoirien",
      size: "1.5 MB",
      pages: 24,
      type: "PDF"
    },
    {
      id: 5,
      title: "Loi sur la décentralisation",
      category: 'laws',
      date: '2014-07-20',
      description: "Cadre juridique de la décentralisation et des collectivités territoriales",
      size: "2.1 MB",
      pages: 56,
      type: "PDF"
    },
    {
      id: 6,
      title: "Droits de l'homme et libertés fondamentales",
      category: 'guides',
      date: '2022-12-10',
      description: "Guide sur les droits de l'homme et les libertés fondamentales en Côte d'Ivoire",
      size: "1.9 MB",
      pages: 38,
      type: "PDF"
    }
  ];

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (docTitle) => {
    toast({
      title: "🚧 Téléchargement en développement",
      description: `Le téléchargement de "${docTitle}" n'est pas encore implémenté—mais n'hésitez pas à le demander dans votre prochaine requête ! 🚀`,
    });
  };

  const handlePreview = (docTitle) => {
    toast({
      title: "🚧 Prévisualisation en développement",
      description: `La prévisualisation de "${docTitle}" n'est pas encore implémentée—mais n'hésitez pas à la demander dans votre prochaine requête ! 🚀`,
    });
  };

  const toggleFavorite = (docId) => {
    setFavorites(prev => 
      prev.includes(docId) 
        ? prev.filter(id => id !== docId)
        : [...prev, docId]
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.icon : FileText;
  };

  return (
    <>
      <Helmet>
        <title>Documents - MEC | Mouvement d'Éducation à la Citoyenneté</title>
        <meta name="description" content="Accédez aux documents officiels de l'État ivoirien : Constitution, codes, lois et guides pratiques pour les citoyens." />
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
              Documents Officiels
            </h1>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
              Accédez facilement aux documents officiels de l'État ivoirien pour mieux connaître vos droits et devoirs de citoyen
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            <div className="flex-1 relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Rechercher un document..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-border bg-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-orange-500 to-blue-600 text-white shadow-md'
                        : 'bg-secondary text-secondary-foreground hover:bg-accent'
                    }`}
                  >
                    <Icon size={16} />
                    <span className="text-sm font-medium">{category.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredDocuments.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground/80 mb-2">Aucun document trouvé</h3>
              <p className="text-muted-foreground">Essayez de modifier vos critères de recherche</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDocuments.map((doc, index) => {
                const CategoryIcon = getCategoryIcon(doc.category);
                const isFavorite = favorites.includes(doc.id);
                
                return (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-card rounded-2xl shadow-lg overflow-hidden card-hover flex flex-col"
                  >
                    <div className="p-6 border-b border-border flex-grow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center">
                          <CategoryIcon className="text-white" size={24} />
                        </div>
                        <button
                          onClick={() => toggleFavorite(doc.id)}
                          className={`p-2 rounded-lg transition-colors duration-300 ${
                            isFavorite ? 'text-yellow-500 bg-yellow-500/10' : 'text-muted-foreground hover:text-yellow-500'
                          }`}
                        >
                          <Star size={20} fill={isFavorite ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                      
                      <h3 className="text-lg font-bold text-card-foreground mb-2 line-clamp-2 h-14">
                        {doc.title}
                      </h3>
                      
                      <p className="text-card-foreground/80 text-sm mb-4 line-clamp-3 h-16">
                        {doc.description}
                      </p>
                      
                      <div className="flex items-center text-sm text-muted-foreground space-x-4">
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} />
                          <span>{formatDate(doc.date)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FileText size={14} />
                          <span>{doc.pages} pages</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-card/50">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-muted-foreground">{doc.size} • {doc.type}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          doc.category === 'constitution' ? 'bg-red-500/10 text-red-500' :
                          doc.category === 'electoral' ? 'bg-blue-500/10 text-blue-500' :
                          doc.category === 'nationality' ? 'bg-green-500/10 text-green-500' :
                          doc.category === 'laws' ? 'bg-purple-500/10 text-purple-500' :
                          'bg-gray-500/10 text-gray-500'
                        }`}>
                          {categories.find(cat => cat.id === doc.category)?.label}
                        </span>
                      </div>
                      
                      <div className="flex space-x-3">
                        <Button
                          onClick={() => handlePreview(doc.title)}
                          variant="outline"
                          className="flex-1 flex items-center justify-center space-x-2"
                        >
                          <Eye size={16} />
                          <span>Aperçu</span>
                        </Button>
                        <Button
                          onClick={() => handleDownload(doc.title)}
                          className="flex-1 btn-primary flex items-center justify-center space-x-2"
                        >
                          <Download size={16} />
                          <span>Télécharger</span>
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-6">
              <span className="gradient-text">Besoin d'aide ?</span>
            </h2>
            <p className="text-lg text-foreground/80 mb-8">
              Notre équipe est là pour vous accompagner dans la compréhension de ces documents
            </p>
            <Button 
              asChild
              className="btn-primary text-lg px-8 py-4"
            >
              <a href="/contact">Nous contacter</a>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Documents;