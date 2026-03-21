import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'

export default function Layout({ userData, setUserData }) {

  const navigate = useNavigate();

  // ✅ دالة تسجيل الخروج
  function logOut() {
    localStorage.removeItem('userToken');
    setUserData(null);
    navigate('/login');
  }

  return (
    <div className="layout">   {/* ✅ أهم سطر */}

      <Navbar userData={userData} logOut={logOut} />

      <div className="content container py-4">  {/* ✅ هنا */}
        <Outlet />
      </div>

      <Footer />

    </div>
  );
}
