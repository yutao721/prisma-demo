import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from "@nestjs/common";
import { ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";
import { ApiResult } from "../common/decorators/api-result.decorator";
import { CategoryVo, CreateCategoryDto } from "./category.dto";
import { CategoryService } from "./category.service";

@ApiTags("Categories - 分类管理")
@Controller("categories")
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  @ApiOperation({ summary: "获取所有分类（含文章数量统计）" })
  @ApiResult(CategoryVo, { isArray: true, description: "返回分类列表" })
  findAll() {
    return this.categoryService.findAll();
  }

  @Post()
  @ApiOperation({ summary: "创建分类（若已存在则返回已有记录）" })
  @ApiResult(CategoryVo, { description: "创建成功并返回分类信息" })
  create(@Body() dto: CreateCategoryDto) {
    return this.categoryService.create(dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "删除分类" })
  @ApiParam({ name: "id", type: Number, example: 1, description: "分类 ID" })
  @ApiResult(CategoryVo, { description: "删除成功并返回被删除的分类" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.categoryService.remove(id);
  }
}
