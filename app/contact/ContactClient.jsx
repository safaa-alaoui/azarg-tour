'use client';

import { useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaPaperPlane, FaClock } from 'react-icons/fa';

export default function ContactClient() {
    const [form, setForm] = useState({ nom: '', email: '', telephone: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((r) => setTimeout(r, 1000));
        setSubmitted(true);
        setLoading(false);
        setForm({ nom: '', email: '', telephone: '', message: '' });
    };

    return (
        <>
            {/* Hero banner */}
            <section className="relative pt-32 pb-20 bg-dark-green overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=1920&q=80')`,
                }} />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold font-heading text-white mb-4">
                        <span className="text-primary">Contactez</span>-nous
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Nous sommes à votre écoute pour planifier votre prochain voyage au Maroc.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-beige">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-5 gap-12">
                        {/* Contact info */}
                        <div className="lg:col-span-2 space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold text-dark-green font-heading mb-6">
                                    Informations de contact
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    N&apos;hésitez pas à nous contacter pour toute question ou demande de devis. Notre équipe vous répondra dans les plus brefs délais.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <FaMapMarkerAlt className="text-primary group-hover:text-white transition-colors" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-dark-green mb-1">Adresse</h3>
                                        <p className="text-gray-500 text-sm">Avenue Mohammed V, Marrakech, Maroc</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <FaPhoneAlt className="text-primary group-hover:text-white transition-colors" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-dark-green mb-1">Téléphone</h3>
                                        <a href="tel:+212600000000" className="text-gray-500 text-sm hover:text-primary transition-colors">
                                            +212 6 00 00 00 00
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <FaEnvelope className="text-primary group-hover:text-white transition-colors" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-dark-green mb-1">Email</h3>
                                        <a href="mailto:contact@azergtours.ma" className="text-gray-500 text-sm hover:text-primary transition-colors">
                                            contact@azergtours.ma
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <FaClock className="text-primary group-hover:text-white transition-colors" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-dark-green mb-1">Horaires</h3>
                                        <p className="text-gray-500 text-sm">Lun - Sam : 8h00 - 20h00</p>
                                    </div>
                                </div>
                            </div>

                            <a
                                href="https://wa.me/212600000000"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-3.5 rounded-full font-semibold transition-all duration-300 hover:shadow-lg w-full justify-center sm:w-auto"
                            >
                                <FaWhatsapp className="text-xl" />
                                Écrire sur WhatsApp
                            </a>
                        </div>

                        {/* Contact form */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl">
                                <h2 className="text-2xl font-bold text-dark-green font-heading mb-2">
                                    Envoyez-nous un message
                                </h2>
                                <p className="text-gray-500 text-sm mb-8">
                                    Remplissez le formulaire ci-dessous et nous vous répondrons rapidement.
                                </p>

                                {submitted ? (
                                    <div className="text-center py-12">
                                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <FaPaperPlane className="text-green-500 text-2xl" />
                                        </div>
                                        <h3 className="text-xl font-bold text-dark-green mb-2">Message envoyé !</h3>
                                        <p className="text-gray-500">
                                            Merci pour votre message. Notre équipe vous contactera très prochainement.
                                        </p>
                                        <button onClick={() => setSubmitted(false)} className="btn-primary mt-6">
                                            Envoyer un autre message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div>
                                                <label htmlFor="nom" className="block text-sm font-semibold text-dark-green mb-2">Nom complet</label>
                                                <input type="text" id="nom" name="nom" value={form.nom} onChange={handleChange} required placeholder="Votre nom"
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-beige/30 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm" />
                                            </div>
                                            <div>
                                                <label htmlFor="email" className="block text-sm font-semibold text-dark-green mb-2">Email</label>
                                                <input type="email" id="email" name="email" value={form.email} onChange={handleChange} required placeholder="votre@email.com"
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-beige/30 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm" />
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="telephone" className="block text-sm font-semibold text-dark-green mb-2">Téléphone</label>
                                            <input type="tel" id="telephone" name="telephone" value={form.telephone} onChange={handleChange} placeholder="+212 6 00 00 00 00"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-beige/30 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm" />
                                        </div>
                                        <div>
                                            <label htmlFor="message" className="block text-sm font-semibold text-dark-green mb-2">Votre message</label>
                                            <textarea id="message" name="message" value={form.message} onChange={handleChange} required rows="5" placeholder="Décrivez votre projet de voyage..."
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-beige/30 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none" />
                                        </div>
                                        <button type="submit" disabled={loading} className="btn-primary w-full justify-center !py-4 disabled:opacity-60 disabled:cursor-not-allowed">
                                            {loading ? (
                                                <span className="flex items-center gap-2">
                                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                                    </svg>
                                                    Envoi en cours...
                                                </span>
                                            ) : (
                                                <>
                                                    <FaPaperPlane />
                                                    Envoyer le message
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="mt-16 rounded-3xl overflow-hidden shadow-xl">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108703.19842624697!2d-8.055395!3d31.634847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee8d96179e51%3A0x5950b6534f87adb8!2sMarrakech!5e0!3m2!1sfr!2sma!4v1708000000000!5m2!1sfr!2sma"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Localisation Azerg Tours - Marrakech"
                        />
                    </div>
                </div>
            </section>
        </>
    );
}
