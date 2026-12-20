import React, { useState, useEffect } from "react";
import {
  LayoutDashboard, FileText, LayoutTemplate, Settings, Plus, Search, Bell,
  Download, Trash2, Pencil, Eye, ChevronRight, ArrowLeft, Save, X,
  UserRound, BriefcaseBusiness, GraduationCap, Code2, Award, Languages,
  Menu, Check, Printer
} from 'lucide-react';
import { emptyResume, templates } from './data';

const STORAGE_KEY = 'smartresume-resumes-v1';
const blank = () => ({ ...structuredClone(emptyResume), id: crypto.randomUUID() });
const loadResumes = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
};

function App() {
  const [resumes, setResumes] = useState(loadResumes);
  const [page, setPage] = useState('dashboard');
  const [active, setActive] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [query, setQuery] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes)), [resumes]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(''), 2600);
    return () => clearTimeout(t);
  }, [notice]);

  const createResume = () => {
    const next = blank();
    setActive(next); setSelectedTemplate('classic'); setPage('editor'); setMobileNav(false);
  };
  const editResume = (resume) => {
    setActive(structuredClone(resume));
    setSelectedTemplate(resume.template || 'classic');
    setPage('editor');
  };
  const saveResume = (data) => {
    const finalData = { ...data, template: selectedTemplate, updatedAt: new Date().toISOString() };
    setResumes(prev => [finalData, ...prev.filter(r => r.id !== finalData.id)]);
    setActive(finalData); setNotice('Resume saved on this device.');
  };
  const deleteResume = (id) => {
    if (!window.confirm('Delete this resume from this device?')) return;
    setResumes(prev => prev.filter(r => r.id !== id));
    setNotice('Resume deleted.');
  };
  const go = (target) => { setPage(target); setMobileNav(false); };

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><FileText size={21}/></div><span>Smart<span className="brand-light">Resume</span></span></div>
      <div className="nav-caption">WORKSPACE</div>
      <button className={`nav-link ${page === 'dashboard' ? 'active' : ''}`} onClick={() => go('dashboard')}><LayoutDashboard size={18}/>Dashboard</button>
      <button className={`nav-link ${page === 'resumes' ? 'active' : ''}`} onClick={() => go('resumes')}><FileText size={18}/>My Resumes <span className="nav-count">{resumes.length}</span></button>
      <button className={`nav-link ${page === 'templates' ? 'active' : ''}`} onClick={() => go('templates')}><LayoutTemplate size={18}/>Templates</button>
      <div className="sidebar-bottom">
        <div className="nav-caption">PREFERENCES</div>
        <button className={`nav-link ${page === 'settings' ? 'active' : ''}`} onClick={() => go('settings')}><Settings size={18}/>Settings</button>
        <div className="sidebar-tip"><div className="tip-icon"><Award size={19}/></div><b>Make your next move.</b><p>Create a clear, readable resume tailored to your next opportunity.</p></div>
        <div className="version">SMARTRESUME · LOCAL EDITION</div>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar">
        <button className="mobile-menu icon-btn" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle menu"><Menu size={19}/></button>
        <div><div className="breadcrumb">Workspace <span>/</span> {page === 'editor' ? 'Resume editor' : page[0].toUpperCase()+page.slice(1)}</div><h2>{page === 'editor' ? 'Resume editor' : page === 'dashboard' ? 'Dashboard' : page === 'resumes' ? 'My Resumes' : page === 'templates' ? 'Template gallery' : 'Settings'}</h2></div>
        <div className="top-actions"><span className="local-pill"><span/> Saved locally</span><button className="icon-btn" aria-label="Notifications"><Bell size={18}/></button><div className="avatar">SR</div></div>
      </header>
      {page === 'dashboard' && <Dashboard resumes={resumes} onCreate={createResume} onEdit={editResume} onGo={go}/>}
      {page === 'resumes' && <ResumeList resumes={resumes} query={query} setQuery={setQuery} onCreate={createResume} onEdit={editResume} onDelete={deleteResume}/>}
      {page === 'templates' && <TemplateGallery onChoose={(id) => { setSelectedTemplate(id); createResume(); setSelectedTemplate(id); }}/>}
      {page === 'editor' && active && <Editor key={active.id} initial={active} template={selectedTemplate} setTemplate={setSelectedTemplate} onSave={saveResume} onBack={() => go('resumes')}/>}
      {page === 'settings' && <SettingsPage onClear={() => { if(window.confirm('This will permanently remove all SmartResume data stored in this browser. Continue?')) { setResumes([]); setNotice('All local resume data cleared.'); } }}/>}
    </main>
    {notice && <div className="toast"><Check size={17}/>{notice}</div>}
  </div>;
}

