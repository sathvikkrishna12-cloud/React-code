import React from 'react'

export default function DoctorCard(props) {
  return (
    <div>
        <p>name:{props.name}</p>
        <p>age:{props.age}</p>
        <p>gender:{props.gender}</p>
        <p>specialzation:{props.specialzation}</p>
    </div>
  )
}
