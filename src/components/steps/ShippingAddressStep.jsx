import { InputField, SelectField, SectionTitle } from '../FormFields';
import { ArrowLeftIcon } from '../Icons';

export default function ShippingAddressStep({ step, address, setAddress, errors, handleContinueAddress, t, setStep, STATES, COUNTRIES }) {
  return (
    <section className={`rounded-2xl border p-6 transition-all ${step === 2 ? "border-blue-200 shadow-sm" : "border-slate-100"} ${step < 2 ? "opacity-50 pointer-events-none" : ""}`}>
      <SectionTitle step={2} title={t('section.shipping')} completed={step > 2} onEdit={() => {}} />
      {step > 2 ? (
        <p className="text-sm text-slate-500 ml-10">{address.firstName} {address.lastName} · {address.address}, {address.city}, {address.state} {address.zip}</p>
      ) : step === 2 && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField 
              label={t('form.firstName')} 
              id="firstName" 
              required 
              placeholder={t('form.firstNamePlaceholder')} 
              value={address.firstName} 
              onChange={(e) => setAddress({ ...address, firstName: e.target.value })} 
              error={errors.firstName} 
            />
            <InputField 
              label={t('form.lastName')} 
              id="lastName" 
              required 
              placeholder={t('form.lastNamePlaceholder')} 
              value={address.lastName} 
              onChange={(e) => setAddress({ ...address, lastName: e.target.value })} 
              error={errors.lastName} 
            />
          </div>
          <InputField 
            label={t('form.company')} 
            id="company" 
            placeholder={t('form.companyPlaceholder')} 
            value={address.company} 
            onChange={(e) => setAddress({ ...address, company: e.target.value })} 
          />
          <InputField 
            label={t('form.address')} 
            id="address" 
            required 
            placeholder={t('form.addressPlaceholder')} 
            value={address.address} 
            onChange={(e) => setAddress({ ...address, address: e.target.value })} 
            error={errors.address} 
          />
          <InputField 
            label={t('form.apt')} 
            id="apt" 
            placeholder={t('form.aptPlaceholder')} 
            value={address.apt} 
            onChange={(e) => setAddress({ ...address, apt: e.target.value })} 
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InputField 
              label={t('form.city')} 
              id="city" 
              required 
              placeholder={t('form.cityPlaceholder')} 
              value={address.city} 
              onChange={(e) => setAddress({ ...address, city: e.target.value })} 
              error={errors.city} 
              className="sm:col-span-1" 
            />
            <SelectField 
              label={t('form.state')} 
              id="state" 
              required 
              options={STATES} 
              value={address.state} 
              onChange={(e) => setAddress({ ...address, state: e.target.value })} 
            />
            <InputField 
              label={t('form.zip')} 
              id="zip" 
              required 
              placeholder={t('form.zipPlaceholder')} 
              value={address.zip} 
              onChange={(e) => setAddress({ ...address, zip: e.target.value })} 
              error={errors.zip} 
            />
          </div>
          <SelectField 
            label={t('form.country')} 
            id="country" 
            required 
            options={COUNTRIES} 
            value={address.country} 
            onChange={(e) => setAddress({ ...address, country: e.target.value })} 
          />
          <div className="flex items-center justify-between mt-2">
            <button onClick={() => setStep(1)} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
              <ArrowLeftIcon /> {t('button.returnContact')}
            </button>
            <button onClick={handleContinueAddress} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 active:scale-95 transition-all shadow-sm">
              {t('button.continueShippingMethod')}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
