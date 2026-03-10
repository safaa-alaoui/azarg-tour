import Hero from '@/components/Hero';
import Destinations from '@/components/Destinations';
import ActivitiesSection from '@/components/ActivitiesSection';
import Testimonials from '@/components/Testimonials';
import StatisticsSection from '@/components/StatisticsSection';
import CTASection from '@/components/CTASection';
import BlogPreview from '@/components/BlogPreview';

export default function HomePage() {
    return (
        <>
            <Hero />
            <Destinations />
            <ActivitiesSection />
            <Testimonials />
            <StatisticsSection />
            <CTASection />
            <BlogPreview />
        </>
    );
}
