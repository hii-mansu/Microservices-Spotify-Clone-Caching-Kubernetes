import { BiLogIn } from "react-icons/bi";
import { FaBell, FaCrown, FaDownload } from "react-icons/fa";
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import { LuLogOut } from "react-icons/lu";
import { Link } from "react-router-dom";
import { useUserData } from "../context/UserContext";

const NavBar: React.FC = () => {
  //const user = false;
  const { isAuth, LogOutUser } = useUserData();
  const logOutHandler = async () => {
    await LogOutUser();
  }
  return (
    <div className="flex flex-col-reverse lg:flex-row justify-between gap-4 mb-4 bg-neutral-900">
      <div className="flex gap-3 text-white">
        <button className="p-2 bg-green-600 rounded-full hover:bg-green-500 cursor-pointer">
          <IoMdArrowBack />
        </button>
        <button className="p-2 bg-green-600 rounded-full hover:bg-green-500 cursor-pointer">
          <IoMdArrowForward />
        </button>
      </div>

      <div className="flex items-center justify-between gap-4">
        
        <a href="https://apps.microsoft.com/home?hl=en-US&gl=IN" className="hidden lg:flex items-center gap-2 px-3 bg-green-600 py-1 rounded-full hover:bg-green-500 cursor-pointer"><FaDownload/>Install App</a>
        <button className="flex items-center gap-2 px-3 bg-green-600 py-1 rounded-full hover:bg-green-500 cursor-pointer"><FaCrown/>Premium</button>
        <FaBell className="text-xl cursor-pointer text-green-500 hover:text-green-400" />
        {
          isAuth ? <button onClick={logOutHandler} className="flex flex-row gap-2 justify-center items-center cursor-pointer"><LuLogOut className="text-[15px]"/>Logout</button> : <Link to={'/login'} className="flex flex-row gap-2 justify-center items-center cursor-pointer"><BiLogIn className="text-[21px] text-green-500"/>Login</Link>
        }
        {/*<div className="flex items-center gap-2 bg-green-600 px-1.5 py-1 rounded-full hover:bg-green-500 cursor-pointer">
          <FaUserCircle className="text-2xl" />
          <span className="text-sm font-medium hidden sm:block">Profile</span>
        </div>*/}
      </div>
    </div>
  );
};

export default NavBar;
