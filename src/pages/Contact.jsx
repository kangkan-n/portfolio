import React from 'react'

const Contact = () => {
  return (
    <div className="page contact-page">
      <div className="page-header">
        <h1 className="page-title">Contact me</h1>
        
      </div>

      <div className='card'>
        <div>
          <h5>EMAIL</h5>
          <p>Kangkan@gmail.com</p>
        </div>
        <div>
          <h5>GITHUB</h5>
          <p>github.com/Kangkan-dev</p>
        </div>
        <div>
          <h5>LINKEDIN</h5>
          <p>linkedin.com/in/kangkan</p>
        </div>
        <div>
          <h5>INSTAGRAM</h5>
          <p>kangkan_1</p>
        </div>
        <div>
          <h5>TWITTER</h5>
          <p>@nath_kangkan</p>
        </div>
        <div>
          <h5>FACEBOOK</h5>
          <p>facebook.com/kangkan</p>
        </div>
      </div>


      <div className="contact-form-section">
        <h2 className="section-title">Send a Message</h2>
        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent! (Demo)'); }}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" placeholder="john@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Write your message here..." required />
          </div>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </div>
    </div>
  )
}

export default Contact