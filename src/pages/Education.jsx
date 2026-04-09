import React from 'react'

const Education = () => {
  return (
    <div className='education'>
      <h1>Education</h1>

      <div className="edu-card">
        <p className='card-year'>2024 - PRESENT</p>
        <h4 className='card-course'>B.Tech – Computer Science & Engineering</h4>
        <p className='card-institute'>Dhemaji Engineering College</p>
      </div>

      <div className="edu-card">
        <p className='card-year'>2022 - 2024</p>
        <h4 className='card-course'>Higher Secondary</h4>
        <p className='card-institute'>Barnagar College, Sorbhog</p>
      </div>

      <div className="edu-card">
        <p className='card-year'>2022</p>
        <h4 className='card-course'>HSLC</h4>
        <p className='card-institute'>Barnagar Vidya Mandir, Sorbhog</p>
      </div>

    </div>
  )
}

export default Education