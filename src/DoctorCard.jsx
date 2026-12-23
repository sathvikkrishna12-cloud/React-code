import React from 'react'

export default function DoctorCard(props) {
  return (
    <div className='col'>
      <div className='card h-100 p-2'>
        <p>name:{props.doctor.name}</p>
        <p>age:{props.doctor.age}</p>
        <p>gender:{props.doctor.gender}</p>
        <p>specialzation:{props.doctor.specialzation}</p>
    </div>
    </div>
  )
}
