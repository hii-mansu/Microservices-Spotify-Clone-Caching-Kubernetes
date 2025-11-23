import axios from "axios";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import toast, { Toaster } from "react-hot-toast";

const server = import.meta.env.VITE_USER_SERVER;

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  playList: string;
}

interface UserContextType {
  user: User | null;
  isAuth: boolean;
  loading: boolean;
  btnLoading: boolean;
  loginUser: (
    email: string, password: string, navigate: (path: string) => void,
  )=> Promise<void>;
  saveSong: (songId: string)=> void;
  LogOutUser: ()=> Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);

  async function loginUser(
    email: string,
    password: string,
    navigate: (path: string) => void
  ) {
    setBtnLoading(true);
    if(!email || !password){
                toast.error("Please fill all the fields");
                return
            }
    try {
      const { data } = await axios.post(`${server}/api/v1/user/login`, {
        email,
        password,
      });
      toast.success("Login Successful");
      localStorage.setItem("token", data.token);
      //localStorage.setItem("loggedIn", "true");
      setUser(data.user);
      setIsAuth(true);
      setBtnLoading(false);
      navigate("/");
    } catch (error) {
  const err = error as any;
  console.log(err.response?.data?.message || err.message);
  toast.error(err.response?.data?.message || err.message);
  setBtnLoading(false);
  //localStorage.setItem("loggedIn", "");

      //console.log(error.response?.data?.message);
      setBtnLoading(false);
      //localStorage.setItem("loggedIn", "");
    }
  }

  async function fatchUserData() {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `${server}/api/v1/user/profile`,{
          headers:{
            token: localStorage.getItem("token")
          }
        }
      );
      console.log(data.user);
      setUser(data.user);
      setIsAuth(true);
      setBtnLoading(false);
      //localStorage.setItem("loggedIn", "true");
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      setUser(null);
      setIsAuth(false);
      setBtnLoading(false);
      //localStorage.setItem("loggedIn", "");
    }
  }

  async function LogOutUser(){
    setUser(null);
    setIsAuth(false);
    localStorage.removeItem("token");
    //localStorage.setItem("loggedIn", "");
    //window.location.reload();
  }

  async function saveSong(songId: string){
    if(isAuth){
      try {
      const {data} = await axios.get(`${server}/api/v1/user/addToPlaylist/${songId}`,{
        headers:{ token: localStorage.getItem("token")},
      });
      fatchUserData();
      console.log(data);
      toast.success(data.message);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
    }else{
      toast.error("Please login to save song");
    }
  }


  useEffect(() => {
      fatchUserData();
  }, []);

  return (
    <UserContext.Provider value={{ user, loading, isAuth, btnLoading, loginUser, LogOutUser, saveSong }}>
      {children}
      <Toaster/>
    </UserContext.Provider>
  );
};

export const useUserData = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUserData must be used within a userProvider");
  }
  return context;
};
