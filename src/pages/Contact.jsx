import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Contact = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    locality: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (location.state?.subject) {
      setFormData(prevData => ({ ...prevData, subject: location.state.subject }));
    }
  }, [location.state]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSelectChange = (value) => {
    setFormData({ ...formData, subject: value });
  };

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Le nom est requis.";
    if (!formData.email.trim()) {
      tempErrors.email = "L'email est requis.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "L'adresse email est invalide.";
    }
    if (!formData.locality.trim()) tempErrors.locality = "La localité est requise.";
    if (!formData.subject) tempErrors.subject = "Le sujet est requis.";
    if (!formData.message.trim()) tempErrors.message = "Le message est requis.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast({
        title: "Erreur de validation",
        description: "Veuillez corriger les erreurs avant de soumettre.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xzzypnpk", {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        toast({
          title: "Message envoyé avec succès ! 🎉",
          description: "Merci de nous avoir contactés. Nous vous répondrons bientôt.",
        });
        setFormData({ name: '', email: '', locality: '', subject: '', message: '' });
        setErrors({});
      } else {
        throw new Error("La soumission du formulaire a échoué.");
      }
    } catch (error) {
      toast({
        title: "Oh non ! Une erreur est survenue.",
        description: "Impossible d'envoyer votre message pour le moment. Veuillez réessayer plus tard.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact - MEC | Mouvement d'Éducation à la Citoyenneté</title>
        <meta name="description" content="Contactez le Mouvement d'Éducation à la Citoyenneté. Nous sommes à votre écoute pour toute question ou collaboration." />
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
              Contactez-nous
            </h1>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
              Nous sommes à votre écoute pour toute question ou proposition de collaboration
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center">
                  <MapPin className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Adresse</h3>
                  <p className="text-foreground/80">
                    Cocody, Faya Génie 2000<br />
                    Abidjan, Côte d'Ivoire
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center">
                  <Phone className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Téléphone</h3>
                  <p className="text-foreground/80">+225 05 64 36 55 53</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center">
                  <Mail className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Email</h3>
                  <p className="text-foreground/80">contact@mec-ci.org</p>
                </div>
              </div>
              <div className="bg-secondary rounded-2xl h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Carte interactive</p>
                  <p className="text-sm text-muted-foreground/70">Localisation du siège</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-lg space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">Nom complet</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} className={`w-full px-4 py-3 border bg-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring ${errors.name ? 'border-destructive' : 'border-border'}`} placeholder="Votre nom" disabled={isSubmitting} />
                    {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className={`w-full px-4 py-3 border bg-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring ${errors.email ? 'border-destructive' : 'border-border'}`} placeholder="votre@email.com" disabled={isSubmitting} />
                    {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Localité</label>
                  <input type="text" name="locality" value={formData.locality} onChange={handleInputChange} className={`w-full px-4 py-3 border bg-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring ${errors.locality ? 'border-destructive' : 'border-border'}`} placeholder="Ex: Abidjan, Cocody" disabled={isSubmitting} />
                  {errors.locality && <p className="text-xs text-destructive mt-1">{errors.locality}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Sujet</label>
                  <Select onValueChange={handleSelectChange} value={formData.subject} disabled={isSubmitting}>
                    <SelectTrigger className={`w-full ${errors.subject ? 'border-destructive' : 'border-border'}`}>
                      <SelectValue placeholder="Sélectionnez un sujet" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Adhérer">Adhérer</SelectItem>
                      <SelectItem value="S'informer">S'informer</SelectItem>
                      <SelectItem value="Signaler">Signaler</SelectItem>
                      <SelectItem value="Suggérer">Suggérer</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.subject && <p className="text-xs text-destructive mt-1">{errors.subject}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Message</label>
                  <textarea name="message" value={formData.message} onChange={handleInputChange} rows={6} className={`w-full px-4 py-3 border bg-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring resize-none ${errors.message ? 'border-destructive' : 'border-border'}`} placeholder="Votre message..." disabled={isSubmitting}></textarea>
                  {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
                </div>
                <Button type="submit" className="w-full btn-primary text-lg py-4" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="mr-2"
                      >
                        <Send size={20} />
                      </motion.div>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2" size={20} />
                      Envoyer le message
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;