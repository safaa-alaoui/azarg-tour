'use client';

import { FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaUsers } from 'react-icons/fa';
import useStore from '@/store/useStore';

export default function SearchBar() {
    const {
        searchDestination,
        searchDate,
        searchTravelers,
        setSearchDestination,
        setSearchDate,
        setSearchTravelers,
    } = useStore();

    const handleSearch = (e) => {
        e.preventDefault();
        // In production, this would trigger a search
        console.log('Searching:', { searchDestination, searchDate, searchTravelers });
    };

    return (
        <section className="relative z-20 -mt-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <form
                    onSubmit={handleSearch}
                    className="bg-white rounded-2xl shadow-2xl p-3 flex flex-col lg:flex-row items-stretch gap-3"
                >
                    {/* Destination */}
                    <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-beige/50 hover:bg-beige transition-colors">
                        <FaMapMarkerAlt className="text-primary text-lg flex-shrink-0" />
                        <div className="flex-1">
                            <label className="text-xs text-gray-500 font-medium block">Destination</label>
                            <select
                                value={searchDestination}
                                onChange={(e) => setSearchDestination(e.target.value)}
                                className="w-full bg-transparent text-dark-green font-semibold text-sm outline-none cursor-pointer"
                            >
                                <option value="">Où souhaitez-vous aller ?</option>
                                <option value="marrakech">Marrakech</option>
                                <option value="merzouga">Merzouga</option>
                                <option value="essaouira">Essaouira</option>
                                <option value="chefchaouen">Chefchaouen</option>
                                <option value="fes">Fès</option>
                                <option value="ouarzazate">Ouarzazate</option>
                            </select>
                        </div>
                    </div>

                    {/* Date */}
                    <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-beige/50 hover:bg-beige transition-colors">
                        <FaCalendarAlt className="text-primary text-lg flex-shrink-0" />
                        <div className="flex-1">
                            <label className="text-xs text-gray-500 font-medium block">Date</label>
                            <input
                                type="date"
                                value={searchDate}
                                onChange={(e) => setSearchDate(e.target.value)}
                                className="w-full bg-transparent text-dark-green font-semibold text-sm outline-none"
                            />
                        </div>
                    </div>

                    {/* Travelers */}
                    <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-beige/50 hover:bg-beige transition-colors">
                        <FaUsers className="text-primary text-lg flex-shrink-0" />
                        <div className="flex-1">
                            <label className="text-xs text-gray-500 font-medium block">Voyageurs</label>
                            <select
                                value={searchTravelers}
                                onChange={(e) => setSearchTravelers(Number(e.target.value))}
                                className="w-full bg-transparent text-dark-green font-semibold text-sm outline-none cursor-pointer"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                    <option key={n} value={n}>
                                        {n} {n === 1 ? 'voyageur' : 'voyageurs'}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Search button */}
                    <button
                        type="submit"
                        className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 flex-shrink-0"
                    >
                        <FaSearch />
                        <span>Rechercher</span>
                    </button>
                </form>
            </div>
        </section>
    );
}
