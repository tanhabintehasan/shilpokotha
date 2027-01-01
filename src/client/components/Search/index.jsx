import React,{useState,useEffect} from "react";
import Button from "@mui/material/Button";
import { IoSearch } from "react-icons/io5";
import { useNavigate,useSearchParams } from "react-router-dom";
export default function Search(){
  const navigate=useNavigate(),[params]=useSearchParams(),[q,setQ]=useState(params.get("q")||"");
  const query=params.get("q")||"";
  useEffect(()=>setQ(query),[query]);
  return <form role="search" className="searchbox w-full h-[50px] bg-[#F5F0E6] rounded-[5px] border border-[#B89B7A] relative" onSubmit={e=>{e.preventDefault();navigate(q.trim()?"/shop?q="+encodeURIComponent(q.trim()):"/shop");}}>
    <input type="search" aria-label="Search products" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search for products..." className="w-full h-[45px] pl-4 pr-12 text-[#111111] placeholder:text-[#6B6B6B] rounded-[5px] bg-transparent outline-none text-[15px]"/>
    <Button type="submit" aria-label="Search" className="!absolute top-[5px] right-[5px] z-50 !w-[37px] !min-w-[37px] h-[37px] !rounded-full !text-black"><IoSearch className="text-[#B89B7A] text-[22px]"/></Button>
  </form>;
}
