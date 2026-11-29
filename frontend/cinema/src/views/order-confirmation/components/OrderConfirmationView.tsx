"use client";

import { useQuery } from "@tanstack/react-query";
import { ROUTES } from "@/shared/config";
import { ButtonLink, CONTAINER_CLASS_NAME, MONO_LABEL_CLASS_NAME } from "@/shared/ui";
import { orderService } from "@/entities/order";
import { ORDER_CONFIRMATION_TEXT } from "@/views/order-confirmation/constants/order-confirmation.constant";

interface IOrderConfirmationViewProps {
  orderNumber: string;
}

export const OrderConfirmationView = ({ orderNumber }: IOrderConfirmationViewProps) => {
  const { data, isPending } = useQuery({
    queryKey: ["order-payment-sync", orderNumber],
    queryFn: () => orderService.syncOrderPayment(orderNumber),
    retry: false,
    refetchOnWindowFocus: false,
  });

  const isPaid = data?.status === "PAID" || data?.status === "PARTIALLY_REFUNDED";

  return (
    <section className="flex min-h-svh flex-col justify-center px-gutter pt-nav pb-24">
      <div className={CONTAINER_CLASS_NAME}>
        <div className="max-w-2xl space-y-8">
          <div className="space-y-3">
            <span className={MONO_LABEL_CLASS_NAME}>{ORDER_CONFIRMATION_TEXT.eyebrow}</span>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none font-medium uppercase">
              {ORDER_CONFIRMATION_TEXT.title(orderNumber)}
            </h1>
          </div>
          <p className={isPaid ? "text-lg text-warm" : "text-base text-paper/72"}>
            {isPending
              ? ORDER_CONFIRMATION_TEXT.checkingStatus
              : isPaid
                ? ORDER_CONFIRMATION_TEXT.paidStatus
                : ORDER_CONFIRMATION_TEXT.description}
          </p>
          <div className="flex flex-wrap gap-3 border-t border-paper/13 pt-6">
            <ButtonLink href={ROUTES.cabinet} prefetch={false}>
              {ORDER_CONFIRMATION_TEXT.cabinetButton}
            </ButtonLink>
            <ButtonLink href={ROUTES.home} variant="ghost">
              {ORDER_CONFIRMATION_TEXT.homeButton}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
};
