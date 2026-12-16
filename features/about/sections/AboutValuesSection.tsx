import Container from "@/components/common/Container";
import SectionHeading from "@/features/home/components/SectionHeading";
import { getMessages } from "@/lib/i18n/server";
import ValuesShowcase from "../components/ValuesShowcase";

const AboutValuesSection = async () => {
  const { messages } = await getMessages();
  const t = messages.about;

  return (
    <section className="pb-section">
      <Container className="flex flex-col gap-12">
        <SectionHeading title={t.valuesTitle} centered />
        <ValuesShowcase values={t.values} />
      </Container>
    </section>
  );
};

export default AboutValuesSection;
