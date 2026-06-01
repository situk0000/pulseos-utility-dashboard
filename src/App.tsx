import {useEffect,useMemo,useState} from 'react';
import {Area,AreaChart,Bar,BarChart,Cell,Line,LineChart,Pie,PieChart,PolarAngleAxis,PolarGrid,Radar,RadarChart,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts';

type Stat={cpu:number;mem:number;disk:number;down:number;up:number};
type Point=Stat&{t:string};
type Log={t:string;m:string};
const rand=(a:number,b:number)=>Math.round(a+Math.random()*(b-a));
const clamp=(n:number)=>Math.max(3,Math.min(99,n));
const now=()=>new Date().toLocaleTimeString('en-IN',{hour12:false});
const colors=['#38bdf8','#a78bfa','#22d3ee','#fbbf24','#4ade80','#f472b6'];
const seed=()=>Array.from({length:12},(_,i)=>({t:i===11?'now':`-${22-i*2}s`,cpu:rand(25,72),mem:rand(45,76),disk:73,down:rand(20,85),up:rand(5,42)}));
function status(v:number){return v<=60?['GOOD','good']:v<=80?['WARN','warn']:['CRIT','crit'];}
function Card({name,value,unit,data,color}:{name:string;value:number;unit:string;data:Point[];color:string}){
  const [txt,cls]=status(unit==='MB/s'?Math.min(value,100):value);
  return <section className="metric"><div><p>{name}</p><b className={cls}>{txt}</b></div><h2 style={{color}}>{value}<small>{unit}</small></h2><div className="bar"><span style={{width:`${Math.min(value,100)}%`,background:color}}/></div><ResponsiveContainer height={38}><AreaChart data={data}><Area type="monotone" dataKey={name.includes('CPU')?'cpu':name.includes('MEM')?'mem':name.includes('DISK')?'disk':'down'} stroke={color} fill={color+'33'} strokeWidth={2}/></AreaChart></ResponsiveContainer></section>
}
function Panel({title,children}:{title:string;children:React.ReactNode}){return <section className="panel"><div className="ph"><span>{title}</span><i/></div>{children}</section>}
export default function App(){
  const [hist,setHist]=useState<Point[]>(seed());
  const [busy,setBusy]=useState('');
  const [logs,setLogs]=useState<Log[]>([{t:now(),m:'PulseOS dashboard booted'},{t:now(),m:'Live telemetry started'}]);
  const [health,setHealth]=useState({Performance:76,Security:84,Storage:62,Network:90,Battery:81});
  const stat=hist[hist.length-1];
  const disk=useMemo(()=>[
    {name:'System',gb:92},{name:'Apps',gb:84},{name:'Downloads',gb:55},{name:'Cache',gb:41},{name:'Media',gb:102},{name:'Free',gb:138}
  ],[]);
  const healthRows=Object.entries(health).map(([area,score])=>({area,score}));
  const score=Math.round(Object.values(health).reduce((a,b)=>a+b,0)/5);
  const addLog=(m:string)=>setLogs(x=>[{t:now(),m},...x].slice(0,6));
  useEffect(()=>{const id=setInterval(()=>setHist(h=>{const p=h[h.length-1];return [...h.slice(1),{t:'now',cpu:clamp(p.cpu+rand(-9,10)),mem:clamp(p.mem+rand(-5,6)),disk:p.disk,down:clamp(p.down+rand(-15,16)),up:clamp(p.up+rand(-8,9))}].map((p,i,a)=>({...p,t:i===a.length-1?'now':`-${(a.length-1-i)*2}s`}));}),2000);return()=>clearInterval(id)},[]);
  const alerts=[stat.mem>80&&'Memory usage is high — optimize RAM',stat.disk>70&&'Disk cache can be cleaned',stat.down<80&&'Network is stable',score>75&&'System health looks good'].filter(Boolean) as string[];
  function run(type:string){
    if(busy)return; setBusy(type); addLog(`${type} started`);
    setTimeout(()=>{setBusy(''); addLog(`${type} completed successfully`); setHealth(h=>({...h,Performance:Math.min(99,h.Performance+rand(2,6)),Storage:Math.min(99,h.Storage+rand(2,7)),Security:Math.min(99,h.Security+rand(1,5))})); if(type.includes('Cache')||type.includes('Temp'))setHist(h=>h.map((p,i)=>i===h.length-1?{...p,disk:Math.max(55,p.disk-4)}:p));},900);
  }
  const tip={contentStyle:{background:'#07111f',border:'1px solid #1e3550',borderRadius:10,color:'#dbeafe'},labelStyle:{color:'#7dd3fc'}};
  return <main className="app">
    <div className="orb o1"/><div className="orb o2"/>
    <header><div><h1>PulseOS Utility Dashboard</h1><p>Graph-first system analytics, cleaner, monitor and health checker</p></div><span className="live">● System Monitoring Active</span><button onClick={()=>run('Full Scan')}>Run Full Scan</button></header>
    <section className="metrics"><Card name="CPU Usage" value={stat.cpu} unit="%" data={hist} color="#38bdf8"/><Card name="MEMORY Usage" value={stat.mem} unit="%" data={hist} color="#a78bfa"/><Card name="DISK Usage" value={stat.disk} unit="%" data={hist} color="#fbbf24"/><Card name="NETWORK Speed" value={stat.down} unit="MB/s" data={hist} color="#4ade80"/></section>
    <section className="grid">
      <Panel title="CPU usage over time"><ResponsiveContainer height={220}><LineChart data={hist}><XAxis dataKey="t"/><YAxis domain={[0,100]}/><Tooltip {...tip}/><Line type="monotone" dataKey="cpu" stroke="#38bdf8" strokeWidth={3} dot={false}/></LineChart></ResponsiveContainer></Panel>
      <Panel title="Memory trend"><ResponsiveContainer height={220}><AreaChart data={hist}><XAxis dataKey="t"/><YAxis domain={[0,100]}/><Tooltip {...tip}/><Area type="monotone" dataKey="mem" stroke="#a78bfa" fill="#a78bfa44" strokeWidth={3}/></AreaChart></ResponsiveContainer></Panel>
      <Panel title="Network upload / download"><ResponsiveContainer height={220}><LineChart data={hist}><XAxis dataKey="t"/><YAxis/><Tooltip {...tip}/><Line dataKey="down" stroke="#4ade80" strokeWidth={3} dot={false}/><Line dataKey="up" stroke="#22d3ee" strokeWidth={3} dot={false}/></LineChart></ResponsiveContainer></Panel>
      <Panel title="Disk usage by category"><ResponsiveContainer height={220}><BarChart data={disk}><XAxis dataKey="name"/><YAxis/><Tooltip {...tip}/><Bar dataKey="gb" radius={[10,10,0,0]}>{disk.map((_,i)=><Cell key={i} fill={colors[i]}/>)}</Bar></BarChart></ResponsiveContainer></Panel>
      <Panel title="Storage distribution"><div className="split"><ResponsiveContainer width="55%" height={220}><PieChart><Pie data={disk} dataKey="gb" nameKey="name" innerRadius={55} outerRadius={90}>{disk.map((_,i)=><Cell key={i} fill={colors[i]}/>)}</Pie><Tooltip {...tip}/></PieChart></ResponsiveContainer><div>{disk.map((d,i)=><p className="legend" key={d.name}><b style={{background:colors[i]}}/>{d.name}<span>{d.gb}GB</span></p>)}</div></div></Panel>
      <Panel title="System health radar"><ResponsiveContainer height={220}><RadarChart data={healthRows}><PolarGrid stroke="#1e3550"/><PolarAngleAxis dataKey="area" tick={{fill:'#8ba8c8',fontSize:12}}/><Radar dataKey="score" stroke="#f472b6" fill="#f472b655"/><Tooltip {...tip}/></RadarChart></ResponsiveContainer></Panel>
    </section>
    <section className="bottom"><Panel title="Utility actions"><div className="actions">{['Clean Cache','Optimize Memory','Check Network','Scan Security','Clear Temp','Analyze Startup Apps'].map(a=><button className={busy===a?'loading':''} onClick={()=>run(a)} key={a}>{busy===a?'Working...':a}</button>)}</div></Panel><Panel title="Dynamic alerts"><div className="alerts">{alerts.map(a=><p key={a}>⚡ {a}</p>)}</div></Panel><Panel title="Activity logs"><div className="logs">{logs.map(l=><p key={l.t+l.m}><span>{l.t}</span>{l.m}</p>)}</div></Panel></section>
  </main>
}
