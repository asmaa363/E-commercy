import React from 'react'
 import { PropagateLoader } from "react-spinners";

export default function loading() {
  return (
    <>
     <div className="h-screen flex items-center justify-center">
        <PropagateLoader color="#16a34a" />
     </div>


    </>
  )
}

