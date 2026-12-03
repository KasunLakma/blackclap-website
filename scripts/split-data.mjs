// films.json / theatre.json / news.json එක තනි ලැයිස්තුවක් ලෙස තියෙන එක,
// එක item එකට එක file එක බවට හරවනවා (CMS එකට ඕනේ ආකාරය).
import fs from 'node:fs';
import path from 'node:path';

const data = path.resolve('src/data');
const backup = path.resolve('data-backup');

function split(file, folder) {
  const src = path.join(data, file);
  if (!fs.existsSync(src)) {
    console.log(`- ${file} නැහැ (දැනටමත් කරලා ඇති), මග හැරියා`);
    return;
  }

  const items = JSON.parse(fs.readFileSync(src, 'utf8'));
  const dir = path.join(data, folder);
  fs.mkdirSync(dir, { recursive: true });

  for (const item of items) {
    const { slug, ...rest } = item;
    if (!slug) throw new Error(`${file}: slug නැති item එකක් තියෙනවා`);
    fs.writeFileSync(path.join(dir, `${slug}.json`), JSON.stringify(rest, null, 2) + '\n');
  }

  fs.mkdirSync(backup, { recursive: true });
  fs.renameSync(src, path.join(backup, file));
  console.log(`✓ ${file}: items ${items.length}ක් src/data/${folder}/ ට වෙන් කළා`);
}

split('films.json', 'films');
split('theatre.json', 'theatre');
split('news.json', 'news');
console.log('\nඉවරයි. පරණ files data-backup/ folder එකේ තියෙනවා.');
