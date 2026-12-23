import Image from 'next/image';
import Link from 'next/link';
import { formatEventDate, formatFromPrice, formatVenue } from '@/lib/format';
import { getLowestPrice, isSoldOut } from '@/lib/filterEvents';
import type { Event } from '@/types';

// Show one event in the browse grid, including its time, location, price, and availability.
export function EventCard({ event, preloadImage = false }: { event: Event; preloadImage?: boolean }) {
  const soldOut = isSoldOut(event);

  return (
    <article className="group relative flex flex-col rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md focus-within:ring-2 focus-within:ring-orange-700">
      {/* Display the artwork and quick labels that help identify the event. */}
      <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-slate-100">
        <Image
          src={event.image}
          alt={`${event.title} at ${event.venue}`}
          fill
          preload={preloadImage}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#14213D]">
          {event.category}
        </span>
        {soldOut && (
          <span className="absolute right-3 top-3 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
            Sold out
          </span>
        )}
      </div>

      {/* Make the event title a link and show its schedule, venue, and starting price. */}
      <div className="flex flex-1 flex-col gap-1 px-1 pb-1 pt-3">
        <h2 className="text-lg font-bold leading-snug text-[#14213D]">
          <Link href={`/events/${event.id}`} className="outline-none after:absolute after:inset-0 after:rounded-2xl">
            {event.title}
          </Link>
        </h2>
        <p className="text-sm text-slate-600">{formatEventDate(event.startsAt)}</p>
        <p className="text-sm text-slate-600">{formatVenue(event.venue, event.city)}</p>
        <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
          <p className="font-bold text-[#14213D]">
            {soldOut ? 'Sold out' : formatFromPrice(getLowestPrice(event))}
          </p>
          <span aria-hidden="true" className="rounded-full bg-orange-700 px-4 py-1.5 text-sm font-bold text-white">
            View
          </span>
        </div>
      </div>
    </article>
  );
}
