import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { validateRegistration } from "../utils/validate";
import Field, { inputClass } from "../components/Field";

const EVENTS = [
  { id: "1", title: "Web Dev Workshop", date: "2026-12-10", venue: "Lab 3" },
  { id: "2", title: "Hackathon 24", date: "2026-12-15", venue: "Main Auditorium" },
  { id: "3", title: "AI Seminar", date: "2026-12-20", venue: "Seminar Hall" },
  { id: "4", title: "Career Fair", date: "2026-12-28", venue: "Campus Ground" },
];

export default function Events() {
  const { user } = useAuth();
  const storageKey = `registrations-${user.uid}`;

  const emptyForm = { name: "", email: user.email, phone: "", eventId: "", tickets: 1 };
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [registrations, setRegistrations] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || []; } catch { return []; }
  });

  // Save registrations whenever they change
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(registrations));
  }, [registrations, storageKey]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateRegistration(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (registrations.some((r) => r.eventId === form.eventId)) {
      setErrors({ eventId: "You are already registered for this event" });
      return;
    }
    setRegistrations([...registrations, { ...form, tickets: Number(form.tickets), id: Date.now() }]);
    setForm(emptyForm);
  };

  const cancel = (id) => setRegistrations(registrations.filter((r) => r.id !== id));
  const eventName = (id) => EVENTS.find((e) => e.id === id)?.title;

  return (
    <div className="mx-auto grid max-w-5xl gap-6 p-4 md:grid-cols-2">
      <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-lg bg-white p-6 shadow">
        <h2 className="text-xl font-bold">Register for an event</h2>
        <Field label="Full name" error={errors.name}>
          <input name="name" value={form.name} onChange={handleChange} className={inputClass(errors.name)} />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" name="email" value={form.email} onChange={handleChange} className={inputClass(errors.email)} />
        </Field>
        <Field label="Phone (10 digits)" error={errors.phone}>
          <input name="phone" value={form.phone} onChange={handleChange} className={inputClass(errors.phone)} />
        </Field>
        <Field label="Event" error={errors.eventId}>
          <select name="eventId" value={form.eventId} onChange={handleChange} className={inputClass(errors.eventId)}>
            <option value="">Select an event</option>
            {EVENTS.map((ev) => (
              <option key={ev.id} value={ev.id}>{ev.title} ({ev.date})</option>
            ))}
          </select>
        </Field>
        <Field label="Tickets (1-5)" error={errors.tickets}>
          <input type="number" name="tickets" value={form.tickets} onChange={handleChange} className={inputClass(errors.tickets)} />
        </Field>
        <button className="w-full rounded bg-indigo-600 py-2 font-medium text-white">Register</button>
      </form>

      <div className="space-y-6">
        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-3 text-xl font-bold">Upcoming events</h2>
          <ul className="space-y-2">
            {EVENTS.map((ev) => (
              <li key={ev.id} className="rounded border border-slate-200 p-3">
                <p className="font-medium">{ev.title}</p>
                <p className="text-sm text-slate-500">{ev.date} · {ev.venue}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-3 text-xl font-bold">My registrations</h2>
          {registrations.length === 0 ? (
            <p className="text-sm text-slate-500">No registrations yet.</p>
          ) : (
            <ul className="space-y-2">
              {registrations.map((r) => (
                <li key={r.id} className="flex items-center justify-between rounded border border-slate-200 p-3">
                  <div>
                    <p className="font-medium">{eventName(r.eventId)}</p>
                    <p className="text-sm text-slate-500">{r.name} · {r.tickets} ticket(s)</p>
                  </div>
                  <button onClick={() => cancel(r.id)} className="text-sm text-red-600 underline">Cancel</button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
          }
