import React from 'react'
import bannerImage from '../../assets/banner.jpg'

const Banner = () => {
  return (
    <section className='h-[60vh] mt-[14vh] bg-cover bg-top' style={{backgroundImage:`url(${bannerImage})`}}>
        <div className='mx-w-[1200px] px-12 mx-auto flex flex-col justify-center gap-2 h-100'>
            <h1 className='text-red-600 text-8xl uppercase font-bold'>Big Sale!</h1>
            <h2 className='text-zinc-800 text-3xl'>Up to 50% OFF - Limited Time Only!</h2>
            <div className='text-5xl font-bold text-zinc-800 flex items-center gap-x-3 mt-5'>
                <span className='text-white bg-zinc-800 p-3'>00</span>:
                <span className='text-white bg-zinc-800 p-3'>00</span>:
                <span className='text-white bg-zinc-800 p-3'>00</span>
            </div>
        </div>
    </section>
  )
}

export default Banner