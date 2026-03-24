
import { CircleChevronLeft,CircleChevronRight } from "lucide-react";

interface pagiType {
     pagiData : {
          totalPage : number,
            totalItems : number,
            currentPage : number,
     },
      setPage: React.Dispatch<React.SetStateAction<number>>
};

const Paginator  = ({pagiData,setPage}:pagiType) =>{

const {currentPage,totalPage,totalItems} = pagiData;
const nos:string[] = []
for(let i =1 ; i <= totalPage ; i++ ){
    nos.push(i.toString())
};

  return (
     <div className="w-[150px flex gap-[10px]">

        <button
        disabled={currentPage === 1}
        onClick={() => setPage(currentPage - 1)}
        className={`px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50`}
      >
        <CircleChevronLeft />
      </button>

                  {nos.map((d)=>{
                     return(
                       <button
              key={d}
              
              onClick={()=>{setPage(parseInt(d))}}
              aria-current="page"
              className={`relative z-10 inline-flex items-center bg-[#848786] px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
                   ${parseInt(d) === currentPage ? 'bg-amber-900' :''}
                `}
            >
              {d}
            </button>
                     )
                  })}
             
            <button
        disabled={currentPage === totalPage}
        onClick={() => setPage(currentPage + 1)}
        className={`px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50`}
      >
        <CircleChevronRight />
      </button>
     </div>
  )
}
export default Paginator;

