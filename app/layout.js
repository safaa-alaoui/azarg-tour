import '@/app/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QueryProvider from '@/components/QueryProvider';

export const metadata = {
    title: {
        default: 'Azerg Tours | Voyages et circuits au Maroc',
        template: '%s | Azerg Tours',
    },
    description:
        'Azerg Tours, votre agence de voyage au Maroc. Découvrez nos circuits, excursions et transferts à travers les plus belles destinations marocaines.',
    keywords: [
        'voyage Maroc',
        'circuit désert',
        'excursion Marrakech',
        'agence de voyage Maroc',
        'Azerg Tours',
        'tourisme Maroc',
        'Merzouga',
        'Essaouira',
        'Ouarzazate',
    ],
    openGraph: {
        title: 'Azerg Tours | Voyages et circuits au Maroc',
        description:
            'Découvrez des excursions inoubliables, des circuits dans le désert et des expériences uniques à travers tout le Maroc.',
        url: 'https://azergtours.ma',
        siteName: 'Azerg Tours',
        locale: 'fr_FR',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Azerg Tours | Voyages et circuits au Maroc',
        description:
            'Découvrez des excursions inoubliables et des circuits au Maroc avec Azerg Tours.',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="fr">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="antialiased" suppressHydrationWarning>
                <QueryProvider>
                    <Header />
                    <main>{children}</main>
                    <Footer />
                </QueryProvider>
            </body>
        </html>
    );
}
