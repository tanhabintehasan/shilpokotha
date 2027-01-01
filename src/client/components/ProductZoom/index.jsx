import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, Minus, Plus, RotateCcw, X, ZoomIn } from "lucide-react";
import "./zoom.css";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const center = { x: 50, y: 50 };

/** Full-size product gallery. Hover starts a lens; click opens a touch-friendly viewer. */
export default function ProductZoom({ image, images, name = "Product" }) {
  const gallery = [...new Set((images?.length ? images : [image]).filter(Boolean))];
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [origin, setOrigin] = useState(center);
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dialogRef = useRef(null);
  const stageRef = useRef(null);
  const imageRef = useRef(null);
  const triggerRef = useRef(null);
  const pointers = useRef(new Map());
  const pinchRef = useRef(null);
  const dragRef = useRef(null);
  const selected = gallery[index] || gallery[0];
  const reset = () => { setScale(1); setOffset({x:0,y:0}); };
  const select = n => { setIndex((n + gallery.length) % gallery.length); setHover(false); setOrigin(center); reset(); };

  useEffect(() => { setIndex(0); setHover(false); setOrigin(center); reset(); }, [image]);
  useEffect(() => {
    if (!open || !dialogRef.current) return;
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
      if (dialog.open) dialog.close();
      triggerRef.current?.focus({preventScroll:true});
    };
  }, [open]);

  // Clamp panning to actual contained-image dimensions, not the whole viewport.
  function bounds(nextScale) {
    const stage = stageRef.current, img = imageRef.current;
    if (!stage || !img) return { x:0, y:0 };
    const width = stage.clientWidth, height = stage.clientHeight;
    const ratio = (img.naturalWidth || width) / (img.naturalHeight || height);
    const fittedW = Math.min(width, height * ratio);
    const fittedH = Math.min(height, width / ratio);
    return { x:Math.max(0,(fittedW * nextScale - width)/2), y:Math.max(0,(fittedH * nextScale - height)/2) };
  }
  function limit(pos, nextScale) {
    const b = bounds(nextScale);
    return {x:clamp(pos.x,-b.x,b.x),y:clamp(pos.y,-b.y,b.y)};
  }
  function changeZoom(value) {
    const next = clamp(value,1,4);
    setScale(next);
    setOffset(pos=>limit(pos,next));
  }
  function close() {
    setOpen(false); setHover(false); reset(); pointers.current.clear(); pinchRef.current=null; dragRef.current=null;
  }
  function onPointerDown(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    pointers.current.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.current.size===2){
      const [a,b]=[...pointers.current.values()];
      pinchRef.current={gap:Math.hypot(a.x-b.x,a.y-b.y),scale};
      dragRef.current=null;
    }else if(pointers.current.size===1){
      dragRef.current={x:event.clientX,y:event.clientY,offset};
    }
  }
  function onPointerMove(event) {
    if(!pointers.current.has(event.pointerId))return;
    pointers.current.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.current.size===2&&pinchRef.current){
      const [a,b]=[...pointers.current.values()];
      changeZoom(pinchRef.current.scale*Math.hypot(a.x-b.x,a.y-b.y)/Math.max(1,pinchRef.current.gap));
    }else if(dragRef.current){
      const d=dragRef.current;
      setOffset(limit({x:d.offset.x+event.clientX-d.x,y:d.offset.y+event.clientY-d.y},scale));
    }
  }
  function onPointerEnd(event) {
    pointers.current.delete(event.pointerId);
    pinchRef.current=null; dragRef.current=null;
    if(pointers.current.size===1){
      const [p]=pointers.current.values();dragRef.current={...p,offset};
    }
  }
  function keyboard(event) {
    if (event.key==="+" || event.key==="=") {event.preventDefault();changeZoom(scale+.5);}
    if (event.key==="-") {event.preventDefault();changeZoom(scale-.5);}
    if (event.key==="0") {event.preventDefault();reset();}
    if (event.key==="ArrowLeft"&&gallery.length>1&&scale===1) {event.preventDefault();select(index-1);}
    if (event.key==="ArrowRight"&&gallery.length>1&&scale===1) {event.preventDefault();select(index+1);}
    if(scale>1&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(event.key)){
      event.preventDefault();const delta={ArrowUp:[0,40],ArrowDown:[0,-40],ArrowLeft:[40,0],ArrowRight:[-40,0]}[event.key];setOffset(pos=>limit({x:pos.x+delta[0],y:pos.y+delta[1]},scale));
    }
  }
  function handleHover(event) {
    if(event.pointerType!=="mouse")return;
    const rect=event.currentTarget.getBoundingClientRect();
    setOrigin({x:clamp((event.clientX-rect.left)/rect.width*100,0,100),y:clamp((event.clientY-rect.top)/rect.height*100,0,100)});
    setHover(true);
  }

  if(!selected)return <div className="sk-zoom-empty">Product image unavailable</div>;
  return <div className="sk-gallery">
    <div className="sk-gallery-frame">
      <button ref={triggerRef} type="button" className={`sk-gallery-image ${hover?"is-magnified":""}`} aria-label={`Open zoom gallery for ${name}`} onPointerMove={handleHover} onPointerLeave={()=>setHover(false)} onClick={()=>{reset();setOpen(true);}}>
        <img src={selected} alt={name} draggable="false" style={{transformOrigin:`${origin.x}% ${origin.y}%`}}/>
        <span className="sk-zoom-cue"><ZoomIn size={17}/> Zoom image <Maximize2 size={15}/></span>
      </button>
      {gallery.length>1 && <><button type="button" className="sk-gallery-arrow previous" aria-label="Previous product image" onClick={()=>select(index-1)}><ArrowLeft size={20}/></button><button type="button" className="sk-gallery-arrow next" aria-label="Next product image" onClick={()=>select(index+1)}><ArrowRight size={20}/></button><span className="sk-gallery-count">{index+1} / {gallery.length}</span></>}
    </div>
    {gallery.length>1 && <div className="sk-gallery-thumbs" aria-label="Product photographs">{gallery.map((src,i)=><button key={src} type="button" aria-label={`View product image ${i+1}`} aria-pressed={i===index} onClick={()=>select(i)}><img src={src} alt={`${name} — view ${i+1}`} loading="lazy"/></button>)}</div>}
    <div className="sk-gallery-caption">Hover to magnify · Click or tap for full-screen zoom</div>
    {open&&<dialog className="sk-zoom-dialog" aria-label={`Zoom viewer for ${name}`} ref={dialogRef} onCancel={e=>{e.preventDefault();close();}} onKeyDown={keyboard}>
      <div className="sk-zoom-top"><div><span>PRODUCT GALLERY</span><h2>{name}</h2></div><button type="button" className="sk-zoom-control" aria-label="Close zoom viewer" onClick={close}><X size={24}/></button></div>
      <div className={`sk-zoom-stage ${scale>1?"can-pan":""}`} ref={stageRef} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd}>
        <img ref={imageRef} src={selected} alt={name} draggable="false" style={{transform:`translate(${offset.x}px,${offset.y}px) scale(${scale})`}}/>
      </div>
      <div className="sk-zoom-bottom">
        <div className="sk-zoom-tools"><button type="button" className="sk-zoom-control" aria-label="Zoom out" disabled={scale<=1} onClick={()=>changeZoom(scale-.5)}><Minus size={20}/></button><output aria-label="Zoom level">{Math.round(scale*100)}%</output><button type="button" className="sk-zoom-control" aria-label="Zoom in" disabled={scale>=4} onClick={()=>changeZoom(scale+.5)}><Plus size={20}/></button><button type="button" className="sk-zoom-control" aria-label="Reset zoom" onClick={reset}><RotateCcw size={18}/></button></div>
        <p>Drag to pan · Pinch to zoom · + / − keys</p>
        {gallery.length>1&&<div className="sk-zoom-tools"><button type="button" className="sk-zoom-control" aria-label="Previous image" onClick={()=>select(index-1)}><ArrowLeft size={18}/></button><span>{index+1} / {gallery.length}</span><button type="button" className="sk-zoom-control" aria-label="Next image" onClick={()=>select(index+1)}><ArrowRight size={18}/></button></div>}
      </div>
    </dialog>}
  </div>;
}
