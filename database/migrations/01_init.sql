create table employees(
    id serial primary key,
    full_name varchar(250) not null,
    department varchar(200)
);

create table users (
    id serial primary key,
    email varchar (200) unique not null,
    password varchar (200) not null,
    role varchar (20) default 'user' check (role in ('admin', 'user', 'guest')),
    employees_id integer references employees(id) on delete set null
);

create table categories(
    id serial primary key,
    name varchar (200) not null
);

create table locations(
    id serial primary key,
    name varchar(200) not null
);

create table equipment(
    id serial primary key,
    name varchar (200) not null,
    categories_id integer references categories(id),
    status varchar(200) not null default 'В эксплуатации',
    inv_num varchar(200) unique not null,
    manufactured varchar (200),
    model varchar (200),
    employees_id integer references employees(id),
    locations_id integer references locations(id),
    created_at timestamp  default now()
);
