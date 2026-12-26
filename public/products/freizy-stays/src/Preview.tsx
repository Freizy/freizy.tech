import { useState, type FormEvent } from 'react';
import {
  ArrowRight, CalendarDays, Check, CircleCheck,
  Compass, Droplet, Heart, LockKeyhole, MapPin, SearchX, Sparkles,
  Tag, UserRound, Wifi, X, Zap, type LucideIcon,
} from 'lucide-react';
import { SaveButton, Verified, Wordmark } from './Brand';
import { useDemo, type Filter } from './demo';
import { Details } from './Details';
import { PreviewMap } from './PreviewMap';
import {
  campusDistance, campuses, money, plural, stays, whatsapp,
  type Campus, type Mode, type Section, type Stay,
} from './stays';

function HouseIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="m.3 11 11-10a1.1 1.1 0 0 1 1.4 0L16 4V2h3v4.7l4.7 4.3-1.4 1.6L12 3.1 1.7 12.6Z" />
    <path d="M3.8 12.2 12 4.9l8.2 7.3v10.2h-5.7v-7h-5v7H3.8Z" />
  </svg>;
}

function RoomIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4h-2V7q0-1-1-1h-4q-1 0-1 1v2h-2V7q0-1-1-1H6Q5 6 5 7v2H3ZM1 13a2.6 2.6 0 0 1 2.6-2.6h16.8A2.6 2.6 0 0 1 23 13v8h-2v-3H3v3H1Z" />
  </svg>;
}

function CashIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path fillRule="evenodd" d="M.5 3h23v14H.5ZM2 7q3 0 3-2.5h14Q19 7 22 7v6q-3 0-3 2.5H5Q5 13 2 13Zm1.5 1v4q2 0 2.5 2h12q.5-2 2.5-2V8Q18 8 18 6H6Q6 8 3.5 8Zm12.2 2a3.7 3.7 0 1 1-7.4 0 3.7 3.7 0 1 1 7.4 0ZM3 18.5h18V20H3ZM6 21h12v1H6Z" />
  </svg>;
}

type AppIcon = LucideIcon | typeof HouseIcon;

const actions: Record<Mode, [Filter, string, string, AppIcon][]> = {
  short: [
    ['entire', 'Entire', 'Place', HouseIcon],
    ['private', 'Private', 'Room', RoomIcon],
    ['near', 'Near', 'Campus', MapPin],
    ['budget', 'Under', money(400), CashIcon],
  ],
  hostel: [
    ['verified', 'Verified', 'Only', CircleCheck],
    ['direct', 'No Agent', 'Fee', Tag],
    ['near', 'Close to', 'Campus', MapPin],
    ['budget', 'Under', money(3000), CashIcon],
  ],
};

const tabs: [Section, string, AppIcon][] = [
  ['home', 'Home', HouseIcon],
  ['map', 'Explore', Compass],
  ['bookings', 'Bookings', CalendarDays],
  ['profile', 'Profile', UserRound],
];

function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <b>9:41</b>
      <span className="dynamic-island" />
      <div className="signal flex items-center">
        <svg viewBox="0 0 20 14" fill="currentColor">
          <rect y="9" width="3.5" height="5" rx="1" />
          <rect x="5.3" y="6" width="3.5" height="8" rx="1" />
          <rect x="10.6" y="3" width="3.5" height="11" rx="1" />
          <rect x="15.9" width="3.5" height="14" rx="1" />
        </svg>
        <Wifi strokeWidth={3.1} />
        <svg viewBox="0 0 29 14" fill="currentColor">
          <rect x=".6" y=".7" width="25" height="12.6" rx="4" stroke="currentColor" opacity=".5" fill="none" />
          <rect x="2.5" y="2.6" width="21.1" height="8.8" rx="2.2" />
          <path d="M27 4.2q3.3 2.8 0 5.6Z" opacity=".6" />
        </svg>
      </div>
    </div>
  );
}

export function Device() {
  return (
    <div className="device">
      <span className="hardware mute" /><span className="hardware vol-up" />
      <span className="hardware vol-down" /><span className="hardware power" />
      <div className="bezel"><AppScreen /></div>
    </div>
  );
}

