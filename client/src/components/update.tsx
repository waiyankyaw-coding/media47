import React, { useState } from "react";
import API from "../../axios/axios";
const garamond = { fontFamily: "'EB Garamond', Georgia, serif" };
const playfair = { fontFamily: "'Playfair Display', Georgia, serif" };
import { useParams } from "react-router";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import { AxiosError } from "axios";
interface FormType {
  title: string;
  description: string;
  author: string;
  type: string;
};
interface ErrorType {

       title?: string,
      description? : string,
      author ?: string,
      type ?: string,
       
}

const UpdateForm: React.FC = () => {
          const [error,setError] = useState<ErrorType>({})
    const navigate = useNavigate();

    const id = useParams().id

  const [form, setForm] = useState<FormType>({
    title: '',
    description:'',
    author:'',
    type: '',
  });
    

  useEffect(() => {
    const nwesDetails = async () => {
      try {
        const res = await API.get(`/details/${id}`);
        if (res.status !== 200) {
          throw new Error(`news not found.. ${res.statusText}`);
        };
         setForm({
        title: res.data.title,
        description: res.data.description,
        author: res.data.author,
        type: res.data.type,
      });
      } catch (err) {
        console.log(err);
      }
    };
    nwesDetails();
  }, []);


  //update
const Update = async () => {
  try {
    const res = await API.patch(`/update/${id}`, form);

    if (res.status !== 200) {
      throw new Error(res.statusText);
    }

    navigate("/Home");
  } catch (err:unknown) {
            if (err instanceof AxiosError && err.response) {
              // Assuming your 'Validator' middleware returns an object 
              // where keys match your form fields (e.g., { title: "Title is required" })
              const serverErrors = err.response.data.error; 
              
              if (serverErrors) {
                // If the errors come as an array (common with express-validator), 
                // we convert it to an object for easy UI mapping:
                const errorMap: ErrorType = {};
                serverErrors.forEach((error: any) => {
                  errorMap[error.path as keyof ErrorType] = error.msg;
                });
                setError(errorMap);
              } else {
                // Fallback for general errors
                console.error("An unexpected error occurred", err.response.data);
              }
            }
  }
};

  const update = <k extends keyof FormType>(k: k, v: FormType[k]) =>
    setForm((f) => ({ ...f, [k]: v }));
console.log(error)
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#d1d1d1] via-orange-[#9D7E50] to-orange-[#B18B5A]">
      <div className="min-h-screen w-full flex items-start justify-center px-4 py-12">

        <div className="w-full max-w-xl bg-[#CCCCCC] border border-[#1c1209]/20">

          {/* Form header */}
          <div className="px-6 pt-6 pb-4">
            <span className="text-[0.65rem] uppercase tracking-widest text-amber-800" style={garamond}>
              Edit
            </span>
            <div className="border-t border-[#1c1209]/30 mt-2 mb-3" />
            <h1 className="text-[#1c1209] text-2xl font-bold" style={playfair}>
              Update Story
            </h1>
            <p className="text-stone-500 text-sm italic mt-1" style={garamond}>
              Revise the details below and save your changes.
            </p>
          </div>

          <div className="border-t-2 border-double border-[#1c1209]/30 mx-6" />

          {/* Fields */}
          <div className="px-6 py-5 flex flex-col gap-5">

            {/* Title */}
            <div className="flex flex-col gap-1">
              <label className="text-[0.65rem] uppercase tracking-widest text-stone-500" style={garamond}>
                Headline
              </label>
              <input
                type="text"
                placeholder="Enter story headline…"
                value={form?.title}
                onChange={(e) => update("title", e.target.value)}
                className="w-full bg-transparent border border-[#1c1209]/25 px-3 py-2.5 text-sm text-[#1c1209] placeholder-stone-400 focus:outline-none focus:border-[#1c1209]/70"
                style={garamond}
              />
                {error.title && <span className="text-red-500 text-sm" >{error.title}</span>}
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1">
              <label className="text-[0.65rem] uppercase tracking-widest text-stone-500" style={garamond}>
                Description
              </label>
              <textarea
                rows={6}
                placeholder="Write the story body…"
                value={form?.description}
                onChange={(e) => update("description", e.target.value)}
                className="w-full bg-transparent border border-[#1c1209]/25 px-3 py-2.5 text-sm text-[#1c1209] placeholder-stone-400 focus:outline-none focus:border-[#1c1209]/70 resize-none"
                style={garamond}
              />
                {error.description && <span className="text-red-500 text-sm" >{error.description}</span>}
            </div>

            {/* Author */}
            <div className="flex flex-col gap-1">
              <label className="text-[0.65rem] uppercase tracking-widest text-stone-500" style={garamond}>
                Author Name
              </label>
              <input
                type="text"
                placeholder="e.g. Eleanor Hart"
                value={form?.author}
                onChange={(e) => update("author", e.target.value)}
                className="w-full bg-transparent border border-[#1c1209]/25 px-3 py-2.5 text-sm text-[#1c1209] placeholder-stone-400 focus:outline-none focus:border-[#1c1209]/70"
                style={garamond}
              />
                {error.author && <span className="text-red-500 text-sm" >{error.author}</span>}
            </div>

            {/* Type */}
            <div className="flex flex-col gap-1">
              <label className="text-[0.65rem] uppercase tracking-widest text-stone-500" style={garamond}>
                Category
              </label>
              <input
                type="text"
                placeholder="Type"
                value={form?.type}
                onChange={(e) => update("type", e.target.value)}
                className="w-full bg-transparent border border-[#1c1209]/25 px-3 py-2.5 text-sm text-[#1c1209] placeholder-stone-400 focus:outline-none focus:border-[#1c1209]/70"
                style={garamond}
              />
                {error.type && <span className="text-red-500 text-sm" >{error.type}</span>}
            </div>

            <div className="border-t border-[#1c1209]/20" />

            {/* Actions */}
            <div className="flex gap-3">
              <button
              onClick={()=>{
                 Update();
              }}
                className="flex-1 bg-[#1c1209] text-[#f4ede0] py-2.5 text-[0.7rem] uppercase tracking-widest hover:bg-stone-800 active:scale-[0.98] transition-all"
                style={garamond}
              >
                Save Changes
              </button>
              <button
                className="px-5 py-2.5 border border-[#1c1209]/30 text-[0.7rem] uppercase tracking-widest text-stone-500 hover:border-[#1c1209]/60 hover:text-stone-700 active:scale-[0.98] transition-all"
                style={garamond}
                onClick={() => {
                    setForm({ title: "", description: "", author: "", type: "" });
                    navigate('/Home');
                }
            }
              >
                Back
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateForm;