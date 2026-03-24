import { useNavigate } from "react-router";

const fraktur  = { fontFamily: "'UnifrakturMaguntia', cursive" };
const playfair = { fontFamily: "'Playfair Display', Georgia, serif" };
const garamond = { fontFamily: "'EB Garamond', Georgia, serif" };


const NotFound = () => {
   const navigate = useNavigate();
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#d1d1d1] via-orange-[#9D7E50] to-orange-[#B18B5A] flex items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4 text-center">

        <h1 className="text-[#1c1209] text-5xl leading-none" style={fraktur}>
          Media47
        </h1>

        <div className="border-t-2 border-double border-[#1c1209]/40 w-48" />

        <p className="text-[#1c1209] text-2xl font-bold" style={playfair}>
          No Stories Found
        </p>

        <p className="text-stone-500 text-base italic" style={garamond}>
          There are no articles to display at this time.
        </p>

        <div className="border-t border-[#1c1209]/20 w-48" />

        <button
          onClick={()=>{
          navigate('/Login')
          }}
          className="bg-[#1c1209] text-[#f4ede0] px-8 py-2.5 text-[0.7rem] uppercase tracking-widest hover:bg-stone-800 active:scale-[0.98] transition-all"
          style={garamond}
        >
          ← Back to Home / Login
        </button>

      </div>
    </div>
  );
};

export default NotFound;