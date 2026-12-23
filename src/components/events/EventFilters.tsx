import { CATEGORIES, CITIES } from '@/lib/constants';
import type { EventFilters as Filters } from '@/lib/filterEvents';

type Props = {
  filters: Filters;
  onChange: (next: Filters) => void;
  onClear: () => void;
};

const field =
  'h-12 w-full rounded-lg border border-slate-400 bg-white text-base text-[#14213D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-orange-700';
const inputField = `${field} px-3`;
const dropdownField = `${field} p-2`;

// Collect the search term, category, city, and sorting choice for the event list.
export function EventFilters({ filters, onChange, onClear }: Props) {
  return (
    <form role="search" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={(e) => e.preventDefault()}>
      {/* Search event titles as the visitor types. */}
      <div className="sm:col-span-2 lg:col-span-4">
        <label htmlFor="q" className="mb-1 block text-sm font-medium">Search events</label>
        <input
          id="q"
          type="search"
          value={filters.q ?? ''}
          onChange={(e) => onChange({ ...filters, q: e.target.value })}
          placeholder="Search by title"
          className={inputField}
        />
      </div>
      {/* Restrict results by known categories and cities, or leave either filter open. */}
      <div>
        <label htmlFor="category" className="mb-1 block text-sm font-medium">Category</label>
        <select id="category" value={filters.category ?? ''} onChange={(e) => onChange({ ...filters, category: e.target.value })} className={`${dropdownField} event-filter-select`}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="city" className="mb-1 block text-sm font-medium">City</label>
        <select id="city" value={filters.city ?? ''} onChange={(e) => onChange({ ...filters, city: e.target.value })} className={`${dropdownField} event-filter-select`}>
          <option value="">All cities</option>
          {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="sort" className="mb-1 block text-sm font-medium">Sort by</label>
        <select id="sort" value={filters.sort ?? 'date'} onChange={(e) => onChange({ ...filters, sort: e.target.value === 'price' ? 'price' : 'date' })} className={`${dropdownField} event-filter-select`}>
          <option value="date">Soonest first</option>
          <option value="price">Lowest price</option>
        </select>
      </div>
      {/* Reset every search option to its initial value. */}
      <div className="flex items-end">
        <button type="button" onClick={onClear} className="h-12 w-full rounded-lg border border-slate-400 font-medium text-[#14213D] hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-orange-700">
          Clear filters
        </button>
      </div>
    </form>
  );
}