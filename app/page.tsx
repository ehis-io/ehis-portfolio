'use client';
import { useLoopingTypingEffect } from './hooks/useTypingEffect';
import { TYPING_TEXT } from './config/constants';
import HeroSection from './components/home/HeroSection';

export default function Home() {
  const typingText = useLoopingTypingEffect(TYPING_TEXT, 60, 2400);

  return (
    <div className="page">
      <HeroSection typingText={typingText} />
    </div>
  );
}
