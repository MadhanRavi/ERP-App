import React, { useRef, useState } from "react";
import Input from "./Input";
import InputPassword from "./InputPassword";
import PrimaryButton from "./PrimaryButton";
import { signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { validateFormData } from "../utils/validate";
import { auth } from "../utils/firebase";
import Header from "./Header";
import { addUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";
import { USER_IMG } from "../utils/constants";

const Login = () => {
  const email = useRef(null);
  const password = useRef(null);
  const dispatch = useDispatch();
  const [errMsg, setErrMsg] = useState(true);

  const formSubmit = (e) => {
    e.preventDefault();
    const message = validateFormData(
      email.current.value,
      password.current.value
    );
    setErrMsg(message);

    if (message) return;

    signInWithEmailAndPassword(
      auth,
      email.current.value,
      password.current.value
    )
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        updateProfile(user, {
          displayName: "Surendhiran",
          photoURL: USER_IMG,
        })
          .then(() => {
            const { uid, email, displayName, photoURL } = auth.currentUser;
            dispatch(
              addUser({
                uid: uid,
                email: email,
                displayName: displayName,
                photoURL: photoURL,
              })
            );
          })
          .catch((error) => {
            // An error occurred
            // ...
          });
      })
      .catch((error) => {
        const code = error.code.replace("auth/", "");
        const codeFormatted = code.charAt(0).toUpperCase() + code.slice(1);

        const msg = "Error- " + codeFormatted.replace("-", "-");

        // setErrMsg(`${codeFormatted} -- ${msg}`);
        setErrMsg(`${msg}`);
      });
  };

  return (
    <>
      <Header />
      <div className="text-white w-3/12 p-8 rounded-lg bg-black bg-opacity-70 mx-auto">
        <h1 className="text-5xl font-bold mb-8 text-center titleFont">Login</h1>
        <form className="w-full" onSubmit={formSubmit}>
          <div className="w-full my-8">
            <label className="block my-4 text-xl">Username</label>
            <input
              type="text"
              className="border-gray-400 rounded-lg p-4 bg-gray-700 w-full peer px-4 outline-none drop-shadow-sm transition-all duration-200 ease-in-out focus:ring-2 focus:ring-yellow-400"
              placeholder="Enter Username"
              ref={email}
            />
          </div>
          <div className="w-full my-8">
            <label className="block my-4 text-xl">Password</label>
            <input
              type="password"
              className="border-gray-400 rounded-lg p-4 bg-gray-700 w-full peer px-4 outline-none drop-shadow-sm transition-all duration-200 ease-in-out focus:ring-2 focus:ring-yellow-400"
              placeholder="Enter Password"
              ref={password}
            />
          </div>
          {errMsg && <p className="text-red-500 text-sm font-bold">{errMsg}</p>}
          <PrimaryButton buttonName="Sign In" />
        </form>
      </div>
    </>
  );
};

export default Login;