function Dashboard({ resumes, onCreate, onEdit, onGo }) {
  return <div className="content">
    <section className="hero">
      <div><div className="eyebrow">YOUR CAREER WORKSPACE</div><h1>Build a resume that<br/>opens new doors.</h1><p>Create, customize and download professional, ATS-conscious resumes.</p><button className="btn btn-light" onClick={onCreate}><Plus size={17}/> Create new resume</button></div>
      <div className="hero-art"><div className="paper-art"><div className="paper-line wide"/><div className="paper-line"/><div className="paper-line short"/><div className="paper-rule"/><div className="paper-line"/><div className="paper-line wide"/><div className="paper-line short"/></div><span className="art-stamp">READY FOR<br/>YOUR NEXT STEP</span></div>
    </section>
    <div className="section-head"><div><h3>Workspace overview</h3><p>A quick look at your resume activity.</p></div></div>
    <div className="stats-grid">
      <Stat icon={<FileText size={19}/>} value={resumes.length} label="Saved resumes" note="Stored in this browser"/>
      <Stat icon={<LayoutTemplate size={19}/>} value="8" label="Resume templates" note="Different career directions"/>
      <Stat icon={<Download size={19}/>} value="—" label="PDF downloads" note="Export from the editor"/>
    </div>
    <div className="section-head recent-head"><div><h3>Recent resumes</h3><p>Pick up where you left off.</p></div><button className="btn btn-quiet" onClick={() => onGo('resumes')}>View all <ChevronRight size={16}/></button></div>
    {resumes.length ? <div className="resume-grid">{resumes.slice(0,3).map(r => <ResumeCard key={r.id} resume={r} onEdit={onEdit}/>)}</div> : <EmptyState onCreate={onCreate}/>}
    <footer className="footer"><span>© {new Date().getFullYear()} SmartResume</span><span>Simple tools for your next opportunity.</span></footer>
  </div>;
}
function Stat({icon,value,label,note}) { return <div className="stat-card"><div className="stat-icon">{icon}</div><div className="stat-value">{value}</div><b>{label}</b><p>{note}</p></div>; }
function EmptyState({onCreate}) { return <div className="empty-state"><div className="empty-symbol"><FileText size={29}/></div><h3>No resumes created yet</h3><p>Your saved resumes will appear here. Start with your first one.</p><button className="btn btn-dark" onClick={onCreate}><Plus size={16}/> Create your first resume</button></div>; }
function ResumeCard({resume,onEdit}) { return <button className="resume-card" onClick={() => onEdit(resume)}><div className="mini-paper"><b>{resume.personal?.fullName || 'Your Name'}</b><span/><span/><span className="short"/></div><div className="resume-card-info"><b>{resume.title || 'Untitled resume'}</b><small>{resume.template || 'classic'} template · {resume.personal?.jobTitle || 'No job title'}</small></div><ChevronRight size={17}/></button>; }

