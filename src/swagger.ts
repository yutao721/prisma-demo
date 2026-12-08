import { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function createSwaggerDocument(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle("Prisma Demo API")
    .setDescription(
      "NestJS + Prisma + MySQL 全栈学习示例接口文档（支持直接导入 Apifox）",
    )
    .setVersion("1.0.0")
    .build();

  return SwaggerModule.createDocument(app, config);
}
