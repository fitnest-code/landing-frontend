import Container from "@/components/common/Container";
import AppDownload from "@/features/home/components/AppDownload";
import AboutHeroSection from "./sections/AboutHeroSection";
import AboutMissionSection from "./sections/AboutMissionSection";
import AboutValuesSection from "./sections/AboutValuesSection";

const AboutPage = () => (
  <div className="overflow-x-clip bg-page pb-section text-ink">
    <AboutHeroSection />
    <AboutMissionSection />
    <AboutValuesSection />
    <Container>
      <AppDownload />
    </Container>
  </div>
);

export default AboutPage;
