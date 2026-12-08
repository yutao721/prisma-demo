import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";
import {
  ApiPaginatedResult,
  ApiResult,
} from "../common/decorators/api-result.decorator";
import {
  CreatePostDto,
  PostVo,
  QueryPostDto,
  UpdatePostDto,
} from "./post.dto";
import { PostService } from "./post.service";

@ApiTags("Posts - 文章管理")
@Controller("posts")
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Get()
  @ApiOperation({ summary: "分页查询文章列表（含作者与分类）" })
  @ApiPaginatedResult(PostVo, "返回文章分页列表")
  findAll(@Query() query: QueryPostDto) {
    return this.postService.findAll(query);
  }

  @Get(":id")
  @ApiOperation({ summary: "查询单篇文章详情" })
  @ApiParam({ name: "id", type: Number, example: 1, description: "文章 ID" })
  @ApiResult(PostVo, { description: "返回文章详情" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.postService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: "创建文章并关联/自动创建分类（M:N 显式关联）" })
  @ApiResult(PostVo, { description: "创建成功并返回文章详情" })
  create(@Body() dto: CreatePostDto) {
    return this.postService.create(dto);
  }

  @Patch(":id")
  @ApiOperation({ summary: "更新文章内容与分类" })
  @ApiParam({ name: "id", type: Number, example: 1, description: "文章 ID" })
  @ApiResult(PostVo, { description: "更新成功并返回文章详情" })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdatePostDto,
  ) {
    return this.postService.update(id, dto);
  }

  @Post(":id/views")
  @ApiOperation({ summary: "文章阅读量 +1 并同步增加作者主页访问量（$transaction）" })
  @ApiParam({ name: "id", type: Number, example: 1, description: "文章 ID" })
  @ApiResult(PostVo, { description: "返回更新后的文章信息" })
  incrementViews(@Param("id", ParseIntPipe) id: number) {
    return this.postService.incrementViews(id);
  }

  @Delete(":id")
  @ApiOperation({ summary: "删除文章" })
  @ApiParam({ name: "id", type: Number, example: 1, description: "文章 ID" })
  @ApiResult(PostVo, { description: "删除成功并返回被删除的文章" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.postService.remove(id);
  }
}
