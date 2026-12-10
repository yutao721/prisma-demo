import { Injectable, NotFoundException } from "@nestjs/common";
import { Prisma, Role } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateUserDto, UpdateUserDto } from "./user.dto";

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany({
      include: {
        profile: true,
        _count: { select: { posts: true } },
      },
      orderBy: { id: "asc" },
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        posts: {
          include: {
            categories: { include: { category: true } },
          },
        },
      },
    });
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return user;
  }

  create(dto: CreateUserDto) {
    return this.prisma.user.create({
      data: {
        email: dto.email,
        name: dto.name,
        role: dto.role ?? Role.USER,
        ...(dto.biography
          ? {
              profile: {
                create: { biography: dto.biography },
              },
            }
          : {}),
      },
      include: { profile: true },
    });
  }

  createMany(users: CreateUserDto[]) {
    return this.prisma.$transaction(async (tx) => {
      let count = 0;

      for (const user of users) {
        try {
          await tx.user.create({
            data: {
              email: user.email,
              name: user.name,
              role: user.role ?? Role.USER,
              ...(user.biography !== undefined
                ? { profile: { create: { biography: user.biography } } }
                : {}),
            },
          });
          count += 1;
        } catch (error) {
          if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
          ) {
            continue;
          }
          throw error;
        }
      }

      return { count };
    });
  }

  update(id: number, dto: UpdateUserDto) {
    return this.prisma.user.update({
      where: { id },
      data: {
        ...(dto.name !== undefined ? { name: dto.name } : {}),
        ...(dto.role !== undefined ? { role: dto.role } : {}),
        ...(dto.biography !== undefined
          ? {
              profile: {
                upsert: {
                  create: { biography: dto.biography },
                  update: { biography: dto.biography },
                },
              },
            }
          : {}),
      },
      include: { profile: true },
    });
  }

  remove(id: number) {
    return this.prisma.$transaction(async (tx) => {
      await tx.extendedProfile.deleteMany({ where: { userId: id } });
      await tx.post.deleteMany({ where: { authorId: id } });
      return tx.user.delete({ where: { id } });
    });
  }

  async getStatsRaw() {
    const rows = await this.prisma.$queryRaw<
      Array<{
        id: number;
        name: string | null;
        email: string;
        postCount: bigint;
        totalViews: bigint | null;
      }>
    >`
      SELECT
        u.id,
        u.name,
        u.email,
        COUNT(p.id) AS postCount,
        COALESCE(SUM(p.views), 0) AS totalViews
      FROM \`user\` u
      LEFT JOIN \`post\` p ON p.author_id = u.id
      GROUP BY u.id, u.name, u.email
      ORDER BY postCount DESC, u.id ASC
    `;

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      postCount: Number(row.postCount),
      totalViews: Number(row.totalViews ?? 0),
    }));
  }
}
