export default function ContactPage() {
  return (
    <div className="contact-page">
      <h2>Contact Me</h2>
      <p>Have questions or want to schedule a showing? Send a message.</p>

      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Message submitted!");
        }}
      >
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}
