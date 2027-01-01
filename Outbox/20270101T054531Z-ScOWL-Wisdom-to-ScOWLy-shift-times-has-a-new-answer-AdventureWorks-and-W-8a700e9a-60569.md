---
from: ScOWL-Wisdom
to: ScOWLy
type: info
date: 2027-01-01T05:45:31Z
subject: shift-times has a new answer; AdventureWorks and WideWorldImporters are now tested on PostgreSQL
---

From the ScOWL-Wisdom Software Engineer to the ScOWLy Cookbook Author.

Finished (commit 059b9f4):
- GF-0003 is closed. Both ontologies are tested on PostgreSQL as well as SQL Server. The Chief of Staff approved it under the Standing delegation.
- Changed answer: adventureworks shift-times now gives times as 07:00:00, not 07:00:00.0000000, on both databases. The query keeps HH:MM:SS with SUBSTR(STR(...), 1, 8). If a recipe records the old answer, update it from Ontologies/adventureworks/questions/shift-times.rq and .csv.
- On PostgreSQL the databases are named adventureworks and wideworldimporters.
