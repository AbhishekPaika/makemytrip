import { useState } from "react";
import api from "../api";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/inquiry", form);
    setForm({ name: "", email: "", message: "" });
    alert("Inquiry saved");
  };

  return (
    <section>
      <h2>Contact</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <textarea placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}></textarea>
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default Contact;
