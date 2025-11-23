import { FaMusic } from "react-icons/fa";
import { useUserData } from "../context/UserContext";
import { Link } from "react-router-dom";

const PlayListCard = () => {
  const {user, isAuth} = useUserData();
  return (
    <div className="flex items-center p-4 rounded-lg shadow-md cursor-pointer hover:bg-[#ffffff26]">
      <div className="w-10 h-10 bg-green-500 flex items-center justify-center rounded-md">
        <FaMusic className="text-white text-xl " />
      </div>
      <Link to='/playlist'>
      <div className="ml-4">
        <h2 className="text-green-500 text-[14px]">My PlayList</h2>
        <p className="text-gray-400 text-[10px]">
          PlayList • {isAuth ? user?.name : "Guest"}
        </p>
      </div>
      </Link>
    </div>
  );
};

export default PlayListCard;