/**
 * The weather TV in the UNBC atmospheric science display case: a 4K monitor
 * covered with browser windows. Positions were measured from a photograph of
 * 17 December 2026, in pixels of that monitor.
 */
export const SCREEN = { width: 3840, height: 2160 };

export type Rect = [x: number, y: number, width: number, height: number];

export interface WallWindow {
  id: string;
  title: string;
  /** A page to frame. Without one the window is only drawn. */
  url?: string;
  /** The whole window as it stood on the monitor, browser bars included. */
  original: Rect;
  /** Pop-up windows have an address bar and no tabs. */
  popup?: boolean;
  /** Place in the tidy layout, which has no browser bars and no gaps. */
  tidy?: Rect;
  /** Another view of the page for the tidy layout, where its window has another shape. */
  tidyUrl?: string;
  /** Named in a bar above it in the tidy layout, for a page that does not say what it is. */
  credit?: string;
  /** The part of the page worth showing in the tidy layout, in page pixels. */
  crop?: Rect;
  /** Page height to load for the crop, to leave out what is at the bottom of it. */
  pageHeight?: number;
  /** The address on the original's bar, where this site stands in for that page. */
  address?: string;
  /**
   * Seconds between reloads. Pages that refresh themselves have none. UNBC draws
   * its charts anew every 5 or 10 minutes, and a chart loaded while it is being
   * written is cut off. These times stay out of step, so that cannot repeat.
   */
  reload?: number;
}

const LOOPS = 'cyclone.unbc.ca/cgi-bin/cgi-bin2/loops/';

/**
 * The pages that this site stands in for are in public/unbc.
 * Later windows lie over earlier ones, as on the monitor.
 */
export const WINDOWS: WallWindow[] = [
  {
    id: 'firefox',
    title: 'Firefox',
    original: [0, 16, 884, 200],
  },
  {
    id: 'surface',
    title: 'Surface analysis',
    url: '/unbc/loop.html?show=surface',
    address: LOOPS + 'ANALYSIS_CMC_Surface_N-Hem-colour',
    original: [8, 232, 1116, 1066],
    popup: true,
    tidy: [0, 0, 1071, 956],
  },
  {
    id: 'satellite',
    title: 'GOES-West satellite',
    url: '/unbc/loop.html?show=satellite',
    address: LOOPS + 'SATELLITE_IR_Goes-W_Alaska',
    original: [1852, 868, 886, 632],
    popup: true,
    tidy: [2069, 0, 1259, 791],
  },
  {
    id: 'forecast-charts',
    title: 'GDPS forecast',
    url: 'https://spotwx.com/products/grib_index.php?model=gem_glb_25km&lat=53.88411&lon=-122.67399',
    original: [1014, 6, 938, 1168],
    tidy: [1071, 0, 998, 1328],
    crop: [9, 86, 878, 1168],
    reload: 3600,
  },
  {
    id: 'air-quality',
    title: 'Air Quality Health Index',
    url: 'https://cyclone.unbc.ca/wx/aqhi.html',
    original: [1984, 36, 728, 798],
    tidy: [2069, 791, 664, 740],
    crop: [4, 6, 728, 806],
  },
  {
    id: 'roof',
    title: 'Rooftop weather station',
    url: 'https://cyclone.unbc.ca/wx/index.html',
    original: [2716, 44, 590, 852],
    tidy: [2733, 791, 595, 740],
    crop: [8, 100, 595, 740],
    reload: 250,
  },
  {
    id: 'gfs',
    title: 'GFS precipitation',
    url: '/unbc/loop.html?show=gfs',
    address: LOOPS + 'PROG_GFS_slp-precip-BC',
    original: [2740, 904, 548, 642],
    popup: true,
    tidy: [2069, 1531, 554, 629],
  },
  {
    id: 'official-forecast',
    title: 'Prince George forecast by ECCC',
    // The original's address is cut off in the photographs, so this site draws
    // the same page from the same Environment Canada forecast.
    url: '/unbc/forecast.html',
    address: 'Environment Canada, bc-79',
    original: [3308, 16, 514, 1534],
    tidy: [3328, 0, 512, 1400],
  },
  {
    id: 'particulates',
    title: 'PM2.5 monitors',
    url: 'https://aqmap.ca/aqmap/en/#6/53.318/-121.663/street?layers=fem,pa,egg&theme=light&hideAnnouncements=true',
    original: [24, 1310, 1140, 822],
    tidy: [0, 956, 1071, 1204],
    reload: 900,
  },
  {
    id: 'classrooms',
    title: 'Classroom air',
    url: 'https://aqmap.ca/wx/co2.html',
    original: [1180, 1544, 1430, 560],
    tidy: [1071, 1328, 998, 832],
    crop: [8, 53, 1500, 1250],
    reload: 170,
  },
  {
    id: 'radar',
    title: 'CASPG radar',
    url: '/unbc/loop.html?show=radar',
    address: LOOPS + 'RADAR_CASPG_CONV_cappi-rain',
    original: [2700, 1556, 584, 590],
    popup: true,
    tidy: [2623, 1531, 705, 629],
  },
  {
    id: 'wind',
    title: 'Wind at 250 hPa',
    url: 'https://earth.nullschool.net/#current/wind/isobaric/250hPa/orthographic=-122.67,52.71,530',
    // Far enough out to know the continent, without the page's own menu button.
    tidyUrl: 'https://earth.nullschool.net/#current/wind/isobaric/250hPa/orthographic=-115,48,330',
    credit: 'earth.nullschool.net',
    crop: [0, 82, 512, 724],
    pageHeight: 880,
    original: [3290, 1560, 508, 580],
    tidy: [3328, 1400, 512, 760],
    reload: 3600,
  },
];
