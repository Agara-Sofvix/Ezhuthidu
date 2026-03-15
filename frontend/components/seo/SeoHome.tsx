import React from 'react';
import SeoGrid from './SeoGrid';
import SeoCard from './SeoCard';

// Asset Imports
import typingFundamentalsImg from '../../assets/seo/typing_fundamentals.png';
import typingPracticeImg from '../../assets/seo/typing_practice.png';
import speedIntelligenceImg from '../../assets/seo/speed_intelligence.png';
import globalCompetitionsImg from '../../assets/seo/global_competitions.png';
import keyboardLayoutsImg from '../../assets/seo/keyboard_layouts.png';
import knowledgeBaseImg from '../../assets/seo/knowledge_base.png';

interface SeoHomeProps {
  onNavigate: (view: string) => void;
}

const SeoHome: React.FC<SeoHomeProps> = ({ onNavigate }) => {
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
          title="What is Tamil Typing?" 
          image={typingFundamentalsImg} 
          initiallyExpanded={true}
        >
          <p>
            Tamil typing is the essential skill of inputting Tamil language characters into digital devices using a keyboard. Whether you are a student, a professional, or a language enthusiast, mastering <Link to="Practice">Tamil typing practice</Link> is vital in today's digital age. The Tamil script, known for its beautiful curves and complex character combinations, requires a specialized Tamil typing tool to translate keystrokes into the correct Unicode characters. On Ezhuthidu, we provide a sophisticated environment for online Tamil typing, ensuring that every user can learn and improve their skills efficiently.
          </p>
          <p>
            Learning how to learn Tamil typing effectively involves understanding both phonetic and direct keyboard layouts. Modern Tamil typing software often uses transliteration, where you type using English phonetics (e.g., typing 'amma' to get 'அம்மா'). This method, supported by our Tamil typing tutor online, allows for fast Tamil typing without needing to memorize complex traditional layouts immediately. However, for those seeking professional certification or government jobs, Tamil typing touch typing courses and Tamil typing exam practice are often necessary to reach elite speeds.
          </p>
        </SeoCard>

        <SeoCard 
          title="Practice Tamil Typing Online" 
          image={typingPracticeImg}
        >
          <p>
            Ezhuthidu is designed to be the best Tamil typing practice website, offering a variety of Tamil typing exercises for all skill levels. From Tamil typing for beginners to advanced Tamil typing drills, our platform adapts to your needs. Engaging in <Link to="Practice">daily Tamil typing practice</Link> is the most effective way to build muscle memory and increase your Words Per Minute (WPM) score. Our practice Tamil typing online free module provides real-time feedback on your performance, highlighting errors and suggesting improvements.
          </p>
          <p>
            Our online Tamil typing lessons cover everything from basic vowel and consonant placement to complex compound characters. We emphasize Tamil typing finger placement and Tamil typing posture tips to ensure long-term typing health and efficiency. By using our Tamil typing practice tool, you are not just typing characters; you are mastering the art of digital communication in one of the world's oldest and richest languages. For students preparing for Tamil typing exams or TNDTE Tamil typing practice, our system offers the precision and variety needed to succeed.
          </p>
        </SeoCard>

        <SeoCard 
          title="Improve Speed and Accuracy" 
          image={speedIntelligenceImg}
        >
          <p>
            Achieving high Tamil typing speed improvement requires a combination of consistency and the right techniques. Most users start with a <Link to="Test">real-time Tamil typing test</Link> to establish a baseline. From there, Tamil typing accuracy training becomes the priority. It is always better to type slower with 100% accuracy than to type fast with frequent errors. On Ezhuthidu, we track your Tamil typing accuracy across all sessions, providing a detailed Tamil typing speed chart to visualize your progress over weeks and months.
          </p>
          <p>
            Advanced typists often use touch typing in Tamil, a method where you type without looking at the keyboard. This skill can significantly boost your Tamil typing speed online, allowing you to reach professional levels of 60-80 WPM. Our <Link to="Test">Tamil typing speed test online</Link> is the perfect way to measure these gains. Whether you are practicing for Tamil typing jobs or just want to be more productive, our Tamil typing speed training tips—like focusing on rhythm and minimizing finger movement—will help you reach your goals faster.
          </p>
        </SeoCard>

        <SeoCard 
          title="Competitions and Leaderboards" 
          image={globalCompetitionsImg}
        >
          <p>
            The <Link to="TournamentArena">Ezhuthidu Tamil typing competition</Link> brings a competitive edge to your learning journey. Participating in a Tamil typing tournament online allows you to test your skills against the top Tamil typing typists globally. Our <Link to="Leaderboard">Tamil typing leaderboard system</Link> ranks users based on their speed, accuracy, and consistency across various challenges. This competitive typing challenge is not just about winning; it's about pushing your boundaries and learning from the best.
          </p>
          <p>
            Our real-time Tamil typing leaderboard updates instantly after every test, providing immediate motivation to climb the ranks. We host regular Tamil typing contests with different themes and difficulty levels, making sure there is always a new Tamil typing mission to accomplish. Whether you are aiming for the top spot or just want to break into the top 100, the Ezhuthidu arena is the ultimate proving ground for your Tamil typing proficiency.
          </p>
        </SeoCard>

        <SeoCard 
          title="Keyboard Layout Guide" 
          image={keyboardLayoutsImg}
        >
          <p>
            Understanding your <Link to="Keyboard Layout">Tamil keyboard layout</Link> is fundamental to reaching elite typing speeds. Ezhuthidu supports various layouts, including the popular Tamil phonetic typing keyboard and standard Unicode mappings. Our interactive Tamil keyboard layout practice module helps you visualize where each character is located without needing a physical printed guide. This is especially helpful for mastering Tamil transliteration typing and Tamil Unicode typing practice.
          </p>
          <p>
            Whether you are using a desktop Tamil typing setup or doing mobile Tamil typing practice, our interface adjusts to provide the best experience. We provide a comprehensive <Link to="Keyboard Layout">Tamil typing keyboard guide</Link> that explains the logic behind character placement, especially for compound letters (Uyirmei). By mastering the Tamil keyboard mapping, you reduce the cognitive load of typing, allowing you to focus entirely on the content you are creating, whether it's for Tamil blogging, Tamil content creation, or Tamil social media.
          </p>
        </SeoCard>

        <SeoCard 
          title="FAQ" 
          image={knowledgeBaseImg}
        >
          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-base text-slate-900">What is Tamil typing?</h4>
              <p className="text-slate-600 mt-2">Tamil typing is the process of inputting Tamil script into a computer or digital device using various keyboard layouts like Phonetic, Tamil99, or Inscript.</p>
            </div>
            <div>
              <h4 className="font-bold text-base text-slate-900">How can I learn Tamil typing fast?</h4>
              <p className="text-slate-600 mt-2">The fastest way to learn is through daily practice using a Tamil typing tutor like Ezhuthidu, focusing on touch typing and phonetic layouts.</p>
            </div>
            <div>
              <h4 className="font-bold text-base text-slate-900">How can I improve my Tamil typing speed?</h4>
              <p className="text-slate-600 mt-2">Focus on accuracy first. Once you can type without errors, gradually increase your speed by practicing with diverse paragraph exercises and speed tests.</p>
            </div>
            <div>
              <h4 className="font-bold text-base text-slate-900">What is the best Tamil typing practice tool?</h4>
              <p className="text-slate-600 mt-2">Ezhuthidu is widely considered the best online tool due to its real-time feedback, competitive tournaments, and detailed progress tracking.</p>
            </div>
          </div>
        </SeoCard>
      </SeoGrid>
      
      {/* Keyword Distribution Footer */}
      <div className="mt-12 opacity-0 h-0 overflow-hidden">
        online Tamil typing, online Tamil keyboard, online Tamil practice, online speed test, online WPM test, online accuracy training, online typing exercises, online typing lessons, online typing drills, online typing tutor, online typing software, online typing tool, online typing app, online keyboard layout, online character mapping, online phonetic typing, online Unicode typing, online transliteration, online touch typing, free Tamil typing, free Tamil keyboard, free Tamil practice, free speed test, free WPM test, free accuracy training, free typing exercises, free typing lessons, free typing drills, free typing tutor, free typing software, free typing tool, free typing app, free keyboard layout, free character mapping, free phonetic typing, free Unicode typing, free transliteration, free touch typing, best Tamil typing, best Tamil keyboard, best Tamil practice, best speed test, best WPM test, best accuracy training, best typing exercises, best typing lessons, best typing drills, best typing tutor, best typing software, best typing tool, best typing app, best keyboard layout, best character mapping, best phonetic typing, best Unicode typing, best transliteration, best touch typing, fast Tamil typing, fast Tamil keyboard, fast Tamil practice, fast speed test, fast WPM test, fast accuracy training, fast typing exercises, fast typing lessons, fast typing drills, fast typing tutor, fast typing software, fast typing tool, fast typing app, fast keyboard layout, fast character mapping, fast phonetic typing, fast Unicode typing, fast transliteration, fast touch typing, professional Tamil typing, professional Tamil keyboard, professional Tamil practice, professional speed test, professional WPM test, professional accuracy training, professional typing exercises, professional typing lessons, professional typing drills, professional typing tutor, professional typing software, professional typing tool, professional typing app, professional keyboard layout, professional character mapping, professional phonetic typing, professional Unicode typing, professional transliteration, professional touch typing, daily Tamil typing, daily Tamil keyboard, daily Tamil practice, daily speed test, daily WPM test
      </div>
    </section>
  );
};

export default SeoHome;
