import { useLayoutEffect, useRef, type FormEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, MessagesSquare, Smartphone, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { logo, StoreIcon, stores } from './Brand';
import { useDemo } from './demo';
import { AppScreen } from './Preview';
import { whatsapp } from './stays';

function Modal({ name, close, children }: { name: string; close: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return createPortal(
    <dialog
      ref={dialog} aria-labelledby={`${name}-title`} className={`modal ${name}-modal`}
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
    >
      <div className="modal-body">
        <button className="close-modal" onClick={close} aria-label={`Close ${name}`} type="button"><X /></button>
        {children}
      </div>
    </dialog>,
    document.body,
  );
}

export function PreviewDialog() {
  const { expanded, setExpanded } = useDemo();
  if (!expanded) return null;
  return (
    <Modal name="preview" close={() => setExpanded(false)}>
      <h2 id="preview-title"><Smartphone />Interactive preview</h2>
      <AppScreen expanded />
      <p className="demo-caption">Sample stays only. No real bookings or charges.</p>
    </Modal>
  );
}

export function DownloadDialog() {
  const { download, setDownload } = useDemo();
  if (!download) return null;
  const store = stores[download];
  return (
    <Modal name="download" close={() => setDownload(null)}>
      <img src={logo} alt="" width="64" height="64" className="modal-mark" />
      <h2 id="download-title">Get <em>Stays.</em></h2>
      <p>Available on the App Store and Google Play.</p>
      <div className="segment" role="group" aria-label="Your device">
        {(['ios', 'android'] as const).map(platform => (
          <button key={platform} type="button" aria-pressed={platform === download} onClick={() => setDownload(platform)}>
            <StoreIcon platform={platform} /> {stores[platform].device}
          </button>
        ))}
      </div>
      <div className="qr">
        <QRCodeSVG title={`Find Stays on ${store.name}`} size={176} marginSize={4} fgColor="#0b3828" value={store.link} />
        Scan to search {download === 'ios' && 'the '}{store.name} for Stays
      </div>
      <a className="pill-button green" href={store.link} target="_blank" rel="noreferrer">
        Open {store.name} <ArrowUpRight />
      </a>
      <a className="direct-link" href={whatsapp(`Hi Stays! Please send me the Stays app link for ${store.device}.`)} target="_blank" rel="noreferrer">
        Get the direct link on WhatsApp
      </a>
    </Modal>
  );
}

export function HostDialog({ close }: { close: () => void }) {
  function continueToWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = `Hi Stays! I'd like to list my ${data.get('kind')} in ${String(data.get('location')).trim()}. What are the next steps?`;
    window.open(whatsapp(text), '_blank', 'noopener,noreferrer');
  }

  return (
    <Modal name="hosting" close={close}>
      <h2 id="hosting-title">List your <em>space.</em></h2>
      <p>Tell us about your property. Our team will walk you through verification and listing on WhatsApp.</p>
      <form onSubmit={continueToWhatsApp}>
        <label>Property type
          <select name="kind" defaultValue="entire place">
            <option value="entire place">Entire place</option>
            <option value="private room">Private room</option>
            <option value="student hostel">Student hostel</option>
          </select>
        </label>
        <label>Town or neighbourhood
          <input name="location" required type="text" placeholder="e.g. East Legon, Accra" maxLength={80} pattern=".*\S.*" />
        </label>
        <button type="submit" className="pill-button green"><MessagesSquare /> Continue on WhatsApp</button>
      </form>
    </Modal>
  );
}