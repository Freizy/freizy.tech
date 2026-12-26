import { BadgeCheck, Heart } from 'lucide-react';
import logo from '../images/stays-logo.svg?inline';
import { useDemo, type Platform } from './demo';

export { logo };

export function Wordmark() {
  return (
    <svg className="wordmark" viewBox="0 0 148 24" fill="currentColor" aria-label="Stays" role="img">
      <path d="M5 1h13a4 4 0 0 1 4 4v2.1h-4.3V5.3H4.5v4.4H18a4.2 4.2 0 0 1 4.2 4.2V19a4 4 0 0 1-4 4H4.5A4.5 4.5 0 0 1 0 18.5v-1.9h4.4v2.1h13.4v-4.8H4.5a4.2 4.2 0 0 1-4.2-4.2V5.5A4.6 4.6 0 0 1 5 1Z" />
      <path d="M31 1h22v4.4h-8.7V23h-4.6V5.4H31ZM61.6 5.4A4.4 4.4 0 0 1 66 1h13.3a4.4 4.4 0 0 1 4.4 4.4V23h-4.5v-7H66.1v7h-4.5V5.4Zm4.5 0v6.1h13.1V5.4H66.1ZM91 1h5.6l7.6 10.1 7.5-10.1h5.6l-11 14.1V23h-4.5v-7.9L91 1Z" fillRule="evenodd" />
      <path transform="translate(125.8)" d="M5 1h13a4 4 0 0 1 4 4v2.1h-4.3V5.3H4.5v4.4H18a4.2 4.2 0 0 1 4.2 4.2V19a4 4 0 0 1-4 4H4.5A4.5 4.5 0 0 1 0 18.5v-1.9h4.4v2.1h13.4v-4.8H4.5a4.2 4.2 0 0 1-4.2-4.2V5.5A4.6 4.6 0 0 1 5 1Z" />
    </svg>
  );
}

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand inline-flex items-center" href="#top" onClick={onClick} aria-label="Stays home">
      <img src={logo} width="48" height="48" alt="" />
      <Wordmark />
    </a>
  );
}

export function Verified() {
  return (
    <span className="verified-sign" title="Stays Verified" role="img" aria-label="Stays Verified">
      <BadgeCheck strokeWidth={1.45} stroke="currentColor" fill="#dcf5a7" />
    </span>
  );
}

export function SaveButton({ name }: { name: string }) {
  const { saved, toggleSave } = useDemo();
  const active = saved.includes(name);
  return (
    <button
      type="button" className="save-button" aria-pressed={active}
      aria-label={active ? `Remove ${name} from saved` : `Save ${name}`}
      onClick={() => toggleSave(name)}
    >
      <Heart strokeWidth={1.8} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}

// The publisher has not supplied numeric store IDs. Keep web links and QR codes in sync.
export const stores = {
  ios: { name: 'App Store', link: 'https://apps.apple.com/gh/iphone/search?term=Stays%20Freizy', device: 'iPhone' },
  android: { name: 'Google Play', link: 'https://play.google.com/store/search?q=Stays%20Freizy&c=apps', device: 'Android' },
};

export function StoreIcon({ platform }: { platform: Platform }) {
  return platform === 'ios' ? (
    <svg viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-27.6-47.2-42.8-84.7-45.7-35.5-2.8-74.3 20.7-88.6 20.7-15.1 0-49.5-19.7-76.6-19.7C62.7 140.1 3 184 3 273.3q0 39.6 14.4 81.8c12.8 36.7 59 126.6 107.2 125.1 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.4 102.6-119.2-65.2-30.7-60.7-90.4-60.7-92.3zM261.7 103.4c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  ) : (
    <svg viewBox="0 0 32 36" aria-hidden="true">
      <path d="M1.9 1.3a3 3 0 0 0-.9 2.3v28.8c0 1 .3 1.8.9 2.3L19 18Z" fill="#4285f4" />
      <path d="m1.9 1.3 17 17 4.8-5-19-12.1C3.7.6 2.7.6 1.9 1.3Z" fill="#34a853" />
      <path d="M1.9 34.7c.8.7 1.8.7 2.8.1l19-12.1-5-5Z" fill="#ea4335" />
      <path d="m18.6 18 4.7-4.9 6 3.5a1.7 1.7 0 0 1 0 2.9l-6 3.5Z" fill="#fbbc04" />
    </svg>
  );
}

export function StoreBadges() {
  const { setDownload } = useDemo();
  return (
    <div className="store-badges flex items-center">
      {(['ios', 'android'] as const).map(platform => (
        <button
          className={`store-badge ${platform}`} type="button" key={platform}
          onClick={() => setDownload(platform)} aria-haspopup="dialog"
          aria-label={`Get Stays on ${platform === 'ios' ? 'the ' : ''}${stores[platform].name}`}
        >
          <StoreIcon platform={platform} />
          <span>
            <small>{platform === 'ios' ? 'Download on the' : 'GET IT ON'}</small>
            <strong>{stores[platform].name}</strong>
          </span>
        </button>
      ))}
    </div>
  );
}