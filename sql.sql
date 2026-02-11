CREATE TABLE notes (
	id serial not null primary key,
	note text not null,
	date timestamp default current_timestamp
);

INSERT INTO notes
	(note) VALUES
	('My Note #1'),
	('My Note #2')
;

delete from notes;
delete from notes where id = 3;

update notes set note = 'My Note' where id = 8;

alter table notes add column created_at timestamp default current_timestamp;
alter table notes drop column created_at;
