import React from 'react'

export default function Profile({userData}) {
  return <>
  <div className='h-100 d-flex align-items-center justify-content-center flex-column mt-5 pt-5'>
    <h4 className='pt-3'>Name : {userData.first_name} {userData.last_name}</h4>
    <h4 className='pt-3'>Age : {userData.age}</h4>
    <h4 className='pt-3'>Email : {userData.email}</h4>
    <i className="fas fa-user-circle fa-5x text-primary pt-4"></i>
  </div>
  </>
}
