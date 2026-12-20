export const site = {
  name: 'The Sea Journal',
  author: 'Prakash Kumar Sah',
  url: 'https://prakashkumarsah.com.np',
  description: 'A personal journal for ocean journeys, thoughtfully planned cruises and discoveries ashore.',
  // Enter a real, verified email address before publishing a contact link.
  contactEmail: '',
  language: 'en',
};
export function slugify(s: string) {
  return s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
export const formatDate = (date: Date) => new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(date);
