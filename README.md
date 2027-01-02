# ScOWL-Wisdom

What well-known databases mean, written down as ontologies (OWL, R2RML) that [ScOWL](https://github.com/StewartScottRogers/ScOWL) reads. Each one comes with questions whose answers are checked against the real database.

| Ontology | Database |
|---|---|
| [adventureworks](Ontologies/adventureworks) | Microsoft's sample bicycle maker |
| [chinook](Ontologies/chinook) | A music store |
| [northwind](Ontologies/northwind) | Microsoft's small trading company |
| [sakila](Ontologies/sakila) | A DVD rental shop |
| [airline](Ontologies/airline) | Flights and bookings of an airline |
| [contoso](Ontologies/contoso) | An electronics retailer |
| [wideworldimporters](Ontologies/wideworldimporters) | Microsoft's sample wholesaler |

The databases themselves are in [ScOWL-Nest](https://github.com/StewartScottRogers/ScOWL-Nest).

**[AGENTS.md](AGENTS.md) has the commands and rules**, for people as well as agents. To check everything, with the .NET 10 SDK: `dotnet run check.cs`, then `dotnet test --solution Tests/Contracts.slnx`.

## What works

| Part | Works | Not yet |
|---|---|---|
| Ontologies | Seven databases | |
| Tests on this computer | SQLite, DuckDB, PostgreSQL, MariaDB, MySQL, Firebird, SQL Server | Oracle, which is tested on GitHub only |
| Tests on GitHub | SQLite, DuckDB, PostgreSQL, MariaDB, MySQL, Firebird, SQL Server, Oracle | |

The [live task board](https://stewartscottrogers.github.io/ScOWL-Wisdom/) shows the work, the audit findings and the gaps.

[MIT licence](LICENSE.txt). The hook files copied into `compat/` and `hooks/` are Apache 2.0, as their `NOTICE.md` says.
