import axios from 'axios';
import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';


function Update() {
   const{id} =useParams();
    const navigate = useNavigate();

    const [values, setValues] = useState({
      name: '',
      email: ''
    })
  
    useEffect(() => {
        axios.get(`http://localhost:3000/exam/${id}`)
        .then(res => {
            console.log(res)
            setValues({
              name: res.data.Name, 
              email: res.data.Email});
        }) 
        .catch(err => console.log(err))
      
    },[id]);

 const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:3000/update/${id}`, values)
    .then(res => {
      console.log(res)
      navigate('/')
    })
    .catch(err => console.log(err));
 }

  return (
     <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-30 bg-white rounded p-3'>
        <form  onSubmit={handleUpdate}>
          <h1>UPdate Student</h1>
          <div className='mb-2'>
            <label>Name</label>
            <input type="text" placeholder='Enter Name' className='form-control' value={values.name} onChange={e => setValues({...values, name: e.target.value})} />
          </div>
           <div className='mb-2'>
            <label>Email</label>
            <input type="text" placeholder='Enter Email' className='form-control' value={values.email} onChange={e => setValues({...values, email: e.target.value})}/>
          </div>
          <button className='btn btn-success'>Update</button>
        </form>
      </div>
    </div>
  )
}

export default Update
