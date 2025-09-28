CREATE TABLE users(id serial PRIMARY KEY, name text);
CREATE TABLE messages(id serial PRIMARY KEY, user_id int, persona text, content text, created_at timestamptz default now());