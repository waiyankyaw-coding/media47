import React from "react";
import API from "../../axios/axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import LoadingPage from "./loading";
import { useNavigate } from "react-router";
const playfair = { fontFamily: "'Playfair Display', Georgia, serif" };
const garamond = { fontFamily: "'EB Garamond', Georgia, serif" };
 
const Details: React.FC = () => {
  const id = useParams().id;
  interface detailsType {
    title: string;
    description: string;
    author: string;
    type: string;
    _id: string;
    createdAt: string;
    updatedAt: string;
  }
  const [details, setDetails] = useState<detailsType>( {} as detailsType);
  useEffect(() => {
    const nwesDetails = async () => {
      try {
        const res = await API.get(`/details/${id}`);
        if (res.status !== 200) {
          throw new Error(`news not found.. ${res.statusText}`);
        };
        setDetails(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    nwesDetails();
  }, []);
     const navigate = useNavigate();
  return ( 

  <div>
  { details._id ?
       
       
   <div>
           <div className="min-h-screen w-full bg-gradient-to-b from-[#d1d1d1] via-orange-[#9D7E50] to-orange-[#B18B5A] pt-[50px]">
 
      {/* Top rule */}
      <div className="w-full h-1 bg-[#1c1209]" />

 
      {/* Article */}
      <main className="w-full px-4 sm:px-8 lg:px-24 xl:px-48 2xl:px-72 py-10">
 
        {/* Category + date row */}
        <div className="flex items-center justify-between mb-3">

          <span
            className="text-[0.65rem] uppercase tracking-widest text-stone-400"
            style={garamond}
          >
            March 20, 2026
          </span>
        </div>
 
        {/* Thick rule */}
        <div className="border-t-4 border-[#1c1209] mb-4" />
 
        {/* Title */}
        <h1
          className="text-[#1c1209] text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4"
          style={playfair}
        >
              {details.title ? details.title :" untopic contents"}
        </h1>
 
  
 
        {/* Double rule */}
        <div className="border-t-2 border-double border-[#1c1209]/40 mb-4" />
 
        {/* Byline row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mb-6">
          <span className="text-[0.7rem] uppercase tracking-widest text-stone-500" style={garamond}>
            By <span className="text-[#1c1209] font-semibold">{details.author}</span>
          </span>
          <span className="text-[#1c1209]/20 hidden sm:inline">|</span>
          <span className="text-[0.7rem] uppercase tracking-widest text-stone-500" style={garamond}>
                 {details.type}
          </span>
          <span className="text-[#1c1209]/20 hidden sm:inline">|</span>
          <span className="text-[0.7rem] uppercase tracking-widest text-stone-500" style={garamond}>
            5 min read
          </span>
        </div>
 

 
        {/* Single rule */}
        <div className="border-t border-[#1c1209]/20 my-5" />
 
        {/* Body text */}
        <div className="flex flex-col gap-4">
          <p className="text-stone-800 text-base sm:text-lg leading-relaxed" style={garamond}>
            {details.description}
          </p>
          
        </div>
 
        {/* Bottom rule */}
        <div className="border-t border-[#1c1209]/20 mt-8 mb-6" />
 
        {/* Meta row */}
        <div className="flex flex-wrap gap-3 mb-8">

            <span className="text-[0.6rem] uppercase tracking-widest text-amber-800 border border-amber-800/30 px-3 py-1"
              style={garamond}>

              {details.type}
      
            </span>
          
        </div>
 
        {/* Reading done button */}
        <div className="flex justify-center">
          <button
            className="flex items-center gap-3 bg-[#1c1209] text-[#f4ede0] px-10 py-3 text-[0.7rem] uppercase tracking-widest hover:bg-stone-800 active:scale-[0.98] transition-all"
            style={garamond}
            onClick={()=>{navigate('/Home')}}
          >
            <span className="text-base leading-none">✓</span>
            Mark as Read
          </button>
        </div>
 
      </main>
 
      {/* Bottom rule */}
      <div className="w-full h-1 bg-[#1c1209] mt-10" />
 
    </div>
  </div> :
     <LoadingPage/>}
  </div>
 );
};
export default Details;
