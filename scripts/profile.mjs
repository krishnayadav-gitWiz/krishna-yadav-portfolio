import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import {roleDate} from '../src/model.mjs';
const data=JSON.parse(readFileSync(new URL('../src/portfolio.json',import.meta.url)));
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const section=(heading,body)=>'<section><h2>'+escape(heading)+'</h2>'+body+'</section>';
const paragraph=value=>'<p>'+escape(value)+'</p>';
const list=items=>'<ul>'+items.map(item=>'<li>'+escape(item)+'</li>').join('')+'</ul>';
const content=[
  '<h1>'+escape(data.name)+'</h1>',paragraph(data.role+' · '+data.location),'<p id="career"></p>',paragraph(data.intro),
  section('Profile',paragraph(data.about)),
  '<p><a href="'+escape(data.linkedin)+'">LinkedIn</a> · <a href="'+escape(data.github)+'">GitHub</a></p>',
  section('Selected achievements',list(data.metrics.map(metric=>metric.value+' '+metric.label.toLowerCase()+' · '+metric.context))),
  section('Experience',data.roles.map(role=>'<article><h3>'+escape(role.company)+'</h3>'+paragraph(role.title+' · '+roleDate(role.start)+' – '+roleDate(role.end))+paragraph(role.detail)+'</article>').join('')),
  section('Technical skills',data.skills.map(group=>paragraph(group.name+' — '+group.items.join(', '))).join('')),
  section('Education',list(data.education.map(item=>item.name+' · '+item.school+' · '+item.date))),
  section('Availability',paragraph(data.availability)),
  '<p>'+escape(data.email)+' · '+escape(data.phone)+'</p>',
].join('');
const roleDates = data.roles.map(({start,end}) => ({start,end}));
copyFileSync(new URL('../src/model.mjs',import.meta.url),new URL('../public/profile-model.js',import.meta.url));
const calendarScript = `<script type="module">
  import {careerMetric} from './profile-model.js';
  const roles = ${JSON.stringify(roleDates)};
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = new Date();
    document.getElementById('year').textContent = now.getFullYear();
    document.getElementById('career').textContent = careerMetric(roles,now).short + ' in software engineering';
    const tomorrow = new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
    timer = setTimeout(refresh,tomorrow-now+80);
  }
  refresh();
  window.addEventListener('pageshow',refresh);
  window.addEventListener('beforeprint',refresh);
  document.addEventListener('visibilitychange',()=>{if (!document.hidden) refresh();});
</script>`;
const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(data.name)+' | ky.</title><style>body{font:16px/1.55 system-ui;margin:0;color:#17231d}main{max-width:760px;margin:auto;padding:32px 20px}h1{font-size:42px;margin-bottom:0}h2{border-top:1px solid #c2d0c2;padding-top:16px}article{break-inside:avoid}p{margin:.5em 0}a{color:#345e28}button{padding:10px 17px;font:inherit;cursor:pointer}footer{margin-top:26px;color:#475c49}@media print{button{display:none}main{max-width:none;padding:0}body{font-size:10pt}h1{font-size:24pt}h2{font-size:15pt;padding-top:6px}h3{margin:.65em 0 .3em}a{color:inherit}}</style></head><body><main><button onclick="window.print()">Print or save PDF</button>'+content+'<footer>© <span id="year"></span> '+escape(data.name)+'</footer></main>'+calendarScript+'</body></html>';
writeFileSync(new URL('../public/profile.html',import.meta.url),html);
