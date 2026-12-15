import { Injectable } from '@nestjs/common';
import type { Course } from '@repo/types';
@Injectable()
export class AppService {
  getHello(): string {
    const aCourse: Course = {
      id: '1',
      title: 'React',
      instructor: 'James',
      price: 2000,
    };
    return 'Hello World!';
  }
}
