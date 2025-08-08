import { useRef, useState } from "react";
import Header from "./Header";
import { checkValidData } from "../utils/Validate";
import toast from "react-hot-toast";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const Login = () => {
  const [isSignIn, setSignIn] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const toggleSignInForm = () => {
    setSignIn(!isSignIn);
  };

  const dispatch = useDispatch();
  const name = useRef("Guest");
  const email = useRef(null);
  const password = useRef(null);

  const handleButtonClick = () => {
    // validate the form data.
    const message = checkValidData(email.current.value, password.current.value);
    setErrorMessage(message);
    if (errorMessage) toast.error(message);

    if (message) return;
    // SIGN IN  /  SIGN UP
    if (!isSignIn) {
      //sign up logic
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          updateProfile(user, {
            displayName: name.current.valueOf,
          })
            .then(() => {
              // Profile updated!
              const { uid, email, displayName } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                })
              );
            })
            .catch((error) => {
              // An error occurred

              setErrorMessage(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + errorMessage);
          // ..
        });
    } else {
      // sign in logic
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          console.log("Got user with deatils", user);
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          if (errorCode === "auth/invalid-credential") {
            setErrorMessage("Email is NOT registered");
          } else {
            setErrorMessage(errorCode + "-" + errorMessage);
          }
        });
    }
  };

  return (
    <div className="relative h-screen w-full">
      <Header showSignOut={false} />
      <div>
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_small.jpg"
          alt="bg"
          className="absolute top-0 left-0 h-full w-full object-cover"
        />
        <div className="absolute top-0 left-0 h-full w-full bg-black opacity-50"></div>
      </div>

      <div className="absolute inset-0 z-10 flex justify-center items-start pt-34">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full max-w-md p-17 bg-black/75 text-white rounded-md"
        >
          <h1 className="font-bold flex justify-center text-3xl -mt-10 p-4">
            {isSignIn ? "Sign In" : "Sign Up"}
          </h1>
          {!isSignIn && (
            <input
              ref={name}
              type="text"
              placeholder="Full Name"
              className="p-2 m-auto my-3 border  border-none w-full bg-gray-700/55 rounded-sm"
            />
          )}
          <input
            ref={email}
            type="email"
            placeholder="Email"
            className="p-2 m-auto my-3 border  border-none w-full bg-gray-700/55 rounded-sm"
          />

          <input
            ref={password}
            type="password"
            placeholder="Password"
            className="p-2 m-auto my-3 border border-none bg-gray-700/55 w-full rounded-sm"
          />
          <p className="text-red-500 flex justify-center">{errorMessage}</p>
          <button
            className="p-2 m-auto my-3 w-full bg-red-700 border border-red-700 rounded-sm cursor-pointer"
            onClick={handleButtonClick}
          >
            {isSignIn ? "Sign In" : "Sign Up"}
          </button>
          <p
            onClick={toggleSignInForm}
            className="hover:underline cursor-pointer"
          >
            {isSignIn
              ? "New to PopcornIQ? Sign Up Now."
              : "Already a User? Sign In Now"}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
