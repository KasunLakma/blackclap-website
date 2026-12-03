import data from './company.json';

const initialsOf = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

// Company තොරතුරු admin panel එකෙන් (Site Content → Company Pages) වෙනස් කරන්න පුළුවන්
export const company = {
  established: 2020,
  location: 'Kurunegala, Sri Lanka',
  ...data,
  founder: {
    ...data.founder,
    initials: initialsOf(data.founder?.name),
  },
  team: (data.team || []).map((m) => ({ ...m, initials: initialsOf(m.name) })),
};
