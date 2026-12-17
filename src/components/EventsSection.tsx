"use client";

import React from "react";
import { motion } from "framer-motion";
import { INVITATION_CONFIG, WeddingEvent } from "@/data/invitation";
import { ImagePlaceholder } from "./ImagePlaceholder";

function formatIcsDate(iso: string): string {
  const d = new Date(iso);
  return d
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}


function addToGoogleCalendar(event: WeddingEvent) {
  const title = `${INVITATION_CONFIG.coupleTitleLine1} & ${INVITATION_CONFIG.coupleTitleLine2} - ${event.type}`;

  const location = [
    event.venueLine1,
    event.venueLine2,
    event.address,
  ]
    .filter(Boolean)
    .join(", ");

  // Convert ISO dates to Google Calendar format.
  // Google Calendar accepts UTC timestamps in YYYYMMDDTHHmmssZ format.
  const formatGoogleDate = (date: string) => {
    return new Date(date)
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  };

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

  const googleCalendarUrl =
    `https://calendar.google.com/calendar/render?${params.toString()}`;

  window.open(
    googleCalendarUrl,
    "_blank",
    "noopener,noreferrer"
  );
}


/**
 * "Wedding Events" dark section with flip-calendar style event cards
 * matching the reference video (00:15–00:19 & 00:24–00:27).
 */
export function EventsSection() {
  return (
    <section
      aria-label="Wedding Events"
      className="relative w-full bg-[#111111] px-4 pt-12 pb-20 sm:px-6 sm:pt-16 sm:pb-24"
    >
      <ImagePlaceholder
        label="Couple hands & wedding ring background (monochrome)"
        src="/images/moments/moment-2.jpeg"
        variant="dark"
        showLabel
        priority
        objectFit="cover"
        className="!absolute inset-0 h-full w-full"
      />
      {/* Dark overlay – controls background visibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#24211E]/75"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[420px] flex-col items-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="font-ui text-center text-[10px] font-medium tracking-[0.22em] text-[#B8B2A8] uppercase sm:text-[11px]"
        >
          {INVITATION_CONFIG.eventsSection.eyebrow}
        </motion.p>

        {/* Heading: Wedding Events */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="font-display mt-3 text-center text-[40px] leading-[1.12] font-bold italic text-white sm:text-[46px]"
        >
          <span className="block">
            {INVITATION_CONFIG.eventsSection.headingLine1}
          </span>
          <span className="block">
            {INVITATION_CONFIG.eventsSection.headingLine2}
          </span>
        </motion.h2>

        {/* Stacked Calendar Event Cards */}
        <div className="mt-10 flex w-full flex-col gap-9">
          {INVITATION_CONFIG.eventsSection.events.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative w-full rounded-[26px] bg-[#F7F4ED] px-6 pt-9 pb-7 text-center text-[#1A1816] shadow-[0_18px_45px_rgba(0,0,0,0.45)] sm:px-7"
            >
              {/* Dual Top Flip-Calendar Ring Fasteners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-24 sm:gap-28"
              >
                <div className="flex flex-col items-center">
                  <div className="h-7 w-3 rounded-full border border-black/10 bg-gradient-to-b from-[#ECE9E2] to-[#C8C4BC] shadow-sm" />
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-7 w-3 rounded-full border border-black/10 bg-gradient-to-b from-[#ECE9E2] to-[#C8C4BC] shadow-sm" />
                </div>
              </div>

              {/* Event Type Label */}
              <p className="font-ui text-[10px] font-medium tracking-[0.24em] text-[#6C665E] uppercase sm:text-[11px]">
                {event.type}
              </p>

              {/* Calendar Date Row */}
              <div className="mt-4 flex items-center justify-center gap-3.5">
                <span className="font-display text-[46px] leading-none font-normal text-[#1A1816] sm:text-[50px]">
                  {event.day}
                </span>
                <div className="flex flex-col items-start text-left">
                  <span className="font-editorial text-[16px] leading-tight font-medium tracking-[0.16em] text-[#1A1816] uppercase sm:text-[17px]">
                    {event.month}
                  </span>
                  <span className="font-ui mt-1 text-[9.5px] font-medium tracking-[0.16em] text-[#6C665E] uppercase">
                    {event.year} • {event.weekday}
                  </span>
                </div>
              </div>

              {/* Time */}
              <p className="font-editorial mt-5 text-[14px] font-medium tracking-[0.04em] text-[#4A453F] sm:text-[15px]">
                {event.time}
              </p>

              {/* Venue Title */}
              <h3 className="font-display mt-2 text-[23px] leading-[1.22] font-semibold text-[#1A1816] sm:text-[25px]">
                <span className="block">{event.venueLine1}</span>
              </h3>

              {/* Address */}
              <p className="font-editorial mt-1.5 text-[13.5px] text-[#6C665E] sm:text-[14px]">
                {event.address}
              </p>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col gap-3">
                <motion.a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  className="font-ui flex h-11 w-full items-center justify-center rounded-[10px] bg-[#171614] text-[10.5px] font-semibold tracking-[0.18em] text-white uppercase shadow-sm transition-colors hover:bg-[#2A2724] focus:ring-2 focus:ring-[#171614] focus:ring-offset-2 focus:ring-offset-[#F7F4ED] focus:outline-none"
                >
                  OPEN MAP
                </motion.a>

                <motion.button
                  type="button"
                  onClick={() => addToGoogleCalendar(event)}
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  className="font-ui flex h-11 w-full cursor-pointer items-center justify-center rounded-[10px] bg-[#E7AE23] text-[10.5px] font-semibold tracking-[0.18em] text-[#1A1816] uppercase shadow-sm transition-colors hover:bg-[#D8A01A] focus:ring-2 focus:ring-[#E7AE23] focus:ring-offset-2 focus:ring-offset-[#F7F4ED] focus:outline-none"
                >
                  ADD TO CALENDAR
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
