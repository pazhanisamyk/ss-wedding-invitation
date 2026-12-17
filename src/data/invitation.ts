
export interface WeddingEvent {
  id: string;
  type: string;
  day: string;
  month: string;
  year: string;
  weekday: string;
  time: string;
  venueLine1: string;
  venueLine2?: string;
  address: string;
  mapUrl: string;
  startIso: string;
  endIso: string;
}

export interface GalleryMoment {
  id: string;
  placeholderComment: string;
  image: string;
  aspectClass: string;
}

export const INVITATION_CONFIG = {
  monogram: "SS",
  envelopePrompt: "OPEN",
  heroSubtitle: "WEDDING INVITATION",
  heroSubtitle2: "A BEAUTIFUL BEGINNING AWAITS",

  coupleTitleLine1: "Sarmila",
  coupleTitleConnector: "&",
  coupleTitleLine2: "Sabarinathan",

  quote:
    '"When two hearts find each other, even destiny finds a way."',

  groom: {
    name: "Sabarinathan",
    parents: "S/o Mr. Ganesan & Mrs. Pushpa",
  },

  bride: {
    name: "Sarmila",
    parents: "D/o Mr. Karthikeyan & Mrs. Lakshmi",
  },

  saveTheDate: {
    eyebrow: "A DATE WRITTEN IN OUR HEARTS FOREVER",
    headingLine1: "Remember the",
    headingLine2: "Date",
    scratchPrompt: "SCRATCH TO REVEAL",
    weekday: "THURSDAY",
    day: "11",
    month: "FEBRUARY",
    year: "2027",
  },

  countdown: {
    headingLine1: "The Countdown",
    headingLine2: "Begins",
    targetIso: "2027-02-11T07:30:00+05:30",
  },

  eventsSection: {
    eyebrow: "TWO BEAUTIFUL CELEBRATIONS",
    headingLine1: "Wedding",
    headingLine2: "Events",

    events: [
      {
        id: "reception",
        type: "RECEPTION",
        day: "10",
        month: "FEBRUARY",
        year: "2027",
        weekday: "WEDNESDAY",
        time: "6:30 PM onwards",
        venueLine1: "Prince Hall",
        address: "Pondicherry",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Prince+Hall+Pondicherry",
        startIso: "2027-02-10T18:30:00+05:30",
        endIso: "2027-02-10T23:00:00+05:30",
      },
      {
        id: "marriage",
        type: "WEDDING",
        day: "11",
        month: "FEBRUARY",
        year: "2027",
        weekday: "THURSDAY",
        time: "7:30 AM to 9:00 AM",
        venueLine1: "Prince Hall",
        address: "Pondicherry",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Prince+Hall+Pondicherry",
        startIso: "2027-02-11T07:30:00+05:30",
        endIso: "2027-02-11T09:00:00+05:30",
      },
    ] satisfies WeddingEvent[],
  },

  momentsSection: {
    heading: "Our Moments",

    moments: [
      {
        id: "moment-1",
        placeholderComment: "Couple first photograph",
        image: "/images/moments/moment-1.jpeg",
        aspectClass: "aspect-[3/4]",
      },
      {
        id: "moment-2",
        placeholderComment: "Beautiful memories together",
        image: "/images/moments/moment-2.jpeg",
        aspectClass: "aspect-[3/4]",
      },
      {
        id: "moment-3",
        placeholderComment: "Wedding celebration",
        image: "/images/moments/moment-3.jpeg",
        aspectClass: "aspect-[3/4]",
      },
    ] satisfies GalleryMoment[],
  },

  footer: {
    heading: "See you there",
    subtitleLine1: "Two hearts unite, two families become one",
    subtitleLine2: "and a beautiful forever begins!!",
    credit: "Made with love by ",
  },

  audio: {
    // AUDIO PLACEHOLDER:
    // Add wedding music at /public/audio/wedding-theme.mp3
    src: "",
    label: "Toggle wedding background music",
  },
};
