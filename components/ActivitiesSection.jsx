import { activities } from '@/lib/api';
import ActivityCard from './ActivityCard';
import { FaHiking } from 'react-icons/fa';
import Link from 'next/link';

export default function ActivitiesSection() {
    // Show only first 6 on homepage
    const featuredActivities = activities.slice(0, 6);

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 bg-dark-green/10 px-4 py-2 rounded-full mb-4">
                        <FaHiking className="text-dark-green" />
                        <span className="text-dark-green text-sm font-semibold">Nos activités</span>
                    </div>
                    <h2 className="section-title">Activités & circuits populaires</h2>
                    <p className="section-subtitle">
                        Des excursions d&apos;une journée aux grands circuits de plusieurs semaines, trouvez l&apos;aventure qui vous correspond.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredActivities.map((activity) => (
                        <ActivityCard key={activity.id} activity={activity} />
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <Link href="/activites" className="btn-primary">
                        Voir toutes les activités
                    </Link>
                </div>
            </div>
        </section>
    );
}
