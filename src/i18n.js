// Simple i18n implementation without external dependencies
const translations = {
  en: {
    // Header
    'header.brand': 'Activated Insights',
    'header.secure': 'Secure Checkout',
    
    // Breadcrumb
    'breadcrumb.cart': 'Cart',
    'breadcrumb.contact': 'Contact',
    'breadcrumb.shipping': 'Shipping',
    'breadcrumb.payment': 'Payment',
    
    // Section Titles
    'section.contact': 'Contact Information',
    'section.shipping': 'Shipping Address',
    'section.shippingMethod': 'Shipping Method',
    'section.payment': 'Payment',
    
    // Forms
    'form.email': 'Email address',
    'form.emailPlaceholder': 'you@example.com',
    'form.newsletter': 'Keep me up to date on news and exclusive offers',
    'form.firstName': 'First Name',
    'form.firstNamePlaceholder': 'Jane',
    'form.lastName': 'Last Name',
    'form.lastNamePlaceholder': 'Smith',
    'form.company': 'Company (optional)',
    'form.companyPlaceholder': 'Acme Care Co.',
    'form.address': 'Address',
    'form.addressPlaceholder': '123 Main Street',
    'form.apt': 'Apartment / Suite (optional)',
    'form.aptPlaceholder': 'Suite 200',
    'form.city': 'City',
    'form.cityPlaceholder': 'San Francisco',
    'form.state': 'State',
    'form.zip': 'ZIP Code',
    'form.zipPlaceholder': '94105',
    'form.country': 'Country',
    'form.cardName': 'Name on card',
    'form.cardNamePlaceholder': 'Jane Smith',
    'form.cardNumber': 'Card number',
    'form.cardNumberPlaceholder': '1234 5678 9012 3456',
    'form.expiry': 'Expiry',
    'form.expiryPlaceholder': 'MM/YY',
    'form.cvv': 'CVV',
    'form.cvvPlaceholder': '•••',
    'form.billingAddress': 'Address',
    'form.billingAddressPlaceholder': '123 Main St',
    'form.billingCity': 'City',
    'form.billingState': 'State',
    'form.billingZip': 'ZIP',
    'form.billingZipPlaceholder': 'ZIP',
    'form.sameAsShipping': 'Billing address same as shipping',
    'form.required': 'Required',
    'form.validEmail': 'Valid email required.',
    'form.validCard': 'Enter a valid 16-digit card number.',
    'form.validExpiry': 'Format: MM/YY',
    'form.validCvv': 'Enter CVV',
    
    // Buttons
    'button.continue': 'Continue',
    'button.continueShipping': 'Continue to Shipping',
    'button.continueShippingMethod': 'Continue to Shipping Method',
    'button.continuePayment': 'Continue to Payment',
    'button.returnCart': 'Return to cart',
    'button.returnContact': 'Return to contact',
    'button.returnAddress': 'Return to address',
    'button.returnShipping': 'Return to shipping',
    'button.payNow': 'Pay now',
    'button.edit': 'Edit',
    'button.continueShopping': 'Continue Shopping',
    'button.apply': 'Apply',
    
    // Order Summary
    'summary.title': 'Order Summary',
    'summary.discountCode': 'Discount Code',
    'summary.discountCodePlaceholder': 'Enter code',
    'summary.discountCodeHint': 'Try: INSIGHTS10',
    'summary.discountApplied': '10% off applied!',
    'summary.subtotal': 'Subtotal',
    'summary.discount': 'Discount (10%)',
    'summary.shipping': 'Shipping',
    'summary.shippingFree': 'Free',
    'summary.tax': 'Estimated tax',
    'summary.total': 'Total',
    'summary.discountInvalid': 'Invalid discount code.',
    
    // Shipping Options
    'shipping.standard': 'Standard Shipping',
    'shipping.standardEta': '5–7 business days',
    'shipping.express': 'Express Shipping',
    'shipping.expressEta': '2–3 business days',
    'shipping.overnight': 'Overnight',
    'shipping.overnightEta': 'Next business day',
    
    // Success Page
    'success.title': 'Order Confirmed!',
    'success.message': 'Thank you, {name}! Your order has been placed. A confirmation email will be sent to {email}.',
    
    // Security
    'security.encrypted': 'Your payment info is encrypted and secure. We never store your card details.',
    'security.cardHolder': 'Card Holder',
    'security.expires': 'Expires',
    'security.creditCard': 'Credit Card',
    
    // Footer
    'footer.copyright': '© 2024 Activated Insights. All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.contact': 'Contact Support',
  },
  ru: {
    // Header
    'header.brand': 'Activated Insights',
    'header.secure': 'Безопасная оплата',
    
    // Breadcrumb
    'breadcrumb.cart': 'Корзина',
    'breadcrumb.contact': 'Контакты',
    'breadcrumb.shipping': 'Доставка',
    'breadcrumb.payment': 'Оплата',
    
    // Section Titles
    'section.contact': 'Контактная информация',
    'section.shipping': 'Адрес доставки',
    'section.shippingMethod': 'Способ доставки',
    'section.payment': 'Оплата',
    
    // Forms
    'form.email': 'Адрес электронной почты',
    'form.emailPlaceholder': 'example@mail.com',
    'form.newsletter': 'Сообщать мне о новостях и специальных предложениях',
    'form.firstName': 'Имя',
    'form.firstNamePlaceholder': 'Иван',
    'form.lastName': 'Фамилия',
    'form.lastNamePlaceholder': 'Смирнов',
    'form.company': 'Компания (опционально)',
    'form.companyPlaceholder': 'ООО Компания',
    'form.address': 'Адрес',
    'form.addressPlaceholder': 'ул. Главная, 123',
    'form.apt': 'Квартира / Офис (опционально)',
    'form.aptPlaceholder': 'Офис 200',
    'form.city': 'Город',
    'form.cityPlaceholder': 'Москва',
    'form.state': 'Регион',
    'form.zip': 'Почтовый индекс',
    'form.zipPlaceholder': '101000',
    'form.country': 'Страна',
    'form.cardName': 'Имя на карте',
    'form.cardNamePlaceholder': 'Иван Смирнов',
    'form.cardNumber': 'Номер карты',
    'form.cardNumberPlaceholder': '1234 5678 9012 3456',
    'form.expiry': 'Срок действия',
    'form.expiryPlaceholder': 'MM/YY',
    'form.cvv': 'CVV',
    'form.cvvPlaceholder': '•••',
    'form.billingAddress': 'Адрес',
    'form.billingAddressPlaceholder': 'ул. Главная, 123',
    'form.billingCity': 'Город',
    'form.billingState': 'Регион',
    'form.billingZip': 'Почтовый индекс',
    'form.billingZipPlaceholder': 'Почтовый индекс',
    'form.sameAsShipping': 'Адрес платежа совпадает с адресом доставки',
    'form.required': 'Обязательно',
    'form.validEmail': 'Требуется действительный адрес электронной почты.',
    'form.validCard': 'Введите действительный 16-значный номер карты.',
    'form.validExpiry': 'Формат: MM/YY',
    'form.validCvv': 'Введите CVV',
    
    // Buttons
    'button.continue': 'Продолжить',
    'button.continueShipping': 'Перейти к доставке',
    'button.continueShippingMethod': 'Перейти к способу доставки',
    'button.continuePayment': 'Перейти к оплате',
    'button.returnCart': 'Вернуться в корзину',
    'button.returnContact': 'Вернуться к контактам',
    'button.returnAddress': 'Вернуться к адресу',
    'button.returnShipping': 'Вернуться к доставке',
    'button.payNow': 'Оплатить сейчас',
    'button.edit': 'Изменить',
    'button.continueShopping': 'Продолжить покупки',
    'button.apply': 'Применить',
    
    // Order Summary
    'summary.title': 'Итог заказа',
    'summary.discountCode': 'Код скидки',
    'summary.discountCodePlaceholder': 'Введите код',
    'summary.discountCodeHint': 'Попробуйте: INSIGHTS10',
    'summary.discountApplied': '10% скидка применена!',
    'summary.subtotal': 'Сумма',
    'summary.discount': 'Скидка (10%)',
    'summary.shipping': 'Доставка',
    'summary.shippingFree': 'Бесплатно',
    'summary.tax': 'Предполагаемый налог',
    'summary.total': 'Итого',
    'summary.discountInvalid': 'Неверный код скидки.',
    
    // Shipping Options
    'shipping.standard': 'Стандартная доставка',
    'shipping.standardEta': '5–7 рабочих дней',
    'shipping.express': 'Экспресс доставка',
    'shipping.expressEta': '2–3 рабочих дня',
    'shipping.overnight': 'Ночная доставка',
    'shipping.overnightEta': 'На следующий рабочий день',
    
    // Success Page
    'success.title': 'Заказ подтвержден!',
    'success.message': 'Спасибо, {name}! Ваш заказ размещен. Письмо с подтверждением будет отправлено на {email}.',
    
    // Security
    'security.encrypted': 'Ваша платежная информация зашифрована и защищена. Мы никогда не сохраняем данные вашей карты.',
    'security.cardHolder': 'Владелец карты',
    'security.expires': 'Действительна до',
    'security.creditCard': 'Кредитная карта',
    
    // Footer
    'footer.copyright': '© 2024 Activated Insights. Все права защищены.',
    'footer.privacy': 'Политика конфиденциальности',
    'footer.terms': 'Условия использования',
    'footer.contact': 'Служба поддержки',
  },
};

export function useTranslation(language = 'en') {
  return {
    t: (key, variables = {}) => {
      let text = translations[language]?.[key] || translations['en'][key] || key;
      
      // Replace variables like {name} -> value
      Object.keys(variables).forEach(key => {
        text = text.replace(`{${key}}`, variables[key]);
      });
      
      return text;
    },
  };
}

export default translations;
