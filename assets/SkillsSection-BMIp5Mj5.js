import{r as o,j as e,m as d}from"./motion-DWmm-b9T.js";import{c as s,P as i,L as c,T as m}from"./index-DGwl0sCc.js";import{S as p}from"./SectionHeader-DAqsHhaD.js";import"./three-BROYjEzG.js";/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=s("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=s("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=s("PanelsTopLeft",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 21V9",key:"1oto5p"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=s("Server",[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=s("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]),f={programming:e.jsx(h,{className:"w-4 h-4 text-[#5D9900] dark:text-[#A8FF00]"}),frontend:e.jsx(u,{className:"w-4 h-4 text-[#5D9900] dark:text-[#A8FF00]"}),backend:e.jsx(g,{className:"w-4 h-4 text-[#5D9900] dark:text-[#A8FF00]"}),database:e.jsx(y,{className:"w-4 h-4 text-[#5D9900] dark:text-[#A8FF00]"}),tools:e.jsx(k,{className:"w-4 h-4 text-[#5D9900] dark:text-[#A8FF00]"})},w=()=>{const[a,r]=o.useState("all"),x=a==="all"?i.skillCategories:i.skillCategories.filter(t=>t.id===a);return e.jsx("section",{id:"skills",className:"relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10",children:e.jsxs("div",{className:"max-w-7xl mx-auto",children:[e.jsx(p,{badge:"Capabilities",title:"My Tech Stack",rightSlot:e.jsxs("div",{className:"flex flex-wrap gap-2",role:"group","aria-label":"Filter skill categories",children:[e.jsx("button",{type:"button",onClick:()=>r("all"),className:`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${a==="all"?"lime-glass-btn text-[#111111] font-semibold":"liquid-glass text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,children:"All"}),i.skillCategories.map(t=>e.jsx("button",{type:"button",onClick:()=>r(t.id),className:`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${a===t.id?"lime-glass-btn text-[#111111] font-semibold":"liquid-glass text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,children:t.title},t.id))]})}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",children:x.map((t,n)=>e.jsx(d.div,{layout:!0,initial:{opacity:0,y:22},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.15},transition:{duration:.45,delay:n*.05,ease:[.22,1,.36,1]},className:x.length===5&&n===4?"md:col-span-2 lg:col-span-1":"",children:e.jsxs(c,{className:"rounded-[28px] p-6 sm:p-7 h-full flex flex-col justify-between gap-6",children:[e.jsxs("div",{className:"relative z-10 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-display text-xl font-bold text-[var(--text-primary)]",children:t.title}),e.jsx("span",{className:"w-9 h-9 rounded-2xl bg-[#A8FF00]/12 backdrop-blur-md border border-[#A8FF00]/24 flex items-center justify-center",children:f[t.id]})]}),e.jsx("p",{className:"text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed",children:t.subtitle})]}),e.jsx("div",{className:"relative z-10 flex flex-wrap gap-2.5",children:t.items.map(l=>e.jsxs("div",{className:"group inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 liquid-glass-tile hover:-translate-y-0.5 hover:border-[#A8FF00]/65 transition-all",children:[e.jsx(m,{name:l,className:"w-4 h-4 shrink-0 text-[var(--text-primary)]"}),e.jsx("span",{className:"text-xs sm:text-[13px] font-medium text-[var(--text-primary)]",children:l})]},l))})]})},t.id))})]})})};export{w as SkillsSection};
