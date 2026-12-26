import { useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Droplet, MapPin, Minus,
  Navigation, Plus, ShieldCheck, Thermometer, Wifi, Zap,
} from 'lucide-react';
import { SaveButton, Verified } from './Brand';
import { useDemo } from './demo';
import { campusDistance, campuses, money, plural, unit, type Stay } from './stays';

const day = 86400000;
const formatDay = (timestamp: number) => new Date(timestamp).toLocaleDateString('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

function DatePicker() {
  const { dates, setDates } = useDemo();
  const now = new Date();
  // Use midnight UTC to count calendar nights independently of daylight saving changes.
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const thisMonth = Date.UTC(now.getFullYear(), now.getMonth());
  const [cursor, setCursor] = useState(() => {
    if (!dates.start) return thisMonth;
    const start = new Date(dates.start);
    return Date.UTC(start.getUTCFullYear(), start.getUTCMonth());
  });
  const date = new Date(cursor);
  const month = date.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', timeZone: 'UTC' });
  const shiftMonth = (delta: number) => Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + delta);
  const length = (shiftMonth(1) - cursor) / day;
  const offset = date.getUTCDay();

  function pick(timestamp: number) {
    if (!dates.start || dates.end || timestamp <= dates.start) setDates({ start: timestamp });
    else setDates({ start: dates.start, end: timestamp });
  }

  return (
    <div className="calendar app-panel">
      <div className="calendar-nav">
        <button type="button" aria-label="Previous month" disabled={cursor <= thisMonth} onClick={() => setCursor(shiftMonth(-1))}><ChevronLeft /></button>
        <strong aria-live="polite">{month}</strong>
        <button type="button" aria-label="Next month" onClick={() => setCursor(shiftMonth(1))}><ChevronRight /></button>
      </div>
      <div className="calendar-grid">
        {'SMTWTFS'.split('').map((letter, index) => <span key={index}>{letter}</span>)}
        {Array.from({ length }, (_, index) => {
          const current = cursor + index * day;
          const inside = dates.start && dates.end && current > dates.start && current < dates.end;
          return (
            <button type="button" key={current} disabled={current < today} aria-label={formatDay(current)}
              style={index === 0 ? { gridColumnStart: offset + 1 } : undefined}
              aria-pressed={current === dates.start || current === dates.end} className={inside ? 'in-range' : ''}
              onClick={() => pick(current)}>{index + 1}</button>
          );
        })}
      </div>
      <p aria-live="polite">
        {dates.start ? formatDay(dates.start) : 'Pick a check-in date'}
        {dates.start && ` to ${dates.end ? formatDay(dates.end) : 'check-out'}`}
      </p>
    </div>
  );
}

function NightlyBooking({ stay }: { stay: Stay & { mode: 'short' } }) {
  const { dates, guests, setGuests, previewBooking } = useDemo();
  const nights = dates.start && dates.end ? (dates.end - dates.start) / day : 0;
  const total = stay.price * nights;

  function preview() {
    if (!dates.start || !dates.end) return;
    previewBooking({
      stay, total,
      summary: `${formatDay(dates.start)} to ${formatDay(dates.end)} \u00b7 ${plural(guests, 'guest')}`,
      plan: plural(nights, 'night'),
    });
  }

  return (
    <>
      <h4>Pick your dates</h4>
      <DatePicker />
      <div className="guest-count">
        <strong>Guests</strong>
        <button disabled={guests <= 1} onClick={() => setGuests(guests - 1)} aria-label="Remove guest"><Minus /></button>
        <span>{guests}</span>
        <button disabled={guests >= stay.sleeps} onClick={() => setGuests(guests + 1)} aria-label="Add guest"><Plus /></button>
      </div>
      {nights > 0 && <p className="cost-line"><span>{money(stay.price)} &times; {plural(nights, 'night')}</span><b>{money(total)}</b></p>}
      {stay.instant && <p className="policy-text">Free cancellation up to 48 hours before check-in.</p>}
      <button className="app-btn" type="button" disabled={!nights} onClick={preview}>
        {nights ? 'Preview booking' : dates.start ? 'Choose check-out' : 'Choose check-in'} <ArrowRight />
      </button>
      <p className="demo-note">Preview only. Confirm availability and final fees in the app.</p>
    </>
  );
}

