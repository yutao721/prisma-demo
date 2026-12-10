import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Role } from "@prisma/client";
import {
  IsArray,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";

export class CreateUserDto {
  @ApiProperty({ example: "elsa@prisma.io", description: "用户邮箱（唯一）" })
  @IsEmail()
  @MaxLength(191)
  email: string;

  @ApiPropertyOptional({ example: "Elsa", description: "用户昵称" })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({ enum: Role, default: Role.USER, description: "用户角色" })
  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @ApiPropertyOptional({
    example: "Full-stack learner",
    description: "个人简介（可选，同时创建 1:1 扩展资料）",
  })
  @IsOptional()
  @IsString()
  biography?: string;
}

export class BatchCreateUsersDto {
  @ApiProperty({ type: [CreateUserDto], description: "批量创建的用户列表" })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateUserDto)
  users: CreateUserDto[];
}

export class UpdateUserDto {
  @ApiPropertyOptional({ example: "Alice Updated", description: "用户昵称" })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({ enum: Role, description: "用户角色" })
  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @ApiPropertyOptional({
    example: "Updated bio via upsert",
    description: "个人简介（不存在则创建，存在则更新）",
  })
  @IsOptional()
  @IsString()
  biography?: string;
}

export class ExtendedProfileVo {
  @ApiProperty({ example: 1, description: "扩展资料 ID" })
  id: number;

  @ApiProperty({ example: "Full-stack developer learning Prisma", description: "个人简介" })
  biography: string;

  @ApiProperty({ example: 1, description: "关联用户 ID" })
  userId: number;

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "创建时间" })
  createdAt: Date;

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "更新时间" })
  updatedAt: Date;
}

export class UserVo {
  @ApiProperty({ example: 1, description: "用户 ID" })
  id: number;

  @ApiPropertyOptional({ example: "Alice", description: "用户昵称", nullable: true })
  name: string | null;

  @ApiProperty({ example: "alice@prisma.io", description: "用户邮箱" })
  email: string;

  @ApiProperty({ example: 0, description: "主页访问量" })
  profileViews: number;

  @ApiProperty({ enum: Role, example: Role.ADMIN, description: "用户角色" })
  role: Role;

  @ApiPropertyOptional({ type: ExtendedProfileVo, nullable: true, description: "1:1 扩展资料" })
  profile?: ExtendedProfileVo | null;

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "创建时间" })
  createdAt: Date;

  @ApiProperty({ example: "2026-12-08T07:43:13.000Z", description: "更新时间" })
  updatedAt: Date;
}

export class BatchCreateResultVo {
  @ApiProperty({ example: 3, description: "实际成功写入的记录数" })
  count: number;
}

export class UserStatsVo {
  @ApiProperty({ example: 1, description: "用户 ID" })
  id: number;

  @ApiPropertyOptional({ example: "Alice", description: "用户昵称", nullable: true })
  name: string | null;

  @ApiProperty({ example: "alice@prisma.io", description: "用户邮箱" })
  email: string;

  @ApiProperty({ example: 2, description: "发布文章数量" })
  postCount: number;

  @ApiProperty({ example: 205, description: "文章总阅读量" })
  totalViews: number;
}
