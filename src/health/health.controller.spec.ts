import { HealthController } from './health.controller';

describe('HealthController', () => {
  let controller: HealthController;

  beforeEach(() => {
    controller = new HealthController();
  });

  it('should return app health', () => {
    expect(controller.getHealth()).toEqual({ status: 'ok' });
  });
});
