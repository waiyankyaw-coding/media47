// ./contextApi/userContext.ts
import { createContext } from "react";

interface User {
  id?: string;
  name?: string;
  email?: string;
  token?: string;
}

interface UserContextType {
  user: User | null;                // user can be null initially
  setUser: React.Dispatch<React.SetStateAction<User | null>>; // type from useState
}

// Provide default values so TypeScript is happy
const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {}, // dummy function
});

export default UserContext;