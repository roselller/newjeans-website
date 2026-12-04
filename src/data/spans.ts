// The calendar each chapter owns, contiguous from 2022-07 to 2026-12 (inclusive months, YYYY-MM).
// Photos, prints and feed posts are placed by their own date against these spans (see scripts/check-dates.mjs).
export const SPANS: Record<string, [string, string]> = {
  'new-jeans': ['2022-07', '2022-11'],
  'ditto-omg': ['2022-12', '2023-03'],
  zero: ['2023-04', '2023-06'],
  'get-up': ['2023-07', '2023-08'],
  'a-time-called-you': ['2023-09', '2023-09'],
  gods: ['2023-10', '2023-10'],
  'my-demon': ['2023-11', '2023-11'],
  njwmx: ['2023-12', '2023-12'],
  // The 365 Season's Greetings landed in January 2024, so How Sweet's tape starts there
  'how-sweet': ['2024-01', '2024-05'],
  supernatural: ['2024-06', '2024-10'],
  pause: ['2024-11', '2025-12'],
  'summer-2026': ['2026-01', '2026-12'],
};

/** 'YYYY-MM-DD' or 'YYYY-MM' inside the chapter's span? */
export const inSpan = (date: string, slug: string) => {
  const [a, b] = SPANS[slug];
  const m = date.slice(0, 7);
  return m >= a && m <= b;
};

/** "'24 05 10" / "'22 12" print stamps to 'YYYY-MM' (null for range stamps such as "'22 → '26") */
export const stampMonth = (stamp: string) => {
  const m = stamp.match(/^'(\d{2}) (\d{2})/);
  return m ? `20${m[1]}-${m[2]}` : null;
};
