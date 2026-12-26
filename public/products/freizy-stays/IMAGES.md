# Stays image assets

## Logo (used in the header, footer and download section)

`images/stays-logo.svg` embeds the Stays house mark. `src/Brand.tsx` pairs it with the STAYS lettering; `favicon.svg` uses the same brand mark.

## Background and listing pictures

The photographs are AI-generated illustrations for the demo. They are not verified photographs of the named properties. Replace them with approved photographs before using them for live listings.

| File in `images/` | Used for |
| --- | --- |
| `accra-evening.webp` | First hero photo, sunset balcony |
| `stays-hero.webp` | Second hero photo, room near campus |
| `coast.webp` | Third hero photo, coastal retreat |
| `stays-exterior.webp` | For hosts background and residence listing |
| `guest.webp` | How it works portrait |
| `signature.webp`, `madina.webp`, `westlands.webp`, `studio.webp` | Short stays |
| `stays-room.webp` | Twin hostel room |

The source file references, descriptions and sample property details are in `src/stays.ts`. Keep the same filenames when replacing photos. Vite serves these files from `images/` during development and copies them to `dist/images/` for production.

## Build and deployment

Edit `index.template.html` for page metadata and run `npm run build` after source changes. It creates `dist/index.html` with same-origin, fingerprinted scripts, styles and fonts. The parent Netlify build publishes `index.html` from `public/products/freizy-stays/`; keep its `assets/` and `images/` paths intact.

The two store destinations in `src/Brand.tsx` are used for both the store buttons and the QR codes. They currently link to store searches. Replace them with the publisher's direct app listing URLs when available.

## Where to get real photography instead

If you want real rather than generated photography, these libraries offer free, commercially usable images (check each license before launch):

### Bedrooms / student rooms
- Pexels bedroom search: https://www.pexels.com/search/student%20bedroom/
- Unsplash interiors: https://unsplash.com/s/photos/student-bedroom
- Examples:
  - Minimalist bedroom with city view — The Ghazi, Pexels: https://www.pexels.com/photo/36353289/
  - Cosy Scandinavian bedroom — Kejmy Tatranská, Pexels: https://www.pexels.com/photo/34996523/
  - Bedroom near a large window — Jean van der Meulen, Pexels: https://www.pexels.com/photo/3753435/

### Campuses / Ghana / buildings
- University of Ghana, Balme Library tower — Maxx Sas, Pexels: https://www.pexels.com/photo/36079510/
- Hostel / apartment building — Shivam, Pexels: https://www.pexels.com/photo/5147364/
- Accra architecture and coast — Kasoa Macho, Pexels: https://www.pexels.com/photo/38719845/
- Pexels Ghana search: https://www.pexels.com/search/ghana/
- Unsplash Accra search: https://unsplash.com/s/photos/accra

### Best option for a true Ghana-specific result
Commission a local Accra photographer for a half-day shoot of real hostels near Legon, KNUST and UCC. This gives consistent lighting, actual room dimensions, and images the hostels can approve. Ask each hostel manager for written permission to use the photos in the app and on the website.
