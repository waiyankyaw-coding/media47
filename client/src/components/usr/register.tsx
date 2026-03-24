import React, { useState } from "react";
import { useNavigate } from "react-router";
import USERAPI from  '../../../axios/userapi';

const fraktur  = { fontFamily: "'UnifrakturMaguntia', cursive" };
const playfair = { fontFamily: "'Playfair Display', Georgia, serif" };
const garamond = { fontFamily: "'EB Garamond', Georgia, serif" };

interface FormType {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
interface ErrorType {

       name?: string,
      email? : string,
      password ?: string,
      confirmPassword?: string,
       
}

const Register: React.FC = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [exitEmail,setExitEmail] = useState('');
  const [error, setError] = useState('');
  const [valiErr,setValiErr] = useState<ErrorType>({})
  const navigate = useNavigate();

  const [form, setForm] = useState<FormType>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const update = <k extends keyof FormType>(k: k, v: FormType[k]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const inputClass =
    "w-full bg-transparent border border-[#1c1209]/25 px-3 py-2.5 text-sm text-[#1c1209] placeholder-stone-400 focus:outline-none focus:border-[#1c1209]/70";

  // handle form submission
  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // prevent page reload

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
  try{
     const res = await USERAPI.post('/register',form,{withCredentials:true});
       if(res.status!==200){
          throw new Error(res.statusText);
       }
     navigate('/Home')
  }catch(err:any){
     setExitEmail(err.response.data.message)
    const validationErr = err.response.data.error
     if (validationErr) {
        // If the errors come as an array (common with express-validator), 
        // we convert it to an object for easy UI mapping:
        const errorMap: ErrorType = {};
        validationErr.forEach((error: any) => {
          errorMap[error.path as keyof ErrorType] = error.msg;
        });
        setValiErr(errorMap);
      }
  }finally{
     setError('');
     
     
  }

    // proceed with API request here

  };

  return (
    <div className="min-h-screen w-full bg-[#D7D7D7] flex items-start justify-center px-4 py-10">
      <div className="w-full max-w-md bg-[#CCCCCC] border border-[#1c1209]/20">

        {/* Header */}
        <div className="px-6 pt-6 pb-4 text-center">
          <h1 className="text-[#1c1209] text-4xl leading-none" style={fraktur}>
            Media47
          </h1>
          <div className="border-t-2 border-double border-[#1c1209]/35 my-3" />
          <span className="text-[0.65rem] uppercase tracking-widest text-amber-800" style={garamond}>
            Join Us
          </span>
          <div className="border-t border-[#1c1209]/20 my-2" />
          <h2 className="text-[#1c1209] text-xl font-bold" style={playfair}>
            Create an Account
          </h2>
          <p className="text-stone-500 text-sm italic mt-1" style={garamond}>
            Fill in your details to get started.
          </p>
        </div>

        <div className="border-t-2 border-double border-[#1c1209]/25 mx-6" />

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">

          {error && <p className="text-red-600 text-sm">{error}</p>}
           {exitEmail && <p className="text-red-600 text-sm">{exitEmail}</p>}

          {/* Name */}
          <div className="flex flex-col gap-1">
            <label className="text-[0.65rem] uppercase tracking-widest text-stone-500" style={garamond}>
              Full Name
            </label>
            <input
              type="text"
              placeholder="e.g. Wai Yan Kyaw"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className={inputClass}
              style={garamond}
            />
            {valiErr.name && <p className="text-red-600 text-sm">{valiErr.name}</p>}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-[0.65rem] uppercase tracking-widest text-stone-500" style={garamond}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className={inputClass}
              style={garamond}
            />
            {valiErr.email && <p className="text-red-600 text-sm">{valiErr.email}</p>}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label className="text-[0.65rem] uppercase tracking-widest text-stone-500" style={garamond}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password…"
              value={form.password}
              onChange={(e) => { 
                update("password", e.target.value);
                setPassword(e.target.value);
              }}
              className={inputClass}
              style={garamond}
            />
            {valiErr.password && <p className="text-red-600 text-sm">{valiErr.password}</p>}
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-1">
            <label className="text-[0.65rem] uppercase tracking-widest text-stone-500" style={garamond}>
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Repeat password…"
              value={form.confirmPassword}
              onChange={(e) => {
                update("confirmPassword", e.target.value);
                setConfirmPassword(e.target.value);
              }}
              className={inputClass}
              style={garamond}
            />
            {valiErr.confirmPassword && <p className="text-red-600 text-sm">{valiErr.confirmPassword}</p>}
          </div>

          <div className="border-t border-[#1c1209]/20" />

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#1c1209] text-[#f4ede0] py-2.5 text-[0.7rem] uppercase tracking-widest hover:bg-stone-800 active:scale-[0.98] transition-all"
            style={garamond}
          >
            Register
          </button>

          {/* Login link */}
          <p className="text-center text-sm italic text-stone-500" style={garamond}>
            Already have an account?{" "}
            <span
              onClick={() => navigate("/Login")}
              className="text-amber-800 border-b border-amber-800/40 cursor-pointer hover:border-amber-800"
            >
              Sign in
            </span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Register;