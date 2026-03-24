import { Injectable } from '@nestjs/common';
import { supabase } from '../supabase/supabase.client';

@Injectable()
export class UbicacionesService {

  async crearUbicacion(data) {

    const { data: ubicacion, error } = await supabase
      .from('ubicaciones')
      .insert([data])
      .select()
      .single();

    if (error) throw error;

    return ubicacion;
  }

  async obtenerUbicacion(propiedad_id: string) {

    const { data, error } = await supabase
      .from('ubicaciones')
      .select('*')
      .eq('propiedad_id', propiedad_id)
      .single();

    if (error) throw error;

    return data;
  }

}