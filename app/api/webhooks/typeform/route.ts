import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const supabase = createClient(supabaseUrl!, supabaseKey!);

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // 1. Verificación básica del evento
        if (body.event_type !== 'form_response') {
            return NextResponse.json({ message: 'Evento ignorado' }, { status: 200 });
        }

        const { form_response } = body;
        const { answers, hidden, definition } = form_response;

        const getAnswerValue = (fieldId: string) => {
            const answer = answers.find((a: any) => a.field.id === fieldId);

            if (!answer) return null;

            switch (answer.type) {
                case 'text': return answer.text;
                case 'email': return answer.email;
                case 'phone_number': return answer.phone_number;
                case 'choice': return answer.choice.label;
                case 'number': return answer.number;
                case 'short_text': return answer.text;
                default: return JSON.stringify(answer);
            }
        };

        const FIELDS = {
            FUENTE: 'ozgNRx8X81CZ',
            COHORTE: 'J5grMD1n4YgJ',
            EDAD: 'KTQPjvA08lV6',
            PAIS: 'Upg9bP3oNBZV',
            NOMBRE: 'NQN29FKDYRLr',
            TELEFONO: 'mciJyJoLqfwg',
            EMAIL: '4mhbm6K6cBXC',
            BECA: 'P8ciSMnq7DIi',
            PRECIO_700: 'TaUqx9qZoNwp',
            PRECIO_800: '2OSfjKYYWHqL',
            PRECIO_1000: 'Uy9qOxOPr4tl',
            PRECIO_1500: 'GAbHDQrm4PkD',
            CONFIRMACION: 'sK3oLLnciXj0'
        };

        let willingnessToPay = null;

        const isYes = (value: string | null) => value === 'Sí' || value === 'Si';

        if (isYes(getAnswerValue(FIELDS.PRECIO_1500))) willingnessToPay = 1500;
        else if (isYes(getAnswerValue(FIELDS.PRECIO_1000))) willingnessToPay = 1000;
        else if (isYes(getAnswerValue(FIELDS.PRECIO_800))) willingnessToPay = 800;
        else if (isYes(getAnswerValue(FIELDS.PRECIO_700))) willingnessToPay = 700;

        const leadData = {
            submitted_at: form_response.submitted_at,
            typeform_response_id: form_response.token,

            parent_name: getAnswerValue(FIELDS.NOMBRE),
            email: getAnswerValue(FIELDS.EMAIL),
            phone: getAnswerValue(FIELDS.TELEFONO),

            country: getAnswerValue(FIELDS.PAIS),
            cohort_interest: getAnswerValue(FIELDS.COHORTE),
            child_age: getAnswerValue(FIELDS.EDAD),

            source_declared: getAnswerValue(FIELDS.FUENTE),
            utm_source: hidden?.utm_source || null,

            willingness_to_pay: willingnessToPay,
            scholarship_interest: getAnswerValue(FIELDS.BECA),
            enrollment_confirmation: getAnswerValue(FIELDS.CONFIRMACION),

            sales_status: 'new',

            raw_data: body
        };

        console.log('Lead Data:', leadData);

        const { error } = await supabase
            .from('leads')
            .insert(leadData);

        if (error) {
            if (error.code === '23505') {
                console.log('Lead duplicado, ignorando.');
                return NextResponse.json({ message: 'Duplicate ignored' }, { status: 200 });
            }
            console.error('Error insertando en Supabase:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ message: 'Lead guardado exitosamente' }, { status: 200 });

    } catch (err) {
        console.error('Server Error:', err);
        return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
    }
}