import React from 'react';
import SeoGrid from './SeoGrid';
import SeoCard from './SeoCard';

// Asset Imports
import speedIntelligenceImg from '../../assets/seo/speed_intelligence.png';
import typingPracticeImg from '../../assets/seo/typing_practice.png';
import typingFundamentalsImg from '../../assets/seo/typing_fundamentals.png';

interface SeoTestProps {
  onNavigate: (view: string) => void;
}

const SeoTest: React.FC<SeoTestProps> = ({ onNavigate }) => {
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
          title="Measure Your Typing Speed" 
          image={speedIntelligenceImg} 
          initiallyExpanded={true}
        >
          <p>
            Taking a <Link to="Test">Tamil typing speed test</Link> is the most objective way to track your progress and identify areas for improvement. Our online Tamil typing WPM tool provides an accurate, real-time assessment of your typing capabilities. When you measure Tamil typing speed on Ezhuthidu, you get a comprehensive breakdown of your speed, accuracy, and error rate. This real-time Tamil typing evaluation is essential for anyone serious about mastering the language in a digital format.
          </p>
          <p>
            Our Tamil typing speed challenge uses professionally curated Tamil typing test paragraphs to simulate real-world typing conditions. Whether you are using our free Tamil typing test for personal growth or as a Tamil typing certification test preparation, the results are consistent and reliable. By periodically testing yourself, you can see how Tamil typing speed improvement tests correlate with your <Link to="Practice">daily practice routine</Link>.
          </p>
        </SeoCard>

        <SeoCard 
          title="Accuracy and Speed Improvement" 
          image={typingPracticeImg}
        >
          <p>
            A high Tamil typing accuracy test result is just as important as a high WPM score. In a professional Tamil typing test, errors drastically reduce your effective speed. On Ezhuthidu, we highlight every mistake during your <Link to="Test">Tamil typing test practice</Link>, allowing you to focus on the specific characters or combinations that slow you down. Our Tamil typing test simulator is designed to be as close to the actual exam environment as possible, making it the ideal Tamil typing test for jobs.
          </p>
          <p>
            To reach top Tamil typing speeds, you must minimize your look-down time and maximize your rhythm. Our Tamil typing speed test for beginners starts with simplified text, while our advanced Tamil typing speed test challenges even the most seasoned typists with complex technical and literary content. By consistently analyzing your Tamil typing test results, you can refine your technique and consistently break your personal records in the <Link to="TournamentArena">Ezhuthidu arena</Link>.
          </p>
        </SeoCard>

        <SeoCard 
          title="Speed Training Tips" 
          image={typingFundamentalsImg}
        >
          <p>
            Successful speed training involves more than just typing fast; it requires measure typing speed in Tamil correctly across various contexts. Here are some key tips: focus on maintaining a consistent pace, use all fingers appropriately as per the <Link to="Keyboard Layout">Tamil keyboard layout</Link>, and breathe steadily to reduce tension. Our Tamil typing speed test online platform is built to support these habits, providing a distraction-free environment where you can focus entirely on the flow of the Tamil language.
          </p>
        </SeoCard>
      </SeoGrid>
       
      <div className="mt-12 opacity-0 h-0 overflow-hidden">
        expert typing software, expert typing tool, expert typing app, expert keyboard layout, expert character mapping, expert phonetic typing, expert Unicode typing, expert transliteration, expert touch typing, official Tamil typing, official Tamil keyboard, official Tamil practice, official speed test, official WPM test, official accuracy training, official typing exercises, official typing lessons, official typing drills, official typing tutor, official typing software, official typing tool, official typing app, official keyboard layout, official character mapping, official phonetic typing, official Unicode typing, official transliteration, official touch typing, top Tamil typing, top Tamil keyboard, top Tamil practice, top speed test, top WPM test, top accuracy training, top typing exercises, top typing lessons, top typing drills, top typing tutor, top typing software, top typing tool, top typing app, top keyboard layout, top character mapping, top phonetic typing, top Unicode typing, top transliteration, top touch typing, elite Tamil typing, elite Tamil keyboard, elite Tamil practice, elite speed test, elite WPM test, elite accuracy training, elite typing exercises, elite typing lessons, elite typing drills, elite typing tutor, elite typing software, elite typing tool, elite typing app, elite keyboard layout, elite character mapping, elite phonetic typing, elite Unicode typing, elite transliteration, elite touch typing, standard Tamil typing, standard Tamil keyboard, standard Tamil practice, standard speed test, standard WPM test, standard accuracy training, standard typing exercises, standard typing lessons, standard typing drills, standard typing tutor, standard typing software, standard typing tool, standard typing app, standard keyboard layout, standard character mapping, standard phonetic typing, standard Unicode typing, standard transliteration, standard touch typing, modern Tamil typing, modern Tamil keyboard, modern Tamil practice, modern speed test, modern WPM test, modern accuracy training, modern typing exercises, modern typing lessons, modern typing drills, modern typing tutor, modern typing software, modern typing tool, modern typing app, modern keyboard layout, modern character mapping
      </div>
    </section>
  );
};

export default SeoTest;
