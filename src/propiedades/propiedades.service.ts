import { Injectable } from '@nestjs/common';
import { supabase } from '../supabase/supabase.client';
import { CreatePropiedadDto } from './dto/create-propiedad.dto';
import { UpdatePropiedadDto } from './dto/update-propiedad.dto';

@Injectable()
export class PropiedadesService {

  async findAll() {

    const { data, error } = await supabase
      .from('propiedades')
      .select('*');

    if (error) throw error;

    return data;
  }

  async findOne(id: string) {

    const { data, error } = await supabase
      .from('propiedades')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;

    return data;
  }

  async create(dto: CreatePropiedadDto) {

    const { data, error } = await supabase
      .from('propiedades')
      .insert([dto])
      .select()
      .single();;

    if (error) throw error;

    return data;
  }

  async update(id: string, dto: UpdatePropiedadDto) {

    const { data, error } = await supabase
      .from('propiedades')
      .update(dto)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return data;
  }

  async remove(id: string) {

    const { data, error } = await supabase
      .from('propiedades')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return data;
  }

  async findAllPublicadas() {
    const { data, error } = await supabase
      .from('propiedades')
      .select('*')
      .eq('publicado', true); // 🔥 SOLO PUBLICADAS

    if (error) throw error;

    return data;
  }

  async findByUsuario(usuarioId: string) {
  const { data, error } = await supabase
    .from('propiedades')
    .select('*')
    .eq('usuario_id', usuarioId);

  if (error) throw error;

  return data;
}
}