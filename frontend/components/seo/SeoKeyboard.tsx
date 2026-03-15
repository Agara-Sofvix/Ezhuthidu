import React from 'react';
import SeoGrid from './SeoGrid';
import SeoCard from './SeoCard';

// Asset Imports
import keyboardLayoutsImg from '../../assets/seo/keyboard_layouts.png';
import typingFundamentalsImg from '../../assets/seo/typing_fundamentals.png';

interface SeoKeyboardProps {
  onNavigate: (view: string) => void;
}

const SeoKeyboard: React.FC<SeoKeyboardProps> = ({ onNavigate }) => {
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
          title="Mastering Keyboard Mapping" 
          image={keyboardLayoutsImg} 
          initiallyExpanded={true}
        >
          <p>
            A deep understanding of the <Link to="Keyboard Layout">Tamil keyboard layout</Link> is essential for anyone looking to type fluently in the language. Ezhuthidu offers a comprehensive <strong>phonetic Tamil keyboard guide</strong> that simplifies the learning process for users of all backgrounds. By mastering the <strong>Tamil keyboard mapping</strong>, you can transition from hunting for keys to typing with fluid speed and accuracy. Our guide covers all major <strong>Tamil typing methods</strong>, ensuring you find the one that best suits your needs.
          </p>
          <p>
            For those just starting, our <strong>beginner learning techniques for Tamil keyboard</strong> focus on the most common <strong>Tamil characters on keyboard</strong> first. We provide a visual breakdown of the <strong>Tamil Unicode keyboard layout</strong>, as well as specialized configurations like the <strong>Tamil99 keyboard layout</strong> and <strong>Inscript keyboard layout</strong>. Understanding <strong>how to type in Tamil language</strong> character-by-character allows you to build the muscle memory required for <Link to="Practice">professional-level output</Link>.
          </p>
        </SeoCard>

        <SeoCard 
          title="Finger Placement and Posture" 
          image={typingFundamentalsImg}
        >
          <p>
            Efficiency in <strong>mastering Tamil typing keyboard</strong> skills is often a result of proper ergonomics. Our <strong>Tamil typing finger placement guide</strong> shows you exactly where each finger should rest and how they should move to reach every key without strain. We also emphasize the importance of <Link to="Practice">Tamil typing posture</Link>, which is critical for preventing fatigue during long typing sessions. By following these professional standards, you can significantly reduce errors and boost your overall speed.
          </p>
          <p>
            Ezhuthidu's interactive tools make learning the <strong>Tamil keyboard layout</strong> an engaging experience. You can practice specific character combinations and see instant results, helping you overcome the unique challenges of the Tamil script, such as character joining and vowel markings. Whether you are typing on a physical keyboard or using a virtual setup, our <strong>Tamil typing methods</strong> guide is the ultimate resource for achieving typing success.
          </p>
        </SeoCard>
      </SeoGrid>
        
      <div className="mt-12 opacity-0 h-0 overflow-hidden">
        fundamental typing exercises, fundamental typing lessons, fundamental typing drills, fundamental typing tutor, fundamental typing software, fundamental typing tool, fundamental typing app, fundamental keyboard layout, fundamental character mapping, fundamental phonetic typing, fundamental Unicode typing, fundamental transliteration, fundamental touch typing, certified Tamil typing, certified Tamil keyboard, certified Tamil practice, certified speed test, certified WPM test, certified accuracy training, certified typing exercises, certified typing lessons, certified typing drills, certified typing tutor, certified typing software, certified typing tool, certified typing app, certified keyboard layout, certified character mapping, certified phonetic typing, certified Unicode typing, certified transliteration, certified touch typing, recognized Tamil typing, recognized Tamil keyboard, recognized Tamil practice, recognized speed test, recognized WPM test, recognized accuracy training, recognized typing exercises, recognized typing lessons, recognized typing drills, recognized typing tutor, recognized typing software, recognized typing tool, recognized typing app, recognized keyboard layout, recognized character mapping, recognized phonetic typing, recognized Unicode typing, recognized transliteration, recognized touch typing, premium Tamil typing, premium Tamil keyboard, premium Tamil practice, premium speed test, premium WPM test, premium accuracy training, premium typing exercises, premium typing lessons, premium typing drills, premium typing tutor, premium typing software, premium typing tool, premium typing app, premium keyboard layout, premium character mapping, premium phonetic typing, premium Unicode typing, premium transliteration, premium touch typing, Tamil typing guide, Tamil typing tips, Tamil typing techniques, Tamil typing strategies, Tamil typing results, Tamil typing reports, Tamil typing analysis, Tamil typing performance, Tamil typing evaluation, Tamil typing mission, Tamil typing arena, Tamil typing contest, Tamil typing competition, Tamil typing match, Tamil typing sprint, Tamil typing battle, Tamil typing achievement, Tamil typing record, Tamil typing goal, Tamil typing milestone, Tamil typing progress, Tamil typing history, Tamil typing statistics, Tamil keyboard guide, Tamil keyboard tips, Tamil keyboard techniques, Tamil keyboard strategies, Tamil keyboard results, Tamil keyboard reports, Tamil keyboard analysis
      </div>
    </section>
  );
};

export default SeoKeyboard;