function ResumeList({resumes,query,setQuery,onCreate,onEdit,onDelete}) {
  const filtered = resumes.filter(r => `${r.title} ${r.personal?.fullName} ${r.personal?.jobTitle}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="content"><div className="page-intro"><div><div className="eyebrow dark-eyebrow">YOUR DOCUMENTS</div><h1>My resumes</h1><p>Manage and update your saved resumes.</p></div><button className="btn btn-dark" onClick={onCreate}><Plus size={17}/> New resume</button></div>
    <div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search resumes..."/></div><span className="result-count">{filtered.length} resume(s)</span></div>
    {filtered.length ? <div className="resume-grid">{filtered.map(r=><div className="resume-wrap" key={r.id}><ResumeCard resume={r} onEdit={onEdit}/><button className="delete-btn" title="Delete resume" onClick={()=>onDelete(r.id)}><Trash2 size={16}/></button></div>)}</div> : <EmptyState onCreate={onCreate}/>}
  </div>;
}

function TemplateGallery({onChoose}) {
  return <div className="content"><div className="page-intro"><div><div className="eyebrow dark-eyebrow">DESIGN LIBRARY</div><h1>Choose your template</h1><p>Start with a layout that suits your experience and career direction.</p></div></div>
    <div className="template-grid">{templates.map((t,i)=><div className="template-card" key={t.id}><div className={`template-thumb thumb-${t.id}`}><ResumeMock template={t.id}/></div><div className="template-details"><div className="template-meta"><span>{t.category}</span><span>0{i+1} / 08</span></div><h3>{t.name}</h3><p>{t.description}</p><button className="btn btn-outline full" onClick={()=>onChoose(t.id)}>Use this template <ChevronRight size={16}/></button></div></div>)}</div>
  </div>;
}
function ResumeMock({template}) { return <div className={`mock-document mock-${template}`}><div className="mock-name"/><div className="mock-sub"/><div className="mock-divider"/>{[1,2,3].map(n=><div className="mock-section" key={n}><b/><i/><i/><i/></div>)}</div>; }

const fields = [
  {key:'personal',label:'Personal details',icon:UserRound},
  {key:'experience',label:'Work experience',icon:BriefcaseBusiness},
  {key:'education',label:'Education',icon:GraduationCap},
  {key:'skills',label:'Skills',icon:Code2},
  {key:'projects',label:'Projects',icon:FileText},
  {key:'certifications',label:'Certifications',icon:Award},
  {key:'languages',label:'Languages',icon:Languages}
];
function Editor({initial,template,setTemplate,onSave,onBack}) {
  const [data,setData] = useState(initial);
  const [tab,setTab] = useState('personal');
  const [showPreview,setShowPreview] = useState(true);
  const updatePersonal = (key,value) => setData(d=>({...d,personal:{...d.personal,[key]:value}}));
  const update = (key,value) => setData(d=>({...d,[key]:value}));
  const updateArray = (key,index,field,value) => setData(d=>({...d,[key]:d[key].map((item,i)=>i===index?{...item,[field]:value}:item)}));
  const addItem = (key,shape) => update(key,[...(data[key]||[]),shape]);
  const removeItem = (key,index) => update(key,data[key].filter((_,i)=>i!==index));
  const exportPDF = () => { window.print(); };
  return <div className="editor-page">
    <div className="editor-toolbar"><button className="back-btn" onClick={onBack}><ArrowLeft size={17}/> Back to resumes</button><div className="editor-actions"><button className="btn btn-outline" onClick={()=>setShowPreview(v=>!v)}><Eye size={16}/>{showPreview?'Hide preview':'Show preview'}</button><button className="btn btn-outline" onClick={()=>onSave(data)}><Save size={16}/> Save</button><button className="btn btn-dark" onClick={exportPDF}><Printer size={16}/> Download PDF</button></div></div>
    <div className={`editor-layout ${showPreview?'':'no-preview'}`}>
      <section className="form-panel">
        <div className="editor-title"><div className="eyebrow dark-eyebrow">RESUME BUILDER</div><h1>Build your resume</h1><p>Fill in your details. Your preview updates as you type.</p></div>
        <label className="field-label">Resume name<input className="input" value={data.title||''} onChange={e=>update('title',e.target.value)} placeholder="e.g. Software Developer Resume"/></label>
        <div className="editor-tabs">{fields.map(f=>{const Icon=f.icon;return <button key={f.key} className={tab===f.key?'selected':''} onClick={()=>setTab(f.key)}><Icon size={16}/><span>{f.label}</span></button>})}</div>
        <div className="form-section">
          {tab==='personal' && <><h2>Personal information</h2><p className="form-hint">Use accurate contact details so employers can reach you.</p><div className="form-grid">
            <Field label="Full name" value={data.personal.fullName} onChange={v=>updatePersonal('fullName',v)} placeholder="Your full name"/>
            <Field label="Professional title" value={data.personal.jobTitle} onChange={v=>updatePersonal('jobTitle',v)} placeholder="e.g. Frontend Developer"/>
            <Field label="Email" type="email" value={data.personal.email} onChange={v=>updatePersonal('email',v)} placeholder="you@example.com"/>
            <Field label="Phone" value={data.personal.phone} onChange={v=>updatePersonal('phone',v)} placeholder="+91 98765 43210"/>
            <Field label="Location" value={data.personal.location} onChange={v=>updatePersonal('location',v)} placeholder="City, Country"/>
            <Field label="LinkedIn URL" value={data.personal.linkedin} onChange={v=>updatePersonal('linkedin',v)} placeholder="linkedin.com/in/yourname"/>
            <Field label="GitHub URL" value={data.personal.github} onChange={v=>updatePersonal('github',v)} placeholder="github.com/yourname"/>
            <Field label="Portfolio / Website" value={data.personal.website} onChange={v=>updatePersonal('website',v)} placeholder="yourwebsite.com"/>
          </div><label className="field-label">Professional summary<textarea className="input textarea" value={data.personal.summary} onChange={e=>updatePersonal('summary',e.target.value)} placeholder="Write 2–4 concise sentences about your experience, strengths and career focus."/></label></>}
          {tab==='skills' && <><h2>Skills</h2><p className="form-hint">Separate skills with commas. Use specific tools and competencies.</p><label className="field-label">Skills<textarea className="input textarea large" value={data.skills} onChange={e=>update('skills',e.target.value)} placeholder="React, JavaScript, Excel, SQL, Communication..."/></label></>}
          {tab==='languages' && <><h2>Languages</h2><p className="form-hint">List languages and proficiency if useful.</p><label className="field-label">Languages<textarea className="input textarea" value={data.languages} onChange={e=>update('languages',e.target.value)} placeholder="English (Fluent), Hindi (Native)"/></label></>}
          {tab==='experience' && <ArrayEditor title="Work experience" hint="Add your roles, responsibilities and achievements." items={data.experience} fields={[['role','Job title'],['company','Company'],['location','Location'],['start','Start date'],['end','End date'],['description','Responsibilities and achievements','textarea']]} onChange={(i,k,v)=>updateArray('experience',i,k,v)} onAdd={()=>addItem('experience',{role:'',company:'',location:'',start:'',end:'',description:''})} onRemove={i=>removeItem('experience',i)}/>}
          {tab==='education' && <ArrayEditor title="Education" hint="Add your degrees, institutions and relevant details." items={data.education} fields={[['degree','Degree / qualification'],['institution','Institution'],['location','Location'],['start','Start year'],['end','End year'],['details','Relevant coursework / details','textarea']]} onChange={(i,k,v)=>updateArray('education',i,k,v)} onAdd={()=>addItem('education',{degree:'',institution:'',location:'',start:'',end:'',details:''})} onRemove={i=>removeItem('education',i)}/>}
          {tab==='projects' && <ArrayEditor title="Projects" hint="Show relevant work, what you built and the tools used." items={data.projects} fields={[['name','Project name'],['technologies','Technologies'],['link','Project URL'],['description','Project description','textarea']]} onChange={(i,k,v)=>updateArray('projects',i,k,v)} onAdd={()=>addItem('projects',{name:'',technologies:'',link:'',description:''})} onRemove={i=>removeItem('projects',i)}/>}
          {tab==='certifications' && <ArrayEditor title="Certifications" hint="Add relevant certificates, courses and training." items={data.certifications} fields={[['name','Certification name'],['issuer','Issuing organization'],['date','Completion date']]} onChange={(i,k,v)=>updateArray('certifications',i,k,v)} onAdd={()=>addItem('certifications',{name:'',issuer:'',date:''})} onRemove={i=>removeItem('certifications',i)}/>}
        </div>
        <div className="form-bottom"><button className="btn btn-outline" onClick={onBack}>Cancel</button><button className="btn btn-dark" onClick={()=>onSave(data)}><Save size={16}/> Save resume</button></div>
      </section>
      {showPreview && <section className="preview-panel"><div className="preview-head"><div><b>Live preview</b><small>Template and content preview</small></div><select value={template} onChange={e=>setTemplate(e.target.value)}>{templates.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></div><ResumePreview data={data} template={template}/></section>}
    </div>
  </div>;
}
function Field({label,value,onChange,placeholder,type='text'}) { return <label className="field-label">{label}<input className="input" type={type} value={value||''} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/></label>; }
function ArrayEditor({title,hint,items,fields,onChange,onAdd,onRemove}) {
  return <><h2>{title}</h2><p className="form-hint">{hint}</p>{items.map((item,i)=><div className="repeat-card" key={i}><div className="repeat-head"><b>{title} #{i+1}</b>{items.length>1&&<button className="remove-item" onClick={()=>onRemove(i)}><Trash2 size={15}/> Remove</button>}</div><div className="form-grid">{fields.map(([key,label,type])=><label className={`field-label ${type==='textarea'?'span-2':''}`} key={key}>{label}{type==='textarea'?<textarea className="input textarea" value={item[key]||''} onChange={e=>onChange(i,key,e.target.value)} placeholder={label}/>:<input className="input" value={item[key]||''} onChange={e=>onChange(i,key,e.target.value)} placeholder={label}/>}</label>)}</div></div>)}<button className="btn btn-outline add-entry" onClick={onAdd}><Plus size={16}/> Add {title.toLowerCase()}</button></>;
}

function ResumePreview({data,template}) {
  const p=data.personal||{};
  const list=(value)=>String(value||'').split(',').map(s=>s.trim()).filter(Boolean);
  const has = (v) => String(v||'').trim().length>0;
  return <article className={`resume-preview resume-${template}`}>
    <div className="resume-heading"><h1>{p.fullName||'Your Name'}</h1><div className="resume-job">{p.jobTitle||'Professional Title'}</div><div className="contact-line">{[p.email,p.phone,p.location,p.linkedin,p.github,p.website].filter(Boolean).join('  |  ') || 'Email · Phone · Location'}</div></div>
    {has(p.summary)&&<ResumeSection title="Professional Summary"><p>{p.summary}</p></ResumeSection>}
    {data.experience?.some(x=>has(x.role)||has(x.company))&&<ResumeSection title="Work Experience">{data.experience.filter(x=>has(x.role)||has(x.company)).map((x,i)=><div className="resume-entry" key={i}><div className="entry-top"><b>{x.role}</b><span>{[x.start,x.end].filter(Boolean).join(' – ')}</span></div><div className="entry-sub">{[x.company,x.location].filter(Boolean).join(' · ')}</div>{has(x.description)&&<p>{x.description}</p>}</div>)}</ResumeSection>}
    {data.education?.some(x=>has(x.degree)||has(x.institution))&&<ResumeSection title="Education">{data.education.filter(x=>has(x.degree)||has(x.institution)).map((x,i)=><div className="resume-entry" key={i}><div className="entry-top"><b>{x.degree}</b><span>{[x.start,x.end].filter(Boolean).join(' – ')}</span></div><div className="entry-sub">{[x.institution,x.location].filter(Boolean).join(' · ')}</div>{has(x.details)&&<p>{x.details}</p>}</div>)}</ResumeSection>}
    {list(data.skills).length>0&&<ResumeSection title={template==='developer'?'Technical Skills':template==='analyst'?'Technical & Analytical Skills':'Skills'}><p>{list(data.skills).join(' · ')}</p></ResumeSection>}
    {data.projects?.some(x=>has(x.name)||has(x.description))&&<ResumeSection title="Projects">{data.projects.filter(x=>has(x.name)||has(x.description)).map((x,i)=><div className="resume-entry" key={i}><div className="entry-top"><b>{x.name}</b><span>{x.link}</span></div>{has(x.technologies)&&<div className="entry-sub">{x.technologies}</div>}{has(x.description)&&<p>{x.description}</p>}</div>)}</ResumeSection>}
    {data.certifications?.some(x=>has(x.name))&&<ResumeSection title="Certifications">{data.certifications.filter(x=>has(x.name)).map((x,i)=><div className="resume-entry" key={i}><div className="entry-top"><b>{x.name}</b><span>{x.date}</span></div><div className="entry-sub">{x.issuer}</div></div>)}</ResumeSection>}
    {has(data.languages)&&<ResumeSection title="Languages"><p>{data.languages}</p></ResumeSection>}
    {!p.fullName&&!p.summary&&!data.experience?.some(x=>x.role||x.company)&&<div className="preview-placeholder">Start entering your information to see your resume here.</div>}
  </article>;
}
function ResumeSection({title,children}) { return <section className="resume-section"><h2>{title}</h2>{children}</section>; }

function SettingsPage({onClear}) { return <div className="content"><div className="page-intro"><div><div className="eyebrow dark-eyebrow">PREFERENCES</div><h1>Settings</h1><p>Manage how SmartResume stores your information.</p></div></div><div className="settings-card"><h3>Privacy and local data</h3><p>Your resume information is stored in this browser using LocalStorage. No account or external API is required. Clearing browser data may remove saved resumes.</p><button className="btn btn-danger" onClick={onClear}><Trash2 size={16}/> Clear all saved resumes</button></div><div className="settings-card"><h3>About SmartResume</h3><p>SmartResume is a browser-based resume builder. It helps organize your information into readable layouts, but cannot guarantee how every applicant tracking system will parse a document.</p><span className="settings-version">Version 1.0.0 · No AI · No API</span></div></div>; }

export default App;
