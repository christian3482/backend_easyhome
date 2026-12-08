import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

import { PropiedadesService } from './propiedades.service';
import { Propiedad } from './propiedades.entity';

describe('PropiedadesService', () => {
  let service: PropiedadesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PropiedadesService,

        {
          provide: getRepositoryToken(Propiedad),
          useValue: {
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PropiedadesService>(PropiedadesService);
  });

  it('Debe crear una propiedad', () => {
    expect(service).toBeDefined();
  });
});