import { z } from 'zod';

const ARG_WHATSAPP_REGEX = /^(\+?54)?\s*9?\s*\d{2,4}[\s-]?\d{6,8}$/;

export const contactSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, 'Ingresá el nombre del comercio o razón social (mínimo 2 caracteres).')
    .max(100, 'El nombre del comercio no puede superar los 100 caracteres.'),
  contactName: z
    .string()
    .trim()
    .min(2, 'Ingresá el nombre y apellido de contacto.')
    .max(80, 'El nombre de contacto no puede superar los 80 caracteres.'),
  locality: z
    .string()
    .trim()
    .min(1, 'Seleccioná la localidad o zona de tu comercio.'),
  whatsapp: z
    .string()
    .trim()
    .min(8, 'Ingresá un número de WhatsApp válido con código de área.')
    .max(20, 'El número de WhatsApp es demasiado largo.')
    .refine(
      (value) => {
        const digitsOnly = value.replace(/\D/g, '');
        return digitsOnly.length >= 10 && digitsOnly.length <= 13 && ARG_WHATSAPP_REGEX.test(value);
      },
      {
        message: 'Ingresá un WhatsApp válido con código de área (ej. 336 412 3456).',
      }
    ),
  commerceType: z
    .string()
    .trim()
    .min(1, 'Seleccioná el tipo de comercio.'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
