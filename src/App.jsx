import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TopBar from './components/TopBar';
import FloatingDecor from './components/FloatingDecor';
import LockScreen from './components/LockScreen';
import EnvelopeScreen from './components/EnvelopeScreen';
import MagicalRoomScreen from './components/MagicalRoomScreen';
import QuizScreen from './components/QuizScreen';
import CakeScreen from './components/CakeScreen';
import WishScreen from './components/WishScreen';
import ScrapbookScreen from './components/ScrapbookScreen';
import VideoSurpriseScreen from './components/VideoSurpriseScreen';
import LetterScreen from './components/LetterScreen';
import FinaleScreen from './components/FinaleScreen';
import { soundEngine } from './utils/soundEngine';

const TOTAL_STEPS = 10;

export default function App() {
  // Vault is fetched strictly from server (/api/unlock) ONLY on/after 2 January with the right password!
  const [vaultData, setVaultData] = useState(null);
  const [screen, setScreen] = useState('envelope');
  const [lightsOn, setLightsOn] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const isDarkRoom = Boolean(vaultData) && screen === 'room' && !lightsOn;

  const getStepIndex = () => {
    switch (screen) {
      case 'envelope':
        return 0;
      case 'room':
        return lightsOn ? 2 : 1;
      case 'quiz':
        return 3;
      case 'cake':
        return 4;
      case 'wish':
        return 5;
      case 'scrapbook':
        return 6;
      case 'video':
        return 7;
      case 'letter':
        return 8;
      case 'finale':
        return 9;
      default:
        return 0;
    }
  };

  const handleTurnOnLights = () => {
    setLightsOn(true);
    setMusicStarted(true);
    setIsMuted(soundEngine.isMuted);
  };

  const handleToggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleReplay = () => {
    setLightsOn(false);
    setScreen('envelope');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!vaultData) {
    return (
      <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#FFF6F9] via-[#FDF2F8] to-[#F5EEFF]">
        <FloatingDecor />
        <LockScreen
          onUnlock={(serverVault) => {
            setVaultData(serverVault);
            setScreen('envelope');
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#FFF8F6] via-[#FFF4F8] to-[#F8F2FF]">
      <TopBar
        currentStep={getStepIndex()}
        totalSteps={TOTAL_STEPS}
        musicStarted={musicStarted}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        dark={isDarkRoom}
      />

      <FloatingDecor dark={isDarkRoom} />

      <AnimatePresence mode="wait">
        <motion.main
          key={screen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="relative w-full"
        >
          {screen === 'envelope' && (
            <EnvelopeScreen
              recipientName={vaultData.recipientName}
              senderName={vaultData.senderName}
              onNext={() => setScreen('room')}
            />
          )}

          {screen === 'room' && (
            <MagicalRoomScreen
              recipientName={vaultData.recipientName}
              birthdayBadge={vaultData.birthdayBadge}
              lightsOn={lightsOn}
              onTurnOnLights={handleTurnOnLights}
              onNext={() => setScreen('quiz')}
            />
          )}

          {screen === 'quiz' && (
            <QuizScreen
              questions={vaultData.quizQuestions}
              recipientName={vaultData.recipientName}
              senderName={vaultData.senderName}
              onNext={() => setScreen('cake')}
            />
          )}

          {screen === 'cake' && (
            <CakeScreen onNext={() => setScreen('wish')} />
          )}

          {screen === 'wish' && (
            <WishScreen onNext={() => setScreen('scrapbook')} />
          )}

          {screen === 'scrapbook' && (
            <ScrapbookScreen
              featuredMemory={vaultData.featuredMemory}
              memories={vaultData.scrapbookMemories}
              onNext={() => setScreen('video')}
            />
          )}

          {screen === 'video' && (
            <VideoSurpriseScreen
              videoUrl={vaultData.videoUrl}
              onNext={() => setScreen('letter')}
            />
          )}

          {screen === 'letter' && (
            <LetterScreen
              paragraphs={vaultData.letterParagraphs}
              highlight={vaultData.letterHighlight}
              closing={vaultData.letterClosing}
              signOff={vaultData.letterSignOff}
              onNext={() => setScreen('finale')}
            />
          )}

          {screen === 'finale' && (
            <FinaleScreen onReplay={handleReplay} />
          )}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
