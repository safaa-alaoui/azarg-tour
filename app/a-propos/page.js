import { FaUsers, FaShieldAlt, FaMapMarkedAlt, FaAward } from 'react-icons/fa';
import { team } from '@/lib/api';
import { BiWorld } from "react-icons/bi";
import { IoPeople } from "react-icons/io5";
import { MdSecurity } from "react-icons/md";
import { TbMoneybag } from "react-icons/tb";
import { FaCarSide } from "react-icons/fa";
import { GiSupersonicArrow } from "react-icons/gi";
import { LuTelescope } from "react-icons/lu";

export const metadata = {
    title: 'À propos',
    description:
        'Découvrez Azerg Tours, votre agence de voyage de confiance au Maroc. Notre mission, notre vision et notre équipe passionnée.',
    openGraph: {
        title: 'À propos | Azerg Tours',
        description: "Découvrez l\u2019histoire et la mission d\u2019Azerg Tours, agence de voyage au Maroc.",
    },
};

const values = [
    {
        icon: <BiWorld />,
        title: 'Expertise locale',
        description: 'Nos guides sont des Marocains passionnés qui connaissent chaque recoin du pays.',
    },
    {
        icon: <IoPeople />,
        title: 'Guides professionnels',
        description: 'Des guides certifiés, multilingues, formés pour offrir une expérience exceptionnelle.',
    },
    {
        icon: <MdSecurity />,
        title: 'Organisation fiable',
        description: 'Chaque détail est planifié avec soin pour un voyage sans stress et mémorable.',
    },
    {
        icon: <TbMoneybag />,
        title: 'Meilleur rapport qualité-prix',
        description: 'Des circuits de qualité premium à des prix compétitifs et transparents.',
    },
    {
        icon: <FaCarSide />,
        title: 'Transport confortable',
        description: 'Véhicules modernes et climatisés avec des chauffeurs expérimentés.',
    },
    {
        icon: <GiSupersonicArrow />,
        title: 'Circuits sur mesure',
        description: 'Chaque voyage est personnalisé selon vos envies, votre budget et votre rythme.',
    },
];

export default function AProposPage() {
    return (
        <>
            {/* Hero banner */}
            <section className="relative pt-32 pb-20 bg-dark-green overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=1920&q=80')`,
                }} />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold font-heading text-white mb-4">
                        À propos d&apos;<span className="text-primary">Azerg Tours</span>
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Depuis plus de 10 ans, nous partageons notre passion pour le Maroc avec des voyageurs du monde entier.
                    </p>
                </div>
            </section>

            {/* About content */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Image side */}
                        <div className="relative">
                            <div className="rounded-3xl overflow-hidden shadow-2xl">
                                <div
                                    className="h-96 bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url('https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=800&q=80')`,
                                    }}
                                />
                            </div>
                            {/* Floating card */}
                            <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-2xl shadow-xl hidden lg:block">
                                <p className="text-4xl font-bold font-heading">10+</p>
                                <p className="text-sm text-white/80">Années d&apos;expérience</p>
                            </div>
                        </div>

                        {/* Text side */}
                        <div>
                            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
                                <span className="text-primary text-sm font-semibold">Notre histoire</span>
                            </div>
                            <h2 className="section-title text-left">Présentation de l&apos;agence</h2>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                Azerg Tours est une agence de voyage marocaine fondée par des passionnés de tourisme
                                et d&apos;aventure. Basée à Marrakech, notre équipe explore le Maroc depuis des années
                                pour vous proposer les meilleurs itinéraires et expériences.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                Que vous rêviez de traverser les dunes du Sahara, de vous perdre dans les ruelles
                                de Fès, ou de vous détendre sur les plages d&apos;Essaouira, nous sommes là pour
                                transformer vos rêves en réalité.
                            </p>

                            {/* Mission & Vision */}
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="bg-beige rounded-2xl p-6">
                                    <h3 className="text-lg font-bold text-dark-green font-heading mb-2"><GiSupersonicArrow /> Notre mission</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Offrir des expériences de voyage authentiques et mémorables qui célèbrent
                                        la richesse culturelle et naturelle du Maroc.
                                    </p>
                                </div>
                                <div className="bg-beige rounded-2xl p-6">
                                    <h3 className="text-lg font-bold text-dark-green font-heading mb-2"><LuTelescope /> Notre vision</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Devenir la référence du tourisme responsable au Maroc, en alliant
                                        excellence de service et respect des communautés locales.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why choose us */}
            <section className="py-20 bg-beige">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <h2 className="section-title">Pourquoi choisir Azerg Tours ?</h2>
                        <p className="section-subtitle">
                            Des raisons concrètes qui font de nous le partenaire idéal pour votre voyage au Maroc.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
                            >
                                <div className="text-4xl mb-4">{value.icon}</div>
                                <h3 className="text-xl font-bold text-dark-green font-heading mb-3 group-hover:text-primary transition-colors">
                                    {value.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <h2 className="section-title">Notre équipe</h2>
                        <p className="section-subtitle">
                            Des professionnels passionnés et dévoués pour rendre votre voyage exceptionnel.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        {team.map((member) => (
                            <div key={member.id} className="text-center group">
                                <div className="w-28 h-28 mx-auto bg-dark-green rounded-full flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300 shadow-lg">
                                    <span className="text-white text-2xl font-bold">{member.avatar}</span>
                                </div>
                                <h3 className="text-lg font-bold text-dark-green font-heading">{member.name}</h3>
                                <p className="text-primary text-sm font-semibold mb-2">{member.role}</p>
                                <p className="text-gray-500 text-sm">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
