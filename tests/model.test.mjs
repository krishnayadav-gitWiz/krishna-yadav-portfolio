import test from 'node:test';
import assert from 'node:assert/strict';
import {experienceMonths,careerLabel,careerMetric,roleDate,deviceLayout,filterProjects} from '../src/model.mjs';
test('ongoing experience crosses the calendar boundary and preserves historical end dates',()=>{
  const roles=[{start:'2025-01',end:'2025-03'},{start:'2025-03',end:null}];
  assert.equal(experienceMonths(roles,new Date(2025,11,31)),12);
  assert.equal(experienceMonths(roles,new Date(2026,0,1)),13);
  assert.equal(careerLabel(roles,new Date(2026,0,1)),'1+ year');
  assert.equal(roleDate('2025-03'),'Mar 2025');
});
test('gaps and future starts do not accrue experience',()=>{
  const roles=[{start:'2024-01',end:'2024-03'},{start:'2024-06',end:null},{start:'2033-08',end:null}];
  assert.equal(experienceMonths(roles,new Date(2024,6,1)),5);
});
test('layout covers phone tablet desktop and exact thresholds',()=>{
  assert.deepEqual([320,390,719,720,768,1024,1049,1050,1440,2560].map(deviceLayout),
    ['phone','phone','phone','tablet','tablet','tablet','tablet','desktop','desktop','desktop']);
});
test('project filters combine category, keywords, and tags',()=>{
  const project={title:'Relay',domain:'Payments',category:'Enterprise',summary:'Callbacks',tags:['Java']};
  assert.equal(filterProjects([project],'All','java PAYMENTS').length,1);
  assert.equal(filterProjects([project],'Personal','Java').length,0);
  assert.equal(filterProjects([project],'All','   ').length,1);
});

test('experience tile advances at the accumulated career anniversary',()=>{
  const roles=[{start:'2021-11',end:'2025-11'},{start:'2026-01',end:null}];
  assert.deepEqual(careerMetric(roles,new Date(2026,11,21)),{value:'5+',label:'Years in software engineering',context:'5 years, 1 month across roles',short:'5+ years'});
  assert.equal(careerMetric(roles,new Date(2027,0,1)).value,'5+');
  assert.equal(careerMetric(roles,new Date(2027,9,31)).value,'5+');
  assert.equal(careerMetric(roles,new Date(2027,10,1)).value,'6+');
});
