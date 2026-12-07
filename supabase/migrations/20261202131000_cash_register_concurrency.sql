create unique index if not exists sms_one_open_cash_register_per_school on public.school_cash_registers(school_id) where status='open';
