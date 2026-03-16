"use client";

import React, { useState } from "react";
import WelcomeScreen from "./components/invitation/welcome-screen";
import { HeroSection } from "./components/invitation/hero-section";
import { CountdownSection } from "./components/invitation/countdown-section";
import { LogisticsSection } from "./components/invitation/logistics-section";
import { DressCodeSection } from "./components/invitation/dress-code-section";
import { GallerySection } from "./components/invitation/gallery-section";
import { GiftsSection } from "./components/invitation/gifts-section";
import { ConfirmationSection } from "./components/invitation/confirmation-section";
import { InvitationFooter } from "./components/invitation/invitation-footer";
import { MusicPlayer } from "./components/invitation/music-player";

export default function Page() {
  // Estado para controlar el inicio de la música
  const [startMusic, setStartMusic] = useState(false);

  return (
    <main className="min-h-svh bg-background">
      {/* Al tocar "Ingresar", WelcomeScreen ejecuta setStartMusic(true) */}
      <WelcomeScreen onEnter={() => setStartMusic(true)} />
      
      {/* El MusicPlayer recibe la señal y arranca el audio automáticamente */}
      <MusicPlayer autoStart={startMusic} />
     
      <HeroSection />

      <div className="bg-background">
        <CountdownSection />

        <div className="mx-auto h-px w-16 bg-gold/30" />
        <LogisticsSection />

        <div className="mx-auto h-px w-16 bg-gold/30" />
        <DressCodeSection />

        <div className="mx-auto h-px w-16 bg-gold/30" />
        <GallerySection />

        <div className="mx-auto h-px w-16 bg-gold/30" />
        <GiftsSection />

        <div className="mx-auto h-px w-16 bg-gold/30" />
        <ConfirmationSection />

        <InvitationFooter />
      </div>
    </main>
  );
}