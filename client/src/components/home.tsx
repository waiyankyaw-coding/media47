import React from "react";
import Paginator from "./paginator";
import { RectangleEllipsis } from "lucide-react";
import { useState, useEffect } from "react";
import API from "../../axios/axios";
import LoadingPage from "./loading";
import { Trash,FilePenLine } from "lucide-react";
import { useNavigate } from "react-router";
import { Link } from "react-router";
import { TypeAnimation } from 'react-type-animation';
import NotFound from "./nodata";
import USERAPI from "../../axios/userapi";
const Home: React.FC = () => {
  
  interface dataType {
    title: string;
    description: string;
    author: string;
    type: string[];
    _id:string,
    createdAt : string,
    updatedAt : string,
  }
  interface PagiType {
  totalPage: number;
  totalItems: number;
  currentPage: number;
}
  const[page,setPage] = useState<number>(1)
  const [data, setData] = useState<dataType[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
const [pagi, setPagi] = useState<PagiType>({
  totalPage: 1,
  totalItems: 0,
  currentPage: 1,
});
  const navigate = useNavigate();

  useEffect(() => {
    const Fetching = async () => {
      try {
            setLoading(true);
        const res = await API.get(`?page=${page}&limit=4&search=${search}`);
        if (res.status !== 200) {
          throw new Error(`error is there ! ${res.statusText}`);
        }
        setData(res?.data.data);
        setPagi({
            totalPage : res?.data.totalPage,
            totalItems : res?.data.totalItems,
            currentPage : page,
        })
 

      } catch (err) {
        console.log(err);
      }finally{
         setLoading(false);
      }
    };
    Fetching();
  }, []);

const Delete = async(id:string) => {
          
            try{
                const res = await API.delete(`/delete/${id}`) ;
                if(res.status !== 200){
                   throw new Error(`unsuccess delete process ! , ${res.statusText}`)
                }
                 window.location.reload();
            }catch(err){
               console.log(err);
            }
};
const Logout =async() =>{
     try{
        const res = await USERAPI.post('/logout');
         if(res.status !== 200){
          throw new Error(res.statusText);
         }
         localStorage.removeItem("user"); // remove saved user
         navigate('/Login')
     }catch(err){
       console.log(err)
     }
};


  return (
     <div>
        {  !!pagi.totalItems  &&
                 <div className="min-h-screen w-full bg-gradient-to-b from-[#d1d1d1] via-orange-[#9D7E50] to-orange-[#B18B5A]">
      <div className="flex justify-center ">
        {/* news list */}
        <div className="">

             {
                    data.map((d)=>{
                        return(
            <div className="bg-[#CCCCCC] w-[900px] h-[300px] border-t-2 border-[black]  mt-[60px]  rounded-tl-[7px] rounded-br-[7px]  shadow-black shadow-2xl " key={d._id} >
            <div>
              <h1 className="text-[1.2vw] mt-[15px] ml-[30px] font-serif">
              {d?.title}
              </h1>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[0.8vw] ml-[30px] text-black">
                {new Date(d.createdAt).toLocaleDateString()+' => ' +  d.author}
              </span>
                <div className="mr-[50px] flex gap-[20px] cursor-pointer">
                  <FilePenLine  onClick={()=> navigate(`/update/${d._id}`)}/>
                     <Trash  color="#C84332" onClick={()=>{
                                    Delete(d?._id);
                              
                     }}/>
                </div>
            </div>
            <div className="flex justify-center mt-[30px]">
              {" "}
              <div className="w-[90%] h-[1px]  bg-black"></div>
            </div>
            <div className=" flex justify-center mt-[25px]">
              <p className="w-[80%] overflow-hidden line-clamp-3 text-ellipsis font-serif text-[0.8vw] font-semibold">
                 {d?.description}
              </p>
            </div>
            <div className="mt-[50px] flex justify-end items-center mr-[30px] gap-[5px] text-[black] font-bold cursor-pointer " onClick={()=>{

              navigate(`/details/${d?._id}`)
                  
            }}>
              <span>continue reading</span>
              <RectangleEllipsis size={38} strokeWidth={1} />
            </div>
          </div>     
                        );
                    })
             }

        </div>

        <div className="bg-[#CCCCCC] w-[400px] h-[700px] border-t-2 border-[black]  m-[50px] fixed left-[30px] rounded-tl-[7px] rounded-br-[7px] shadow-gray-900 shadow-2xl">
          <div className="mt-[50px] ml-[30px] font-serif mr-[30px]">
     <TypeAnimation
  sequence={[
    '',
    1000,
    'Your Daily Source of Truth',
    1500,
     'Welcome to our news platform, where we bring you the latest and most relevant stories from around the world. From breaking headlines and global politics to economic trends, technology advancements, and cultural insights, our goal is to keep you informed with accurate, timely, and engaging content. We believe in the power of information and strive to deliver stories that matter, helping you stay connected to what is happening locally and globally. Whether you are looking for in-depth analysis or quick updates, our platform ensures a seamless and reliable news experience designed for modern readers.',
    900,
    'From World Affairs to Technology',
    1500,
    'All News in One Place',
    1500,
  ]}
  wrapper="span"
  speed={50}
  style={{ fontSize: '1vw', display: 'inline-block' }}
  repeat={Infinity}
/>
</div>
        </div>


        <div className="fixed right-[30px]">
          <input
          onChange={(e) => {
  setSearch(e.target.value);
  setPage(1); // 🔥 VERY IMPORTANT
}}
            type="text"
            placeholder="search news"
            className="w-[400px]  h-[45px] mt-[30px]  text-[black] border outline-none pl-[30px] bg-[#CCCCCC] rounded-[7px]"
          />

          <div className="flex   justify-center mt-[10px]">
            <div className="bg-[#CCCCCC] w-[320px] h-[400px]     rounded-tl-[7px] rounded-[12px] shadow-gray-900 shadow-2xl mt-[80px]">
              <div className="flex justify-center mt-[20px]">
               <div> 
                <h1 className="text-black font-bold text-[1vw]">Pin board</h1>
                 <div className="mt-[40px] flex flex-col gap-[20px]">
                   <div className="font-semibold">News( {pagi.totalItems} )</div>
                   <div className="font-semibold">Current page( {pagi.currentPage} )</div>
                    <div className="font-semibold">Pages( {pagi.totalPage} )</div>
                    </div>
                    <div className="mt-[40px] text-sm flex flex-col">
                     <span> media47 by wai yan kyaw</span>
                      <Link to={'https://www.waiyankyaw.com'}><span className="font-bold">waiyankyaw.com</span></Link>
                      </div>
                       <div className="flex justify-center items-center mt-[20px]">
                            <div className="w-[90px] h-[30px] bg-red-800  rounded-[7px] flex justify-center items-center text-white"><button onClick={()=>{Logout()}}>logout</button></div>
                       </div>
               </div>
               
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-[40px]  mb-[40px]">
        <Paginator pagiData = {pagi} setPage = {setPage} />
      </div>
    </div>
    
     }
     {
      loading  && <div><LoadingPage/></div>
     }
         
         {
           pagi.totalItems === 0 && <div><NotFound/></div>
         }
     </div>

    
  );
};
export default Home;
