const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function monthIndex(value) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) throw new RangeError('Use YYYY-MM for role dates');
  const [year, month] = value.split('-').map(Number);
  return year * 12 + month - 1;
}

// Month-level career records include both endpoint months. Count shared months once.
export function experienceMonths(roles, date = new Date()) {
  const current = date.getFullYear() * 12 + date.getMonth();
  const intervals = roles.map(role => [monthIndex(role.start),
    Math.min(role.end ? monthIndex(role.end) : current, current)])
    .filter(([start,end]) => start <= end)
    .sort((left,right) => left[0] - right[0]);
  let total = 0;
  let last = -Infinity;
  for (const [start,end] of intervals) {
    total += Math.max(0, end - Math.max(start, last + 1) + 1);
    last = Math.max(last, end);
  }
  return total;
}
export function careerMetric(roles, date = new Date()) {
  const total = experienceMonths(roles, date);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const unit = years ? (years === 1 ? 'year' : 'years') : (months === 1 ? 'month' : 'months');
  const value = years ? years + '+' : String(months);
  const parts = [];
  if (years) parts.push(years + (years === 1 ? ' year' : ' years'));
  if (months || !years) parts.push(months + (months === 1 ? ' month' : ' months'));
  return {
    value,
    label: unit[0].toUpperCase() + unit.slice(1) + ' in software engineering',
    context: parts.join(', ') + ' across roles',
    short: value + ' ' + unit
  };
}
export function careerLabel(roles,date) {
  return careerMetric(roles,date).short;
}
export function roleDate(value) {
  if (!value) return 'Present';
  const index = monthIndex(value);
  return months[index % 12] + ' ' + Math.floor(index / 12);
}
export function deviceLayout(width) {
  return width >= 1050 ? 'desktop' : width >= 720 ? 'tablet' : 'phone';
}
export function filterProjects(projects, category, query) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return projects.filter(project => {
    const text = [project.title,project.domain,project.summary,...project.tags].join(' ').toLowerCase();
    return (category === 'All' || project.category === category) && terms.every(term => text.includes(term));
  });
}
