import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { campuses, campusDistance, stays, type Campus, type Mode, type Section, type Stay } from './stays';

export type Platform = 'ios' | 'android';
export type Dates = { start?: number; end?: number };
export type Booking = { stay: Stay; summary: string; total: number; plan: string };
export type Filter = 'entire' | 'private' | 'near' | 'budget' | 'verified' | 'direct';

function matchesFilter(stay: Stay, key: Filter, distance: number) {
  switch (key) {
    case 'verified': return stay.verified;
    case 'direct': return stay.mode === 'hostel' && stay.noAgent;
    case 'near': return distance <= 3;
    case 'budget': return stay.price < (stay.mode === 'short' ? 400 : 3000);
    case 'entire': return stay.mode === 'short' && stay.kind === 'Entire place';
    case 'private': return stay.mode === 'short' && stay.kind === 'Private room';
  }
}

function matchesQuery(stay: Stay, query: string, campus: Campus) {
  const typed = query.toLowerCase().replace(/,/g, '');
  const cap = typed.match(/(?:under|below|less than)\s*(?:gh\D*)?(\d+)/);
  if (cap && stay.price >= Number(cap[1])) return false;
  const words = typed.replace(cap?.[0] || '', '').split(/[\s-]+/).filter(word =>
    word && !['a', 'the', 'in', 'find', 'near', 'for', 'me', 'with', 'at', 'gh', 'ghana'].includes(word),
  );
  const tags = stay.mode === 'hostel'
    ? `student hostels room light water ${stay.noAgent ? 'no agent fee' : ''}`
    : `short stays ${stay.kind} ${stay.instant ? 'instant book' : ''} ${stay.beds} beds`;
  const text = `${stay.name} ${stay.city} ${stay.area} ${stay.price} ${campus} ${tags} ${stay.verified ? 'verified' : ''}`.toLowerCase();
  return words.every(word => text.includes(word));
}

function initialSaved(): string[] {
  try {
    const names = JSON.parse(localStorage.getItem('stays.saved') || '[]');
    return Array.isArray(names) ? names.filter(name => stays.some(stay => stay.name === name)) : [];
  } catch {
    return [];
  }
}

function useStaysState() {
  const [mode, setMode] = useState<Mode>('short');
  const [tab, setTab] = useState<Section>('home');
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filter[]>([]);
  const [campus, setCampus] = useState<Campus>('Legon');
  const [saved, setSaved] = useState(initialSaved);
  const [selected, setSelected] = useState<Stay | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [dates, setDates] = useState<Dates>({});
  const [guests, setGuests] = useState(1);
  const [monthly, setMonthly] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [download, setDownload] = useState<Platform | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('stays.saved', JSON.stringify(saved));
    } catch {
      // Browsers can disable storage for a locally opened HTML file.
    }
  }, [saved]);

  function toggleSave(name: string) {
    setSaved(prev => prev.includes(name) ? prev.filter(item => item !== name) : [...prev, name]);
  }

  function toggleFilter(filter: Filter) {
    setFilters(current => {
      if (current.includes(filter)) return current.filter(item => item !== filter);
      const rest = filter === 'entire' || filter === 'private'
        ? current.filter(item => item !== 'entire' && item !== 'private')
        : current;
      return [...rest, filter];
    });
  }

  function resetSearch() {
    setQuery('');
    setFilters([]);
  }

  function navigate(next: Section) {
    setTab(next);
    setSelected(null);
  }

  function changeMode(next: Mode) {
    setMode(next);
    resetSearch();
  }

  function focusCampus(next: Campus) {
    setCampus(next);
    resetSearch();
    navigate('home');
  }

  function showListing(stay: Stay) {
    setSelected(stay);
    setDates({});
    setGuests(1);
    setMonthly(false);
  }

  function previewBooking(booking: Booking) {
    setBookings(current => [booking, ...current.filter(item => item.stay.name !== booking.stay.name)]);
    navigate('bookings');
  }

  function removeBooking(name: string) {
    setBookings(current => current.filter(booking => booking.stay.name !== name));
  }

  const nearby = stays.filter(place => place.mode === mode && place.city === campuses[campus]);
  const results = nearby.filter(place => matchesQuery(place, query, campus) &&
    filters.every(filter => matchesFilter(place, filter, campusDistance(place, campus))));

  function getApp() {
    setDownload(/android/i.test(navigator.userAgent) ? 'android' : 'ios');
  }

  return {
    mode, changeMode, tab, navigate, selected, showListing, campus, focusCampus,
    query, setQuery, filters, toggleFilter, resetSearch, results, nearby,
    saved, toggleSave, dates, setDates, guests, setGuests, monthly, setMonthly,
    bookings, previewBooking, removeBooking, expanded, setExpanded, download, setDownload, getApp,
  };
}

const DemoContext = createContext<ReturnType<typeof useStaysState> | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const state = useStaysState();
  return <DemoContext.Provider value={state}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const demo = useContext(DemoContext);
  if (!demo) throw new Error('Missing Stays demo provider');
  return demo;
}