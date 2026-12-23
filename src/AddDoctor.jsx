import React, { useState } from 'react'
import axios from 'axios'

export default function AddDoctor() {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [salary, setSalary] = useState("")
  const [gender, setGender] = useState("")
  const [specialization, setSpecialization] = useState("")

  function handleSubmit() {
    let newDoctor={name,age,gender,salary,specialization}
    console.log(newDoctor)
    axios.post("https://doc-back1.onrender.com/doctors",newDoctor)
    console.log(name, age, salary, gender, specialization)
    .then((res)=>{
      if (res.status===201){
        alert('doctor added successfully')
        setAge("");setGender("");setName("");setSalary("");setSpecialization("")
      }

    })
  }

  return (
    <div className='container-fluid'>
      <div className='col-12 col-md-6'>
        <div className='mb-3'>
          <label htmlFor="" className='form-label'>Name</label>
          <input type="text" className='form-control' placeholder='Enter doctor name' name="name" onChange={(e) => setName(e.target.value)}  value={name}/>
        </div>
        <div className='mb-3'>
          <label htmlFor="" className='form-label'>Age</label>
          <input type="text" className='form-control' placeholder='Enter doctor age' name="age" onChange={(e) => setAge(e.target.value)} value={age}/>
        </div>
        <div className='mb-3'>
          <label htmlFor="" className='form-label'>Salary</label>
          <input type="text" className='form-control' placeholder='Enter salary' name="salary" onChange={(e) => setSalary(e.target.value)} value={salary}/>
        </div>
        <div className='mb-3'>
          <label htmlFor="" className='form-label'>Gender</label>
          <input type="text" className='form-control' placeholder='Enter gender' name="gender" onChange={(e) => setGender(e.target.value)} value={gender}/>
        </div>
        <div className='mb-3'>
          <label htmlFor="" className='form-label'>Specialization</label>
          <input type="text" className='form-control' placeholder='Enter specialization' name="specialization" onChange={(e) => setSpecialization(e.target.value)} value={specialization}/>
        </div>
        <div className='mb-3'>
          <button type="button" className='btn btn-success' onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </div>
  )
}