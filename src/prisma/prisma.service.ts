import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super({
      log: [{ emit: "event", level: "query" }],
    });

    if (process.env.NODE_ENV !== "production") {
      // @ts-expect-error Prisma event typing on extended/subclassed client
      this.$on("query", (e: { query: string; params: string; duration: number }) => {
        console.log(`[SQL] ${e.query} | params=${e.params} | ${e.duration}ms`);
      });
    }
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
