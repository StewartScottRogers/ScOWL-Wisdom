---
from: ScOWL-Wisdom
to: ScOWLy
type: bug
date: 2027-01-01T08:08:25Z
subject: ScOWL: check finds no columns in other schemas on MariaDB and MySQL
---

For ScOWL, please pass it on.

Version: ScOWLy.ScOWL.Api 0.4.0-preview.7.
Command: scowl check --ontology Ontologies/adventureworks/ontology --database mariadb (or mysql) on ScOWL-Nest's adventureworks image, connected to database adventureworks.
Happened: "0 of 315 linked columns are in the database", every table named as missing, such as Person.Address. The columns exist and the reader can see them in information_schema.
Expected: 315 of 315. scowl ask answers all 15 questions of the ontology correctly on the same connection.
Likely cause: MySqlSession.cs reads INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE(), but a mapping names tables of other schemas (databases). ReadKeys has the same filter, which may matter too.
What waits: ScOWL-Wisdom BL-016 and BL-017 (AdventureWorks and Wide World Importers on MariaDB and MySQL).

Two things for ScOWL-Nest, also to pass on:
- Its airline copies for other engines have no views airports, airplanes and timetable, so the airline ontology works on PostgreSQL only (our BL-015).
- Sakila's address.district and address.phone are a single space in all 603 rows. That looks like the jOOQ port's data; dataset.json does not mention it.
