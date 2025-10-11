import React, { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_6bn1mpy",       // Your EmailJS Service ID
        "template_ysi00nd",      // Your EmailJS Template ID
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          time: new Date().toLocaleString(),
        },
        "2xZGm-A8CTlwWQd67"     // Your EmailJS Public Key
      )
      .then(
        (result) => {
          console.log("Email sent:", result.text);
          setLoading(false);
          setDone(true);
          setForm({ name: "", email: "", message: "" });
          setTimeout(() => setDone(false), 3000);
        },
        (error) => {
          console.error("Email failed:", error.text);
          setLoading(false);
          alert("Oops, something went wrong. Please try again.");
        }
      );
  };

  return (
    <section id="contact" className="mt-12 py-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-3">Get in touch</h3>
        <form onSubmit={submit} className="space-y-4">
          <input
            type="text"
            required
            className="w-full border p-3 rounded"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="email"
            required
            className="w-full border p-3 rounded"
            placeholder="Your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <textarea
            required
            className="w-full border p-3 rounded"
            placeholder="Message"
            rows="4"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <div className="flex flex-col items-center gap-4">
            <button
              type="submit"
              disabled={loading}
              className={`px-6 py-3 rounded text-white font-medium transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Sending..." : "Send message"}
            </button>

            {done && (
              <div className="text-green-600 font-medium">
                ✅ Message sent successfully!
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
