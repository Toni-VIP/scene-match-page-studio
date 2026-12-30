import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
export type Role = 'student' | 'employer' | 'admin';
export type Project = { id: string; title: string; company: string; category: string; budget: number; deadline: string; description: string; status: string };
export const categories = ['SMM', 'Frontend', 'Grafik dizayn', 'Targeting', 'Buxgalteriya'];
export const courses = [
 { id:'smm', title:'SMM: noldan mutaxassisgacha', category:'SMM', instructor:'Madina Karimova', duration:'8 hafta', lessons:6, level:'Boshlang‘ich', price:490000, cover:'social', description:'Kontent strategiyasidan tahlilgacha. Brendlar bilan ishlashni amaliy topshiriqlar orqali o‘rganing.' },
 { id:'content', title:'Kontent yaratish va strategiya', category:'SMM', instructor:'Aziz Rahimov', duration:'6 hafta', lessons:6, level:'Boshlang‘ich', price:390000, cover:'content', description:'Auditoriyangizga mos kontent, kreativ g‘oyalar va samarali kontent-reja yarating.' },
 { id:'target', title:'Target reklama: amaliy qo‘llanma', category:'Targeting', instructor:'Javohir Saidov', duration:'6 hafta', lessons:6, level:'O‘rta', price:590000, cover:'target', description:'Reklama kampaniyasini rejalash, auditoriya tanlash va natijalarni tahlil qilish.' },
];
export const initialProjects: Project[] = [
 {id:'p1',title:'Kafe uchun Instagram kontent-reja',company:'June Coffee',category:'SMM',budget:1200000,deadline:'2027-01-20',description:'Yangi kafemiz uchun bir oylik kontent-reja va 12 ta post g‘oyasi kerak. Brend ohangi: samimiy va zamonaviy.',status:'Ochiq'},
 {id:'p2',title:'Onlayn do‘kon uchun reklama kampaniyasi',company:'Uzum Style',category:'Targeting',budget:2000000,deadline:'2027-01-25',description:'Kiyim do‘koni uchun auditoriya tahlili, reklama kreativlari va kampaniya rejasi.',status:'Ochiq'},
 {id:'p3',title:'Ta’lim markazi uchun ijtimoiy tarmoqlar',company:'Ilm Academy',category:'SMM',budget:1800000,deadline:'2027-02-01',description:'Telegram va Instagram kanallari uchun ikki haftalik kontent strategiyasi yarating.',status:'Ochiq'},
];
export const money = (n:number) => new Intl.NumberFormat('uz-UZ').format(n)+' so‘m';
const months=['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
export const dateUz = (d:string) => { const [y,m,day]=d.split('-').map(Number); return `${day}-${months[m!-1]}, ${y}`; };
export const canAccess = (role:Role|null, page:Role) => role === page;
export const filterProjects = (projects:Project[], q:string, category:string, min:number, deadline='') => projects.filter(p=>p.status!=='Rad etildi' && (p.title+' '+p.description+' '+p.company).toLowerCase().includes(q.toLowerCase()) && (!category || p.category===category) && p.budget>=min && (!deadline || p.deadline<=deadline));
type Application = {projectId:string; message:string; status:string};
type Submission = {courseId:string; text:string; url:string};
type Demo = {role:Role|null; setRole:(r:Role|null)=>void; projects:Project[]; setProjects:React.Dispatch<React.SetStateAction<Project[]>>; applications:Application[]; setApplications:React.Dispatch<React.SetStateAction<Application[]>>; completed:string[]; setCompleted:React.Dispatch<React.SetStateAction<string[]>>; submissions:Submission[]; setSubmissions:React.Dispatch<React.SetStateAction<Submission[]>>; enrolled:string[]; setEnrolled:React.Dispatch<React.SetStateAction<string[]>>};
const Context = createContext<(Demo&{loaded:boolean; reset:()=>void})|null>(null);
const KEY='kasbify-demo';
export function DemoProvider({children}:{children:ReactNode}) {const [role,setRole]=useState<Role|null>(null);const [projects,setProjects]=useState(initialProjects);const [applications,setApplications]=useState<Application[]>([]);const [completed,setCompleted]=useState<string[]>([]);const [submissions,setSubmissions]=useState<Submission[]>([]);const [enrolled,setEnrolled]=useState<string[]>(['smm']);const [loaded,setLoaded]=useState(false);
 useEffect(()=>{try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s){setRole(s.role);setProjects(s.projects);setApplications(s.applications);setCompleted(s.completed);setSubmissions(s.submissions);setEnrolled(s.enrolled);}}catch{/* saqlangan ma’lumot o‘qilmadi */}setLoaded(true);},[]);
 useEffect(()=>{if(!loaded)return;try{localStorage.setItem(KEY,JSON.stringify({role,projects,applications,completed,submissions,enrolled}));}catch{/* xotira yopiq */}},[loaded,role,projects,applications,completed,submissions,enrolled]);
 const reset=()=>{setRole(null);setProjects(initialProjects);setApplications([]);setCompleted([]);setSubmissions([]);setEnrolled(['smm']);};
 return <Context.Provider value={{loaded,reset,role,setRole,projects,setProjects,applications,setApplications,completed,setCompleted,submissions,setSubmissions,enrolled,setEnrolled}}>{children}</Context.Provider>;}
export function useDemo(){const value=useContext(Context);if(!value)throw new Error('DemoProvider required');return value;}
export function pageHead(title:string,description:string){return {meta:[{title:title+' | KASBIFY'},{name:'description',content:description},{property:'og:title',content:title+' | KASBIFY'},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};}
