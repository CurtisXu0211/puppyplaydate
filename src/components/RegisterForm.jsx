import { useState } from "react";

/**
 * RegisterForm — collects the dog + owner details and validates them before
 * calling onSubmit. Keeps its own form + error state; the parent only hears
 * about a valid, completed registration.
 */
export default function RegisterForm({ event, onBack, onSubmit }) {
  const [form, setForm] = useState({ dogName: "", breed: "", ownerName: "", email: "" });
  const [errors, setErrors] = useState({});

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.dogName.trim()) next.dogName = "Please enter your dog's name.";
    if (!form.breed.trim()) next.breed = "Please enter a breed.";
    if (!form.ownerName.trim()) next.ownerName = "Please enter your name.";
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Please enter a valid email.";
    return next;
  };

  const handleSubmit = () => {
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) onSubmit(form);
  };

  const fields = [
    { key: "dogName", label: "Dog's name", placeholder: "e.g. Biscuit" },
    { key: "breed", label: "Breed", placeholder: "e.g. Corgi" },
    { key: "ownerName", label: "Your name", placeholder: "e.g. Jamie Lee" },
    { key: "email", label: "Contact email", placeholder: "you@email.com" },
  ];

  return (
    <div className="card elev-sm" style={{ padding: "var(--space-6)" }}>
      <button className="btn btn-ghost" style={{ paddingLeft: 0, width: "fit-content" }} onClick={onBack}>
        ← Back to event
      </button>
      <h2 style={{ marginBottom: 0 }}>Register for</h2>
      <div
        style={{
          color: "var(--color-accent-700)",
          fontFamily: "var(--font-heading)",
          fontWeight: "var(--font-heading-weight)",
          fontSize: 17,
          marginBottom: "var(--space-2)",
        }}
      >
        {event.title}
      </div>

      {fields.map((f) => (
        <div className="field" key={f.key}>
          <label>{f.label}</label>
          <input className="input" value={form[f.key]} onChange={update(f.key)} placeholder={f.placeholder} />
          {errors[f.key] && <div className="field-error">{errors[f.key]}</div>}
        </div>
      ))}

      <button className="btn btn-primary btn-block" onClick={handleSubmit}>
        Confirm registration
      </button>
    </div>
  );
}
