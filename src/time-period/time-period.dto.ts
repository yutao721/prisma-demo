import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsInt, IsNumber, Max, Min } from "class-validator";

export class UpsertTimePeriodDto {
  @ApiProperty({ example: 2026, description: "年份" })
  @Type(() => Number)
  @IsInt()
  year: number;

  @ApiProperty({ example: 1, minimum: 1, maximum: 4, description: "季度（1-4）" })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(4)
  quarter: number;

  @ApiProperty({ example: 2500.5, description: "季度统计总额" })
  @Type(() => Number)
  @IsNumber()
  total: number;
}

export class TimePeriodVo {
  @ApiProperty({ example: 2020, description: "年份" })
  year: number;

  @ApiProperty({ example: 4, description: "季度（1-4）" })
  quarter: number;

  @ApiProperty({ example: "1000.00", description: "季度统计总额（Decimal 字符串）" })
  total: string;

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "创建时间" })
  createdAt: Date;

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "更新时间" })
  updatedAt: Date;
}
