// එක production එකක ජයග්‍රහණ (type = "win") ගණන සහ ඒවා ලැබුණු festivals, data එකෙන්ම ගණනය කරනවා.
// (කලින් banner එකේ පෙළ අතින් ලියලා තිබුණා, ඒක data වෙනස් වුණාම වැරදි වෙනවා)
export function winsSummary(item) {
  const wins = (item?.awards || []).filter((a) => a.type === 'win');
  const festivals = [];
  for (const w of wins) {
    const label = `${w.festival}${w.year ? ` ${w.year}` : ''}`;
    if (!festivals.includes(label)) festivals.push(label);
  }
  return { count: wins.length, festivals };
}

export function winsText(item) {
  const { count, festivals } = winsSummary(item);
  if (!count) return '';
  return `${count} ${count === 1 ? 'award' : 'awards'} won — ${festivals.join(' · ')}`;
}
