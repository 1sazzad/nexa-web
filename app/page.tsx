import Hero from '../components/home/Hero';
import SubjectCards from '../components/home/SubjectCards';
import LearnApplyCompete from '../components/home/LearnApplyCompete';
import FeaturedTopics from '../components/home/FeaturedTopics';
import ApplicationStrip from '../components/home/ApplicationStrip';
import ContestPreview from '../components/home/ContestPreview';

export default function Home() {
  return (
    <div>
      <section className="pt-12">
        <div className="nexa-page-shell">
          <Hero />
        </div>
      </section>

      <section>
        <div className="nexa-page-shell">
          <SubjectCards />
        </div>
      </section>

      <section>
        <div className="nexa-page-shell">
          <LearnApplyCompete />
        </div>
      </section>

      <section>
        <div className="nexa-page-shell">
          <FeaturedTopics />
        </div>
      </section>

      <section>
        <div className="nexa-page-shell">
          <ApplicationStrip />
        </div>
      </section>

      <section className="mb-28">
        <div className="nexa-page-shell">
          <ContestPreview />
        </div>
      </section>
    </div>
  );
}

