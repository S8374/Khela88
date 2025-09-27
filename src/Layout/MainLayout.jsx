import { useState } from "react";
import { Outlet, useNavigation } from "react-router-dom";
import Contact from "../components/Contact/Contact";
import SmallDeviceModal from "../components/SmallDeviceModal/SmallDeviceModal";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Login from "../components/Header/LoginModal/Login";
import ForgetPassword from "../components/Header/LoginModal/ForgetPassword";
import Loader from "../components/Loader/Loader";

const MainLayout = () => {
  const navigation = useNavigation(); // 👈 detect if route is loading
  const [isModal, setIsModal] = useState(true);
  const [isOpenModal, setIsOpenModal] = useState(false); //login modal
  const [isOpenForgetPassword, setIsOpenForgetPassword] = useState(false); //login modal
  return (
    <div className="App">
      {/* globalLoader */}
      {navigation.state === "loading" && <Loader />} {/* 👈 show loader */}
      <SmallDeviceModal isModal={isModal} setIsModal={setIsModal} />
      <Header
        isModal={isModal}
        isOpenModal={isOpenModal}
        setIsOpenModal={setIsOpenModal}
      />
      <main className="bg-bg-Secondary">
        <Outlet context={{ isOpenModal, setIsOpenModal }} />
      </main>
      <Footer />

      {/* contact */}
      <Contact />
      {/* modals */}
      <Login
        isOpenModal={isOpenModal}
        handleClose={() => setIsOpenModal(false)}
        setIsOpenForgetPassword={setIsOpenForgetPassword}
      />

      <ForgetPassword
        setIsOpenModal={setIsOpenModal}
        isOpenForgetPassword={isOpenForgetPassword}
        setIsOpenForgetPassword={setIsOpenForgetPassword}
      />
    </div>
  );
};

export default MainLayout;
