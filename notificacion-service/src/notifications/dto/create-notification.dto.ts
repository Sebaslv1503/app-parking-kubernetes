import {
  IsIn,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  IsDate,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateNotificationDto {

  @IsUUID()
  eventId: string;

  @IsString()
  @IsNotEmpty()
  microservice: string;

  @IsString()
  @IsNotEmpty()
  entity: string;

  @IsString()
  @IsNotEmpty()
  entityId: string;

  @IsString()
  @IsNotEmpty()
  message: string;

  @IsOptional()
  @IsObject()
  data?: Record<string, any>;

  @IsOptional()
  @IsString()
  @IsIn(['INFO', 'WARNING', 'ALERT'])
  severity?: string;

  @Type(() => Date)
  @IsDate()
  eventTimestamp: Date;
}
