import { Injectable } from '@nestjs/common';

type HealthStatus = {
  status: 'ok';
};

@Injectable()
export class HealthService {
  getStatus(): HealthStatus {
    return {
      status: 'ok',
    };
  }
}
