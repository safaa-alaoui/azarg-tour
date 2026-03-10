// Mock data and API functions for Azerg Tours
// Ready to be replaced with real API endpoints or CMS integration

// ============== DESTINATIONS ==============
export const destinations = [
    {
        id: 1,
        name: "Marrakech",
        description: "La ville ocre, ses souks animés, la place Jemaa el-Fna et ses jardins luxuriants.",
        image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=800&q=80",
        rating: 4.8,
        price: "À partir de 1200 MAD",
        duration: "2-5 jours",
        tag: "Populaire",
    },
    {
        id: 2,
        name: "Merzouga",
        description: "Les dunes dorées du Sahara, nuits sous les étoiles et balades à dos de chameau.",
        image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&q=80",
        rating: 4.9,
        price: "À partir de 2500 MAD",
        duration: "3-4 jours",
        tag: "Aventure",
    },
    {
        id: 3,
        name: "Essaouira",
        description: "Cité portuaire charmante, ses remparts, plages ventées et galeries d\u2019art.",
        image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&q=80",
        rating: 4.7,
        price: "À partir de 800 MAD",
        duration: "1-3 jours",
        tag: "Culture",
    },
    {
        id: 4,
        name: "La ville de l'Orika",
        description: "Une échappée belle dans le Haut Atlas : cascades, villages berbères traditionnels et paysages verdoyants.",
        image: "/media/ourika/ourika-valley.jpg",
        rating: 4.8,
        price: "À partir de 1500 MAD",
        duration: "2-3 jours",
        tag: "Nature",
    },
    {
        id: 5,
        name: "La Cascad d'Ozuad",
        description: "Admirez les plus hautes chutes d'eau du Maroc (110m), entourées d'une nature luxuriante et de singes magots.",
        image: "/media/ozuad/cascades-d-ouzoud.jpg",
        rating: 4.6,
        price: "À partir de 1000 MAD",
        duration: "2-4 jours",
        tag: "Historique",
    },
    {
        id: 6,
        name: "Ouarzazate",
        description: "La porte du désert, ses kasbahs spectaculaires et les studios de cinéma.",
        image: "/media/ouarzazate/taourirt-kasbah.jpg",
        rating: 4.5,
        price: "À partir de 900 MAD",
        duration: "1-2 jours",
        tag: "Cinéma",
    },
];

// ============== ACTIVITIES ==============
export const activities = [
    {
        id: 1,
        title: "Excursion Ouarzazate",
        description: "Explorez la 'Porte du Désert', visitez la Kasbah de Taourirt et les célèbres studios de cinéma ou l'oasis de Fint.",
        icon: "🏜️",
        image: "/media/ouarzazate/taourirt-kasbah.jpg",
        duration: "1 journée",
        price: "À partir de 450 MAD",
    },
    {
        id: 2,
        title: "Excursion la vallée de l'Ourika",
        description: "Une échappée belle dans le Haut Atlas : cascades, villages berbères traditionnels et paysages verdoyants.",
        icon: "🏔️",
        image: "/media/ourika/waterfall.jpg",
        duration: "1 journée",
        price: "À partir de 350 MAD",
    },
    {
        id: 3,
        title: "Excursion Essaouira",
        description: "Découvrez l'ancienne Mogador : son port de pêche, sa médina classée à l'UNESCO et ses magnifiques plages.",
        icon: "🌊",
        image: "/media/essaouira/le-port.jpg",
        duration: "1 journée",
        price: "À partir de 400 MAD",
    },
    {
        id: 4,
        title: "Excursion la cascade d'Ouzoud",
        description: "Admirez les plus hautes chutes d'eau du Maroc (110m), entourées d'une nature luxuriante et de singes magots.",
        icon: "💧",
        image: "/media/ozuad/cascades-d-ouzoud.jpg",
        duration: "1 journée",
        price: "À partir de 350 MAD",
    },
    {
        id: 5,
        title: "Transfert départ et transfert arrivée",
        description: "Service de transport ponctuel et confortable depuis ou vers l'aéroport et votre lieu de séjour.",
        icon: "🚗",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80",
        duration: "Flexible",
        price: "À partir de 200 MAD",
    },
    {
        id: 6,
        title: "Transfert dans toutes les villes du Maroc",
        description: "Voyagez entre les villes marocaines en toute sérénité avec nos chauffeurs professionnels et véhicules climatisés.",
        icon: "🚐",
        image: "https://images.unsplash.com/photo-1517672651691-24622a91b550?w=800&q=80",
        duration: "Sur demande",
        price: "Sur devis",
    },
    {
        id: 7,
        title: "Le circuit Merzouga 3 jours 2 nuits",
        description: "Une traversée du Haut Atlas, les gorges du Todra et une nuit magique sous les étoiles dans les dunes de l'Erg Chebbi.",
        icon: "🐪",
        image: "/media/merzouga/merzouga.jpg",
        duration: "3 jours / 2 nuits",
        price: "À partir de 2500 MAD",
    },
    {
        id: 8,
        title: "Circuit Merzouga en 4 jours 3 nuits",
        description: "Une immersion plus profonde dans le désert, incluant la vallée du Dadès et des rencontres authentiques avec les nomades.",
        icon: "🏕️",
        image: "/media/merzouga/photo0jpg.jpg",
        duration: "4 jours / 3 nuits",
        price: "À partir de 3200 MAD",
    },
    {
        id: 9,
        title: "Circuit en 7 jours ville impériale",
        description: "Le grand voyage historique : Marrakech, Fès, Meknès et Rabat, les joyaux de l'architecture marocaine.",
        icon: "🕌",
        image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?w=800&q=80",
        duration: "7 jours / 6 nuits",
        price: "À partir de 5500 MAD",
    },
    {
        id: 10,
        title: "Un circuit 15 jours grand tour du Maroc",
        description: "L'expérience marocaine ultime : des montagnes de l'Atlas aux côtes atlantiques en passant par le Sahara.",
        icon: "🗺️",
        image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=80",
        duration: "15 jours / 14 nuits",
        price: "À partir de 12000 MAD",
    },
    {
        id: 11,
        title: "Un circuit 6 jours le Sud marocain",
        description: "Explorez les kasbahs millénaires, les palmeraies de la vallée du Drâa et les dunes flamboyantes du sud.",
        icon: "☀️",
        image: "/media/ouarzazate/moroccan-sahara.jpg",
        duration: "6 jours / 5 nuits",
        price: "À partir de 4500 MAD",
    },
    {
        id: 12,
        title: "Mise à disposition toute la journée",
        description: "Un véhicule avec chauffeur privé à votre entière disposition pour vos visites personnalisées et déplacements.",
        icon: "🚘",
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
        duration: "Journée complète",
        price: "À partir de 800 MAD",
    },
    {
        id: 13,
        title: "Fantasia chez Ali",
        description: "Une soirée féerique sous des tentes caïdales : dîner traditionnel, troupes folkloriques et spectacle de fantasia.",
        icon: "🎭",
        image: "https://images.unsplash.com/photo-1551524589-fc1671926610?w=800&q=80",
        duration: "1 soirée",
        price: "À partir de 350 MAD",
    },
    {
        id: 14,
        title: "Zagora 1 nuit 2 jours",
        description: "Un court séjour intense vers les portes du désert, avec passage par Ouarzazate et nuit en bivouac.",
        icon: "⭐",
        image: "/media/merzouga/quiet-merzouga-trips.jpg",
        duration: "2 jours / 1 nuit",
        price: "À partir de 1800 MAD",
    },
];

