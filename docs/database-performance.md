# Local database performance review

## Vercel connection failures (2026-12-02)

HTTP 503 identifies a failed request; PostgreSQL `XX000` identifies a generic
internal error. Neither alone proves connection exhaustion. Read-only production
inspection found `max_connections=60`; this is a connection budget, not a measured
throughput limit. Cumulative engine execution averaged 0.228 ms for admission
upserts and 0.361 ms for rate-limit statements. These statistics are not isolated
to the load-test window and exclude application/network/pool waiting time.

On Vercel the application now defaults to two connections per function instance
and a 5-second idle timeout. Explicit `DB_POOL_MAX` and `DB_IDLE_TIMEOUT_MS` values
override those defaults; local defaults remain ten connections and 60 seconds.
The official `@vercel/functions` pool attachment handles idle connection cleanup
around function suspension. Idle pool errors are handled, and clients whose
rollback fails are discarded without replacing the original exception.

Deployment checklist:

- In the API project's production environment, start with `DB_POOL_MAX=2` and
  `DB_IDLE_TIMEOUT_MS=5000`, then redeploy. This reduces connection pressure but
  does not establish capacity for 3,000 simultaneous submissions.
- Check the actual Vercel `DATABASE_URL`. For serverless use, copy the transaction
  pooler URI from Supabase's Connect panel (typically pooler port 6543), including
  its exact hostname and username. Do not just change the port on a direct
  database URI. The local `PRODUCTION_DATABASE_URL` used by administrative scripts
  does not establish which URI Vercel uses. Confirm transaction/timezone behavior
  before switching; transaction pooling does not preserve session state.
- Inspect the structured `Request failed` log's `reason`, `phase`, and pool
  `max/total/idle/waiting` counters. Reasons distinguish client limits, a missing
  pooler tenant, upstream connectivity, and the known `pldbgapi2` tracker failure.
  Raw driver messages, SQL, parameters, and connection credentials are not logged.
  Unknown XX000 errors remain explicitly unclassified; they are not automatically
  retried as connection congestion.
- A tenant error requires correcting the pooler URI. A confirmed `pldbgapi2`
  failure requires following Supabase's project-image upgrade guidance; lowering
  the application pool does not fix that platform issue.

No schema migration is needed. These code changes require deployment and do not
change production configuration themselves. See [Vercel pooling guidance](https://vercel.com/kb/guide/connection-pooling-with-functions),
[Supabase connection modes](https://supabase.com/docs/guides/database/connecting-to-postgres),
and [Supabase tracker-error guidance](https://supabase.com/kb/troubleshooting/cannot-find-parent-statement-on-pldbgapi2-call-stack-errors).

Reviewed the local production copy on 2026-11-23 using PostgreSQL table statistics,
relation sizes, index definitions, foreign keys, and application query patterns.
Production was not modified.

At the initial review the church schema contained 67 tables. Its largest table, member_profiles, uses
approximately 2 MB including indexes. Sequential scans on tiny tables are normal;
partitioning, global memory tuning, and blanket foreign-key indexes are not
justified by this dataset.

Migration 050 adds four indexes for existing election access paths:

| Index                          | Purpose                                                         |
| ------------------------------ | --------------------------------------------------------------- |
| election_scrutineer_user_round | Find rounds assigned to a user without scanning all assignments |
| election_ticket_valid_round    | Restrict tallies to valid tickets in the requested round        |
| election_ticket_round_received | Read a round's tickets in newest-first order across operators   |
| election_log_round             | Restrict round reports to that round's audit records            |

The tally query starts from the requested round's valid tickets rather than
joining each candidate to selections from every round. Average selections per
valid ticket uses aggregate totals instead of a correlated count per ticket.
Zero-vote candidates, ties, blank ballots, and void exclusions retain their
existing meaning.

Election GET requests use shared row locks. Concurrent readers can proceed
together, while write requests keep exclusive locks to preserve consistency
across the summary, candidate totals, and operator progress queries. See
[PostgreSQL row locks](https://www.postgresql.org/docs/17/explicit-locking.html#LOCKING-ROWS).

Apply with `npm run db:migrate` against the intended DATABASE_URL. The migration
does not rewrite members, team IDs, team positions, or ballots. Index creation
takes ordinary transactional table locks; schedule migration during a quiet
period for a large deployed database. Index maintenance adds some write cost.

No benchmarks or tests were run for migration 050. These changes reduce identifiable query work;
no measured latency improvement is claimed. Accent-insensitive substring member
search still scans profiles; a normalized trigram search index is a separate
future change if query-volume evidence warrants its write and storage overhead.

## Retired tables

Migration 051 removes the old `church.elections`, `church.election_candidates`,
and `church.election_votes` tables. Inspection found all three empty, with no
application references or dependent views, and foreign keys only between those
tables or pointing to the active users table. The current election module uses
contests, nominees, and tickets instead.

The migration locks the legacy tables before checking emptiness and aborts if
any contains records. Drops use RESTRICT so unexpected dependencies stop removal.
Their schema definitions were backed up locally before removal. This simplifies
the schema; dropping empty tables does not imply a measurable query speedup.

## Consolidation (migration 052)

Three scrutineer tables are replaced by `election_scrutineers`, with separate
partial uniqueness rules for election-wide roster rows and round-specific rows.
Stable team identity and empty teams are kept in contest JSON metadata. The old
assignment reverse index is replaced by `election_scrutineers_user_round`.
Ticket selections move to `election_tickets.candidate_ids`; tallies expand arrays
only after filtering valid tickets by round. A `(round_id,status)` index supports
that filter; array GIN indexing is unnecessary for unnest-based aggregation.
Unused paper columns and reconciliation UI/API/report logic are removed.

The local pre-migration backup is private in `.local-data/`. The local application
verified unchanged fingerprints for contests (excluding new team metadata),
nominees, rounds (excluding removed paper values), round candidates, tickets
(excluding new arrays), and action logs. Migration SQL additionally verifies
memberships, teams, round sync state, and selection equivalence. Populated
migration fixtures and backend/DOM checks are described in `docs/election.md`.
