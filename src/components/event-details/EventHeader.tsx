import Image from 'next/image';
import { formatEventDate } from '@/lib/format';
import type { Event } from '@/types';

export function EventHeader({ event }: { event: Event }) {
  return (
    <header>
      <div className="relative h-52 overflow-hidden rounded-xl bg-slate-200 sm:h-72">
        <Image
          src={event.image}
          alt={`${event.title} at ${event.venue}`}
          fill
          priority
          sizes="(min-width: 1024px) 672px, 100vw"
          className="object-cover"
        />
      </div>
      <p className="mt-4 text-xs font-bold text-orange-700">{event.category}</p>
      <h1 className="text-2xl font-bold">{event.title}</h1>
      <p className="mt-1 text-slate-600">{formatEventDate(event.startsAt)}</p>
      <p className="text-slate-600">{event.venue}, {event.city}</p>
      <p className="text-slate-600">Organised by {event.organiser}</p>
      <p className="mt-4 leading-relaxed text-slate-800">{event.description}</p>
    </header>
  );
}