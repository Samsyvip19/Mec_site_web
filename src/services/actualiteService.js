const BASE_URL = 'https://onmec-dashboard.vercel.app/api/v1';

export const actualiteService = {
    /**
     * Récupérer toutes les actualités
     */
    getAll: async () => {
        try {
            const response = await fetch(`${BASE_URL}/actualites`);
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération des actualités');
            }
            return await response.json();
        } catch (error) {
            console.error('Erreur getAllActualites:', error);
            throw error;
        }
    },

    /**
     * Récupérer une actualité par son ID
     */
    getById: async (id) => {
        try {
            const response = await fetch(`${BASE_URL}/actualites/${id}`);
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération de l\'actualité');
            }
            return await response.json();
        } catch (error) {
            console.error(`Erreur getActualiteById(${id}):`, error);
            throw error;
        }
    },

    /**
     * Récupérer une actualité par son slug
     */
    getBySlug: async (slug) => {
        try {
            const response = await fetch(`${BASE_URL}/actualites/slug/${slug}`);
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération de l\'actualité via le slug');
            }
            return await response.json();
        } catch (error) {
            console.error(`Erreur getActualiteBySlug(${slug}):`, error);
            throw error;
        }
    }
};
