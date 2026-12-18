import Image from 'next/image';
import Link from 'next/link';
import { formatEventDate, formatFromPrice } from '@/lib/format';
import { getLowestPrice, isSoldOut } from '@/lib/filterEvents';
import type { Event } from '@/types';

export function EventCard({ event }: { event: Event }) {
  const soldOut = isSoldOut(event);

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:ring-2 focus-within:ring-orange-700">
      <div className="relative h-36 bg-slate-200">
        <Image
          src={event.image}
          alt={`${event.title} at ${event.venue}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        {soldOut && (
          <span className="absolute left-3 top-3 rounded-md bg-slate-900 px-2 py-1 text-xs font-bold text-white">
            Sold out
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1 p-4">
        <span className="text-xs font-bold text-orange-700">{event.category}</span>
        <h2 className="text-lg font-bold text-[#14213D]">
          <Link href={`/events/${event.id}`} className="outline-none after:absolute after:inset-0">
            {event.title}
          </Link>
        </h2>
        <p className="text-sm text-slate-600">{formatEventDate(event.startsAt)}</p>
        <p className="text-sm text-slate-600">
          {event.venue}, {event.city}
        </p>
        <p className="mt-1 font-bold text-[#14213D]">
          {soldOut ? 'Sold out' : formatFromPrice(getLowestPrice(event))}
        </p>
      </div>
    </article>
  );
}