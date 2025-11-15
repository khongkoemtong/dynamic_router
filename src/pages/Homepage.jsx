import React from 'react'
import { Link } from 'react-router-dom';
import { card } from './data';

function Homepage() {
  

    return (
        <div className='grid grid-cols-4'>

            {
                card.map(item => (
                    <div>
                        <Link to={`/Home/${item.id}`}>
                            <div className=' border-2 gap-3 w-[300px] '>
                                <img src={item.image} alt="" style={{ height: "300px", width: "100%" }} />
                                <div className='p-4'>
                                    <h1>{item.title}</h1>
                                    <p>hello world</p>
                                    <button className='bg-amber-300 px-[20px] py-[8px]'>{item.price}</button>
                                </div>

                                </div>
                                
                        </Link>
                    </div>

       
    ))
}
      
    </div >
  )
}

export default Homepage
