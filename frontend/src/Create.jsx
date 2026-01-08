import axios from 'axios';
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Create() {
  const [values, setValues] = useState({
    name: '',
    email: ''
  })

  const navigate = useNavigate();

 const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3000/exam', values)
    .then(res => {
      console.log(res);
      navigate('/')
    })
    .catch(err => console.log(err))
 }

  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-30 bg-white rounded p-3'>
        <form onSubmit={handleSubmit}>
          <h1>Add Student</h1>
          <div className='mb-2'>
            <label>Name</label>
            <input type="text" placeholder='Enter Name' className='form-control' onChange={e => setValues({...values, name: e.target.value})} />
          </div>
           <div className='mb-2'>
            <label>Email</label>
            <input type="text" placeholder='Enter Email' className='form-control' onChange={e => setValues({...values, email: e.target.value})}/>
          </div>
          <button className='btn btn-success'>Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Create

