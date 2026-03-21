import './App.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from './Component/Layout/Layout';
import Home from './Component/Home/Home';
import About from './Component/About/About';
import Login from './Component/Login/Login';
import Register from './Component/Register/Register';
import Profile from './Component/Profile/Profile';
import Movies from './Component/Movies/Movies';
import NotFound from './Component/NotFound/NotFound';
import MovieDetails from './Component/MovieDetails/MovieDetails';
import { useState, useEffect } from 'react';
import ProtectedRoute from './Component/ProtectedRoute/ProtectedRoute';

export default function App() {

  const [userData, setUserData] = useState(null);

  // ✅ تحميل بيانات المستخدم من localStorage عند refresh الصفحة
  useEffect(() => {
    const storedUser = localStorage.getItem("userData");
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    }
  }, []);

  const routers = createBrowserRouter([
    {
      path: '/',
      element: <Layout userData={userData} setUserData={setUserData} />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <ProtectedRoute setUserData={setUserData} userData={userData}><Home/></ProtectedRoute>  },
        { path: 'about', element:<ProtectedRoute setUserData={setUserData} userData={userData}><About /></ProtectedRoute>  },
        { path: 'movies', element:<ProtectedRoute setUserData={setUserData} userData={userData}><Movies /></ProtectedRoute>  },
        { path: 'login', element: <Login setUserData={setUserData} /> },
        { path: 'register', element: <Register /> },
        { path: 'profile', element:<ProtectedRoute setUserData={setUserData} userData={userData}> userData ? <Profile userData={userData} /> : <Login setUserData={setUserData} /></ProtectedRoute>  },
        { path: 'movieDetails/:media_type/:id', element: <MovieDetails /> },
      ],
    },
  ]);

  return <RouterProvider router={routers} />;
}
