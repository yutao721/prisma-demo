import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { CategoryModule } from "./category/category.module";
import { PostModule } from "./post/post.module";
import { PrismaModule } from "./prisma/prisma.module";
import { TimePeriodModule } from "./time-period/time-period.module";
import { UserModule } from "./user/user.module";

@Module({
  imports: [
    PrismaModule,
    UserModule,
    PostModule,
    CategoryModule,
    TimePeriodModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
