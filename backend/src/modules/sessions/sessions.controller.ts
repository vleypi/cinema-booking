import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Query } from '@nestjs/common';
import { ApiCreatedResponse, ApiNoContentResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ParseIdPipe } from '@/common/validation/parse-id.pipe.js';
import { Auth, CurrentStaff } from '@/modules/auth/auth.decorator.js';
import { Permission } from '@/modules/auth/permissions.js';
import { CancelSessionDto, CancelSessionPreviewDto, CancelSessionResultDto } from '@/modules/sessions/dto/cancel-session.dto.js';
import { CreateSessionDto } from '@/modules/sessions/dto/create-session.dto.js';
import { ListSessionsQueryDto } from '@/modules/sessions/dto/list-sessions-query.dto.js';
import { SessionDto } from '@/modules/sessions/dto/session.dto.js';
import { SessionsService } from '@/modules/sessions/sessions.service.js';
import type { StaffUser } from '@/modules/staff/entities/staff-user.entity.js';

@ApiTags('sessions')
@Controller()
export class SessionsController {
  constructor(private readonly sessions: SessionsService) {}

  @Get('cinemas/:cinemaId/sessions')
  @Auth(Permission.ManageSchedule)
  @ApiOperation({ summary: 'Получить расписание сеансов кинотеатра на день' })
  @ApiOkResponse({ type: [SessionDto], description: 'Сеансы, которые начинаются в этот день по часовому поясу кинотеатра' })
  findByCinemaDay(@Param('cinemaId') cinemaId: string, @Query() { date }: ListSessionsQueryDto): Promise<SessionDto[]> {
    return this.sessions.findByCinemaDay(cinemaId, date);
  }

  @Post('cinemas/:cinemaId/sessions')
  @Auth(Permission.ManageSchedule)
  @ApiOperation({ summary: 'Добавить сеанс в расписание с проверкой пересечений и перерыва 15 мин' })
  @ApiCreatedResponse({ type: SessionDto, description: 'Дата и время задаются в часовом поясе кинотеатра' })
  create(@Param('cinemaId') cinemaId: string, @Body() dto: CreateSessionDto): Promise<SessionDto> {
    return this.sessions.create(cinemaId, dto);
  }

  @Get('sessions/:id/cancel-preview')
  @Auth(Permission.CancelSessions)
  @ApiOperation({ summary: 'Получить число затронутых заказов и сумму возврата перед отменой сеанса' })
  @ApiOkResponse({ type: CancelSessionPreviewDto })
  @ApiNotFoundResponse()
  getCancelPreview(@CurrentStaff() actor: StaffUser, @Param('id', ParseIdPipe) id: string): Promise<CancelSessionPreviewDto> {
    return this.sessions.getCancelPreview(actor, id);
  }

  @Post('sessions/:id/cancel')
  @HttpCode(HttpStatus.OK)
  @Auth(Permission.CancelSessions)
  @ApiOperation({ summary: 'Отменить сеанс с массовым возвратом билетов' })
  @ApiOkResponse({ type: CancelSessionResultDto })
  @ApiNotFoundResponse()
  cancel(
    @CurrentStaff() actor: StaffUser,
    @Param('id', ParseIdPipe) id: string,
    @Body() dto: CancelSessionDto,
  ): Promise<CancelSessionResultDto> {
    return this.sessions.cancel(actor, id, dto);
  }

  @Delete('sessions/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Auth(Permission.ManageSchedule)
  @ApiOperation({ summary: 'Удалить сеанс без проданных билетов' })
  @ApiNoContentResponse()
  @ApiNotFoundResponse()
  remove(@CurrentStaff() actor: StaffUser, @Param('id', ParseIdPipe) id: string): Promise<void> {
    return this.sessions.remove(actor, id);
  }
}
