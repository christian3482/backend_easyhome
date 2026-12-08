import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

import { UsersService } from './users.service';
import { User } from './user.entity';
import { Perfil } from '../perfil/perfil.entity';
import { PerfilDetalle } from '../perfil_detalle/perfil_detalle.entity';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,

        {
          provide: getRepositoryToken(User),
          useValue: {
            findOne: jest.fn(),
            save: jest.fn(),
            delete: jest.fn(),
          },
        },

        {
          provide: getRepositoryToken(Perfil),
          useValue: {
            findOne: jest.fn(),
          },
        },

        {
          provide: getRepositoryToken(PerfilDetalle),
          useValue: {
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('Debe existir el servicio', () => {
    expect(service).toBeDefined();
  });
});