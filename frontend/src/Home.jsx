import React, { useEffect } from 'react';
import axios from 'axios';
import { useState } from 'react';
import { Link } from "react-router-dom";

function Home() {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:3000/")
       .then(res => {
          setData(res.data);
       })
       .catch(err => console.log(err));
  }, []);

const handleDelete = (id) => {
  axios.delete(`http://localhost:3000/delete/${id}`)
  .then(res => {
    console.log(res.data);
    window.location.reload();
  })
 .catch(err => console.log(err))
}

  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-30 bg-white rounded p-3'>
      <h1>Student List</h1>
      <div className='d-flex justify-content-end'>
         <Link to="/create" className='btn btn-success'>Create +</Link>
      </div>
       
      <table>
        <thead>
          <tr>
            <th>ID</th>
              <th>Name</th>
                <th>Email</th>
                  <th>Action</th>
          </tr>
        </thead>
        <tbody>
             {Array.isArray(data) &&
             data.map((exam,index) => (
               <tr key={index}>
                <td>{exam.id}</td>
                 <td>{exam.Name}</td>
                  <td>{exam.Email}</td>
                  <td>
                    <Link to={`/read/${exam.id}`} className='btn btn-sm btn-info'>Read</Link>
                    <Link to={`/edit/${exam.id}`} className='btn btn-sm btn-primary mx-2'>Edit</Link>
                    <button onClick={ () => handleDelete(exam.id)} className='btn btn-sm btn-danger'>Delete</button> 
                  </td>
              </tr>
             ))}

        </tbody>
      </table>
      </div>
    </div>
  );
}

export default Home;
