export const OTP_LENGTH = 6;
export const OTP_RESEND_SECONDS = 60;

export const CUSTOMER_LOGIN_TEXT = {
  stepEmail: "Шаг 01 из 02",
  stepCode: "Шаг 02 из 02",
  emailTitle: "Вход в кабинет",
  codeTitle: "Введите код",
  emailSubtitle: "Укажите почту — пришлём одноразовый 6-значный код для входа.",
  codeSubtitle: "Отправили код на",
  emailLabel: "Электронная почта",
  emailPlaceholder: "name@example.com",
  codeLabel: "Код из письма",
  sendCodeButton: "Получить код",
  sendingCodeButton: "Отправляем…",
  verifyButton: "Войти",
  verifyingButton: "Проверяем…",
  changeEmailButton: "Изменить почту",
  resendButton: "Отправить повторно",
  resendWait: (seconds: number) => `Повторить через ${seconds} с`,
  guestHint: "Покупали билеты без регистрации? Войдите по той же почте — заказы появятся автоматически.",
  validationEmail: "Укажите корректный адрес почты",
  validationCode: "Введите 6 цифр кода из письма",
  fallbackError: "Не удалось выполнить запрос. Попробуйте позже.",
} as const;
