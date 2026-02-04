import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";
const Profile = ({ setIsProfileOpen }) => {
  const { logout } = useAuth();
  const userId = localStorage.getItem("user_id");
  const [user, setUser] = useState({});

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(
        `https://json-server-backend-wiw7.onrender.com/users?id=${userId}`,
      );
      const data = await res.json();
      const [user] = data;
      setUser(user);
    };

    fetchUser();
  }, [userId]);

  const handelLogout = () => {
    logout();
    toast.success("Logout successful.");
  };

  return (
    <div
      onClick={() => setIsProfileOpen(false)}
      className="bg-main border-secondaryBg shadow-secondaryBg absolute top-16 right-4 flex h-fit w-xs flex-col items-center rounded-lg border p-4 shadow-2xl lg:top-24 lg:right-10 xl:right-1/6"
    >
      <div className="bg-primary border-secondary size-20 overflow-hidden rounded-full border-2 lg:size-24">
        <img
          className="h-full w-full object-cover"
          src={user?.profilePhotoUrl}
          alt="profile-img"
        />
      </div>

      <div className="mt-4">
        <h2 className="text-primary text-base font-medium lg:text-lg">
          {user?.fullName}
        </h2>
        <p className="text-secondary text-center text-xs lg:text-sm">
          {user?.email}
        </p>
      </div>
      <div className="mt-4 flex w-full flex-1 items-center justify-between gap-2">
        <button className="bg-brand w-full cursor-pointer rounded-md py-1.5 text-sm font-medium text-white opacity-90 outline-0 transition-all hover:opacity-100 active:scale-95 lg:py-2">
          Edit Profile
        </button>
        <button
          onClick={handelLogout}
          className="bg-brand w-full cursor-pointer rounded-md py-1.5 text-sm font-medium text-white opacity-90 outline-0 transition-all hover:opacity-100 active:scale-95 lg:py-2"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
