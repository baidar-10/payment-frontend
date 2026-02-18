import { ChevronRightIcon } from './Icons';

export default function Breadcrumb({ step, t }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
      <div className="flex items-center gap-1.5 text-xs text-slate-400">
        <button className="hover:text-blue-600 transition-colors font-medium">{t('breadcrumb.cart')}</button>
        <ChevronRightIcon />
        <span className={step >= 1 ? "text-blue-600 font-semibold" : ""}>{t('breadcrumb.contact')}</span>
        <ChevronRightIcon />
        <span className={step >= 2 ? "text-blue-600 font-semibold" : ""}>{t('breadcrumb.shipping')}</span>
        <ChevronRightIcon />
        <span className={step >= 4 ? "text-blue-600 font-semibold" : ""}>{t('breadcrumb.payment')}</span>
      </div>
    </div>
  );
}
