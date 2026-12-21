import settings from './settings.json';

// WhatsApp අංකය 0764275614 ලෙස ලිව්වත් 94764275614 බවට ඉබේම හරවනවා
const whatsappNumber = (n = '') => {
  const digits = String(n).replace(/\D/g, '');
  return digits.startsWith('0') ? `94${digits.slice(1)}` : digits;
};

export const site = {
  name: 'BLACKCLAP',
  subtitle: 'FILM & THEATRE PRODUCTIONS',
  fullName: 'BLACKCLAP Film & Theatre Productions',
  location: 'Kurunegala, Sri Lanka',
  established: 2020,

  // Contact තොරතුරු admin panel එකෙන් (Site Content → Contact & Social Links) වෙනස් කරන්න පුළුවන්
  email: settings.email || '',
  phone: settings.phone || '',
  whatsapp: whatsappNumber(settings.whatsapp),
  address: settings.address || '',

  // Web3Forms access key. දැනටමත් ඔයාගේ key එක දාලා තිබුණා නම් ඒක මෙතනට දාන්න
  web3formsKey: '58a562c2-7e4f-4ab8-9844-621a5255e57f',

  nav: [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about', also: ['/history', '/services', '/founder'] },
    { name: 'Productions', href: '/theatre' },
    { name: 'Film & Creative', href: '/films' },
    { name: 'Awards', href: '/awards' },
    { name: 'Our Team', href: '/team' },
    { name: 'Contact', href: '/contact' },
  ],

  socials: (settings.socials || []).map((s) => ({
    name: s.name,
    icon: `simple-icons:${String(s.name).toLowerCase()}`,
    href: s.href || '',
  })),
};
