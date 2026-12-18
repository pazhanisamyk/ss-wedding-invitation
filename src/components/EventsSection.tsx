
"use client";

import React from "react";
import { motion } from "framer-motion";
import { INVITATION_CONFIG, WeddingEvent } from "@/data/invitation";
import { ImagePlaceholder } from "./ImagePlaceholder";

function addToGoogleCalendar(event: WeddingEvent) {
  const title = `${INVITATION_CONFIG.coupleTitleLine1} & ${INVITATION_CONFIG.coupleTitleLine2} - ${event.type}`;

  const location = [
    event.venueLine1,
    event.venueLine2,
    event.address,
  ]
    .filter(Boolean)
    .join(", ");

  const formatGoogleDate = (date: string) =>
    new Date(date)
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");

  const startDate = formatGoogleDate(event.startIso);
  const endDate = formatGoogleDate(event.endIso);

  const description = [
    INVITATION_CONFIG.quote.replace(/"/g, ""),
    "",
    "We invite you to celebrate our wedding.",
    "",
    `Bride: ${INVITATION_CONFIG.bride.name}`,
    `Groom: ${INVITATION_CONFIG.groom.name}`,
    "",
    `Venue: ${location}`,
    "",
    `Google Maps: ${event.mapUrl}`,
  ].join("\n");

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${startDate}/${endDate}`,
    details: description,
    location,
    ctz: "Asia/Kolkata",
  });

  window.open(
    `https://calendar.google.com/calendar/render?${params.toString()}`,
    "_blank",
    "noopener,noreferrer"
  );
}

export function EventsSection() {
  return (
    <section
      aria-label="Wedding Events"
      className="relative w-full overflow-hidden bg-[#11100F] px-4 pt-16 pb-20 sm:px-6 sm:pt-20 sm:pb-24"
    >
      {/* Background Image */}
      <ImagePlaceholder
        label="Couple hands & wedding ring background (monochrome)"
        src="/images/moments/moment-7.jpeg"
        variant="dark"
        showLabel
        priority
        objectFit="cover"
        className="!absolute inset-0 h-full w-full"
      />

      {/* Atmospheric Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171513]/65 via-[#171513]/70 to-[#11100F]/85"
      />

      {/* Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-[#D6B77A]/[0.07] blur-[100px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[440px] flex-col items-center">

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="font-ui text-center text-[10px] font-medium tracking-[0.28em] text-[#D6B77A] uppercase sm:text-[11px]"
        >
          {INVITATION_CONFIG.eventsSection.eyebrow}
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="font-display mt-4 text-center text-[40px] leading-[1.12] font-bold italic text-white sm:text-[46px]"
        >
          <span className="block">
            {INVITATION_CONFIG.eventsSection.headingLine1}
          </span>
          <span className="block">
            {INVITATION_CONFIG.eventsSection.headingLine2}
          </span>
        </motion.h2>

        {/* Decorative Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D6B77A]/70" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#D6B77A]" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D6B77A]/70" />
        </motion.div>

        {/* Event Cards */}
        <div className="mt-11 flex w-full flex-col gap-7 sm:gap-8">

          {INVITATION_CONFIG.eventsSection.events.map(
            (event, index) => (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative w-full overflow-hidden rounded-[22px] border border-[#D6B77A]/20 bg-[#171614]/20 px-5 pt-9 pb-6 text-center shadow-[0_18px_50px_rgba(0,0,0,0.3)] backdrop-blur-[12px] transition-all duration-500 hover:border-[#D6B77A]/55 hover:bg-[#171614]/75 sm:px-7 sm:pt-10 sm:pb-7"
              >
                {/* Inner Gold Border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[5px] rounded-[17px] border border-white/[0.07]"
                />

                {/* Top Gold Calendar Rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-24 sm:gap-28"
                >
                  {[1, 2].map((ring) => (
                    <div
                      key={ring}
                      className="h-7 w-3 rounded-full border border-[#D6B77A]/60 bg-gradient-to-b from-[#E8D3A5] via-[#A88A50] to-[#4A3A25] shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
                    />
                  ))}
                </div>

                {/* Event Type */}
                <p className="font-ui relative text-[10px] font-semibold tracking-[0.28em] text-[#D6B77A] uppercase sm:text-[11px]">
                  {event.type}
                </p>

                {/* Decorative Small Line */}
                <div className="mx-auto mt-3 h-px w-8 bg-[#D6B77A]/45" />

                {/* Date */}
                <div className="relative mt-5 flex items-center justify-center gap-4">
                  <span className="font-display text-[58px] leading-[0.9] font-medium text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.3)] sm:text-[64px]">
                    {event.day}
                  </span>

                  <div className="flex flex-col items-start text-left">
                    <span className="font-editorial text-[17px] leading-tight font-medium tracking-[0.17em] text-[#E8C77E] uppercase sm:text-[18px]">
                      {event.month}
                    </span>

                    <span className="font-ui mt-1.5 text-[9px] font-medium tracking-[0.15em] text-[#D4CEC3] uppercase">
                      {event.year} · {event.weekday}
                    </span>
                  </div>
                </div>

                {/* Time */}
                <div className="relative mt-5 flex items-center justify-center gap-2">
                  <span className="h-px w-5 bg-[#D6B77A]/35" />

                  <p className="font-editorial text-[14px] font-medium tracking-[0.08em] text-[#E6E0D5] sm:text-[15px]">
                    {event.time}
                  </p>

                  <span className="h-px w-5 bg-[#D6B77A]/35" />
                </div>

                {/* Venue */}
                <h3 className="font-display relative mt-4 text-[24px] leading-[1.25] font-semibold text-white sm:text-[26px]">
                  {event.venueLine1}
                </h3>

                {/* Address */}
                <p className="font-editorial relative mt-2 text-[13px] leading-relaxed text-[#C5BFB4] sm:text-[14px]">
                  {event.address}
                </p>

                {/* Action Buttons */}
                <div className="relative mt-7 flex flex-col gap-3">

                  {/* Open Map */}
                  <motion.a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="font-ui flex h-11 w-full items-center justify-center rounded-[9px] border border-[#D6B77A]/65 bg-[#D6B77A]/[0.07] text-[10px] font-semibold tracking-[0.2em] text-[#E8C77E] uppercase transition-all duration-300 hover:bg-[#D6B77A]/15 focus:ring-2 focus:ring-[#D6B77A] focus:outline-none"
                  >
                    OPEN MAP
                  </motion.a>

                  {/* Add to Calendar */}
                  <motion.button
                    type="button"
                    onClick={() => addToGoogleCalendar(event)}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="font-ui flex h-11 w-full cursor-pointer items-center justify-center rounded-[9px] border border-[#E8C77E] bg-gradient-to-r from-[#D6B77A] via-[#E8C77E] to-[#C5A466] text-[10px] font-bold tracking-[0.2em] text-[#211B12] uppercase shadow-[0_5px_18px_rgba(214,183,122,0.15)] transition-all duration-300 hover:brightness-110 focus:ring-2 focus:ring-[#E8C77E] focus:outline-none"
                  >
                    ADD TO CALENDAR
                  </motion.button>

                </div>
              </motion.article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
