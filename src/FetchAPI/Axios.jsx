import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom'

function Axios() {
    const [data,setdata]=useState([])

    useEffect(()=>{
        const fetchApi = async()=>{
            try{
                const res =await  axios.get('http://localhost:3000/product')
                setdata(res.data)

            }catch(e){
                console.log(e)

            }
        }


        fetchApi()
    },[])
  return (
    <div className='grid grid-cols-4'>



        {
           data.map(item=>(
            <div className=' border-2 gap-3 '>
            <img src={item.image} alt="" style={{ height: "300px", width: "100%" }} />
            <div className='p-4'>
                <h1>{item.title}</h1>
                <p>hello world</p>
                <button className='bg-amber-300 px-[20px] py-[8px]'>{item.price}</button>
            </div>

        </div>

           ))
        }


      
    </div>
  )
}

export default Axios
