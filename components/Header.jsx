'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes, FaPhoneAlt } from 'react-icons/fa';
import useStore from '@/store/useStore';

const navLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/activites', label: 'Activités' },
    { href: '/contact', label: 'Contact' },
];

export default function Header() {
    const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useStore();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-white/95 backdrop-blur-md shadow-lg'
                : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3" onClick={closeMobileMenu}>
                        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-md">
                            <span className="text-white font-bold text-lg font-heading">AT</span>
                        </div>
                        <div>
                            <h1 className={`text-xl font-bold font-heading transition-colors ${scrolled ? 'text-dark-green' : 'text-white'
                                }`}>
                                Azerg Tours
                            </h1>
                            <p className={`text-xs transition-colors ${scrolled ? 'text-primary' : 'text-white/80'
                                }`}>
                                Voyagez autrement
                            </p>
                        </div>
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-semibold transition-all duration-200 hover:text-primary relative group ${scrolled ? 'text-dark-green' : 'text-white'
                                    }`}
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}
                    </nav>

                    {/* CTA */}
                    <div className="hidden lg:flex items-center">
                        <a
                            href="tel:+212600000000"
                            className="btn-primary text-sm !py-2.5 !px-6 flex items-center gap-3"
                        >
                            <FaPhoneAlt className="text-white/90" />
                            +212 6 00 00 00 00
                        </a>
                    </div>

                    {/* Mobile toggle */}
                    <button
                        className="lg:hidden p-2 rounded-lg transition-colors"
                        onClick={toggleMobileMenu}
                        aria-label="Menu"
                    >
                        {isMobileMenuOpen ? (
                            <FaTimes className={`text-2xl ${scrolled ? 'text-dark-green' : 'text-white'}`} />
                        ) : (
                            <FaBars className={`text-2xl ${scrolled ? 'text-dark-green' : 'text-white'}`} />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <div
                className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <nav className="flex flex-col py-4 px-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={closeMobileMenu}
                            className="py-3 text-dark-green font-semibold text-base border-b border-beige hover:text-primary transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <a
                        href="tel:+212600000000"
                        onClick={closeMobileMenu}
                        className="btn-primary text-center mt-4 text-sm flex items-center justify-center gap-3"
                    >
                        <FaPhoneAlt className="text-white/90" />
                        +212 6 00 00 00 00
                    </a>
                </nav>
            </div>
        </header>
    );
}
