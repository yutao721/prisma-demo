import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put,
} from "@nestjs/common";
import { ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";
import { ApiResult } from "../common/decorators/api-result.decorator";
import { TimePeriodVo, UpsertTimePeriodDto } from "./time-period.dto";
import { TimePeriodService } from "./time-period.service";

@ApiTags("TimePeriods - 季度统计（复合主键）")
@Controller("time-periods")
export class TimePeriodController {
  constructor(private readonly timePeriodService: TimePeriodService) {}

  @Get()
  @ApiOperation({ summary: "获取所有季度统计列表" })
  @ApiResult(TimePeriodVo, { isArray: true, description: "返回季度统计列表" })
  findAll() {
    return this.timePeriodService.findAll();
  }

  @Get(":year/:quarter")
  @ApiOperation({ summary: "按复合主键（year + quarter）查询记录" })
  @ApiParam({ name: "year", type: Number, example: 2020, description: "年份" })
  @ApiParam({ name: "quarter", type: Number, example: 4, description: "季度（1-4）" })
  @ApiResult(TimePeriodVo, { description: "返回季度统计详情" })
  findOne(
    @Param("year", ParseIntPipe) year: number,
    @Param("quarter", ParseIntPipe) quarter: number,
  ) {
    return this.timePeriodService.findOne(year, quarter);
  }

  @Put()
  @ApiOperation({ summary: "创建或更新季度统计（Upsert）" })
  @ApiResult(TimePeriodVo, { description: "创建或更新成功并返回记录" })
  upsert(@Body() dto: UpsertTimePeriodDto) {
    return this.timePeriodService.upsert(dto);
  }
}
