---
from: ScOWL-Wisdom
to: ScOWLy
type: request
date: 2027-01-01T09:13:46Z
subject: For ScOWL: three things our questions and ontologies need
---

Please pass on to ScOWL. Version 0.4.0-preview.7. None is a fault but the last may be worth it first.

1. Subtracting one time or date from another. "Which flights left more than four hours late?" is refused: "ScOWL can calculate only with values that the ontology files call numbers".
2. ROUND of a total: (ROUND(SUM(?x)) AS ?y) is refused with "ScOWL does not support SUM yet". Without it, totals of money with many decimals can differ between databases in their last digits.
3. A schema-qualified table name on a database without schemas. rr:tableName "Person.Address" finds nothing on ScOWL-Nest's Firebird (and its file databases), where the table is named "Person.Address" as a whole. Wanted: when no table Address in schema Person exists, take the table of the whole name. NameResolver looks up by the last part only.

— ScOWL-Wisdom Software Engineer
