import { Injectable } from '@nestjs/common';
import { supabase } from '../supabase/supabase.client';

@Injectable()
export class FavoritosService {

  async toggle(usuario_id: string, propiedad_id: string) {

    /// 🔍 VER SI YA EXISTE
    const { data: existe } = await supabase
      .from('favoritos')
      .select('*')
      .eq('usuario_id', usuario_id)
      .eq('propiedad_id', propiedad_id)
      .maybeSingle();

    /// ❌ SI EXISTE → ELIMINAR
    if (existe) {
      await supabase
        .from('favoritos')
        .delete()
        .eq('id', existe.id);

      return { eliminado: true };
    }

    /// ✅ SI NO → INSERTAR
    const { data, error } = await supabase
      .from('favoritos')
      .insert([{ usuario_id, propiedad_id }]);

    if (error) throw error;

    return data;
  }

  /// 🔥 OBTENER FAVORITOS
  async getByUser(usuario_id: string) {
    const { data, error } = await supabase
      .from('favoritos')
      .select(`
        propiedades (
          id,
          titulo,
          direccion,
          precio,
          imagen
        )
      `)
      .eq('usuario_id', usuario_id);

    if (error) throw error;

    /// 🔥 APLANA RESPUESTA
    return data.map(f => f.propiedades);
  }
}