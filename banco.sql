create table presencas (
  id bigint generated always as identity primary key,
  nome text not null,
  assinatura text not null,
  created_at timestamp with time zone default now()
);