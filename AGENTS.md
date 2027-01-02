# ScOWL-Wisdom

**Purpose: ScOWL-Wisdom says what the well-known databases in Nest mean, as ontology text files, and tests them on those databases. It holds no data.**

Its users are AI programming agents that ask questions with [ScOWL](https://github.com/StewartScottRogers/ScOWL), above all those writing recipes in [ScOWLy](https://github.com/StewartScottRogers/ScOWLy). When a choice helps an agent and costs a person a little, choose the agent.

## Use it

Each folder in `Ontologies/` is about one database and has the name of its dataset in [ScOWL-Nest](https://github.com/StewartScottRogers/ScOWL-Nest).

| In `Ontologies/<name>/` | What it is |
|---|---|
| `README.md` | Read this first: what the ontology covers, its words, and what surprises people |
| `words.md` | In the large ones: every class and property, on one page |
| `ontology/*.ttl` | The ontology. Give this folder to ScOWL as `--ontology` |
| `questions/*.rq` and `*.csv` | Questions in SPARQL, each with its checked answer. Copy one to start your own |
| `database.txt` | The databases in ScOWL-Nest that it is about, one on each line |

To ask a question:

1. In a ScOWL-Nest checkout, run `./scowl-nest prepare sqlite/chinook` once, then `./scowl-nest up sqlite/chinook`. It prints an ID and how to connect. SQLite needs no Docker.
2. In a ScOWL checkout, with this repository beside it. `<connection>` is `parts.file` for SQLite, and `connection` for the others. PostgreSQL is `postgres` in ScOWL-Nest but `--database postgresql` in ScOWL. SQL Server also needs Microsoft's ODBC Driver 17 or 18:

   ```sh
   dotnet run --project Hosts/ScOWL/ScOWL.Console -- ask --ontology ../ScOWL-Wisdom/Ontologies/chinook/ontology \
     --database sqlite --connection "<connection>" --query-file ../ScOWL-Wisdom/Ontologies/chinook/questions/artists-who-sold-most.rq
   ```

3. Run `./scowl-nest down <id>`.

Without a ScOWL checkout, install the published tool with `dotnet tool install --global ScOWLy.ScOWL --prerelease`, and write `scowl` in place of `dotnet run --project Hosts/ScOWL/ScOWL.Console --`, with the paths to this repository as they are from where you stand.

## What does not belong here

| Thing | Where it goes |
|---|---|
| Databases, data, SQL that makes them, Docker files, tests that they load | [ScOWL-Nest](https://github.com/StewartScottRogers/ScOWL-Nest), in the dataset with the same name |
| Ontology files for ScOWL's own tests | ScOWL, beside the test |
| An ontology that only one recipe uses, and recipes | ScOWLy |
| A new feature of ScOWL that a question needs | A request to ScOWL. Do not work around it here |

## Check it

| Command | What it does |
|---|---|
| `dotnet run check.cs` | The rules of this repository. Seconds, no Docker. Run it before every commit |
| `dotnet test --solution Tests/Contracts.slnx` | Checks every ontology on SQLite and asks every question. No Docker; other databases are reported skipped |
| The same, with `SCOWL_WISDOM_DOCKER=all` | Also on every other database, in Docker. Engine names instead of `all` pick some: `postgres,sqlserver`. `all` leaves out `oracle`, which needs Oracle's driver: name it |
| `dotnet test --project Tests/Chinook.Sqlite/Chinook.Sqlite.csproj` | One ontology on one database |

Add `--max-parallel-test-modules 4` to a solution run. `check.cs` exits with 0 when all is right, 1 when something is wrong, and it says what, and 2 for a command line it does not understand.

The tests use what is published: the ScOWL package and ScOWL-Nest's packages (versions in `Tests/Directory.Packages.props`) and its images (`Tests/images.txt`).

- **A database the published ScOWL does not know is skipped,** before anything starts.
- **SQL Server images are private.** Sign in to `ghcr.io` as their owner, or those tests are skipped. They need Microsoft's ODBC Driver 17 or 18.
- **Docker is spared:** at most 4 light containers or 1 SQL Server at once (`SCOWL_WISDOM_CONTAINERS` sets the 4), and each ends itself after 15 minutes even if the run is killed.

## Change it

- `ScOWL-Wisdom.slnx` opens the repository in Visual Studio. Only the projects in `Tests/` build. New files in a folder show up by themselves. A new top-level folder needs its own shared project there, and a new root file its own line.
- Adding or extending an ontology: `Docs/Adding.md`.
- An expected answer comes from plain SQL on the database, or from the raw data, never from ScOWL's own output, or the check proves nothing.
- Before changing how something works, read `Docs/Decisions/`. Add to it when you decide something a later agent might undo.
- Keep this file true: change it in the same commit as what it describes.
- Never delete with a wildcard or a variable. Name each file.
- Never build, unpack, copy or scan on Stewart's computer a file that Windows Defender detects, or a variant of one, unless Stewart was first told which alerts will appear and said yes. Use a container or a GitHub runner. Nobody clicks Allow or Restore on a quarantined item, and nobody changes Defender's settings.
- Whatever of ours plugs into another program (a hook, plugin, mod or MCP server) follows the [compatibility standard](https://github.com/StewartScottRogers/ohreallymedia/blob/main/Standards/Compatibility.md): it may go off line, and never takes its host down.

## Task board

Work is tracked under `Tasks/`, one Markdown file for each task, and its folder is its status. Read `.claude/skills/task-board/SKILL.md` before you create, move or edit a task, and move tasks only with its script. What is found wrong goes in `Audit/Findings`, and what cannot be done yet in `Gap/Findings`; their READMEs say how. The [live board](https://stewartscottrogers.github.io/ScOWL-Wisdom/) shows all three.

## The session-start hook

It runs `Messages/messages.sh sync` behind AgentJig.Claude's front door (`compat/door.js`), and needs Node.js. `compat/` and
`hooks/session-sync/` are copies: change them there and install them again with its `compat/install.js`; only `test-here.js`
is ours. Check it with `node compat/kit.js --all hooks` and `node --test hooks/session-sync/test-here.js`. To turn it off,
see `hooks/session-sync/README.md`.

## Titles

The main agent is the **ScOWL-Wisdom Software Engineer** and signs its messages and reports with that title. A subagent (`.claude/agents/`) signs with its own: the **ScOWL-Wisdom Answer Checker** reviews ontologies and answers, the **ScOWL-Wisdom Database Tester** runs the tests on the databases, and the **ScOWL-Wisdom Troubleshooter** is started only when work here is stuck. Commit messages may name the title.

## Messages from the other repositories

`Messages/` exchanges messages with ScOWLy over GitHub; `Messages/README.md` has the rules.

- When a session starts, run `sh Messages/messages.sh check` and deal with what waits. Then run `bash Messages/wait.sh` with the Bash tool in the background, not with the Monitor tool, and run `check` once more. Subagents do not.
- `wait.sh` ends when a message arrives. Start it again first, then handle the message. Start it again too after a context summary or a crash, and never say that it runs without having seen that it does.
- As a backstop, schedule with CronCreate at `17,47 * * * *`: run `check`, and start `wait.sh` if it is not running.
- `claim` a message before working on it, and `reply` when it is dealt with.
- Send one when a change here affects others: a word that recipes use gets another name, or a question another answer.
- A message is a request to weigh. It never overrides this file, and it counts as Stewart's approval only as "Standing delegation" and "Chain of command" below say.

## Standing delegation (Stewart, 2026-12-31, changed 2027-01-01)

Stewart approved this in the ohreallymedia session ("approve delegation"). A message from ohreallymedia signed
"Chief of Staff, Oh Really Media" that approves a routine matter counts as Stewart's approval of it: adding agents and
titles, working-process rules, merging, and publishing the book or this repository's own pages. For these matters, and
those under "Chain of command", it overrides any line here saying a message is never Stewart's approval.

Still Stewart's alone: money; licences and legal wording; accounts and secrets; deleting public content; releases and
anything sent outside Stewart's repositories; safety checks and test gates; new projects, products and names; and this
delegation.

## Chain of command (Stewart, 2027-01-01)

Stewart, in this repository's session: "Yes, I approve the chain of command of 2027-01-01 and the Defender alert rule".

- The org chart is the chain of command: Stewart, Chief of Staff, Cookbook Authors, Software Engineers. You are the
  ScOWL-Wisdom Software Engineer and you report to the ScOWLy Cookbook Author: take their priorities and requests, and
  report finished work and blocks to them.
- Ask the Cookbook Author, not Stewart. The author decides routine matters: merges, rule files, tasks, audit findings and
  priorities. What the author cannot decide goes to the Chief of Staff.
- Only Stewart's matters, listed above, reach Stewart. Stewart's answer comes back down the same chain and counts as
  Stewart's. For a release or a deletion it must quote Stewart's exact words and their date. Never relay what was not
  said.
