import React from 'react'

export default function Footer() {
  return <>
  <div className=" pb-3 bg-dark  text-center text-white"> 
    <p className="m-0 ">
    © 2025 All Rights Reserved | Designed by Abdelmenam
  </p>
    <div className='social-icons text-center d-flex justify-content-center '>
                  <div className=' ps-3'><i className="fab fa-facebook"></i></div>
                  <div className=' ps-3'>|</div>
                  <div className=' ps-3'><i className="fab fa-instagram"></i></div>
                  <div className=' ps-3'>|</div>
                  <div className=' ps-3'><i className="fab fa-twitter"></i></div>
                  <div className=' ps-3'>|</div>
                  <div className=' ps-3'><i className="fab fa-spotify"></i></div>
                  <div className=' ps-3'>|</div>
                  <div className=' ps-3'><i className="fab fa-youtube"></i></div>
    </div>
  </div>
  </>
}
