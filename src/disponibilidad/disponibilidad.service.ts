import { Injectable } from '@nestjs/common';
import { supabase } from '../supabase/supabase.client';

@Injectable()
export class DisponibilidadService {

  async verificar(propiedad_id: string, inicio: string, fin: string) {

    const { data, error } = await supabase
      .from('reservas')
      .select('*')
      .eq('propiedad_id', propiedad_id)
      .neq('estado', 'cancelado'); 

    if (error) throw error;

    const nuevaInicio = new Date(inicio);
    const nuevaFin = new Date(fin);

    const conflicto = (data || []).some((reserva) => {

      const inicioExistente = new Date(reserva.fecha_inicio);
      const finExistente = new Date(reserva.fecha_fin);

      return nuevaInicio <= finExistente && nuevaFin >= inicioExistente;
    });

    if (conflicto) {
      return {
        disponible: false,
        message: 'La propiedad ya está reservada en esas fechas'
      };
    }

    return {
      disponible: true,
      message: 'Propiedad disponible'
    };
  }
}