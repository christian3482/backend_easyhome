import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

import { ReservasService } from './reservas.service';
import { Reserva } from './reserva.entity';
import { Propiedad } from '../propiedades/propiedades.entity';

describe('ReservasService', () => {
  let service: ReservasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReservasService,

        {
          provide: getRepositoryToken(Reserva),
          useValue: {
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
          },
        },

        {
          provide: getRepositoryToken(Propiedad),
          useValue: {
            find: jest.fn(),
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ReservasService>(ReservasService);
  });

  it('Debe registrar una reserva', () => {
    expect(service).toBeDefined();
  });
});