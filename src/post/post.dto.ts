import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform, Type } from "class-transformer";
import {
  IsArray,
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from "class-validator";

export class QueryPostDto {
  @ApiPropertyOptional({ default: 1, minimum: 1, description: "页码" })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 10, minimum: 1, maximum: 50, description: "每页条数" })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  pageSize?: number = 10;

  @ApiPropertyOptional({ description: "是否已发布（true/false）" })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
  })
  @IsBoolean()
  published?: boolean;
}

export class CreatePostDto {
  @ApiProperty({ example: "NestJS + Prisma 实战", description: "文章标题" })
  @IsString()
  @MaxLength(200)
  title: string;

  @ApiProperty({ example: 1, description: "作者 ID" })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  authorId: number;

  @ApiPropertyOptional({ default: true, description: "是否发布" })
  @IsOptional()
  @IsBoolean()
  published?: boolean;

  @ApiPropertyOptional({
    type: [String],
    example: ["Prisma", "NestJS"],
    description: "分类名称列表（不存在会自动创建）",
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @MaxLength(100, { each: true })
  categories?: string[];

  @ApiPropertyOptional({ description: "评论 JSON 数据" })
  @IsOptional()
  comments?: unknown;
}

export class UpdatePostDto {
  @ApiPropertyOptional({ example: "更新后的文章标题", description: "文章标题" })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ description: "是否发布" })
  @IsOptional()
  @IsBoolean()
  published?: boolean;

  @ApiPropertyOptional({
    type: [String],
    example: ["Prisma", "Backend"],
    description: "覆盖更新分类名称列表",
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @MaxLength(100, { each: true })
  categories?: string[];
}

export class PostAuthorSummaryVo {
  @ApiProperty({ example: 1, description: "作者 ID" })
  id: number;

  @ApiPropertyOptional({ example: "Alice", description: "作者昵称", nullable: true })
  name: string | null;

  @ApiProperty({ example: "alice@prisma.io", description: "作者邮箱" })
  email: string;
}

export class PostCategoryDetailVo {
  @ApiProperty({ example: 1, description: "分类 ID" })
  id: number;

  @ApiProperty({ example: "Prisma", description: "分类名称" })
  name: string;
}

export class PostCategoryRelationVo {
  @ApiProperty({ example: 1, description: "文章 ID" })
  postId: number;

  @ApiProperty({ example: 1, description: "分类 ID" })
  categoryId: number;

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "关联时间" })
  assignedAt: Date;

  @ApiProperty({ type: PostCategoryDetailVo, description: "分类详情" })
  category: PostCategoryDetailVo;
}

export class PostVo {
  @ApiProperty({ example: 1, description: "文章 ID" })
  id: number;

  @ApiProperty({ example: "Prisma 入门与数据库建模实战", description: "文章标题" })
  title: string;

  @ApiProperty({ example: true, description: "是否已发布" })
  published: boolean;

  @ApiProperty({ example: 1, description: "作者 ID" })
  authorId: number;

  @ApiProperty({ example: 120, description: "阅读量" })
  views: number;

  @ApiProperty({ example: 15, description: "点赞数" })
  likes: number;

  @ApiPropertyOptional({
    example: [{ author: "Bob", content: "Very helpful!" }],
    description: "评论 JSON 数据",
    nullable: true,
  })
  comments?: unknown;

  @ApiPropertyOptional({ type: PostAuthorSummaryVo, description: "作者信息" })
  author?: PostAuthorSummaryVo;

  @ApiPropertyOptional({ type: [PostCategoryRelationVo], description: "关联分类列表" })
  categories?: PostCategoryRelationVo[];

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "创建时间" })
  createdAt: Date;

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "更新时间" })
  updatedAt: Date;
}
