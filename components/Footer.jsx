import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const quickLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/activites', label: 'Activités' },
    { href: '/contact', label: 'Contact' },
];

const popularDestinations = [
    'Marrakech',
    'Merzouga',
    'Essaouira',
    'Chefchaouen',
    'Fès',
    'Ouarzazate',
];

export default function Footer() {
    return (
        <footer className="bg-dark-green text-white">
            {/* Top section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                                <span className="text-white font-bold text-lg font-heading">AT</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold font-heading text-white">Azerg Tours</h3>
                                <p className="text-xs text-white/60">Voyagez autrement</p>
                            </div>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed mb-6">
                            Votre partenaire de confiance pour découvrir les merveilles du Maroc.
                            Des circuits sur mesure, des guides experts et des expériences inoubliables.
                        </p>
                        <div className="flex gap-3">
                            {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
                                >
                                    <Icon className="text-sm" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="text-lg font-bold font-heading text-white mb-5">Liens rapides</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/70 text-sm hover:text-primary transition-colors duration-200 hover:pl-1"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Destinations */}
                    <div>
                        <h4 className="text-lg font-bold font-heading text-white mb-5">Destinations</h4>
                        <ul className="space-y-3">
                            {popularDestinations.map((dest) => (
                                <li key={dest}>
                                    <span className="text-white/70 text-sm hover:text-primary transition-colors duration-200 cursor-pointer hover:pl-1">
                                        {dest}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact info */}
                    <div>
                        <h4 className="text-lg font-bold font-heading text-white mb-5">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="text-primary mt-1 flex-shrink-0" />
                                <span className="text-white/70 text-sm">Avenue Mohammed V, Marrakech, Maroc</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhoneAlt className="text-primary flex-shrink-0" />
                                <a href="tel:+212600000000" className="text-white/70 text-sm hover:text-primary transition-colors">
                                    +212 6 00 00 00 00
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="text-primary flex-shrink-0" />
                                <a href="mailto:contact@azergtours.ma" className="text-white/70 text-sm hover:text-primary transition-colors">
                                    contact@azergtours.ma
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-white/50 text-sm">
                            © {new Date().getFullYear()} Azerg Tours. Tous droits réservés.
                        </p>
                        <div className="flex gap-6 text-sm text-white/50">
                            <span className="hover:text-white/80 cursor-pointer transition-colors">Politique de confidentialité</span>
                            <span className="hover:text-white/80 cursor-pointer transition-colors">Conditions générales</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
