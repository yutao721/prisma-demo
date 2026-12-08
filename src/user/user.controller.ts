import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from "@nestjs/common";
import { ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";
import { ApiResult } from "../common/decorators/api-result.decorator";
import {
  BatchCreateResultVo,
  BatchCreateUsersDto,
  CreateUserDto,
  UpdateUserDto,
  UserStatsVo,
  UserVo,
} from "./user.dto";
import { UserService } from "./user.service";

@ApiTags("Users - 用户管理")
@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ summary: "获取所有用户列表（含 Profile 与文章数）" })
  @ApiResult(UserVo, { isArray: true, description: "返回用户列表" })
  findAll() {
    return this.userService.findAll();
  }

  @Get("stats")
  @ApiOperation({ summary: "用户文章与阅读量统计（原生 SQL $queryRaw）" })
  @ApiResult(UserStatsVo, { isArray: true, description: "返回用户统计列表" })
  getStats() {
    return this.userService.getStatsRaw();
  }

  @Get(":id")
  @ApiOperation({ summary: "按 ID 获取用户详情（含关联 Profile 和 Posts）" })
  @ApiParam({ name: "id", type: Number, example: 1, description: "用户 ID" })
  @ApiResult(UserVo, { description: "返回单个用户详情" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: "创建单个用户（可选同时创建 1:1 Profile）" })
  @ApiResult(UserVo, { description: "创建成功并返回用户信息" })
  create(@Body() dto: CreateUserDto) {
    return this.userService.create(dto);
  }

  @Post("batch")
  @ApiOperation({ summary: "批量创建用户（自动跳过重复邮箱）" })
  @ApiResult(BatchCreateResultVo, { description: "返回实际写入数量" })
  createBatch(@Body() dto: BatchCreateUsersDto) {
    return this.userService.createMany(dto.users);
  }

  @Patch(":id")
  @ApiOperation({ summary: "更新用户信息及扩展资料（Upsert）" })
  @ApiParam({ name: "id", type: Number, example: 1, description: "用户 ID" })
  @ApiResult(UserVo, { description: "更新成功并返回最新用户信息" })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
  ) {
    return this.userService.update(id, dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "删除用户（事务清理关联数据）" })
  @ApiParam({ name: "id", type: Number, example: 1, description: "用户 ID" })
  @ApiResult(UserVo, { description: "删除成功并返回被删除的用户信息" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.userService.remove(id);
  }
}
