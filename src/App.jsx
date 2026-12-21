import React from 'react'
import Navbar from './Navbar'
import DoctorCard from './DoctorCard'
import AddDoctor from './AddDoctor'
import Patients from './Paitents'
export default function App() {
  return (
    <div>
      <Navbar/>
      <Patients/>
      {/* { <AddDoctor/>} */}
      {/* <DoctorCard
      name="ram"
      age="35"
      grnder="male"
      specialization="heart"/>

      <DoctorCard
      name="lakshman"
      age="35"
      grnder="male"
      specialization="kidney"/> */}


    </div>
  )
}
