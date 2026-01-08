import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from "react-router-dom";

function Read() {
    const {id} = useParams();
    const [exam, setExam] = useState([]);
    useEffect(() => {
        axios.get(`http://localhost:3000/exam/${id}`)
        .then(res => {
            console.log(res)
            setExam(res.data);
        }) 
        .catch(err => console.log(err))
    },[])
  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-30 bg-white rounded p-3'>
        <div className='p-2'>
          <h2>Student Detail</h2>
          <h2>{exam?.id}</h2>
          <h2>{exam?.Name}</h2>
          <h2>{exam?.Email}</h2>
          </div>
          <Link to="/" className='btn btn-primary me-2'>Back</Link>
          <Link to={`/edit/${exam.id}`} className='btn btn-info'>Edit</Link>
      </div>
    </div>
  )
}

export default Read
