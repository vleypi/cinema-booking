import { Suspense } from "react";
import { OtpLoginForm } from "@/features/customer-login";

export const LoginView = () => (
  <section className="flex min-h-svh flex-col justify-center px-gutter pt-nav pb-20">
    <div className="mx-auto w-full max-w-lg">
      <Suspense>
        <OtpLoginForm />
      </Suspense>
    </div>
  </section>
);
