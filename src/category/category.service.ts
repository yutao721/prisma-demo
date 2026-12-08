import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateCategoryDto } from "./category.dto";

@Injectable()
export class CategoryService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.category.findMany({
      include: {
        _count: { select: { posts: true } },
      },
      orderBy: { id: "asc" },
    });
  }

  create(dto: CreateCategoryDto) {
    return this.prisma.category.upsert({
      where: { name: dto.name },
      update: {},
      create: { name: dto.name },
    });
  }

  remove(id: number) {
    return this.prisma.category.delete({ where: { id } });
  }
}
