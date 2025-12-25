import React from 'react'

const Location = () => {
  return (
      <section>
  <div style={{ height: "490px", width: "100%" }}>
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14764.900088779066!2d73.170141!3d22.307328!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc87ef1ba2b85%3A0x447c40ba3bdf3ac4!2sFifth%20Column!5e0!3m2!1sen!2sin!4v1766477478902!5m2!1sen!2sin"
      style={{ border: 0, width: "100%", height: "100%" }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Google Map"
    ></iframe>
  </div>
</section>
  )
}

export default Location