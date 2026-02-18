import { InputField, SelectField, SectionTitle } from '../FormFields';
import { ArrowLeftIcon } from '../Icons';

export default function ContactStep({ step, contact, setContact, errors, handleContinueContact, t, STATES }) {
  return (
    <section className={`rounded-2xl border p-6 transition-all ${step === 1 ? "border-blue-200 shadow-sm" : "border-slate-100"}`}>
      <SectionTitle step={1} title={t('section.contact')} completed={step > 1} onEdit={() => {}} />
      {step > 1 ? (
        <p className="text-sm text-slate-500 ml-10">{contact.email}</p>
      ) : (
        <div className="flex flex-col gap-4">
          <InputField 
            label={t('form.email')} 
            id="email" 
            type="email" 
            placeholder={t('form.emailPlaceholder')} 
            required 
            value={contact.email} 
            onChange={(e) => setContact({ ...contact, email: e.target.value })} 
            error={errors.email} 
          />
          <label className="flex items-start gap-3 cursor-pointer group">
            <div
              onClick={() => setContact({ ...contact, newsletter: !contact.newsletter })}
              className={`w-5 h-5 mt-0.5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all cursor-pointer ${contact.newsletter ? "bg-blue-600 border-blue-600" : "border-slate-300 group-hover:border-blue-400"}`}
            >
              {contact.newsletter && <span>✓</span>}
            </div>
            <span className="text-sm text-slate-600">{t('form.newsletter')}</span>
          </label>
          <div className="flex items-center justify-between mt-2">
            <button className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
              <ArrowLeftIcon /> {t('button.returnCart')}
            </button>
            <button onClick={handleContinueContact} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 active:scale-95 transition-all shadow-sm">
              {t('button.continueShipping')}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
