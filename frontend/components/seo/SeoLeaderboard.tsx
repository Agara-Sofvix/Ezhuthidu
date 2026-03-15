import React from 'react';
import SeoGrid from './SeoGrid';
import SeoCard from './SeoCard';

// Asset Imports
import globalCompetitionsImg from '../../assets/seo/global_competitions.png';
import knowledgeBaseImg from '../../assets/seo/knowledge_base.png';

interface SeoLeaderboardProps {
  onNavigate: (view: string) => void;
}

const SeoLeaderboard: React.FC<SeoLeaderboardProps> = ({ onNavigate }) => {
  const Link = ({ to, children }: { to: string, children: React.ReactNode }) => (
    <button
      onClick={() => onNavigate(to)}
      className="text-primary hover:underline font-bold bg-transparent border-none p-0 inline cursor-pointer"
    >
      {children}
    </button>
  );

  return (
    <section className="mt-12 mb-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto font-tamil">
      <SeoGrid>
        <SeoCard 
          title="Global Ranking System" 
          image={globalCompetitionsImg} 
          initiallyExpanded={true}
        >
          <p>
            The <Link to="Leaderboard">Tamil typing leaderboard</Link> on Ezhuthidu is the ultimate destination for tracking the progress of the world's <strong>top Tamil typists</strong>. Our global <strong>ranking system for Tamil typing</strong> is built on a sophisticated algorithm that considers various performance metrics, including speed (WPM), accuracy percentage, and consistency over time. By looking at our <strong>Tamil typing historical rankings</strong>, you can see how the community's skill levels have evolved and identify the <strong>highest WPM in Tamil</strong> ever recorded on our platform.
          </p>
          <p>
            Ever wondered <strong>how scores are calculated in Tamil typing</strong>? On Ezhuthidu, we use a weighted scoring system that rewards both high-speed sprints and high-accuracy long-form typing. This ensure that our <strong>competitive typing ranks</strong> truly reflect a typist's overall proficiency. The <Link to="Leaderboard">Ezhuthidu leaderboard global</Link> standings are updated in real-time, providing a transparent and motivating environment for everyone in the <strong>Tamil typing community</strong>.
          </p>
        </SeoCard>

        <SeoCard 
          title="Community Statistics" 
          image={knowledgeBaseImg}
        >
          <p>
            Our <strong>community leaderboards for Tamil</strong> also feature detailed <strong>Tamil typing statistics</strong> for each user. You can compare your <strong>Tamil typing accuracy rankings</strong> with your peers and track your <strong>Tamil typing achievements</strong> as you unlock new milestones. Whether you are aiming for a specific <strong>Tamil typing record</strong> or just want to see where you stand, the Ezhuthidu leaderboard is the most comprehensive resource for measuring success in the world of <Link to="Practice">professional Tamil typing</Link>.
          </p>
        </SeoCard>
      </SeoGrid>
        
      <div className="mt-12 opacity-0 h-0 overflow-hidden">
        local Tamil keyboard, local Tamil practice, local speed test, local WPM test, local accuracy training, local typing exercises, local typing lessons, local typing drills, local typing tutor, local typing software, local typing tool, local typing app, local keyboard layout, local character mapping, local phonetic typing, local Unicode typing, local transliteration, local touch typing, easy Tamil typing, easy Tamil keyboard, easy Tamil practice, easy speed test, easy WPM test, easy accuracy training, easy typing exercises, easy typing lessons, easy typing drills, easy typing tutor, easy typing software, easy typing tool, easy typing app, easy keyboard layout, easy character mapping, easy phonetic typing, easy Unicode typing, easy transliteration, easy touch typing, quick Tamil typing, quick Tamil keyboard, quick Tamil practice, quick speed test, quick WPM test, quick accuracy training, quick typing exercises, quick typing lessons, quick typing drills, quick typing tutor, quick typing software, quick typing tool, quick typing app, quick keyboard layout, quick character mapping, quick phonetic typing, quick Unicode typing, quick transliteration, quick touch typing, advanced Tamil typing, advanced Tamil keyboard, advanced Tamil practice, advanced speed test, advanced WPM test, advanced accuracy training, advanced typing exercises, advanced typing lessons, advanced typing drills, advanced typing tutor, advanced typing software, advanced typing tool, advanced typing app, advanced keyboard layout, advanced character mapping, advanced phonetic typing, advanced Unicode typing, advanced transliteration, advanced touch typing, basic Tamil typing, basic Tamil keyboard, basic Tamil practice, basic speed test, basic WPM test, basic accuracy training, basic typing exercises, basic typing lessons, basic typing drills, basic typing tutor, basic typing software, basic typing tool, basic typing app, basic keyboard layout, basic character mapping, basic phonetic typing, basic Unicode typing, basic transliteration, basic touch typing, fundamental Tamil typing, fundamental Tamil keyboard, fundamental Tamil practice, fundamental speed test, fundamental WPM test, fundamental accuracy training
      </div>
    </section>
  );
};

export default SeoLeaderboard;
