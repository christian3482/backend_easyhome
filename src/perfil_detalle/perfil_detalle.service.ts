import { Injectable } from '@nestjs/common';
import { supabase } from '../supabase/supabase.client';
import { CreatePerfilDetalleDto } from './dto/create-perfil-detalle.dto';
import { UpdatePerfilDetalleDto } from './dto/update-perfil-detalle.dto';

@Injectable()
export class PerfilDetalleService {

    async create(createDto: CreatePerfilDetalleDto) {

        const { data: existing } = await supabase
            .from('perfil_detalle')
            .select('*')
            .eq('usuario_id', createDto.usuario_id)
            .maybeSingle();

        if (existing) return existing;

        const { data, error } = await supabase
            .from('perfil_detalle')
            .insert([
                {
                    usuario_id: createDto.usuario_id
                }
            ])
            .select()
            .single();

        if (error) throw error;

        return data;
    }

    async findOne(usuario_id: string) {

        const { data, error } = await supabase
            .from('perfil_detalle')
            .select('*')
            .eq('usuario_id', usuario_id)
            .maybeSingle();

        if (error) throw error;

        return data;
    }

    async update(usuario_id: string, updateDto: UpdatePerfilDetalleDto) {

        /// 1️⃣ VERIFICAR SI EXISTE
        const { data: existing, error: findError } = await supabase
            .from('perfil_detalle')
            .select('*')
            .eq('usuario_id', usuario_id)
            .maybeSingle();

        if (findError) throw findError;

        /// 2️⃣ SI NO EXISTE → CREAR
        if (!existing) {

            const { data, error } = await supabase
                .from('perfil_detalle')
                .insert([
                    {
                        usuario_id: usuario_id,
                        ...updateDto
                    }
                ])
                .select()
                .single();

            if (error) throw error;

            return data;
        }

        /// 3️⃣ SI EXISTE → ACTUALIZAR
        const { data, error } = await supabase
            .from('perfil_detalle')
            .update(updateDto)
            .eq('usuario_id', usuario_id)
            .select()
            .single();

        if (error) throw error;

        return data;
    }

    async remove(usuario_id: string) {

        const { data, error } = await supabase
            .from('perfil_detalle')
            .delete()
            .eq('usuario_id', usuario_id)
            .select();

        if (error) throw error;

        return data;
    }
}