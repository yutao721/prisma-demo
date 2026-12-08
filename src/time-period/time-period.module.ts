import { Module } from "@nestjs/common";
import { TimePeriodController } from "./time-period.controller";
import { TimePeriodService } from "./time-period.service";

@Module({
  controllers: [TimePeriodController],
  providers: [TimePeriodService],
})
export class TimePeriodModule {}
