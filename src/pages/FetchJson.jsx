import React, { useEffect, useState } from 'react'

function FetchJson() {
    const [data, setdata] = useState([])

    useEffect(() => {
        fetch('http://localhost:3000/product')
            .then((res) => res.json())
            .then((result) => setdata(result))
            .catch((e)=>console.log(e))
    })

    return (
        <div className='grid grid-cols-4 gap-4 p-8'>

            {
                data.map(item => (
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

export default FetchJson
