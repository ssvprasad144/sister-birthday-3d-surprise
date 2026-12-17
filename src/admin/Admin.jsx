import React,{useState}from"react";
import{ArrowLeft,Camera,Check,Copy,ExternalLink,Image as ImageIcon,Upload}from"lucide-react";
import "./admin.css";
const slots=[
{id:"memory-1",label:"Memory 01",description:"Childhood / early years"},
{id:"memory-2",label:"Memory 02",description:"Growing up"},
{id:"memory-3",label:"Memory 03",description:"Special moments"},
{id:"memory-4",label:"Memory 04",description:"Today"},
{id:"final",label:"Final photo",description:"Birthday finale"}
];
export default function Admin({onView}){
 const[previews,setPreviews]=useState({}),[status,setStatus]=useState(""),[drag,setDrag]=useState(null);
 const select=(slot,files)=>{const file=files?.[0];if(!file||!file.type.startsWith("image/"))return;if(previews[slot.id]) URL.revokeObjectURL(previews[slot.id]);setPreviews(p=>({...p,[slot.id]:URL.createObjectURL(file)}));setStatus("Ready: "+slot.id+".jpeg");};
 return <div className="admin-page"><div className="admin-shell">
  <header className="admin-head"><div><span className="admin-kicker">BIRTHDAY EXPERIENCE · ADMIN</span><h1>Photo Studio</h1><p>Choose photos for this tab only. Reloading clears them.</p></div><button onClick={()=>onView(previews)} className="back"><ArrowLeft size={15}/> View experience</button></header>
  <div className="admin-note"><Check size={17}/><div><b>Photos stay on this device.</b><span>No upload or account required.</span></div></div>
  <section className="admin-grid">{slots.map(slot=><article className="upload-card" key={slot.id}><div className="card-top"><div><span>{slot.label}</span><h2>{slot.description}</h2></div><Camera size={19}/></div>
   <label className={"drop "+(drag===slot.id?"drag":"")} onDragEnter={()=>setDrag(slot.id)} onDragLeave={()=>setDrag(null)} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();setDrag(null);select(slot,e.dataTransfer.files)}}>
    {previews[slot.id]?<img src={previews[slot.id]} alt={slot.description}/>:<><ImageIcon size={30}/><b>Choose photo</b><small>or drag & drop</small></>}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>select(slot,e.target.files)}/>
   </label><div className="filename"><code>{slot.id}.jpeg</code></div>
  </article>)}</section>
  {status&&<div className="admin-status"><Check size={16}/>{status}</div>}
 </div></div>
}
