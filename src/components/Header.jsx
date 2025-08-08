import { useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { addUser, removeUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Header = ({ showSignOut }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
        console.log("Header got USER: ", user);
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
    <div className="absolute z-10 w-full flex items-center justify-between">
      <img src="logo1.png" alt="logo" className="w-60 mx-6 -mt-15 " />
      {showSignOut && (
        <button
          onClick={handleSignOut}
          className="font-bold px-4 py-2 rounded bg-red-700 text-white hover:bg-red-600 -mt-17 mx-6"
        >
          Sign Out
        </button>
      )}
    </div>
  );
};

export default Header;
