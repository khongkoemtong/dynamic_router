import React, { useEffect, useState } from 'react'

function Asy() {
    const [data,setdata]=useState([])

    useEffect(()=>{
        const apifetch = async()=>{
            const res =await fetch('http://localhost:3000/product')  
            const getdata = await res.json()
             setdata(getdata)
        } 


        apifetch();
    })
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

export default Asy
