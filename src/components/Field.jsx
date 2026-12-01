export default function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

export const inputClass = (error) =>
  `w-full rounded border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400 ${
    error ? "border-red-500" : "border-slate-300"
  }`;