export function AppScreen({ expanded = false }: { expanded?: boolean }) {
  const { tab, selected, navigate, mode } = useDemo();
  const pageId = selected?.name ?? (tab === 'profile' ? tab : `${tab}-${mode}`);
  return (
    <div className={`app-screen ${expanded ? 'large' : ''} ${tab === 'map' && !selected ? 'map-mode' : ''}`}
      role="region" aria-label="Stays interactive app demo">
      {!expanded && <StatusBar />}
      <div className="app-page" key={pageId}>
        {selected ? <Details stay={selected} /> : (
          <>
            {tab === 'home' && <HomeFeed />}
            {tab === 'map' && <PreviewMap><ModeSwitch /></PreviewMap>}
            {tab === 'bookings' && <Bookings />}
            {tab === 'profile' && <Profile />}
          </>
        )}
      </div>
      <nav className="tabbar" aria-label="App navigation">
        {tabs.map(([key, label, Icon]) => (
          <button type="button" key={key} onClick={() => navigate(key)} aria-label={label}
            aria-current={tab === key ? 'page' : undefined}>
            <Icon strokeWidth={1.75} />
            {tab === key && <span>{label}</span>}
          </button>
        ))}
      </nav>
      {!expanded && <span className="gesture" />}
    </div>
  );
}

function ModeSwitch() {
  const { mode, changeMode } = useDemo();
  return (
    <div className="segment mode-switch" role="group" aria-label="Accommodation type">
      <button type="button" onClick={() => changeMode('hostel')} aria-pressed={mode === 'hostel'}>Hostels</button>
      <button type="button" onClick={() => changeMode('short')} aria-pressed={mode === 'short'}>Short stays</button>
    </div>
  );
}

function HomeFeed() {
  const { mode, campus, results, query, setQuery, filters, toggleFilter, resetSearch } = useDemo();
  const short = mode === 'short';
  const filtered = query.trim() !== '' || filters.length > 0;
  return (
    <div className="app-inset feed">
      <Wordmark />
      <ModeSwitch />
      <div className="app-search">
        <Sparkles fill="currentColor" strokeWidth={1.3} />
        <input type="search" aria-label="Search stays" autoComplete="off" enterKeyHint="search" value={query}
          placeholder={`Find a ${short ? 'short stay' : 'hostel'} near ${campus}...`}
          onChange={event => setQuery(event.target.value)} />
        {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X /></button>}
      </div>
      <div className="quick-filters" role="group" aria-label="Filters">
        {actions[mode].map(([key, line1, line2, Icon]) => (
          <button type="button" key={key} aria-pressed={filters.includes(key)} onClick={() => toggleFilter(key)}>
            <Icon className={`filter-${key}`} strokeWidth={2.2} />
            <span>{line1}<br />{line2}</span>
          </button>
        ))}
      </div>
      <div className="nearby" aria-live="polite">
        {filtered ? (
          <>{plural(results.length, 'result')} near {campus} <span>&middot;</span> <button type="button" onClick={resetSearch}>Clear filters</button></>
        ) : (
          <>Showing {short ? 'short stays' : 'hostels'} near {campus} &middot; {campuses[campus]}, Ghana <br /><strong>Updated just now</strong></>
        )}
      </div>
      {!short && (
        <details className="unlock-info">
          <summary><LockKeyhole />{money(50)} one-time hostel booking fee <ArrowRight /></summary>
          <p>You can browse for free. Pay once in the app to unlock hostel bookings. This is separate from your semester price.</p>
        </details>
      )}
      {results.length ? <AppListings items={results} /> : (
        <div className="empty-view">
          <SearchX /><strong>No matching places</strong>
          <p>Try another name or remove a filter.</p>
          <button className="app-btn" onClick={resetSearch}>Show all {short ? 'short stays' : 'hostels'}</button>
        </div>
      )}
    </div>
  );
}

function AppListings({ items }: { items: Stay[] }) {
  const { showListing, campus } = useDemo();
  return (
    <div className="mini-list">
      {items.map(stay => {
        const distance = campusDistance(stay, campus);
        return (
          <div className="mini-listing" key={stay.name}>
            <button type="button" className="mini-open" onClick={() => showListing(stay)} aria-label={`View ${stay.name}`}>
              <span className="mini-picture">
                <img src={stay.photos[0]} alt="" />
                {stay.verified && <Verified />}
                {stay.mode === 'short' && stay.instant && <span className="instant">Instant book</span>}
              </span>
              <span className="mini-copy">
                <strong>{stay.name}</strong>
                {stay.mode === 'short' ? (
                  <>
                    <span>{stay.kind} &middot; {distance} km &middot; {stay.area}</span>
                    <b>{money(stay.price)}/night</b>
                    <span>Sleeps {stay.sleeps} &middot; {plural(stay.beds, 'bed')} &middot; {plural(stay.baths, 'bath')}</span>
                    <span className="mini-policy">{stay.instant ? 'Free cancellation up to 48h before' : 'Check dates for availability'}</span>
                  </>
                ) : (
                  <>
                    <span className="mini-location"><MapPin />{distance} km &middot; {stay.area}, {stay.city}</span>
                    <b>{money(stay.price)}/sem</b>
                    <span className="mini-policy">{stay.noAgent ? 'No Agent Fee' : 'Agent fee applies'}</span>
                    <span className="utility"><Zap /> Light: {stay.light}/5 <Droplet /> Water: {stay.water}/5</span>
                  </>
                )}
              </span>
            </button>
            {stay.mode === 'hostel' && <SaveButton name={stay.name} />}
          </div>
        );
      })}
    </div>
  );
}

