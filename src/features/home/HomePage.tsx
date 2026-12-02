import Navbar from "../home/components/Navbar";
import HeroSection from "../home/components/HeroSection";
import FeaturesSection from "../home/components/FeaturesSection";
import HowItWorksSection from "../home/components/HowItWorksSection";
import CTASection from "../home/components/CTASection";
import Footer from "../home/components/Footer";

export default function HomePage() {
    return (
        <>
            <Navbar />
            <main>
                <HeroSection />
                <FeaturesSection />
                <HowItWorksSection />
                <CTASection />
            </main>
            <Footer />
        </>
    );
}
