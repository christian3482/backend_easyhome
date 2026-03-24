import { Injectable } from '@nestjs/common';
import { supabase } from '../supabase/supabase.client';
import { CreatePagoDto } from './dto/create-pago.dto';

@Injectable()
export class PagosService {

  async crearPago(data: CreatePagoDto) {

    const { data: pago, error } = await supabase
      .from('pagos')
      .insert([{
        reserva_id: data.reserva_id,
        monto: data.monto,
        metodo: data.metodo,
        estado: 'pagado'
      }])
      .select()
      .single();

    if (error) throw error;

    /// 🔥 ACTUALIZAR RESERVA
    const { error: errorReserva } = await supabase
      .from('reservas')
      .update({ estado: 'confirmado' })
      .eq('id', data.reserva_id);

    if (errorReserva) throw errorReserva;

    return pago;
  }
}