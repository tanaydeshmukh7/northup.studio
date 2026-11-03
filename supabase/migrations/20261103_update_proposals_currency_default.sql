-- ==============================================================================
-- NORTHUP STUDIO — Global Currency Localization (USD to INR)
-- Description: Updates proposals currency default to INR while preserving historical USD data
-- ==============================================================================

alter table if exists public.proposals 
    alter column currency set default 'INR';

comment on column public.proposals.currency is 'Currency code: INR (Indian Rupee - default) or USD (International client flexibility)';
