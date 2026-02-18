import { CheckIcon } from './Icons';

export default function SuccessPage({ address, contact, t, setSubmitted, setStep }) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckIcon />
        </div>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">{t('success.title')}</h1>
        <p className="text-slate-500 mb-6">
          {t('success.message', { name: address.firstName, email: contact.email })}
        </p>
        <button 
          onClick={() => { setSubmitted(false); setStep(1); }} 
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
        >
          {t('button.continueShopping')}
        </button>
      </div>
    </div>
  );
}
