import React, { useState } from "react";
import { useNavigate } from "react-router";
import USERAPI from "../../../axios/userapi";
import UserContext from "../../contextApi/userContext";
const fraktur = { fontFamily: "'UnifrakturMaguntia', cursive" };
const playfair = { fontFamily: "'Playfair Display', Georgia, serif" };
const garamond = { fontFamily: "'EB Garamond', Georgia, serif" };
import { useContext } from "react";



interface FormType {
  email: string;
  password: string;
}
interface ErrorType {
  email?: string;
  password?: string;
}

const Login: React.FC = () => {
 
  const navigate = useNavigate();
  const [form, setForm] = useState<FormType>({ email: "", password: "" });
  const [valiErr, setValiErr] = useState<ErrorType>({});
  const [passwordErr, setPasswordErr] = useState("");
  const [Noacc, setNoacc] = useState("");
   const { setUser,user } = useContext(UserContext);
  

  const update = <k extends keyof FormType>(k: k, v: FormType[k]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const inputClass =
    "w-full bg-transparent border border-[#1c1209]/25 px-3 py-2.5 text-sm text-[#1c1209] placeholder-stone-400 focus:outline-none focus:border-[#1c1209]/70";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // prevent page reload
    try {
      const res = await USERAPI.post("/login", form,{withCredentials:true});
      if (res.status !== 200) {
        throw new Error(`unsuccessful login process..`);
      }
        setUser(res.data.data);
        localStorage.setItem("user", JSON.stringify(res.data.data));
      setNoacc("");
      setPasswordErr("");
      navigate("/Home");
    } catch (err: any) {
      const validationErr = err.response.data.errors;
      const passwordErr = err.response.data.message;
      const NoaccErr = err.response.data.data;
      setNoacc(NoaccErr);
      setPasswordErr(passwordErr);
      if (validationErr) {
        const errorMap: ErrorType = {};
        validationErr.forEach((error: any) => {
          errorMap[error.path as keyof ErrorType] = error.msg;
        });
        setValiErr(errorMap);
      }
    }
    // Call your login API here
  };
console.log(user)
  return (

      <div className="min-h-screen w-full bg-gradient-to-b from-[#d1d1d1] via-orange-[#9D7E50] to-orange-[#B18B5A] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-[#CCCCCC] border border-[#1c1209]/20">
          {/* Header */}
          <div className="px-6 pt-6 pb-4 text-center">
            <h1
              className="text-[#1c1209] text-4xl leading-none"
              style={fraktur}
            >
              Media47
            </h1>
            <div className="border-t-2 border-double border-[#1c1209]/35 my-3" />
            <span
              className="text-[0.65rem] uppercase tracking-widest text-amber-800"
              style={garamond}
            >
              Welcome Back
            </span>
            <div className="border-t border-[#1c1209]/20 my-2" />
            <h2 className="text-[#1c1209] text-xl font-bold" style={playfair}>
              Sign In
            </h2>
            <p className="text-stone-500 text-sm italic mt-1" style={garamond}>
              Enter your credentials to continue.
            </p>
          </div>

          <div className="border-t-2 border-double border-[#1c1209]/25 mx-6" />

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="px-6 py-5 flex flex-col gap-4"
          >
            {/* Email */}
            <div className="flex flex-col gap-1">
              <label
                className="text-[0.65rem] uppercase tracking-widest text-stone-500"
                style={garamond}
              >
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
              {valiErr.email && (
                <p className="text-red-600 text-sm">{valiErr.email}</p>
              )}
              {Noacc && <p className="text-red-600 text-sm">{Noacc}</p>}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
              <label
                className="text-[0.65rem] uppercase tracking-widest text-stone-500"
                style={garamond}
              >
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password…"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                className={inputClass}
                style={garamond}
              />
              {valiErr.password && (
                <p className="text-red-600 text-sm">{valiErr.password}</p>
              )}
              {passwordErr && (
                <p className="text-red-600 text-sm">{passwordErr}</p>
              )}
            </div>

            <div className="border-t border-[#1c1209]/20" />

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#1c1209] text-[#f4ede0] py-2.5 text-[0.7rem] uppercase tracking-widest hover:bg-stone-800 active:scale-[0.98] transition-all"
              style={garamond}
            >
              Sign In
            </button>

            {/* Register link */}
            <p
              className="text-center text-sm italic text-stone-500"
              style={garamond}
            >
              Don't have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-amber-800 border-b border-amber-800/40 cursor-pointer hover:border-amber-800"
              >
                Register
              </span>
            </p>
          </form>
        </div>
      </div>

  );
};

export default Login;
