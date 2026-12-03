-- Run ONCE as the postgres superuser:
--   psql -U postgres -f db/setup.sql          (Windows / macOS)
--   sudo -u postgres psql -f db/setup.sql     (Linux)
-- Change the password, and put the same one in backend/.env
CREATE USER crud_user WITH PASSWORD 'StrongPass123';
CREATE DATABASE crud_db OWNER crud_user;
