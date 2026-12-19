import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ParseIdPipe } from '@/common/validation/parse-id.pipe.js';
import { AuditService } from '@/modules/audit/audit.service.js';
import { AuditLogDto, ListAuditLogsQueryDto } from '@/modules/audit/dto/audit-log.dto.js';
import { Auth } from '@/modules/auth/auth.decorator.js';
import { Permission } from '@/modules/auth/permissions.js';

@ApiTags('audit')
@Controller('cinemas/:cinemaId/audit-logs')
export class AuditController {
  constructor(private readonly audit: AuditService) {}

  @Get()
  @Auth(Permission.ViewAuditLog)
  @ApiOperation({ summary: 'Получить журнал аудита действий персонала по кинотеатру' })
  @ApiOkResponse({ type: [AuditLogDto] })
  list(@Param('cinemaId', ParseIdPipe) cinemaId: string, @Query() query: ListAuditLogsQueryDto): Promise<AuditLogDto[]> {
    return this.audit.list(cinemaId, query);
  }
}
