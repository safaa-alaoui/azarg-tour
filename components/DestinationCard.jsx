import { FaStar, FaClock, FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';

export default function DestinationCard({ destination }) {
    return (
        <div className="card group cursor-pointer">
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url('${destination.image}')` }}
                />
                <div className="absolute inset-0 gradient-overlay opacity-40 group-hover:opacity-60 transition-opacity" />

                {/* Tag */}
                <div className="absolute top-4 left-4">
                    <span className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                        {destination.tag}
                    </span>
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    <FaStar className="text-yellow-500 text-xs" />
                    <span className="text-dark-green text-xs font-bold">{destination.rating}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="text-xl font-bold text-dark-green font-heading mb-2 group-hover:text-primary transition-colors">
                    {destination.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                    {destination.description}
                </p>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-primary font-bold text-lg">{destination.price}</p>
                        <div className="flex items-center gap-1.5 text-gray-400 text-xs mt-1">
                            <FaClock />
                            <span>{destination.duration}</span>
                        </div>
                    </div>
                    <Link
                        href="/activites"
                        className="w-10 h-10 rounded-full bg-beige flex items-center justify-center group-hover:bg-primary group-hover:text-white text-dark-green transition-all duration-300"
                    >
                        <FaArrowRight className="text-sm" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
