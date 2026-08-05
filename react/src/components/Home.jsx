import React from 'react'
import { Link,Outlet } from 'react-router-dom'


export const Test = ()=>{
    return(<>
        test
    </>)
}

export const Test2 = ()=>{
    return(<>
        test2
    </>)
}

const Home = () => {
  return (
    <div className='p-2'>
      <h1 className='text-2xl'>
          home home sweet home
      </h1>
      <div className="nav-btns flex flex-row gap-3 p-2">
          <Link to={"/tanstack"} className='bg-green-400 p-1 rounded-sm py-[0.5px] text-black font-semibold'>tan stack</Link>
        <Link to= {"/states"} className='bg-green-400 p-1 rounded-sm py-[0.5px] text-black font-semibold'>states</Link>
      </div>
            <Outlet />

    </div>
  )
}

export default Home