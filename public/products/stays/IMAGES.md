# Stays image assets

## Logo (used in the header, footer and download section)

`images/stays-logo.svg` embeds the transparent 128-pixel [Stays house mark](https://freizy.com/products/freizy-stays/public/logo.webp?v=2) from the published product site. `src/Brand.tsx` pairs it with the STAYS lettering, and the same image is used as the favicon.

## Background and listing pictures

The photographs are AI-generated illustrations for the demo. They are not verified photographs of the named properties. Replace them with approved photographs before using them for live listings.

| File in `public/images/` | Used for |
| --- | --- |
| `accra-evening.jpg` | First hero photo, sunset balcony |
| `stays-hero.jpg` | Second hero photo, room near campus |
| `coast.jpg` | Third hero photo, coastal retreat |
| `stays-exterior.jpg` | For hosts background and residence listing |
| `guest.jpg` | How it works portrait |
| `signature.jpg`, `madina.jpg`, `westlands.jpg`, `studio.jpg` | Short stays |
| `stays-room.jpg` | Twin hostel room |

The source file references, descriptions and sample property details are in `src/stays.ts`. Keep the same filenames when replacing photos. The website loads the files from `public/images/` in development and `dist/images/` in production.

## Updating the standalone file

Run `npm run build && node scripts/export.mjs` after changing the source. This creates `stays.html` at the project root and in `dist/` with the images, fonts, CSS and interactive demo embedded. Only the outbound links require internet access.

The two store destinations in `src/Brand.tsx` are used for both the store buttons and the QR codes. They currently link to store searches. Replace them with the publisher's direct app listing URLs when available, then re-export.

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
