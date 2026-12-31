const Contact = () => {
  return (
    <main className="contact-page">
      <section className="contact-card" aria-labelledby="contact-title">
        <div className="contact-info">
          <p className="contact-eyebrow">Get in touch</p>
          <h1 id="contact-title">We'd love to hear from you</h1>
          <p>
            Have a question about an order or want to know more about Royal
            Bites? Send us a message.
          </p>

          <div className="contact-details">
            <p>
              <strong>Email</strong>
              <span>hello@royalbites.com</span>
            </p>
            <p>
              <strong>Phone</strong>
              <span>+91 98765 43210</span>
            </p>
          </div>
        </div>

        <form className="contact-form">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" placeholder="Your name" />

          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="How can we help?"
          />

          <button type="submit">Send message</button>
        </form>
      </section>
    </main>
  );
};

export default Contact;