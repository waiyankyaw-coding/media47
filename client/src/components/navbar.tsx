import React from "react";
import { Outlet } from "react-router";
import { Link } from "react-router";


const Navbar: React.FC = () => {

   const saved = localStorage.getItem("user");

  return (
    
<div className="bg-[#FFFFFF]">
         <div className="h-[80px] flex justify-between items-center  bg-[#333434]  sticky top-0 cursor-pointer">
      <h1
        className="text-center text-gray-300 leading-none text-[3vw] ml-[100px]"
        style={{ fontFamily: "'UnifrakturMaguntia', cursive" }}
      >
        Media47
      </h1>

      <ul className="flex   justify-center  items-center text-[1vw]  pt-[20px] gap-[90px] mr-[160px] text-gray-300 font-mono "
      >

            <Link  to={`/Home`}><li>Home</li></Link>
        {saved?.length && <Link  to={`/Post`}><li>Post</li></Link>}

   
      </ul>
    </div>
      <Outlet/>
</div>
  );
};
export default Navbar;
