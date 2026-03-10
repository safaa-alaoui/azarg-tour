import { destinations } from '@/lib/api';
import DestinationCard from './DestinationCard';
import { FaCompass } from 'react-icons/fa';
import Link from 'next/link';

export default function Destinations() {
    return (
        <section className="py-24 bg-beige border-t border-beige-dark/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
                        <FaCompass className="text-primary" />
                        <span className="text-primary text-sm font-semibold">Destinations populaires</span>
                    </div>
                    <h2 className="section-title">Nos destinations phares</h2>
                    <p className="section-subtitle">
                        Découvrez les plus belles destinations du Maroc, soigneusement sélectionnées pour une expérience inoubliable.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {destinations.map((dest) => (
                        <DestinationCard key={dest.id} destination={dest} />
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <Link href="/activites" className="btn-outline">
                        Voir toutes les destinations
                    </Link>
                </div>
            </div>
        </section>
    );
}
