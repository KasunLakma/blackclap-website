// Films, theatre, news ඔක්කොම src/data/films/, theatre/, news/ folders වල තියෙන
// එක file එකක් එක item එකක් විදියට ඉබේම කියවනවා. File නම තමයි page එකේ web address එක (slug).
const load = (files) =>
  Object.entries(files).map(([file, mod]) => ({
    ...(mod.default ?? mod),
    slug: file.split('/').pop().replace(/\.json$/, ''),
  }));

const films = load(import.meta.glob('./films/*.json', { eager: true }));
const theatre = load(import.meta.glob('./theatre/*.json', { eager: true }));
const news = load(import.meta.glob('./news/*.json', { eager: true }));

// අලුත්ම අවුරුද්ද මුලින් එන විදියට
const byYearDesc = (a, b) => (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title);

export const allFilms = [...films].sort(byYearDesc);
export const allTheatre = [...theatre].sort(byYearDesc);

// අලුත්ම පෝස්ට් එක මුලින්
export const allNews = [...news].sort(
  (a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')) || a.title.localeCompare(b.title)
);

export const formatDate = (d = '') =>
  /^\d{4}-\d{2}-\d{2}/.test(d)
    ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : d;

export const featuredFilm = allFilms.find((f) => f.featured);
export const featuredPlay = allTheatre.find((t) => t.featured);

// සියලුම awards, production එකත් එක්ක
const collect = (items, kind) =>
  items.flatMap((item) =>
    (item.awards || []).map((award) => ({
      ...award,
      kind, // 'film' හෝ 'theatre'
      production: item.title,
      slug: item.slug,
    }))
  );

export const theatreAwards = collect(allTheatre, 'theatre');
export const filmAwards = collect(allFilms, 'film');
export const allAwards = [...theatreAwards, ...filmAwards];

export const winsCount = allAwards.filter((a) => a.type === 'win').length;
