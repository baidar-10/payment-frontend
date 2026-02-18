import { useState } from 'react';
import { useTranslation } from '../i18n';
import Navbar from './Navbar';
import Breadcrumb from './Breadcrumb';
import ContactStep from './steps/ContactStep';
import ShippingAddressStep from './steps/ShippingAddressStep';
import ShippingMethodStep from './steps/ShippingMethodStep';
import PaymentStep from './steps/PaymentStep';
import SuccessPage from './SuccessPage';
import OrderSummary from './OrderSummary';

// ─── Data ───────────────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    title: "Workforce Intelligence Report 2024",
    variant: "Digital PDF",
    price: 149.0,
    qty: 1,
    img: "https://placehold.co/80x80/e8f0fe/1a56db?text=Report",
  },
  {
    id: 2,
    title: "Caregiver Survey Toolkit",
    variant: "Bundle Pack",
    price: 299.0,
    qty: 2,
    img: "https://placehold.co/80x80/fef3c7/d97706?text=Toolkit",
  },
];

const COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia"];
const STATES = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
const SHIPPING_OPTIONS = [
  { id: "standard", label: "Standard Shipping", eta: "5–7 business days", price: 0 },
  { id: "express", label: "Express Shipping", eta: "2–3 business days", price: 14.99 },
  { id: "overnight", label: "Overnight", eta: "Next business day", price: 29.99 },
];

// ─── Main Checkout Page ──────────────────────────────────────────────────────
export default function CheckoutPage() {
  const [language, setLanguage] = useState('en');
  const { t } = useTranslation(language);
  
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Form state
  const [contact, setContact] = useState({ email: "", newsletter: false });
  const [address, setAddress] = useState({ firstName: "", lastName: "", company: "", address: "", apt: "", city: "", country: "United States", state: "", zip: "" });
  const [shipping, setShipping] = useState("standard");
  const [payment, setPayment] = useState({ cardNumber: "", expiry: "", cvv: "", name: "", sameAsShipping: true });
  const [billingAddress, setBillingAddress] = useState({ address: "", city: "", state: "", zip: "", country: "United States" });
  const [errors, setErrors] = useState({});

  const shippingCost = SHIPPING_OPTIONS.find((o) => o.id === shipping)?.price || 0;

  const validateContact = () => {
    const e = {};
    if (!contact.email || !/\S+@\S+\.\S+/.test(contact.email)) e.email = t('form.validEmail');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateAddress = () => {
    const e = {};
    if (!address.firstName) e.firstName = t('form.required');
    if (!address.lastName) e.lastName = t('form.required');
    if (!address.address) e.address = t('form.required');
    if (!address.city) e.city = t('form.required');
    if (!address.state) e.state = t('form.required');
    if (!address.zip) e.zip = t('form.required');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePayment = () => {
    const e = {};
    const raw = payment.cardNumber.replace(/\s/g, "");
    if (!raw || raw.length < 16) e.cardNumber = t('form.validCard');
    if (!payment.expiry || !/^\d{2}\/\d{2}$/.test(payment.expiry)) e.expiry = t('form.validExpiry');
    if (!payment.cvv || payment.cvv.length < 3) e.cvv = t('form.validCvv');
    if (!payment.name) e.paymentName = t('form.required');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleContinueContact = () => {
    if (validateContact()) { setErrors({}); setStep(2); }
  };
  const handleContinueAddress = () => {
    if (validateAddress()) { setErrors({}); setStep(3); }
  };
  const handleContinueShipping = () => { setErrors({}); setStep(4); };
  const handlePay = () => {
    if (validatePayment()) setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <Navbar language={language} setLanguage={setLanguage} />
        <SuccessPage address={address} contact={contact} t={t} setSubmitted={setSubmitted} setStep={setStep} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <Navbar language={language} setLanguage={setLanguage} />
      <Breadcrumb step={step} t={t} />

      {/* ── Body ── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-20 flex-1">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* ════ Left: Forms ════ */}
          <div className="flex-1 lg:max-w-[62%] flex flex-col gap-6">
            <ContactStep 
              step={step} 
              contact={contact} 
              setContact={setContact} 
              errors={errors} 
              handleContinueContact={handleContinueContact} 
              t={t}
              STATES={STATES}
            />

            <ShippingAddressStep 
              step={step} 
              address={address} 
              setAddress={setAddress} 
              errors={errors} 
              handleContinueAddress={handleContinueAddress} 
              t={t}
              setStep={setStep}
              STATES={STATES}
              COUNTRIES={COUNTRIES}
            />

            <ShippingMethodStep 
              step={step} 
              shipping={shipping} 
              setShipping={setShipping} 
              handleContinueShipping={handleContinueShipping} 
              t={t}
              setStep={setStep}
              SHIPPING_OPTIONS={SHIPPING_OPTIONS}
            />

            <PaymentStep 
              step={step} 
              payment={payment} 
              setPayment={setPayment} 
              billingAddress={billingAddress} 
              setBillingAddress={setBillingAddress} 
              errors={errors} 
              handlePay={handlePay} 
              t={t}
              setStep={setStep}
              STATES={STATES}
            />
          </div>

          {/* ════ Right: Order Summary ════ */}
          <div className="w-full lg:w-[38%]">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">{t('summary.title')}</h2>
              <OrderSummary shippingCost={shippingCost} products={PRODUCTS} t={t} />
            </div>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-100 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>{t('footer.copyright')}</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-600 transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-slate-600 transition-colors">{t('footer.terms')}</a>
            <a href="#" className="hover:text-slate-600 transition-colors">{t('footer.contact')}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
