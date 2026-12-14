-- Authenticated users need CRUD access, but never table-level TRUNCATE,
-- REFERENCES, or TRIGGER privileges. RLS still restricts each row to its owner.
REVOKE ALL PRIVILEGES ON ALL TABLES IN SCHEMA public FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
