import { useRef, type ReactNode } from "react";
import { Chevron } from "./Icons";

export default function HeaderDropdown({id,label,accessibleLabel,open,onOpen,onClose,children,className=""}:{id:string;label:ReactNode;accessibleLabel?:string;open:boolean;onOpen:()=>void;onClose:()=>void;children:ReactNode;className?:string}) {
  const hovering=useRef(false);
  return <div className={`nav-group ${className}`} onPointerEnter={event=>{if(event.pointerType==='mouse'){hovering.current=true;onOpen()}}} onPointerLeave={()=>{hovering.current=false;onClose()}} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))onClose()}}>
    <button aria-label={accessibleLabel} aria-expanded={open} aria-controls={id} onClick={()=>{if(open&&!hovering.current)onClose();else onOpen()}} onKeyDown={event=>{if(event.key==='ArrowDown'){event.preventDefault();onOpen();requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>(`#${id} button`)?.focus())}}}>
      <span className="nav-label">{label}</span><Chevron/>
    </button>
    {open&&<div id={id} className="dropdown">{children}</div>}
  </div>;
}