function Bookings() {
  const { bookings, removeBooking, navigate, getApp } = useDemo();
  const [cancel, setCancel] = useState<string | null>(null);

  function askSupport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = new FormData(event.currentTarget).get('message');
    window.open(whatsapp(`Hi Stays! ${question}`), '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="app-inset account-page">
      <h3>My bookings</h3>
      {bookings.length === 0 ? (
        <div className="app-panel">
          <p>No bookings yet. Choose a place on Home to preview your booking.</p>
          <button onClick={() => navigate('home')} type="button" className="app-btn">Find a stay <ArrowRight /></button>
        </div>
      ) : (['short', 'hostel'] as const).map(mode => {
        const group = bookings.filter(item => item.stay.mode === mode);
        return group.length > 0 && (
          <div key={mode}>
            <h4>{mode === 'short' ? 'Short stays' : 'Hostels'}</h4>
            {group.map(({ stay, summary, total, plan }) => (
              <div className="app-panel booking-panel" key={stay.name}>
                <div className="flex justify-between items-start gap-2"><strong>{stay.name}</strong><small>Preview</small></div>
                <p>{summary}</p>
                <p><b>{money(total)}</b> &middot; {plan}</p>
                {cancel === stay.name ? (
                  <>
                    <p>Remove this booking preview?</p>
                    <div className="app-buttons">
                      <button className="app-btn" onClick={() => setCancel(null)}>Keep</button>
                      <button className="app-btn outline-btn" onClick={() => { removeBooking(stay.name); setCancel(null); }}>Remove</button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="preview-warning">No room reserved. Book in the Stays app.</p>
                    <div className="app-buttons">
                      <button className="app-btn" onClick={getApp}>Get the app</button>
                      <button className="app-btn outline-btn" onClick={() => setCancel(stay.name)}>Cancel</button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        );
      })}
      <h4>Payments &amp; receipts</h4>
      <p>No payments in this preview.</p>
      <form className="app-panel support-panel" onSubmit={askSupport}>
        <strong>Contact support</strong>
        <p>Message the Stays team on WhatsApp.</p>
        <textarea rows={2} name="message" placeholder="How can we help?" required maxLength={500} aria-label="Message to support" />
        <button className="app-btn" type="submit">Continue on WhatsApp</button>
      </form>
    </div>
  );
}

function Profile() {
  const { mode, changeMode, campus, saved, focusCampus, getApp } = useDemo();
  const [choice, setChoice] = useState<Campus>(campus);
  const favorites = stays.filter(place => saved.includes(place.name));
  return (
    <div className="app-inset account-page">
      <h3>Profile</h3>
      <div className="app-panel guest">
        <span><UserRound /></span>
        <div><strong>Guest profile</strong><p>Interactive preview</p></div>
      </div>
      <div className="app-panel">
        <strong>What you're browsing</strong>
        <p>Home and Explore open in this mode. Switch anytime.</p>
        <div className="app-buttons">
          <button aria-pressed={mode === 'hostel'} onClick={() => changeMode('hostel')}>Student hostels</button>
          <button aria-pressed={mode === 'short'} onClick={() => changeMode('short')}>Short stays</button>
        </div>
      </div>
      <h4>School focus</h4>
      <p>Browse places near your chosen campus.</p>
      <div className="campus-choices">
        {(Object.keys(campuses) as Campus[]).map(item => (
          <button type="button" key={item} aria-pressed={item === choice} onClick={() => setChoice(item)}>{item}</button>
        ))}
      </div>
      <button className="app-btn" onClick={() => focusCampus(choice)}><Check /> Save school</button>
      <h4 className="saved-title"><Heart /> Saved stays ({favorites.length})</h4>
      {favorites.length ? <AppListings items={favorites} /> : <p>Tap the heart on a place to save it here.</p>}
      <button className="app-btn" onClick={getApp}>Get the app <ArrowRight /></button>
    </div>
  );
}