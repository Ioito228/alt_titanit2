-- Insert sample users
INSERT INTO users (email, password_hash, name, avatar_url) VALUES
('anna@example.com', '$2a$10$dummy', 'Анна Петрова', 'https://i.pravatar.cc/150?img=1'),
('dmitry@example.com', '$2a$10$dummy', 'Дмитрий Иванов', 'https://i.pravatar.cc/150?img=2'),
('elena@example.com', '$2a$10$dummy', 'Елена Смирнова', 'https://i.pravatar.cc/150?img=3'),
('mikhail@example.com', '$2a$10$dummy', 'Михаил Козлов', 'https://i.pravatar.cc/150?img=4'),
('olga@example.com', '$2a$10$dummy', 'Ольга Новикова', 'https://i.pravatar.cc/150?img=5')
ON CONFLICT (email) DO NOTHING;

-- Insert sample profiles
INSERT INTO profiles (user_id, bio, location, age, interests, skills, looking_for) VALUES
(1, 'Люблю путешествия и фотографию', 'Москва', 28, ARRAY['Путешествия', 'Фотография', 'Йога'], ARRAY['Дизайн', 'Фотошоп'], 'Друзей для путешествий'),
(2, 'Разработчик и любитель музыки', 'Санкт-Петербург', 32, ARRAY['Программирование', 'Музыка', 'Кино'], ARRAY['JavaScript', 'React', 'Node.js'], 'Коллег по профессии'),
(3, 'Преподаватель йоги и медитации', 'Москва', 26, ARRAY['Йога', 'Медитация', 'ЗОЖ'], ARRAY['Йога', 'Массаж'], 'Единомышленников'),
(4, 'Предприниматель в IT', 'Москва', 35, ARRAY['Бизнес', 'Стартапы', 'Инвестиции'], ARRAY['Менеджмент', 'Маркетинг'], 'Партнеров по бизнесу'),
(5, 'Художник и иллюстратор', 'Казань', 29, ARRAY['Искусство', 'Рисование', 'Выставки'], ARRAY['Иллюстрация', 'Акварель'], 'Творческих людей')
ON CONFLICT DO NOTHING;
