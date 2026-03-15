import React from 'react';
import SeoGrid from './SeoGrid';
import SeoCard from './SeoCard';

// Asset Imports
import globalCompetitionsImg from '../../assets/seo/global_competitions.png';
import speedIntelligenceImg from '../../assets/seo/speed_intelligence.png';

interface SeoTournamentProps {
  onNavigate: (view: string) => void;
}

const SeoTournament: React.FC<SeoTournamentProps> = ({ onNavigate }) => {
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
          title="Competitive Typing Challenges" 
          image={globalCompetitionsImg} 
          initiallyExpanded={true}
        >
          <p>
            The <Link to="TournamentArena">Tamil typing competition</Link> at Ezhuthidu is where the most talented typists from across the globe gather to prove their prowess. Our <strong>Tamil typing tournament online</strong> is designed to test not just speed, but also accuracy and nerves under pressure. These <strong>real-time typing competitions</strong> provide a unique environment for <strong>Tamil typing skill improvement</strong>, as you are pushed to reach your absolute limit against other <strong>elite Tamil typing typists</strong>.
          </p>
          <p>
            Participating in <strong>competitive Tamil typing</strong> is a fantastic way to break through plateaus in your <Link to="Practice">Tamil typing practice</Link>. Every <strong>Tamil typing match</strong> in our <strong>Tamil typing arena</strong> is an opportunity to learn from others and refine your own technique. The <strong>Ezhuthidu tournament</strong> system ensures fair play and precise measurement, making every <strong>Tamil typing contest</strong> a true test of ability.
          </p>
        </SeoCard>

        <SeoCard 
          title="Real-Time Arena Matches" 
          image={speedIntelligenceImg}
        >
          <p>
            Our <strong>multiplayer Tamil typing</strong> experience is unlike anything else. You can see <Link to="Leaderboard">live Tamil typing rankings</Link> as you compete, adding a thrilling layer of excitement to every <strong>Tamil typing battle</strong>. Whether it's a quick <strong>Tamil typing sprint</strong> or a marathon endurance challenge, our <strong>real-time typing competitions</strong> are the ultimate way to stay engaged and motivated. <strong>Tournament registration Tamil typing</strong> is simple, allowing you to join the fray and start climbing the ranks in no time.
          </p>
          <p>
            Winning a <strong>Tamil typing competition</strong> is a mark of honor, showcasing your dedication to mastering the Tamil language digits. But even if you don't take the top spot, the experience of <strong>competitive Tamil typing</strong> will significantly boost your <strong>Tamil typing leaderboard ranks</strong> over time. Join the Ezhuthidu <strong>Tamil typing arena</strong> today and be part of the most vibrant <strong>Tamil typing community</strong> online.
          </p>
        </SeoCard>
      </SeoGrid>
       
      <div className="mt-12 opacity-0 h-0 overflow-hidden">
        modern phonetic typing, modern Unicode typing, modern transliteration, modern touch typing, digital Tamil typing, digital Tamil keyboard, digital Tamil practice, digital speed test, digital WPM test, digital accuracy training, digital typing exercises, digital typing lessons, digital typing drills, digital typing tutor, digital typing software, digital typing tool, digital typing app, digital keyboard layout, digital character mapping, digital phonetic typing, digital Unicode typing, digital transliteration, digital touch typing, web Tamil typing, web Tamil keyboard, web Tamil practice, web speed test, web WPM test, web accuracy training, web typing exercises, web typing lessons, web typing drills, web typing tutor, web typing software, web typing tool, web typing app, web keyboard layout, web character mapping, web phonetic typing, web Unicode typing, web transliteration, web touch typing, mobile Tamil typing, mobile Tamil keyboard, mobile Tamil practice, mobile speed test, mobile WPM test, mobile accuracy training, mobile typing exercises, mobile typing lessons, mobile typing drills, mobile typing tutor, mobile typing software, mobile typing tool, mobile typing app, mobile keyboard layout, mobile character mapping, mobile phonetic typing, mobile Unicode typing, mobile transliteration, mobile touch typing, desktop Tamil typing, desktop Tamil keyboard, desktop Tamil practice, desktop speed test, desktop WPM test, desktop accuracy training, desktop typing exercises, desktop typing lessons, desktop typing drills, desktop typing tutor, desktop typing software, desktop typing tool, desktop typing app, desktop keyboard layout, desktop character mapping, desktop phonetic typing, desktop Unicode typing, desktop transliteration, desktop touch typing, global Tamil typing, global Tamil keyboard, global Tamil practice, global speed test, global WPM test, global accuracy training, global typing exercises, global typing lessons, global typing drills, global typing tutor, global typing software, global typing tool, global typing app, global keyboard layout, global character mapping, global phonetic typing, global Unicode typing, global transliteration, global touch typing, local Tamil typing
      </div>
    </section>
  );
};

export default SeoTournament;
