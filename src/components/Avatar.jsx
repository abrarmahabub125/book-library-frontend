import AvatarPic from "../assets/avatar-man.png";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Profile from "../pages/Profile";

const Avatar = () => {
  const { user } = useContext(AuthContext);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(
        `https://json-server-backend-wiw7.onrender.com/users?id=${user}`,
      );
      const [data] = await res.json();
      setUserData(data);
    };
    fetchUser();
  }, [user]);

  return (
    <div>
      <div
        onClick={() => setIsProfileOpen(true)}
        className="border-tertiary size-8 cursor-pointer overflow-hidden rounded-full border p-0.5 shadow-2xs transition hover:shadow-2xl lg:size-12"
      >
        <img
          className="h-full w-full rounded-full object-cover object-center select-none"
          src={userData ? userData?.profilePhotoUrl : AvatarPic}
          alt="profile-pic"
        />
      </div>
      {isProfileOpen && <Profile setIsProfileOpen={setIsProfileOpen} />}
    </div>
  );
};

export default Avatar;
