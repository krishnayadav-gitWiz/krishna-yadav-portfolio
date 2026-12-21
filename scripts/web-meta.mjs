import {readFileSync,writeFileSync} from 'node:fs';
const file=new URL('../dist/index.html',import.meta.url);
let html=readFileSync(file,'utf8').replace(/<title>.*?<\/title>/s,'<title>Krishna Yadav | ky. — AI-aware Software Engineer</title>');
html=html.replace('</head>','<meta name="description" content="Krishna Yadav is an AI-aware full-stack software engineer based in Hyderabad, building Java, Spring Boot, web, cloud, and AI-assisted applications."></head>');
writeFileSync(file,html);