function HostelBooking({ stay }: { stay: Stay & { mode: 'hostel' } }) {
  const { monthly, setMonthly, previewBooking } = useDemo();
  const plan = monthly ? `4 monthly payments of ${money(stay.price / 4)}` : 'Pay in full';
  return (
    <>
      <h4>Semester payment</h4>
      <div className="app-buttons">
        <button type="button" aria-pressed={!monthly} onClick={() => setMonthly(false)}>Pay in full</button>
        <button type="button" aria-pressed={monthly} onClick={() => setMonthly(true)}>MoMo installments</button>
      </div>
      <p className="cost-line"><span>{monthly ? 'Monthly amount' : 'Semester total'}</span><b>{monthly ? `${money(stay.price / 4)} \u00d7 4` : money(stay.price)}</b></p>
      <p>Hostel bookings require a one-time {money(50)} unlock fee in the app.</p>
      <button className="app-btn" type="button" onClick={() => previewBooking({
        stay, total: stay.price, summary: 'One semester', plan,
      })}>Preview booking <ArrowRight /></button>
      <p className="demo-note">Preview only. Check room availability and final fees in the app.</p>
    </>
  );
}

function Gallery({ stay }: { stay: Stay }) {
  const [index, setIndex] = useState(0);
  const touch = useRef(0);
  const move = (step: number) => setIndex(i => (i + step + stay.photos.length) % stay.photos.length);
  return (
    <div className="detail-gallery" onTouchStart={event => { touch.current = event.touches[0].clientX; }}
      onTouchEnd={event => {
        const delta = touch.current - event.changedTouches[0].clientX;
        if (Math.abs(delta) > 50) move(Math.sign(delta));
      }}>
      <img key={index} src={stay.photos[index]} alt={`${stay.name} preview ${index + 1}`} />
      <button aria-label="Previous listing image" onClick={() => move(-1)}><ChevronLeft /></button>
      <button aria-label="Next listing image" onClick={() => move(1)}><ChevronRight /></button>
      <span aria-live="polite">{index + 1} / {stay.photos.length}</span>
    </div>
  );
}

export function Details({ stay }: { stay: Stay }) {
  const { campus, navigate, tab } = useDemo();
  const mapDestination = encodeURIComponent(`${stay.area}, ${stay.city}, Ghana`);
  const near = stay.city === campuses[campus] ? campus : Object.entries(campuses).find(([, city]) => stay.city === city)?.[0];

  return (
    <div className="app-inset details-view">
      <div className="detail-header">
        <button aria-label="Back to previous screen" onClick={() => navigate(tab)}><ArrowLeft /></button>
        <h3>{stay.name}</h3>
        {stay.verified && <Verified />}
        <SaveButton name={stay.name} />
      </div>
      <Gallery stay={stay} />
      <div className="detail-tags">
        <span>{stay.mode === 'short' ? stay.kind : 'Student hostel'}</span>
        {stay.mode === 'short' && stay.instant && <span>Instant book</span>}
        {stay.mode === 'hostel' && stay.noAgent && <span>No agent fee</span>}
        <span>Near {near}</span>
      </div>
      <p className="detail-price"><b>{money(stay.price)}</b> / {unit(stay)}</p>
      <p className="detail-location"><MapPin />{stay.area}, {stay.city} &middot; {campusDistance(stay, campus)} km from campus</p>
      <a className="app-btn" href={`https://www.google.com/maps/dir/?api=1&destination=${mapDestination}`}
        target="_blank" rel="noreferrer"><Navigation fill="currentColor" /> Get directions</a>
      {stay.mode === 'short' ? (
        <p>Sleeps {stay.sleeps} &middot; {plural(stay.beds, 'bed')} &middot; {plural(stay.baths, 'bath')} &middot; Min. 1 night</p>
      ) : (
        <p className="utility"><Zap />Light: {stay.light}/5 <Droplet />Water: {stay.water}/5</p>
      )}
      <p className="detail-description">{stay.description}</p>
      <h4>Amenities</h4>
      <div className="amenities">
        <span><Wifi /> Wi-Fi</span><span><ShieldCheck /> 24/7 Security</span><span><Thermometer /> Hot water</span>
      </div>
      {stay.mode === 'short' ? <NightlyBooking stay={stay} /> : <HostelBooking stay={stay} />}
    </div>
  );
}