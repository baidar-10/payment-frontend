import { InputField, SelectField, SectionTitle } from '../FormFields';
import { ArrowLeftIcon, LockIcon, CheckIcon } from '../Icons';

export default function PaymentStep({ 
  step, 
  payment, 
  setPayment, 
  billingAddress, 
  setBillingAddress, 
  errors, 
  handlePay, 
  t, 
  setStep, 
  STATES 
}) {
  const formatCard = (val) => val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (val) => {
    const v = val.replace(/\D/g, "").slice(0, 4);
    return v.length >= 2 ? v.slice(0, 2) + "/" + v.slice(2) : v;
  };

  return (
    <section className={`rounded-2xl border p-6 transition-all ${step === 4 ? "border-blue-200 shadow-sm" : "border-slate-100"} ${step < 4 ? "opacity-50 pointer-events-none" : ""}`}>
      <SectionTitle step={4} title={t('section.payment')} completed={false} onEdit={() => {}} />
      {step === 4 && (
        <div className="flex flex-col gap-4">
          {/* Card visuals */}
          <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-2xl p-5 text-white shadow-lg mb-2">
            <div className="flex justify-between items-start mb-6">
              <span className="text-xs font-semibold opacity-70 uppercase tracking-widest">{t('security.creditCard')}</span>
              <div className="flex gap-1">
                <div className="w-7 h-7 rounded-full bg-white/30" />
                <div className="w-7 h-7 rounded-full bg-white/20 -ml-3" />
              </div>
            </div>
            <p className="font-mono text-xl tracking-widest mb-4">{payment.cardNumber || "•••• •••• •••• ••••"}</p>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] opacity-60 uppercase">{t('security.cardHolder')}</p>
                <p className="text-sm font-medium">{payment.name || "Your Name"}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] opacity-60 uppercase">{t('security.expires')}</p>
                <p className="text-sm font-medium">{payment.expiry || "MM/YY"}</p>
              </div>
            </div>
          </div>

          <InputField 
            label={t('form.cardName')} 
            id="paymentName" 
            required 
            placeholder={t('form.cardNamePlaceholder')} 
            value={payment.name} 
            onChange={(e) => setPayment({ ...payment, name: e.target.value })} 
            error={errors.paymentName} 
          />
          <InputField 
            label={t('form.cardNumber')} 
            id="cardNumber" 
            required 
            placeholder={t('form.cardNumberPlaceholder')} 
            value={payment.cardNumber} 
            onChange={(e) => setPayment({ ...payment, cardNumber: formatCard(e.target.value) })} 
            error={errors.cardNumber} 
          />
          <div className="grid grid-cols-2 gap-4">
            <InputField 
              label={t('form.expiry')} 
              id="expiry" 
              required 
              placeholder={t('form.expiryPlaceholder')} 
              value={payment.expiry} 
              onChange={(e) => setPayment({ ...payment, expiry: formatExpiry(e.target.value) })} 
              error={errors.expiry} 
            />
            <InputField 
              label={t('form.cvv')} 
              id="cvv" 
              required 
              placeholder={t('form.cvvPlaceholder')} 
              value={payment.cvv} 
              onChange={(e) => setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} 
              error={errors.cvv} 
            />
          </div>

          {/* Billing address */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <label className="flex items-center gap-3 p-4 cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
              <div
                onClick={() => setPayment({ ...payment, sameAsShipping: !payment.sameAsShipping })}
                className={`w-5 h-5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all cursor-pointer ${payment.sameAsShipping ? "bg-blue-600 border-blue-600" : "border-slate-300"}`}
              >
                {payment.sameAsShipping && <CheckIcon />}
              </div>
              <span className="text-sm font-medium text-slate-700">{t('form.sameAsShipping')}</span>
            </label>
            {!payment.sameAsShipping && (
              <div className="p-4 flex flex-col gap-4 border-t border-slate-200">
                <InputField 
                  label={t('form.billingAddress')} 
                  id="billingAddress" 
                  required 
                  placeholder={t('form.billingAddressPlaceholder')} 
                  value={billingAddress.address} 
                  onChange={(e) => setBillingAddress({ ...billingAddress, address: e.target.value })} 
                />
                <div className="grid grid-cols-3 gap-3">
                  <InputField 
                    label={t('form.billingCity')} 
                    id="billingCity" 
                    required 
                    placeholder={t('form.billingCity')} 
                    value={billingAddress.city} 
                    onChange={(e) => setBillingAddress({ ...billingAddress, city: e.target.value })} 
                  />
                  <SelectField 
                    label={t('form.billingState')} 
                    id="billingState" 
                    required 
                    options={STATES} 
                    value={billingAddress.state} 
                    onChange={(e) => setBillingAddress({ ...billingAddress, state: e.target.value })} 
                  />
                  <InputField 
                    label={t('form.billingZip')} 
                    id="billingZip" 
                    required 
                    placeholder={t('form.billingZipPlaceholder')} 
                    value={billingAddress.zip} 
                    onChange={(e) => setBillingAddress({ ...billingAddress, zip: e.target.value })} 
                  />
                </div>
              </div>
            )}
          </div>

          {/* Security note */}
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <LockIcon />
            <span>{t('security.encrypted')}</span>
          </div>

          <div className="flex items-center justify-between mt-2">
            <button onClick={() => setStep(3)} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
              <ArrowLeftIcon /> {t('button.returnShipping')}
            </button>
            <button
              onClick={handlePay}
              className="px-8 py-3.5 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 active:scale-95 transition-all shadow-md flex items-center gap-2"
            >
              <LockIcon />
              {t('button.payNow')}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
