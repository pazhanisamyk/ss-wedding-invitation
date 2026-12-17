"use client";

import React, { useState } from "react";
import { EnvelopeIntro } from "./EnvelopeIntro";
import { AudioToggle } from "./AudioToggle";
import { HeroSection } from "./HeroSection";
import { SaveTheDateAndCountdown } from "./SaveTheDateAndCountdown";
import { EventsSection } from "./EventsSection";
import { MomentsGallery } from "./MomentsGallery";
import { FooterSection } from "./FooterSection";

/**
 * Main Invitation experience orchestrating the envelope opening intro
 * and the full vertical invitation flow.
 */
export function InvitationPage() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#111111]">
      {!isOpened ? (
        <EnvelopeIntro onOpenComplete={() => setIsOpened(true)} />
      ) : null}

      {/* Main Invitation Sections (rendered cleanly once opened) */}
      {isOpened ? (
        <div className="flex w-full flex-col">
          <HeroSection />
          <SaveTheDateAndCountdown />
          <EventsSection />
          <MomentsGallery />
          <FooterSection />
          <AudioToggle autoStart />
        </div>
      ) : null}
    </main>
  );
}
