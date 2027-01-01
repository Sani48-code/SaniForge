-- Phone / WhatsApp number from the book-a-call form. Nullable so older rows stay valid.
alter table public.leads
  add column if not exists phone text
  check (phone is null or char_length(phone) between 7 and 30);
