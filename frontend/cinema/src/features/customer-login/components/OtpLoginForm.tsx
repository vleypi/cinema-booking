"use client";

import { ApiError } from "@luch/shared/api";
import { joinClassNames } from "@luch/shared/lib";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ROUTES } from "@/shared/config";
import { Button } from "@/shared/ui";
import { useRequestOtp, useVerifyOtp } from "@/entities/customer";
import { CUSTOMER_LOGIN_TEXT, OTP_LENGTH, OTP_RESEND_SECONDS } from "@/features/customer-login/constants/customer-login.constant";
import { requestOtpSchema, verifyOtpSchema } from "@/features/customer-login/schemas/customer-login.schema";

const OTP_SLOTS = Array.from({ length: OTP_LENGTH }, (_, index) => index);

const getSafeNextRoute = (nextParam: string | null): string => {
  if (!nextParam || !nextParam.startsWith("/") || nextParam.startsWith("//")) return ROUTES.cabinet;

  return nextParam;
};

const getErrorMessage = (error: unknown): string => {
  if (error instanceof ApiError) {
    const fieldMessages = Object.values(error.fieldErrors).flat();

    return fieldMessages[0] ?? error.message;
  }

  return CUSTOMER_LOGIN_TEXT.fallbackError;
};

export const OtpLoginForm = () => {
  const searchParams = useSearchParams();
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [isOtpFocused, setIsOtpFocused] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resendLeft, setResendLeft] = useState(0);

  const requestOtp = useRequestOtp();
  const verifyOtp = useVerifyOtp();

  useEffect(() => {
    if (resendLeft <= 0) return;

    const timer = setInterval(() => {
      setResendLeft((current) => Math.max(0, current - 1));
    }, 1_000);

    return () => clearInterval(timer);
  }, [resendLeft]);

  const handleRequestCode = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const parsed = requestOtpSchema.safeParse({ email });
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? CUSTOMER_LOGIN_TEXT.validationEmail);

      return;
    }

    try {
      await requestOtp.mutateAsync(parsed.data.email);
      setEmail(parsed.data.email);
      setCode("");
      setStep("code");
      setResendLeft(OTP_RESEND_SECONDS);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  const handleResend = async () => {
    if (resendLeft > 0) return;
    setErrorMessage(null);
    try {
      await requestOtp.mutateAsync(email);
      setResendLeft(OTP_RESEND_SECONDS);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  const handleVerifyCode = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const parsed = verifyOtpSchema.safeParse({ code });
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? CUSTOMER_LOGIN_TEXT.validationCode);

      return;
    }

    try {
      await verifyOtp.mutateAsync({ email, code: parsed.data.code });
      window.location.assign(getSafeNextRoute(searchParams.get("next")));
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  if (step === "email") {
    return (
      <div className="space-y-10">
        <div className="space-y-3">
          <h1 className="font-display text-5xl leading-[0.95] font-medium text-paper uppercase sm:text-6xl">
            {CUSTOMER_LOGIN_TEXT.emailTitle}
          </h1>
          <p className="text-base leading-relaxed text-paper/64 sm:text-lg">{CUSTOMER_LOGIN_TEXT.emailSubtitle}</p>
        </div>

        <form onSubmit={(event) => void handleRequestCode(event)} noValidate className="space-y-6">
          <div className="space-y-2.5">
            <label htmlFor="customer-email" className="block text-sm font-medium text-paper/80">
              {CUSTOMER_LOGIN_TEXT.emailLabel}
            </label>
            <input
              id="customer-email"
              type="email"
              required
              autoFocus
              autoComplete="email"
              value={email}
              disabled={requestOtp.isPending}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrorMessage(null);
              }}
              placeholder={CUSTOMER_LOGIN_TEXT.emailPlaceholder}
              className="h-14 w-full rounded-frame border border-paper/22 bg-ink-2 px-5 text-lg text-paper placeholder:text-paper/34 transition-colors focus:border-warm focus:outline-none disabled:opacity-50"
            />
            {errorMessage && (
              <p role="alert" className="text-sm text-signal">
                {errorMessage}
              </p>
            )}
          </div>

          <Button type="submit" disabled={requestOtp.isPending} className="h-14 w-full text-base">
            {requestOtp.isPending ? CUSTOMER_LOGIN_TEXT.sendingCodeButton : CUSTOMER_LOGIN_TEXT.sendCodeButton}
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="font-display text-5xl leading-[0.95] font-medium text-paper uppercase sm:text-6xl">
          {CUSTOMER_LOGIN_TEXT.codeTitle}
        </h1>
        <p className="text-base leading-relaxed text-paper/64 sm:text-lg">
          {CUSTOMER_LOGIN_TEXT.codeSubtitle} <span className="font-medium text-paper">{email}</span>
        </p>
      </div>

      <form onSubmit={(event) => void handleVerifyCode(event)} noValidate className="space-y-6">
        <div className="space-y-3">
          <label htmlFor="customer-otp-code" className="block text-sm font-medium text-paper/80">
            {CUSTOMER_LOGIN_TEXT.codeLabel}
          </label>

          <div className="relative">
            <input
              id="customer-otp-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              maxLength={OTP_LENGTH}
              value={code}
              disabled={verifyOtp.isPending}
              onFocus={() => setIsOtpFocused(true)}
              onBlur={() => setIsOtpFocused(false)}
              onChange={(event) => {
                setCode(event.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH));
                setErrorMessage(null);
              }}
              className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
            />
            <div aria-hidden className="grid grid-cols-6 gap-3">
              {OTP_SLOTS.map((slotIndex) => {
                const digit = code[slotIndex] ?? "";
                const isActive = isOtpFocused && (slotIndex === code.length || (code.length === OTP_LENGTH && slotIndex === OTP_LENGTH - 1));

                return (
                  <div
                    key={slotIndex}
                    className={joinClassNames(
                      "flex aspect-square items-center justify-center rounded-frame border bg-ink-2 font-mono text-2xl font-medium transition-colors sm:text-3xl",
                      isActive ? "border-warm text-paper" : digit ? "border-paper/45 text-paper" : "border-paper/20 text-paper/30",
                    )}
                  >
                    {digit}
                  </div>
                );
              })}
            </div>
          </div>

          {errorMessage && (
            <p role="alert" className="text-sm text-signal">
              {errorMessage}
            </p>
          )}
        </div>

        <Button type="submit" disabled={verifyOtp.isPending || code.length !== OTP_LENGTH} className="h-14 w-full text-base">
          {verifyOtp.isPending ? CUSTOMER_LOGIN_TEXT.verifyingButton : CUSTOMER_LOGIN_TEXT.verifyButton}
        </Button>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-sm">
          <button
            type="button"
            disabled={verifyOtp.isPending}
            onClick={() => {
              setStep("email");
              setErrorMessage(null);
            }}
            className="text-paper/64 transition-colors hover:text-paper disabled:opacity-50"
          >
            {CUSTOMER_LOGIN_TEXT.changeEmailButton}
          </button>
          <button
            type="button"
            disabled={resendLeft > 0 || requestOtp.isPending}
            onClick={() => void handleResend()}
            className="text-warm transition-colors hover:text-paper disabled:cursor-not-allowed disabled:text-paper/38"
          >
            {resendLeft > 0 ? CUSTOMER_LOGIN_TEXT.resendWait(resendLeft) : CUSTOMER_LOGIN_TEXT.resendButton}
          </button>
        </div>
      </form>
    </div>
  );
};
