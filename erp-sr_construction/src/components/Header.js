import React, { useEffect } from "react";
import logo1 from "../assests/SRpng.png";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { addUser, removeUser } from "../utils/userSlice";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          })
        );
        navigate("/home");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        navigate("/error");
      });
  };

  const user = useSelector((store) => store.user);

  return (
    <div className="flex justify-between items-center">
      <div className="logo-section p-4">
        <img src={logo1} alt="SR Construction" className="w-32" />
      </div>
      {user && (
        <div className="flex items-center px-4">
          <img
            className="w-12 h-12 mr-4 rounded-lg border-black border-2"
            src={user.photoURL}
            alt="User"
          />
          <div className="text-center">
            <h1 className="font-bold text-xl titleFont">
              Hi {user.displayName}!
            </h1>
            <button
              onClick={handleSignOut}
              className="font-bold bg-yellow-200 hover:bg-yellow-400 text-black px-4 py-1 rounded-lg italic text-sm">
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
