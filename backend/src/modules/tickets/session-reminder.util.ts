import { HOUR_MS } from '@/common/time/zoned-time.js';
import { OrderStatus } from '@/modules/orders/order-status.enum.js';
import { TicketStatus } from '@/modules/orders/ticket-status.enum.js';
import { SessionStatus } from '@/modules/sessions/session-status.enum.js';
import { SESSION_REMINDER_BEFORE_HOURS } from '@/modules/tickets/tickets.constant.js';

export interface IReminderCandidateOrder {
  contactEmail: string | null;
  status: OrderStatus;
  session: {
    status: SessionStatus;
    startsAt: Date;
  };
  tickets: ReadonlyArray<{ status: TicketStatus }>;
}

export const calculateSessionReminderDelayMs = (startsAt: Date, now = new Date()): number | null => {
  const sendAt = startsAt.getTime() - SESSION_REMINDER_BEFORE_HOURS * HOUR_MS;
  const delay = sendAt - now.getTime();

  return delay > 0 ? delay : null;
};

export const isOrderEligibleForSessionReminder = (order: IReminderCandidateOrder, now = new Date()): boolean => {
  if (!order.contactEmail) return false;
  if (order.status !== OrderStatus.Paid && order.status !== OrderStatus.PartiallyRefunded) return false;
  if (order.session.status !== SessionStatus.Scheduled) return false;
  if (order.session.startsAt.getTime() <= now.getTime()) return false;

  return order.tickets.some((ticket) => ticket.status === TicketStatus.Active);
};
