import { useState } from 'react';
import { CheckIcon, TagIcon, LockIcon } from './Icons';

export default function OrderSummary({ shippingCost, products, t }) {
  const [code, setCode] = useState("");
  const [appliedCode, setAppliedCode] = useState(null);
  const [codeError, setCodeError] = useState("");

  const subtotal = products.reduce((sum, p) => sum + p.price * p.qty, 0);
  const discount = appliedCode === "INSIGHTS10" ? subtotal * 0.1 : 0;
  const taxRate = 0.085;
  const taxable = subtotal - discount + shippingCost;
  const taxes = taxable * taxRate;
  const total = taxable + taxes;

  const applyCode = () => {
    if (code.toUpperCase() === "INSIGHTS10") {
      setAppliedCode("INSIGHTS10");
      setCodeError("");
    } else {
      setCodeError(t('summary.discountInvalid'));
      setAppliedCode(null);
    }
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col gap-5">
      {/* Products */}
      <div className="flex flex-col gap-4">
        {products.map((p) => (
          <div key={p.id} className="flex gap-3 items-start">
            <div className="relative flex-shrink-0">
              <img src={p.img} alt={p.title} className="w-14 h-14 rounded-lg object-cover border border-slate-200 shadow-sm" />
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow">
                {p.qty}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800 leading-tight">{p.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{p.variant}</p>
            </div>
            <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">${(p.price * p.qty).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <hr className="border-slate-200" />

      {/* Discount Code */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
          <TagIcon /> {t('summary.discountCode')}
        </p>
        {appliedCode ? (
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            <CheckIcon />
            <span className="text-sm text-green-700 font-medium">{appliedCode} — {t('summary.discountApplied')}</span>
            <button onClick={() => { setAppliedCode(null); setCode(""); }} className="ml-auto text-xs text-slate-400 hover:text-red-500">✕</button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              value={code}
              onChange={(e) => { setCode(e.target.value); setCodeError(""); }}
              placeholder={t('summary.discountCodePlaceholder')}
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              onKeyDown={(e) => e.key === "Enter" && applyCode()}
            />
            <button
              onClick={applyCode}
              className="px-4 py-2.5 rounded-lg bg-slate-800 text-white text-sm font-semibold hover:bg-slate-700 transition-colors whitespace-nowrap"
            >
              {t('button.apply')}
            </button>
          </div>
        )}
        {codeError && <p className="text-xs text-red-500 mt-1">{codeError}</p>}
        {!appliedCode && <p className="text-xs text-slate-400 mt-1">{t('summary.discountCodeHint')}</p>}
      </div>

      <hr className="border-slate-200" />

      {/* Pricing breakdown */}
      <div className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between text-slate-600">
          <span>{t('summary.subtotal')}</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>{t('summary.discount')}</span>
            <span>−${discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between text-slate-600">
          <span>{t('summary.shipping')}</span>
          <span>{shippingCost === 0 ? <span className="text-green-600 font-medium">{t('summary.shippingFree')}</span> : `$${shippingCost.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>{t('summary.tax')}</span>
          <span>${taxes.toFixed(2)}</span>
        </div>
        <hr className="border-slate-200 my-1" />
        <div className="flex justify-between text-slate-900 font-bold text-base">
          <span>{t('summary.total')}</span>
          <span>USD ${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
