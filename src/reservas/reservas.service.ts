import { Injectable } from '@nestjs/common';
import { supabase } from '../supabase/supabase.client';

@Injectable()
export class ReservasService {

  async create(reserva: any) {

    const { propiedad_id, fecha_inicio, fecha_fin, usuario_id } = reserva;

    /// 🔥 1. VALIDAR DISPONIBILIDAD
    const { data: ocupadas } = await supabase
      .from('reservas')
      .select('*')
      .eq('propiedad_id', propiedad_id)
      .neq('estado', 'cancelado');

    const inicio = new Date(fecha_inicio);
    const fin = new Date(fecha_fin);

    for (let r of ocupadas || []) {
      const rInicio = new Date(r.fecha_inicio);
      const rFin = new Date(r.fecha_fin);

      /// 🔥 VALIDACIÓN DE CRUCE
      if (inicio <= rFin && fin >= rInicio) {
        throw new Error("Fechas no disponibles");
      }
    }

    /// 🔥 2. OBTENER PRECIO
    const { data: propiedad, error: errorPropiedad } = await supabase
      .from('propiedades')
      .select('precio')
      .eq('id', propiedad_id)
      .single();

    if (errorPropiedad || !propiedad) {
      throw new Error("Propiedad no encontrada");
    }

    const noches = Math.max(
      1,
      (new Date(fecha_fin).getTime() - new Date(fecha_inicio).getTime()) /
      (1000 * 60 * 60 * 24)
    );

    const total = noches * (propiedad.precio ?? 0);

    /// 🔥 3. CREAR RESERVA
    const { data, error } = await supabase
      .from('reservas')
      .insert([{
        propiedad_id,
        usuario_id,
        fecha_inicio,
        fecha_fin,
        total,
        estado: 'pendiente'
      }])
      .select()
      .single();

    if (error) throw error;

    return data;
  }

  async getReservasUsuario(usuario_id: string) {
    const { data, error } = await supabase
      .from('reservas')
      .select(`
        *,
        propiedades (
          titulo,
          direccion,
          precio,
          imagen
        )
      `)
      .eq('usuario_id', usuario_id);

    if (error) throw error;

    return data;
  }

  async getReservasPropiedades(usuario_id: string) {
    const { data, error } = await supabase
      .from('reservas')
      .select(`
        *,
        propiedades!inner (
          id,
          titulo,
          usuario_id
        )
      `)
      .eq('propiedades.usuario_id', usuario_id);

    if (error) throw error;

    return data;
  }

  async updateEstado(id: string, dto: any) {
    const { data, error } = await supabase
      .from('reservas')
      .update({ estado: dto.estado })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return data;
  }

  async cancelarReserva(id: string) {
    const { data, error } = await supabase
      .from('reservas')
      .update({ estado: 'cancelado' }) // 🔥 NO BORRES
      .eq('id', id)
      .select();

    if (error) throw error;

    return data;
  }
}