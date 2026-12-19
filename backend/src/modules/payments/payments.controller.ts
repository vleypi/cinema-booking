import { Body, Controller, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiBadRequestResponse, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { ParseIdPipe } from '@/common/validation/parse-id.pipe.js';
import { createValidationException } from '@/common/validation/validation-errors.js';
import { PaymentDto, WebhookAckDto } from '@/modules/payments/dto/payment.dto.js';
import { YooKassaWebhookDto } from '@/modules/payments/dto/yookassa-webhook.dto.js';
import { PaymentsService } from '@/modules/payments/payments.service.js';

@ApiTags('payments')
@Controller()
export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}

  @Post('orders/:orderId/payments')
  @ApiOperation({ summary: 'Создать платеж в ЮKassa для онлайн-заказа' })
  @ApiCreatedResponse({ type: PaymentDto, description: 'Созданный платеж в ЮKassa со ссылкой на оплату' })
  @ApiNotFoundResponse()
  @ApiConflictResponse()
  createOnlinePayment(@Param('orderId', ParseIdPipe) orderId: string): Promise<PaymentDto> {
    return this.payments.createOnlinePayment(orderId);
  }

  @Post('orders/:orderNumber/payments/sync')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Синхронизировать статус платежа заказа с API ЮKassa' })
  @ApiOkResponse()
  syncOrderPayment(@Param('orderNumber') orderNumber: string): Promise<{ status: string }> {
    return this.payments.syncOrderPayment(orderNumber);
  }

  @Post('payments/yookassa/webhook')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Обработать входящее webhook-уведомление ЮKassa' })
  @ApiOkResponse({ type: WebhookAckDto })
  @ApiBadRequestResponse()
  handleYooKassaWebhook(@Body() body: unknown): Promise<WebhookAckDto> {
    const dto = plainToInstance(YooKassaWebhookDto, body);
    const errors = validateSync(dto, { whitelist: true, forbidNonWhitelisted: false });
    if (errors.length > 0) {
      throw createValidationException(errors);
    }

    return this.payments.handleYooKassaWebhook(dto);
  }
}
