import React from "react";
import UserContext from "./contextApi/userContext";
import { createBrowserRouter,RouterProvider } from "react-router";
import Navbar from "./components/navbar";
import Home from "./components/home";
import CreateForm from "./components/create";
import Details from "./components/news_details";
import UpdateForm from "./components/update";
import Register from "./components/usr/register";
import Login from "./components/usr/login";
import { useState } from "react";
interface User {
  id?: string;
  name?: string;
  email?: string;
  token?: string;
}

const App : React.FC =()  => {

 const [user, setUser] = useState<User | null>(() => {
  const saved = localStorage.getItem("user");
  return saved ? JSON.parse(saved) : null;
});
   const router  = createBrowserRouter([
        {path:'/' , element:<Navbar/> ,errorElement:<div>404 not found..</div>,children:[
         {path:'/',element: <Login/>},
         {path:'/Home',element:<Home/>},
         {path:'/Post',element:<CreateForm/>},
         {path:'/details/:id',element:<Details/>},
         {path:'/update/:id',element:<UpdateForm/>},
         {path:'/Register',element:<Register/>},
         {path:'/Login',element:<Login/>},
      
        ]}
   ]);
   
       return (
         <UserContext.Provider value={{user,setUser}}>
          <div className=" bg-gradient-to-b from-[#d1d1d1] via-orange-[#9D7E50] to-orange-[#B18B5A]">
 <RouterProvider router={router}/>
            
          </div>
          </UserContext.Provider>
       );
};
export default App;