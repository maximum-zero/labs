import { BadRequestException, type PipeTransform } from '@nestjs/common';
import type { z } from 'zod';
import { ZodError } from 'zod';
import { ERROR_CODE } from '../errors/error-code';

export class ZodValidationPipe<TSchema extends z.ZodType> implements PipeTransform {
  constructor(private readonly schema: TSchema) {}

  transform(value: unknown): z.infer<TSchema> {
    try {
      return this.schema.parse(value);
    } catch (error) {
      if (error instanceof ZodError) {
        throw new BadRequestException({
          code: ERROR_CODE.VALIDATION_ERROR,
          message: '요청 값이 올바르지 않습니다.',
          errors: error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message,
          })),
        });
      }

      throw error;
    }
  }
}
