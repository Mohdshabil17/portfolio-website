import { useState } from "react";
import { sendContactMessage } from "../api/client";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({
    loading: false,
    success: "",
    error: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: false, success: "", error: "" });

    // Basic client-side check before calling the API
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        loading: false,
        success: "",
        error: "Please fill in your name, email, and message.",
      });
      return;
    }

    setStatus({ loading: true, success: "", error: "" });

    try {
      await sendContactMessage(formData);
      setStatus({
        loading: false,
        success: "Message sent! Thanks for reaching out — I'll get back to you soon.",
        error: "",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({
        loading: false,
        success: "",
        error: err.message || "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <form className="glass-card contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Tell me about the role or project..."
          value={formData.message}
          onChange={handleChange}
          required
        />
      </div>

      {status.error && <p className="form-feedback error">{status.error}</p>}
      {status.success && <p className="form-feedback success">{status.success}</p>}

      <button type="submit" className="btn-primary-pill" disabled={status.loading}>
        <span>{status.loading ? "Sending..." : "Send message"}</span>
        <span className="btn-orange-circle" aria-hidden="true">
          →
        </span>
      </button>
    </form>
  );
}
