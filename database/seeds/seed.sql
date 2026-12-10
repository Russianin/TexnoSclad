insert into users (email, password, role) values
('admin@mail.ru', '$2b$10$ouIHFysJ1DAKnhlsm5sRL.48aZEo8Uf/E/.Ev6iNeL7I9lCjxOdJ2', 'admin');

insert into categories (name) values
('Мониторы'),    -- 1
('Ноутбуки'),    -- 2
('Периферия'),   -- 3
('ПК');          -- 4

insert into employees (full_name, department) values
('Волкова Елена Викторовна', 'Склад'),               -- 1
('Иванов Иван Иванович', 'ИТ-отдел'),                -- 2
('Кузнецова Мария Дмитриевна', 'Отдел кадров'),      -- 3
('Морозов Дмитрий Олегович', 'Отдел маркетинга'),    -- 4
('Новикова Ольга Ивановна', 'Юридический отдел'),    -- 5
('Петрова Анна Сергеевна', 'Бухгалтерия'),           -- 6
('Сидоров Алексей Петрович', 'Отдел продаж'),        -- 7
('Смирнов Павел Андреевич', 'ИТ-отдел');             -- 8

insert into locations (name) values
('Каб. 108'),       -- 1
('Каб. 210'),       -- 2
('Склад'),          -- 3
('Каб. 102'),       -- 4
('Каб. 115'),       -- 5
('Каб. 310'),       -- 6
('Переговорная'),   -- 7
('Серверная'),      -- 8
('Каб. 305'),       -- 9
('Каб. 105'),       -- 10 
('Каб. 201');       -- 11 


insert into equipment (inv_num, name, categories_id, manufactured, model, status, employees_id, locations_id) values
('INV-2023-0302', 'Монитор LG 24MK600M', 1, 'LG', '24MK600M', 'В эксплуатации', 7, 10),
('INV-2022-0301', 'Монитор DELL P2419H', 1, 'Dell', 'P2419H', 'В эксплуатации', 2, 11),
('INV-2024-0305', 'Монитор Philips 241V8', 1, 'Philips', '241V8', 'В эксплуатации', 3, 1),
('INV-2021-0304', 'Монитор AOC 24B2XH', 1, 'AOC', '24B2XH', 'Списано', NULL, 3),
('INV-2024-0303', 'Монитор Samsung S24R350', 1, 'Samsung', 'S24R350', 'В эксплуатации', 6, 4),
('INV-2023-0204', 'ПК Lenovo ThinkCentre M70q', 4, 'Lenovo', 'ThinkCentre M70q', 'В эксплуатации', 5, 9),
('INV-2021-0203', 'ПК Acer Veriton X2690G', 4, 'Acer', 'Veriton X2690G', 'Списано', NULL, 3),
('INV-2022-0202', 'ПК HP EliteDesk 800 G6', 4, 'HP', 'EliteDesk 800 G6', 'В эксплуатации', 1, 5),
('INV-2022-0201', 'ПК Dell OptiPlex 7010', 4, 'Dell', 'OptiPlex 7010', 'В эксплуатации', 8, 8),
('INV-2024-0105', 'Ноутбук Dell Latitude 3540', 2, 'Dell', 'Latitude 3540', 'В эксплуатации', 6, 4),
('INV-2024-0104', 'Ноутбук Apple MacBook Air 13', 2, 'Apple', 'MacBook Air M2', 'В эксплуатации', 4, 6),
('INV-2024-0103', 'Ноутбук ASUS VivoBook 15', 2, 'ASUS', 'VivoBook 15 X1502', 'В эксплуатации', 3, 1),
('INV-2023-0102', 'Ноутбук HP ProBook 450 G9', 2, 'HP', 'ProBook 450 G9', 'На ремонте', 7, 10),
('INV-2023-0101', 'Ноутбук Lenovo ThinkPad E15', 2, 'Lenovo', 'ThinkPad E15', 'В эксплуатации', 2, 11),
('INV-2023-0406', 'Сканер Epson WorkForce DS-410', 3, 'Epson', 'WorkForce DS-410', 'В эксплуатации', 3, 1),
('INV-2022-0405', 'МФУ Canon i-SENSYS MF3010', 3, 'Canon', 'i-SENSYS MF3010', 'В эксплуатации', 6, 4),
('INV-2023-0404', 'Клавиатура Logitech K120', 3, 'Logitech', 'K120', 'В эксплуатации', 1, 5),
('INV-2024-0403', 'Веб-камера Logitech C920', 3, 'Logitech', 'C920 HD Pro', 'В эксплуатации', 5, 7),
('INV-2023-0402', 'Принтер HP LaserJet Pro M404dn', 3, 'HP', 'LaserJet Pro M404dn', 'На ремонте', 8, 2),
('INV-2024-0401', 'Мышь Logitech MX Master 3S', 3, 'Logitech', 'MX Master 3S', 'В эксплуатации', 4, 6);