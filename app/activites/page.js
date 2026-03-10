import { activities } from '@/lib/api';
import ActivityCard from '@/components/ActivityCard';
import CTASection from '@/components/CTASection';

export const metadata = {
    title: 'Activités',
    description:
        "Découvrez toutes nos activités, excursions et circuits au Maroc. De Marrakech à Merzouga, trouvez l'aventure qui vous correspond.",
    openGraph: {
        title: 'Activités | Azerg Tours',
        description: 'Excursions, circuits et transferts à travers le Maroc avec Azerg Tours.',
    },
};

export default function ActivitesPage() {
    // Categorize activities
    const excursions = activities.filter(a => a.title.toLowerCase().includes('excursion') || a.title.toLowerCase().includes('fantasia'));
    const circuits = activities.filter(a => a.title.toLowerCase().includes('circuit') || a.title.toLowerCase().includes('zagora'));
    const transfers = activities.filter(a => a.title.toLowerCase().includes('transfert') || a.title.toLowerCase().includes('disposition'));

    return (
        <>
            {/* Hero banner */}
            <section className="relative pt-40 pb-24 bg-dark-green overflow-hidden">
                <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{
                    backgroundImage: `url('/media/ouarzazate/photo4jpg.jpg')`,
                }} />
                <div className="absolute inset-0 bg-gradient-to-b from-dark-green/80 via-dark-green/60 to-dark-green" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block text-primary font-bold tracking-widest uppercase text-xs mb-4">Explorez le Maroc</span>
                    <h1 className="text-4xl sm:text-6xl font-bold font-heading text-white mb-6">
                        Nos <span className="text-primary italic">Activités</span> & Circuits
                    </h1>
                    <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
                        Des excursions d'une journée aux grands circuits à travers le pays, découvrez l'authenticité et la magie du Maroc.
                    </p>
                </div>
            </section>

            {/* Activities list */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Excursions Section */}
                    {excursions.length > 0 && (
                        <div className="mb-20">
                            <div className="flex items-center gap-4 mb-10">
                                <h2 className="text-3xl font-bold text-dark-green font-heading">Excursions d'une journée</h2>
                                <div className="h-px flex-grow bg-beige-dark/30"></div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {excursions.map((activity) => (
                                    <ActivityCard key={activity.id} activity={activity} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Circuits Section */}
                    {circuits.length > 0 && (
                        <div className="mb-20">
                            <div className="flex items-center gap-4 mb-10">
                                <h2 className="text-3xl font-bold text-dark-green font-heading">Circuits & Aventures</h2>
                                <div className="h-px flex-grow bg-beige-dark/30"></div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {circuits.map((activity) => (
                                    <ActivityCard key={activity.id} activity={activity} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Transfers Section */}
                    {transfers.length > 0 && (
                        <div>
                            <div className="flex items-center gap-4 mb-10">
                                <h2 className="text-3xl font-bold text-dark-green font-heading">Transferts et Services</h2>
                                <div className="h-px flex-grow bg-beige-dark/30"></div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {transfers.map((activity) => (
                                    <ActivityCard key={activity.id} activity={activity} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <CTASection />
        </>
    );
}
