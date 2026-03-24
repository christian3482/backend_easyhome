import { Injectable } from '@nestjs/common';
import { supabase } from '../supabase/supabase.client';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {

  async findAll() {

    const { data, error } = await supabase
      .from('perfiles')
      .select('*');

    if (error) throw error;

    return data;
  }

  async findOne(id: string) {

    const { data, error } = await supabase
      .from('perfiles')
      .select(`
      id,
      nombre,
      email,
      telefono,
      rol,
      perfil_detalle (
        foto,
        viaje_sueno,
        profesion,
        escuela,
        ubicacion,
        habilidad,
        idiomas
      )
    `)
      .eq('id', id)
      .single();

    if (error) throw error;

    return data;
  }

  async create(createUserDto: CreateUserDto) {


    const { data, error } = await supabase
      .from('perfiles')
      .insert([createUserDto])
      .select()
      .single();

    if (error) throw error;

    return data;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {

    const { data, error } = await supabase
      .from('perfiles')
      .update(updateUserDto)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return data;
  }

  async remove(id: string) {

    const { data, error } = await supabase
      .from('perfiles')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return data;
  }

}
