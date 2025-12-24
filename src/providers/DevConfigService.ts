import { Injectable } from '@nestjs/common';

@Injectable()
export class DevConfigService {
  DBHost = 'Localhost';
  getDbHost() {
    return this.DBHost;
  }
}
