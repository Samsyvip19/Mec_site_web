import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { actualiteService } from '@/services/actualiteService';
import { fallbackNewsItems } from '@/lib/newsData';

const ArticleDetail = () => {
    const { slug } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                setLoading(true);
                const data = await actualiteService.getBySlug(slug);
                // Gérer le cas où le backend renvoie un objet avec une clé 'data'
                const fetchedArticle = data.data || data;
                if (fetchedArticle && Object.keys(fetchedArticle).length > 0) {
                    setArticle(fetchedArticle);
                    setError(null);
                } else {
                    const fallbackArticle = fallbackNewsItems.find(item => item.slug === slug);
                    if (fallbackArticle) {
                        setArticle(fallbackArticle);
                        setError(null);
                    } else {
                        setError("Impossible de trouver cet article.");
                    }
                }
            } catch (err) {
                console.error("Erreur lors du chargement de l'article:", err);
                const fallbackArticle = fallbackNewsItems.find(item => item.slug === slug);
                if (fallbackArticle) {
                    setArticle(fallbackArticle);
                    setError(null);
                } else {
                    setError("Impossible de trouver cet article.");
                }
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            fetchArticle();
        }
    }, [slug]);

    const getCategoryColor = (category) => {
        switch (category?.toLowerCase()) {
            case 'sensibilisation': return 'bg-blue-100 text-blue-800';
            case 'lancement': return 'bg-emerald-100 text-emerald-800';
            case 'partenariat': return 'bg-purple-100 text-purple-800';
            case 'institutionnel': return 'bg-amber-100 text-amber-900';
            default: return 'bg-secondary text-secondary-foreground';
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg">Chargement de l'article...</p>
            </div>
        );
    }

    if (error || !article) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
                <h1 className="text-4xl font-bold mb-4">Article non trouvé</h1>
                <p className="text-lg mb-8 text-muted-foreground">{error || "Désolé, l'article que vous cherchez n'existe pas."}</p>
                <Button asChild>
                    <Link to="/actualites">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Retour aux actualités
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <>
            <Helmet>
                <title>{article.title} - MEC</title>
                <meta name="description" content={article.excerpt || "Actualité du MEC"} />
            </Helmet>
            <div className="pt-24 bg-background">
                <section className="relative py-12 md:py-20">
                    <div className="absolute inset-0">
                        <img
                            src={article.image || "https://horizons-cdn.hostinger.com/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/0d55b4aa9aa525ce18b16c3d046b58e2.jpg"}
                            alt={article.title}
                            className="w-full h-full object-cover opacity-20"
                            onError={(e) => { e.target.src = "https://horizons-cdn.hostinger.com/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/0d55b4aa9aa525ce18b16c3d046b58e2.jpg" }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
                    </div>
                    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            {article.category && (
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(article.category)} mb-4 inline-block`}>
                                    {article.category}
                                </span>
                            )}
                            <h1 className="text-3xl md:text-5xl font-bold mb-4">{article.title}</h1>
                            <div className="flex items-center justify-center text-muted-foreground">
                                <Calendar size={16} className="mr-2" />
                                <span>{article.date ? `Publié le ${new Date(article.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}` : ''}</span>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="section-padding">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="prose dark:prose-invert max-w-none text-lg text-foreground/90 article-content-wrapper"
                            dangerouslySetInnerHTML={{ __html: article.content || '<p>Contenu non disponible.</p>' }}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="mt-12 text-center"
                        >
                            <Button asChild variant="outline">
                                <Link to="/actualites">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Retour à toutes les actualités
                                </Link>
                            </Button>
                        </motion.div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default ArticleDetail;