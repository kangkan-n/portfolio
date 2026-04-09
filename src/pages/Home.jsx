import React, { useState } from 'react'

const Home = () => {
  const [count, setCount] = useState(0)

  return (
    <div className='home'>
      <h1 className='home-title'>Hi, I'm Kangkan Nath</h1>
      <p className='home-para'>Full Stack Developer & B.Tech Student</p>
      <p className='home-content'>I am a B.Tech Computer Science and Engineering student 
        with a strong interest in software development and problem-solving. I have a solid foundation in programming languages such as Java and JavaScript, along with experience in building web applications using modern technologies like React. I am passionate about Data Structures and Algorithms and continuously work on improving my coding skills through practice and real-world projects. I enjoy creating efficient, user-friendly applications and am always eager to learn new technologies and take on challenging opportunities to grow as a developer.</p>

      <div className='counter-box'>
        <p className='counter-label'>Counter</p>
        <p className='counter-value'>{count}</p>
        <div className='counter-buttons'>
          <button onClick={() => setCount(count - 1)}>−</button>
          <button onClick={() => setCount(0)}>Reset</button>
          <button onClick={() => setCount(count + 1)}>+</button>
        </div>
      </div>
    </div>
  )
}

export default Home