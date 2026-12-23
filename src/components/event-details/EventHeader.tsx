import Image from 'next/image';
import { formatEventDate, formatVenue } from '@/lib/format';
import type { Event } from '@/types';

// Display the event image, category, schedule, venue, organiser, and description.
export function EventHeader({ event }: { event: Event }) {
  return (
    <header>
      {/* Use the event's local image and provide descriptive alternative text. */}
      <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-100">
        <Image
          src={event.image}
          alt={`${event.title} at ${event.venue}`}
          fill
          preload
          sizes="(min-width: 672px) 672px, 100vw"
          className="object-contain"
        />
      </div>
      <p className="mt-4 text-xs font-bold text-orange-700">{event.category}</p>
      <h1 className="text-2xl font-bold text-[#14213D]">{event.title}</h1>
      <p className="mt-1 text-slate-600">{formatEventDate(event.startsAt)}</p>
      <p className="text-slate-600">{formatVenue(event.venue, event.city)}</p>
      <p className="text-slate-600">Organised by {event.organiser}</p>
      <p className="mt-4 leading-relaxed text-slate-800">{event.description}</p>
    </header>
  );
}