const {icon} = require('./icons');

const images = {
  villa: ['modern-villa', 1200, 'Modern villa', 'A limestone villa at dusk with a glass facade and a landscaped entrance'],
  kitchen: ['courtyard-kitchen', 800, 'Open plan kitchen', 'A marble island and oak cabinets beside a glazed courtyard'],
  lounge: ['sunlit-lounge', 1200, 'Living room', 'A sunlit lounge with walnut shelving and a garden view'],
  bath: ['stone-bath', 1200, 'Bathroom', 'A freestanding stone bath beneath an arched window'],
  craft: ['oak-joinery', 800, 'Joinery', 'A cabinetmaker marking a piece of oak with a square and pencil']
};

function photo(key, priority = false) {
  const [file, height, , alt] = images[key];
  const src = '/assets/site/' + file;
  return `<img class="project-photo" src="${src}.webp" srcset="${src}-small.webp 720w, ${src}.webp 1200w" sizes="(max-width: 820px) 95vw, (max-width: 1500px) 49vw, 740px" width="1200" height="${height}" alt="${alt}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
}

const rooms = ['villa', 'kitchen', 'lounge'];
const gallery = `
  <figure class="hero-visual" aria-label="Modern home concepts">
    <div class="slides">${rooms.map((key, i) =>
      `<picture data-room="${images[key][2]}"${i ? ' hidden' : ''}>${photo(key, i === 0)}</picture>`).join('')}
    </div>
    <figcaption>
      <div class="room-caption"><strong aria-live="polite" aria-atomic="true">${images[rooms[0]][2]}</strong><small>Design concept</small></div>
      <div class="slide-controls">
        <button type="button" aria-label="Previous project photo">${icon('arrow')}</button>
        <button type="button" aria-label="Next project photo">${icon('arrow')}</button>
      </div>
    </figcaption>
  </figure>`;

function campaign(detail = false) {
  const visual = photo('bath');
  return detail
    ? `<figure class="artwork">${visual}<figcaption>Illustrative bathroom concept</figcaption></figure>`
    : `<a class="project-preview" href="/case-study/alpamayo-technical-services/" aria-label="Read about the Alpamayo campaign">${visual}<small>Illustrative bathroom concept</small><span>${icon('diagonal')}</span></a>`;
}
const metric = (name, value, text) => '<div>' + icon(name) + '<div><span>' + value + '</span><small>' + text + '</small></div></div>';
const metrics = '<div class="proof-strip"><div class="shell strip-grid">' +
  metric('calendar', '90 days', 'Show The Work pilot') +
  metric('stack', '12, 20 or 25', 'Posts per month') +
  metric('ads', '4 creatives', 'New Meta ads each month') + '</div></div>';
module.exports = {gallery, campaign, metrics, photo};
