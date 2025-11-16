import React from 'react'
import { card } from './data'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom';

function Detailpage1() {
  const {stock} =useParams();

  const items = card.find((item)=>item.stock === parseInt(stock));

  if (!items) return <h1>Can not find data</h1>
  
  return (
    <div>
       
                    <div className='flex justify-center items-center h-[100vh]' >
                        <Link to={`/${items.stock}`}>
                            <div className=' border-2 gap-3 w-[80%] flex justify-center '>
                                <img src={items.image} alt="" style={{ height: "300px", width: "100%" }} />
                                <div className='p-4'>
                                    <h1>{items.title}</h1>
                                    <p>{items.type}</p>
                                    <p>{items.description}</p>

                                    <button className='bg-amber-300 px-[20px] py-[8px]'>{items.price}</button>
                                </div>

                                </div>
                                
                        </Link>
                    </div>



    </div>
  )
}

export default Detailpage1
