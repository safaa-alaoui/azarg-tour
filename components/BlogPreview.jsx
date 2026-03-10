import { blogArticles } from '@/lib/api';
import { FaCalendarAlt, FaArrowRight } from 'react-icons/fa';

export default function BlogPreview() {
    return (
        <section className="py-20 bg-beige">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 bg-dark-green/10 px-4 py-2 rounded-full mb-4">
                        <FaCalendarAlt className="text-dark-green" />
                        <span className="text-dark-green text-sm font-semibold">Notre blog</span>
                    </div>
                    <h2 className="section-title">Derniers articles</h2>
                    <p className="section-subtitle">
                        Conseils, guides et inspirations pour vos prochaines aventures au Maroc.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {blogArticles.map((article) => (
                        <article key={article.id} className="card group cursor-pointer">
                            {/* Image */}
                            <div className="relative h-52 overflow-hidden">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                    style={{ backgroundImage: `url('${article.image}')` }}
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full">
                                        {article.category}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                                    <FaCalendarAlt />
                                    <span>{article.date}</span>
                                    <span className="mx-1">•</span>
                                    <span>{article.author}</span>
                                </div>
                                <h3 className="text-lg font-bold text-dark-green font-heading mb-2 group-hover:text-primary transition-colors">
                                    {article.title}
                                </h3>
                                <p className="text-gray-500 text-sm mb-4">
                                    {article.excerpt}
                                </p>
                                <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                                    Lire la suite <FaArrowRight className="text-xs" />
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
