import { CheckIcon } from './Icons';

export function InputField({ label, id, type = "text", placeholder, required, value, onChange, error, className = "" }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-800 placeholder-slate-400 bg-white transition-all outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${error ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-slate-300"}`}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function SelectField({ label, id, options, value, onChange, required, className = "" }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <select
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-slate-300 transition-all appearance-none cursor-pointer"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", backgroundSize: "16px" }}
      >
        <option value="">Select {label}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

export function SectionTitle({ step, title, completed, onEdit }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${completed ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500 border border-slate-200"}`}>
          {completed ? <CheckIcon /> : step}
        </span>
        <h2 className={`font-semibold text-base ${completed ? "text-slate-400" : "text-slate-800"}`}>{title}</h2>
      </div>
      {completed && (
        <button onClick={onEdit} className="text-xs text-blue-600 hover:text-blue-800 font-medium underline underline-offset-2 transition-colors">
          {onEdit ? '✎ Edit' : ''}
        </button>
      )}
    </div>
  );
}
