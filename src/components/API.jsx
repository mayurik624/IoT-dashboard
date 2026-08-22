import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'

const API = () => {

// useEffect(()=>{},[])
const [data, setData] = useState([])

useEffect(()=>{
    const getUsers = async () =>{
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/users',);
            const data = response.data;
            setData(data);
            console.log(data);
        } catch (error) {
            console.log("Api is not working", error)
            
        }
    }
    getUsers();
},[])

  return (
    <>
    <h1>Fetching Users</h1>
    
    {
        data.map((item)=>{
            return(
                <div key={item.id}>
                    <li style={{color: "green"}}>{item.username}</li>
                    <p>{item.
                    email}</p>
                </div>
            )
        })
    }
    
    </>
  )
}

export default API