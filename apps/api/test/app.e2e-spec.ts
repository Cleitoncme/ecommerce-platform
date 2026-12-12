import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';

describe('Application foundation', () => {
  it('creates the application module', async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    expect(moduleRef).toBeDefined();
    await moduleRef.close();
  });
});