// ============== TESTIMONIALS ==============
export const testimonials = [
    {
        id: 1,
        name: "Sophie Martin",
        location: "Paris, France",
        text: "Une expérience incroyable ! Azerg Tours a organisé notre circuit dans le désert de manière impeccable. Les guides étaient passionnés et les paysages à couper le souffle.",
        rating: 5,
        avatar: "SM",
    },
    {
        id: 2,
        name: "Jean-Pierre Dubois",
        location: "Lyon, France",
        text: "Nous avons fait le grand tour du Maroc pendant 15 jours. Chaque étape était parfaitement planifiée. Merci Azerg Tours pour ces souvenirs inoubliables !",
        rating: 5,
        avatar: "JD",
    },
    {
        id: 3,
        name: "Marie Lefèvre",
        location: "Bruxelles, Belgique",
        text: "Service exceptionnel du début à la fin. Le transfert aéroport, les excursions, tout était parfait. Je recommande vivement Azerg Tours.",
        rating: 5,
        avatar: "ML",
    },
    {
        id: 4,
        name: "Ahmed Benali",
        location: "Montréal, Canada",
        text: "L\u2019excursion à la cascade d\u2019Ouzoud était magique. L\u2019organisation était irréprochable et le guide très professionnel. Merci pour cette journée exceptionnelle.",
        rating: 5,
        avatar: "AB",
    },
];

// ============== BLOG ARTICLES ==============
export const blogArticles = [
    {
        id: 1,
        title: "Les 10 incontournables de Marrakech",
        excerpt: "Découvrez les lieux magiques qui font de Marrakech une destination unique au monde.",
        image: "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=800&q=80",
        date: "15 Février 2026",
        author: "Azerg Tours",
        category: "Guide",
    },
    {
        id: 2,
        title: "Survivre au désert du Sahara : conseils pratiques",
        excerpt: "Tout ce que vous devez savoir avant votre aventure dans les dunes de Merzouga.",
        image: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800&q=80",
        date: "10 Février 2026",
        author: "Azerg Tours",
        category: "Conseils",
    },
    {
        id: 3,
        title: "La cuisine marocaine : un voyage des sens",
        excerpt: "Du tajine au couscous, explorez les saveurs authentiques de la gastronomie marocaine.",
        image: "https://images.unsplash.com/photo-1541518763-a099baf87cee?w=800&q=80",
        date: "5 Février 2026",
        author: "Azerg Tours",
        category: "Culture",
    },
];

// ============== STATISTICS ==============
export const statistics = [
    { id: 1, value: "5000+", label: "Voyageurs satisfaits" },
    { id: 2, value: "150+", label: "Circuits organisés" },
    { id: 3, value: "50+", label: "Destinations" },
    { id: 4, value: "10+", label: "Années d\u2019expérience" },
];

// ============== TEAM ==============
export const team = [
    {
        id: 1,
        name: "Hassan El Amrani",
        role: "Fondateur & Directeur",
        bio: "Passionné du Maroc avec plus de 15 ans d\u2019expérience dans le tourisme.",
        avatar: "HE",
    },
    {
        id: 2,
        name: "Fatima Zahra Ouali",
        role: "Responsable des circuits",
        bio: "Experte en logistique touristique et connaisseuse du terrain marocain.",
        avatar: "FZ",
    },
    {
        id: 3,
        name: "Youssef Bennani",
        role: "Guide principal",
        bio: "Guide certifié parlant 4 langues, spécialiste du désert et des montagnes.",
        avatar: "YB",
    },
];

// ============== API FUNCTIONS ==============
// These functions simulate API calls and can be replaced with real endpoints

export async function fetchDestinations() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return destinations;
}

export async function fetchActivities() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return activities;
}

export async function fetchTestimonials() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return testimonials;
}

export async function fetchBlogArticles() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return blogArticles;
}

export async function submitContactForm(data) {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log("Contact form submitted:", data);
    return { success: true, message: "Votre message a été envoyé avec succès !" };
}
