import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateCategoryDto {
  @ApiProperty({ example: "Docker", description: "分类名称（唯一）" })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;
}

export class CategoryPostCountVo {
  @ApiProperty({ example: 2, description: "该分类下的文章数量" })
  posts: number;
}

export class CategoryVo {
  @ApiProperty({ example: 1, description: "分类 ID" })
  id: number;

  @ApiProperty({ example: "Prisma", description: "分类名称" })
  name: string;

  @ApiPropertyOptional({ type: CategoryPostCountVo, description: "关联文章统计" })
  _count?: CategoryPostCountVo;

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "创建时间" })
  createdAt: Date;

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "更新时间" })
  updatedAt: Date;
}
