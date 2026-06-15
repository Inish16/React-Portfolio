import { useState } from "react";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    try {
      // Lazy-load EmailJS (performance win)
      const emailjs = await import("@emailjs/browser");

      // 1️⃣ ADMIN EMAIL
      await emailjs.sendForm(
        "service_inishbhadragmail",
        "template_6en7k0k",
        e.target,
        "A0rQLrYiKzirhzJqg"
      );

      // 2️⃣ CLIENT THANK-YOU EMAIL
      await emailjs.sendForm(
        "service_inishbhadragmail",
        "template_zzrv8df",
        e.target,
        "A0rQLrYiKzirhzJqg"
      );

      alert("Message sent successfully! 😊");
      e.target.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <h2>Get in Touch</h2>
      <p className="contact-subtitle">
        Have a project in mind or want to collaborate? Let’s talk.
      </p>

      <div className="contact-wrapper">
        {/* CONTACT INFO */}
        <div className="contact-info">
          <h3>Contact Info</h3>
          <p>
            Email:{" "}
            <strong>
              <a href="mailto:inishbhadra@gmail.com">
                inishbhadra@gmail.com
              </a>
            </strong>
          </p>
          <p>Location: Kolkata, India</p>
        </div>

        {/* CONTACT FORM */}
        <form className="contact-form" onSubmit={sendEmail}>
          <div className="input-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Your name"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Tell me about your project..."
              required
            ></textarea>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message →"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;