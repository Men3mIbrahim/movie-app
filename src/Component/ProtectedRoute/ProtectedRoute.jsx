import React from 'react'

import Login from '../Login/Login'


export default function ProtectedRoute({userData ,children ,setUserData}) {
  
  if(userData === null)
  {
    return <Login setUserData={setUserData}/>
  }
  else
  {
  return children
  }
}
