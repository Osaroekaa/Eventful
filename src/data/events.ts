import type { Event } from '@/types';

export const events: Event[] = [
  // Sample event in Calabar with regular tickets available and VIP tickets sold out.
  {
    id: 'calabar-comedy-night',
    title: 'Calabar Comedy Night',
    category: 'Comedy',
    city: 'Calabar',
    venue: 'Transcorp Hotels, Calabar',
    startsAt: '2027-02-14T18:00:00+01:00',
    image: '/images/calabar-comedy-night.jpg',
    organiser: 'Laugh Factory NG',
    description:
      'An evening with the funniest acts from the South-South, hosted live in Calabar.',
    tickets: [
      { id: 'regular', name: 'Regular', price: 5000, remaining: 120 },
      { id: 'vip', name: 'VIP', price: 20000, remaining: 0 },
    ],
  },
  // Sample Lagos music event with regular, VIP, and VVIP ticket tiers.
  {
    id: 'lagos-afrobeats-live',
    title: 'Lagos Afrobeats Live',
    category: 'Music',
    city: 'Lagos',
    venue: 'Eko Hotel & Suites, Victoria Island, Lagos',
    startsAt: '2027-03-06T19:00:00+01:00',
    image: '/images/lagos-afrobeats-live.jpg',
    organiser: 'Eko Live Events',
    description:
      'A night of Afrobeats with headline artists, a live band and a full light show.',
    tickets: [
      { id: 'regular', name: 'Regular', price: 15000, remaining: 300 },
      { id: 'vip', name: 'VIP', price: 50000, remaining: 40 },
      { id: 'vvip', name: 'VVIP', price: 150000, remaining: 10 },
    ],
  },
  // Sample Abuja technology event with standard and student ticket options.
  {
    id: 'abuja-tech-summit',
    title: 'Abuja Tech Summit',
    category: 'Tech',
    city: 'Abuja',
    venue: 'Transcorp Hilton, Abuja',
    startsAt: '2027-03-20T09:00:00+01:00',
    image: '/images/abuja-tech-summit.jpg',
    organiser: 'NaijaTech Community',
    description:
      'A full day of talks on software, AI and startups from builders across Nigeria.',
    tickets: [
      { id: 'standard', name: 'Standard', price: 10000, remaining: 200 },
      { id: 'student', name: 'Student', price: 3000, remaining: 80 },
    ],
  },
  // Sample free-entry outdoor concert in Calabar.
  {
    id: 'calabar-waterfront-concert',
    title: 'Calabar Waterfront Open-Air Concert',
    category: 'Music',
    city: 'Calabar',
    venue: 'Marina Resort Waterfront, Calabar',
    startsAt: '2027-02-28T17:00:00+01:00',
    image: '/images/calabar-waterfront-concert.jpg',
    organiser: 'Cross River Tourism Bureau',
    description:
      'A free open-air concert by the river with local bands, dancers and food stalls.',
    tickets: [{ id: 'free', name: 'Free entry', price: 0, remaining: 500 }],
  },
  // Sample business networking and startup event in Lagos.
  {
    id: 'lagos-startup-pitch-night',
    title: 'Lagos Startup Pitch Night',
    category: 'Business',
    city: 'Lagos',
    venue: 'Landmark Centre, Victoria Island, Lagos',
    startsAt: '2027-02-27T17:30:00+01:00',
    image: '/images/lagos-startup-pitch-night.jpg',
    organiser: 'Lagos Founders Circle',
    description:
      'Ten early-stage startups pitch to investors, followed by networking.',
    tickets: [{ id: 'regular', name: 'Regular', price: 7500, remaining: 150 }],
  },
  // Sample Abuja comedy event whose ticket tiers are both sold out.
  {
    id: 'abuja-stand-up-special',
    title: 'Abuja Stand-Up Special',
    category: 'Comedy',
    city: 'Abuja',
    venue: 'Bolton White Hotel, Abuja',
    startsAt: '2027-04-03T19:00:00+01:00',
    image: '/images/abuja-stand-up-special.jpg',
    organiser: 'Capital Comedy Club',
    description:
      'A sold-out night of stand-up from the capital’s best comedians.',
    tickets: [
      { id: 'regular', name: 'Regular', price: 8000, remaining: 0 },
      { id: 'vip', name: 'VIP', price: 25000, remaining: 0 },
    ],
  },
  // Sample food festival in Calabar with one ticket type.
  {
    id: 'calabar-food-festival',
    title: 'Calabar Food Festival',
    category: 'Food',
    city: 'Calabar',
    venue: 'Calabar Cultural Centre, Calabar',
    startsAt: '2027-03-13T12:00:00+01:00',
    image: '/images/calabar-food-festival.jpg',
    organiser: 'Taste of the South-South',
    description:
      'Efik and Ibibio dishes, street food and live cooking from over forty vendors.',
    tickets: [{ id: 'regular', name: 'Regular', price: 3000, remaining: 400 }],
  },
  // Sample art exhibition in Lagos with regular, preview, and collector tickets.
  {
    id: 'lagos-art-expo',
    title: 'Lagos Art Expo',
    category: 'Art',
    city: 'Lagos',
    venue: 'Terra Kulture, Victoria Island, Lagos',
    startsAt: '2027-04-17T11:00:00+01:00',
    image: '/images/lagos-art-expo.jpg',
    organiser: 'Terra Arts Collective',
    description:
      'Contemporary African art from emerging and established artists, with live demonstrations.',
    tickets: [
      { id: 'regular', name: 'Regular', price: 4000, remaining: 250 },
      { id: 'vip', name: 'VIP preview', price: 12000, remaining: 30 },
      { id: 'collector', name: 'Collector', price: 45000, remaining: 8 },
    ],
  },
  // Sample founder networking breakfast in Abuja.
  {
    id: 'abuja-founders-breakfast',
    title: 'Abuja Founders Breakfast',
    category: 'Business',
    city: 'Abuja',
    venue: 'Sheraton Abuja Hotel, Abuja',
    startsAt: '2027-02-20T08:00:00+01:00',
    image: '/images/abuja-founders-breakfast.jpg',
    organiser: 'Capital Founders Network',
    description:
      'A morning of talks and breakfast for founders and operators building in Abuja.',
    tickets: [{ id: 'regular', name: 'Regular', price: 12000, remaining: 60 }],
  },
  // Sample developer conference in Lagos with an optional workshop pass.
  {
    id: 'lagos-devfest',
    title: 'Lagos DevFest',
    category: 'Tech',
    city: 'Lagos',
    venue: 'Landmark Event Centre, Lagos',
    startsAt: '2027-05-08T09:00:00+01:00',
    image: '/images/lagos-devfest.jpg',
    organiser: 'GDG Lagos',
    description:
      'Talks, workshops and demos for developers, covering web, mobile and cloud.',
    tickets: [
      { id: 'regular', name: 'Regular', price: 5000, remaining: 500 },
      { id: 'workshop', name: 'Workshop pass', price: 15000, remaining: 60 },
    ],
  },
  // Sample gospel music event in Calabar.
  {
    id: 'calabar-gospel-night',
    title: 'Calabar Gospel Night',
    category: 'Music',
    city: 'Calabar',
    venue: 'U. J. Esuene Stadium, Calabar',
    startsAt: '2027-05-22T17:00:00+01:00',
    image: '/images/calabar-gospel-night.jpg',
    organiser: 'Praise Nation Ministries',
    description:
      'A night of worship and gospel music featuring choirs and guest ministers.',
    tickets: [
      { id: 'regular', name: 'Regular', price: 2000, remaining: 600 },
      { id: 'vip', name: 'VIP', price: 10000, remaining: 50 },
    ],
  },
  // Sample comedy event in Lagos with regular, VIP, and group-table tickets.
  {
    id: 'lagos-comedy-clash',
    title: 'Lagos Comedy Clash',
    category: 'Comedy',
    city: 'Lagos',
    venue: 'Muson Centre, Onikan, Lagos',
    startsAt: '2027-06-05T18:00:00+01:00',
    image: '/images/lagos-comedy-clash.jpg',
    organiser: 'Lagos Laughs',
    description:
      'Two teams of comedians go head to head, and the audience picks the winner.',
    tickets: [
      { id: 'regular', name: 'Regular', price: 10000, remaining: 200 },
      { id: 'vip', name: 'VIP', price: 35000, remaining: 20 },
      { id: 'table', name: 'Table for 4', price: 120000, remaining: 5 },
    ],
  },
  // Past event kept in the data to demonstrate that finished events are filtered out.
  {
    id: 'calabar-christmas-warmup-2026',
    title: 'Calabar Christmas Warm-Up',
    category: 'Music',
    city: 'Calabar',
    venue: 'Calabar Cultural Centre, Calabar',
    startsAt: '2026-11-28T18:00:00+01:00',
    image: '/images/calabar-christmas-warmup-2026.jpg',
    organiser: 'Carnival Calabar Crew',
    description: 'A past event, used to check that finished events stay hidden.',
    tickets: [{ id: 'regular', name: 'Regular', price: 3000, remaining: 50 }],
  },
];