import { SectionTitle } from '../FormFields';
import { ArrowLeftIcon } from '../Icons';

export default function ShippingMethodStep({ step, shipping, setShipping, handleContinueShipping, t, setStep, SHIPPING_OPTIONS }) {
  return (
    <section className={`rounded-2xl border p-6 transition-all ${step === 3 ? "border-blue-200 shadow-sm" : "border-slate-100"} ${step < 3 ? "opacity-50 pointer-events-none" : ""}`}>
      <SectionTitle step={3} title={t('section.shippingMethod')} completed={step > 3} onEdit={() => {}} />
      {step > 3 ? (
        <p className="text-sm text-slate-500 ml-10">{SHIPPING_OPTIONS.find((o) => o.id === shipping)?.label}</p>
      ) : step === 3 && (
        <div className="flex flex-col gap-3">
          {SHIPPING_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${shipping === opt.id ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-slate-300 bg-white"}`}
            >
              <input type="radio" name="shipping" value={opt.id} checked={shipping === opt.id} onChange={() => setShipping(opt.id)} className="sr-only" />
              <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${shipping === opt.id ? "border-blue-600" : "border-slate-300"}`}>
                {shipping === opt.id && <div className="w-2 h-2 rounded-full bg-blue-600" />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-800">{opt.label}</p>
                <p className="text-xs text-slate-500">{opt.eta}</p>
              </div>
              <span className="text-sm font-semibold text-slate-700">{opt.price === 0 ? <span className="text-green-600">Free</span> : `$${opt.price.toFixed(2)}`}</span>
            </label>
          ))}
          <div className="flex items-center justify-between mt-2">
            <button onClick={() => setStep(2)} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
              <ArrowLeftIcon /> {t('button.returnAddress')}
            </button>
            <button onClick={handleContinueShipping} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 active:scale-95 transition-all shadow-sm">
              {t('button.continuePayment')}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
