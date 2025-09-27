import { useContext, useState } from "react";
import { LanguageContext } from "../../../Context/LanguageContext";
import explannationImage from "../../../assets/white-exclamation-mark.png";
import { IoMdUnlock } from "react-icons/io";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

const Login = ({ isOpenModal, handleClose, setIsOpenForgetPassword }) => {
  const [showPassword, setShowPassword] = useState(false);
  const { language } = useContext(LanguageContext);

  if (!isOpenModal) return null;

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const text = {
    en: {
      welcome: "Welcome to [Brand]",
      username: "Username",
      password: "Password",
      enterHere: "Enter here",
      login: "Login",
      forgetPassword: "Forget Password",
      signUp: "Sign Up",
      noAccount: "Don't have an Account?"
    },
    bn: {
      welcome: "[ব্র্যান্ড] এ স্বাগতম",
      username: "ইউজার নেম",
      password: "পাসওয়ার্ড",
      enterHere: "এখানে পূরণ করুন",
      login: "প্রবেশ করুন",
      forgetPassword: "পাসওয়ার্ড ভুলে গেছেন",
      signUp: "নিবন্ধন",
      noAccount: "অ্যাকাউন্ট নেই?",
    },
  };

  return (
    <div
      className="fixed px-5 lg:px-0 inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      onClick={handleClose}
    >
      <div
        className="bg-white text-xs md:text-base rounded-md shadow-md w-96"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-row px-5 py-3 items-center justify-between bg-common-orange">
          <h2 className="font-semibold text-white">{text[language].welcome}</h2>
          <button onClick={handleClose} className="text-gray-600 hover:text-red-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="text-black py-2 flex items-center justify-center">
          <img src={explannationImage} alt="" className="w-6 h-6" />
          <h3 className="underline">
            {language === "en" ? "HOW TO Reset Password" : "পাসওয়ার্ড রিসেট করার পদ্ধতি"}
          </h3>
        </div>
        <div className="p-5">
          <h3 className="text-black">{text[language].username}</h3>
          <div className="relative">
            <input
              type="text"
              className="w-full px-10 text-black p-2 border rounded-md focus:ring-1 focus:ring-red-500"
              placeholder={text[language].enterHere}
            />
            <span className="text-xl absolute left-2 top-1/2 transform -translate-y-1/2 text-textPrimary">
              <FaUser />
            </span>
          </div>

          <h3 className="mt-4 text-black">{text[language].password}</h3>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full px-10 text-black p-2 border rounded-md focus:ring-1 focus:ring-red-500"
              placeholder={text[language].enterHere}
            />
            <span className="text-2xl absolute left-2 top-1/2 transform -translate-y-1/2 text-textPrimary">
              <IoMdUnlock />
            </span>
            <span
              className="text-2xl absolute right-2 top-1/2 transform -translate-y-1/2 text-textPrimary cursor-pointer"
              onClick={togglePasswordVisibility}
            >
              {showPassword ? <AiFillEye /> : <AiFillEyeInvisible />}
            </span>
          </div>

          <div
            className="flex py-1 hover:text-textPrimary hover:underline justify-end cursor-pointer text-black"
            onClick={() => {
              setIsOpenForgetPassword(true); // Open Forget Password modal
              handleClose(); // Close login modal
            }}
          >
            {text[language].forgetPassword}
          </div>

          <button className="mt-4 w-full bg-common-orange text-white py-2 rounded-md">
            {text[language].login}
          </button>
          {/* Sign Up */}
                    <div className=" text-sm mt-4">
                      {text[language].noAccount}{" "}
                      <Link
                        to="/nibondon"
                        className="hover:text-textPrimary hover:underline text-black"
                        onClick={handleClose}
                      >
                        {text[language].signUp}
                      </Link>
                    </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
