import { applyDecorators, Type } from "@nestjs/common";
import { ApiExtraModels, ApiOkResponse, getSchemaPath } from "@nestjs/swagger";

export interface ApiResultOptions {
  isArray?: boolean;
  description?: string;
}

/**
 * 统一包装响应体 `{ code: 0, message: "OK", data: T }` 的 Swagger 装饰器
 */
export function ApiResult<TModel extends Type<unknown>>(
  model?: TModel,
  options: ApiResultOptions = {},
) {
  const { isArray = false, description = "操作成功" } = options;

  const dataSchema = model
    ? isArray
      ? { type: "array", items: { $ref: getSchemaPath(model) } }
      : { $ref: getSchemaPath(model) }
    : { type: "object", nullable: true };

  const decorators = [
    ApiOkResponse({
      description,
      schema: {
        type: "object",
        properties: {
          code: { type: "number", example: 0, description: "业务状态码（0 表示成功）" },
          message: { type: "string", example: "OK", description: "提示信息" },
          data: dataSchema,
        },
        required: ["code", "message", "data"],
      },
    }),
  ];

  if (model) {
    decorators.unshift(ApiExtraModels(model));
  }

  return applyDecorators(...decorators);
}

/**
 * 分页列表响应包装 `{ code: 0, message: "OK", data: { items: T[], pagination: {...} } }`
 */
export function ApiPaginatedResult<TModel extends Type<unknown>>(
  model: TModel,
  description = "分页查询成功",
) {
  return applyDecorators(
    ApiExtraModels(model),
    ApiOkResponse({
      description,
      schema: {
        type: "object",
        properties: {
          code: { type: "number", example: 0, description: "业务状态码（0 表示成功）" },
          message: { type: "string", example: "OK", description: "提示信息" },
          data: {
            type: "object",
            properties: {
              items: {
                type: "array",
                items: { $ref: getSchemaPath(model) },
              },
              pagination: {
                type: "object",
                properties: {
                  page: { type: "number", example: 1, description: "当前页码" },
                  pageSize: { type: "number", example: 10, description: "每页条数" },
                  total: { type: "number", example: 2, description: "总记录数" },
                  totalPages: { type: "number", example: 1, description: "总页数" },
                },
              },
            },
          },
        },
        required: ["code", "message", "data"],
      },
    }),
  );
}
