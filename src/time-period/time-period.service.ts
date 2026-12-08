import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { UpsertTimePeriodDto } from "./time-period.dto";

@Injectable()
export class TimePeriodService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.timePeriod.findMany({
      orderBy: [{ year: "desc" }, { quarter: "desc" }],
    });
  }

  async findOne(year: number, quarter: number) {
    const record = await this.prisma.timePeriod.findUnique({
      where: {
        year_quarter: { year, quarter },
      },
    });
    if (!record) {
      throw new NotFoundException(`TimePeriod ${year}-Q${quarter} not found`);
    }
    return record;
  }

  upsert(dto: UpsertTimePeriodDto) {
    return this.prisma.timePeriod.upsert({
      where: {
        year_quarter: { year: dto.year, quarter: dto.quarter },
      },
      update: { total: dto.total },
      create: { year: dto.year, quarter: dto.quarter, total: dto.total },
    });
  }
}
