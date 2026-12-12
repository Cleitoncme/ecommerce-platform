import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('returns a minimal healthy status', () => {
    const controller = new HealthController();
    expect(controller.check()).toEqual({ status: 'ok' });
  });
});
