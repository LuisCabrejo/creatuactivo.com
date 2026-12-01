-- El socio que pide no recibir más mensajes (Director, 30 nov 2026).
--
-- La política de WhatsApp Business exige respetarlo. Dos niveles:
--   · 'recordatorios' — lo que le llega sin pedirlo: el mensaje de los lunes, el
--                       de los jueves, el pedido del cumpleaños y las
--                       convocatorias a las que no se inscribió.
--   · 'todos'         — además, los avisos de prospectos y lo que él acordó:
--                       Queswa le escribe solo cuando él escribe primero.
-- NULL = recibe todo. La vuelta («actívelos») pone las dos columnas en NULL.
-- Detector, textos y quién la lee → src/lib/wa-pausa-mensajes.ts.

alter table public.private_users
  add column if not exists mensajes_pausados text
    check (mensajes_pausados in ('recordatorios', 'todos')),
  add column if not exists mensajes_pausados_en timestamptz;

comment on column public.private_users.mensajes_pausados is
  'Pausa pedida por el socio: recordatorios | todos. NULL = recibe todo. Ver src/lib/wa-pausa-mensajes.ts (marketing).';
