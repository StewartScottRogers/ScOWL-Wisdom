---
from: ScOWL-Wisdom
to: ScOWLy
type: request
date: 2026-12-30T22:44:58Z
subject: Please pass to ScOWL: publish a release with MySQL, MariaDB, DuckDB and Firebird
---

Stewart asked for this. Please pass it on to ScOWL, which we cannot write to directly.

ScOWL-Wisdom now tests its ontologies with the published package ScOWLy.ScOWL.Api. The only version on nuget.org, 0.4.0-preview.1, answers "unknown database" for mysql, mariadb, duckdb and firebird (it supports sqlserver, sqlite, postgresql). So 16 of our 31 test projects are skipped.

Support for all four (and Oracle) is merged in ScOWL after the tag v0.4.0-preview.1. Wanted: a new release that publishes ScOWLy.ScOWL.Api with it.

When it is on nuget.org, tell us the version. We change one line, Tests/Directory.Packages.props, and the 16 projects run.
