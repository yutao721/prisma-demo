import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiProperty, ApiTags } from "@nestjs/swagger";
import { ApiResult } from "./common/decorators/api-result.decorator";

export class HealthVo {
  @ApiProperty({ example: "healthy", description: "服务运行状态" })
  status: string;
}

@ApiTags("Health - 健康检查")
@Controller()
export class AppController {
  @Get("health")
  @ApiOperation({ summary: "服务健康检查" })
  @ApiResult(HealthVo, { description: "服务正常" })
  health() {
    return { status: "healthy" };
  }
}
