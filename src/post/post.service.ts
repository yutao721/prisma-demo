import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreatePostDto, QueryPostDto, UpdatePostDto } from "./post.dto";

@Injectable()
export class PostService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryPostDto) {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 10;
    const skip = (page - 1) * pageSize;

    const where =
      query.published === undefined ? {} : { published: query.published };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.post.findMany({
        where,
        skip,
        take: pageSize,
        include: {
          author: { select: { id: true, name: true, email: true } },
          categories: { include: { category: true } },
        },
        orderBy: { id: "desc" },
      }),
      this.prisma.post.count({ where }),
    ]);

    return {
      items,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  }

  async findOne(id: number) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: {
        author: { select: { id: true, name: true, email: true } },
        categories: { include: { category: true } },
      },
    });
    if (!post) {
      throw new NotFoundException(`Post ${id} not found`);
    }
    return post;
  }

  create(dto: CreatePostDto) {
    const categories = dto.categories ?? [];

    return this.prisma.post.create({
      data: {
        title: dto.title,
        published: dto.published ?? true,
        author: { connect: { id: dto.authorId } },
        ...(dto.comments !== undefined ? { comments: dto.comments as object } : {}),
        ...(categories.length > 0
          ? {
              categories: {
                create: categories.map((name) => ({
                  category: {
                    connectOrCreate: {
                      where: { name },
                      create: { name },
                    },
                  },
                })),
              },
            }
          : {}),
      },
      include: {
        author: { select: { id: true, name: true, email: true } },
        categories: { include: { category: true } },
      },
    });
  }

  update(id: number, dto: UpdatePostDto) {
    return this.prisma.post.update({
      where: { id },
      data: {
        ...(dto.title !== undefined ? { title: dto.title } : {}),
        ...(dto.published !== undefined ? { published: dto.published } : {}),
        ...(dto.categories !== undefined
          ? {
              categories: {
                deleteMany: {},
                create: dto.categories.map((name) => ({
                  category: {
                    connectOrCreate: {
                      where: { name },
                      create: { name },
                    },
                  },
                })),
              },
            }
          : {}),
      },
      include: {
        author: { select: { id: true, name: true, email: true } },
        categories: { include: { category: true } },
      },
    });
  }

  incrementViews(id: number) {
    return this.prisma.$transaction(async (tx) => {
      const post = await tx.post.update({
        where: { id },
        data: { views: { increment: 1 } },
      });

      await tx.user.update({
        where: { id: post.authorId },
        data: { profileViews: { increment: 1 } },
      });

      return tx.post.findUniqueOrThrow({
        where: { id: post.id },
        include: {
          author: { select: { id: true, name: true, email: true } },
          categories: { include: { category: true } },
        },
      });
    });
  }

  remove(id: number) {
    return this.prisma.post.delete({
      where: { id },
      include: {
        author: { select: { id: true, name: true, email: true } },
        categories: { include: { category: true } },
      },
    });
  }
}
