import { useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { addUser, removeUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { toggleGptSearchView } from "../utils/gptSlice";
import { logo_URL } from "../utils/constants";

const Header = ({ showSignOut }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSearch = () => {
    dispatch(toggleGptSearchView());
  };

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        // An error happened.
        console.log(error);
        navigate("/error");
      });
  };

  useEffect(() => {
    const unsubcribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        const { uid, email, displayName } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
          })
        );
        toast.success(`Welcome Back`);
        navigate("/browse");
      } else {
        // User is signed out
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubcribe();
  }, []);

  return (
    <div className="absolute w-full flex items-center justify-between">
      <img src="/logo1.png" alt="logo" className="w-60 mx-6 -mt-17 z-20" />
      {showSignOut && (
        <div className="z-10 flex gap-4 mx-6 -mt-17">
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-purple-800 to-red-500 hover:from-red-600 hover:to-purple-800 text-white font-semibold py-1 px-2 rounded-sm shadow-md transition-all duration-300 ease-in-out hover:scale-105"
          >
            AI Recommender
          </button>

          <button
            onClick={handleSignOut}
            className="bg-gradient-to-r from-red-600 to-red-800 hover:from-red-900 hover:to-red-500 text-white font-semibold py-1 px-2 rounded-sm shadow-md transition-all duration-300 ease-in-out hover:scale-105"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
