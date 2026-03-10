import Link from 'next/link';
import Image from 'next/image';
import { FaArrowRight, FaRegClock } from 'react-icons/fa';

export default function ActivityCard({ activity }) {
    return (
        <div className="card group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-beige-dark/30">
            {/* Image Section */}
            <div className="relative h-56 w-full overflow-hidden">
                <Image
                    src={activity.image || 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&q=80'}
                    alt={activity.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Badge/Duration */}
                <div className="absolute top-4 right-4 z-10">
                    <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-white bg-primary px-3 py-1.5 rounded-full shadow-lg">
                        <FaRegClock className="text-sm" />
                        {activity.duration}
                    </span>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">{activity.icon}</span>
                    <h3 className="text-xl font-bold text-dark-green font-heading group-hover:text-primary transition-colors line-clamp-1">
                        {activity.title}
                    </h3>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                    {activity.description}
                </p>

                {/* Footer Section */}
                <div className="flex items-center justify-between pt-5 border-t border-beige-dark/30 mt-auto">
                    <div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-0.5">À partir de</p>
                        <span className="text-primary font-bold text-lg">{activity.price}</span>
                    </div>
                    <Link
                        href="/contact"
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-beige text-dark-green hover:bg-primary hover:text-white transition-all duration-300 group/btn"
                    >
                        <FaArrowRight className="text-sm group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
