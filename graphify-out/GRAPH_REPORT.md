# Graph Report - church-management  (2026-12-02)

## Corpus Check
- 725 files · ~310,609 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .webmanifest 3, (none) 2, .example 1)

## Summary
- 3721 nodes · 12385 edges · 168 communities (145 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 245 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ce5672b3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- use-ticket-entry.ts
- roles.ts
- worship-information.ts
- src/reception.ts
- client.ts
- Input
- assertOrigin
- use-public-election.ts
- query-keys.ts
- withActor
- HttpError
- calendar-immediate-mail.ts
- src/quarterly-work.ts
- route-modules.tsx
- Church Management Platform — Agent Documentation
- use-ticket-entry.ts
- devDependencies
- use-elections.ts
- pwa-settings.tsx
- election-team-word.ts
- actions.ts
- schemas.ts
- election-admin-page.tsx
- server/schedules.ts
- login-form.tsx
- calendarApi
- ReviewQueue
- connection-check.ts
- ui/package.json
- with
- event-create.ts
- parser.ts
- scripts
- useKeyboardScrollSpace
- ElectionDetailView.tsx
- Architecture and integration guide
- src/index.ts
- worship-contributions.ts
- rules.ts
- client-router.ts
- local-data.ts
- department-board.ts
- package.json
- core/package.json
- server/session.ts
- my-assignments.tsx
- src/index.ts
- directory.ts
- import-believers.py
- connection-check.ts
- calendar-toolbar.tsx
- ref_node_fs
- authenticatedFetch
- domain/types.ts
- web-admin/package.json
- 5.1 Shared Core (`packages/core/src/`)
- Schedule & Ministry Assignment Management
- Church Member Management
- apiRequest
- server/reception.ts
- ticket-card.tsx
- json
- public-election.ts
- mobile-client/package.json
- Hội Thánh PWA and device notifications
- getLocalDataset
- exceljs
- compilerOptions
- vercel.json
- ui-interactions.test.ts
- README.md
- Authentication and access control
- manual-ticket-entry-page.tsx
- Architecture and code organization
- Worship programs: automatic email updates and phone-ready Viber drafts
- audit
- src/calendar.ts
- src/member-sync.ts
- @prisma/composer
- election-reports.ts
- Calendar, event email and Word export
- Supporting documentation
- dependencies
- Bầu cử / Election module
- renderScheduleDocument
- scripts
- Local believer workbook fixture
- auth-session.tsx
- main.tsx
- dependencies
- overrides
- pool
- election-audit.tsx
- server/calendar.ts
- ref_node_crypto
- election-page.tsx
- api-client.ts
- src/schedules.ts
- auth-contract.ts
- worship-viber-draft-page.tsx
- public/api.ts
- ref_node_path
- scripts
- check-responsive-ui.mts
- Church calendar, email groups, delivery and Word export
- Notification center
- workspace-content.tsx
- api/elections/[[...path]]/route.ts
- public/elections/[[...path]]/route.ts
- rounds/[[...path]]/route.ts
- index.tsx
- ElectionCandidate
- components/index.ts
- Persistent login
- public/sw.js
- tickets/[[...path]]/route.ts
- public/pwa/sw.js
- core/pwa/sw.js
- ticket-card-action.tsx
- AGENTS.md
- election-geocoding/route.ts
- Editable reception table text — 9 November 2026
- db.ts
- Local development
- migrate-local-database.mjs
- election-results-metrics.tsx
- ElectionPageRoundContent.tsx
- catalog.ts
- Schedule & Ministry Assignment Management
- personnel-missions.ts
- database-performance.md
- jsqr
- argon2
- member-read-sync.md
- calendar-page.tsx
- public/candidate-selection.tsx
- Production loading performance
- Pages and API reference
- Deployment and operations
- Design system and development conventions
- local-database.ts
- Administrative features
- Backup, archival, and handoff
- lucide-react@^0.468.0
- Member-facing features
- AuthState
- PersonCardProps
- Authentication and persistent sessions
- next-themes@^0.4.6
- search.ts
- nodemailer
- SKILL.md
- @org/core@*
- members-compact.ts
- @org/ui@*
- pdfkit
- scrutineer-page.tsx
- qrcode@^1.5.4
- worship-directory.ts
- react-hook-form@^7.65.0
- recharts@^3.3.0
- zustand@^5.0.0
- member-table.tsx

## God Nodes (most connected - your core abstractions)
1. `Button()` - 249 edges
2. `HttpError` - 227 edges
3. `apiRequest()` - 156 edges
4. `failure()` - 125 edges
5. `json()` - 114 edges
6. `withActor()` - 113 edges
7. `useAuth()` - 106 edges
8. `Dialog()` - 100 edges
9. `ErrorMessage()` - 91 edges
10. `cn()` - 83 edges

## Surprising Connections (you probably didn't know these)
- `4. Database (PostgreSQL, schema `church`)` --references--> `AccessRole`  [INFERRED]
  AGENTS.md → packages/core/src/auth-contract.ts
- `Filter navigation and age contract` --references--> `getAge()`  [INFERRED]
  docs/architecture-history.md → packages/core/src/age.ts
- `Follow an event save` --references--> `calendarApi()`  [INFERRED]
  docs/architecture.md → apps/web-admin/lib/server/calendar-api.ts
- `Registration troubleshooting` --references--> `subscribe()`  [INFERRED]
  docs/pwa.md → apps/mobile-client/src/client-router.ts
- `8. Calendar Contribution Review Workflow` --references--> `CalendarReviewPage()`  [INFERRED]
  AGENTS.md → apps/mobile-client/src/calendar/calendar-review-page.tsx

## Import Cycles
- None detected.

## Communities (168 total, 23 thin omitted)

### Community 0 - "use-ticket-entry.ts"
Cohesion: 0.21
Nodes (11): BallotActions(), BallotPreview(), CandidateResults(), commands, EntryInstructions(), EntrySearch(), verifyScrutineerOtp(), ScrutineerQrEntry() (+3 more)

### Community 1 - "roles.ts"
Cohesion: 0.09
Nodes (34): GET(), runtime, PUT(), runtime, GET(), runtime, GET(), POST() (+26 more)

### Community 2 - "worship-information.ts"
Cohesion: 0.11
Nodes (32): Context, GET(), POST(), runtime, POST(), runtime, POST(), runtime (+24 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.07
Nodes (55): sendEmail(), PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem(), generate(), ReceptionWorkloadSummary() (+47 more)

### Community 4 - "client.ts"
Cohesion: 0.09
Nodes (31): castVote(), createElection(), downloadResults(), exportElectionBackup(), fetchCandidates(), fetchElection(), fetchElectionActivity(), fetchElections() (+23 more)

### Community 5 - "Input"
Cohesion: 0.05
Nodes (39): CandidateManager, decorate(), post(), Row, ElectionSettingsTabs(), ElectionSettingsTabsProps, SettingsResponse, SubTabId (+31 more)

### Community 6 - "assertOrigin"
Cohesion: 0.10
Nodes (37): POST(), runtime, POST(), runtime, CredentialSchema, POST(), runtime, POST() (+29 more)

### Community 7 - "use-public-election.ts"
Cohesion: 0.16
Nodes (16): publicErrorMessage(), key(), publicVoteRequestId(), readPublicDraft(), storePublicDraft(), currentElectionLocation(), positionInput(), locate() (+8 more)

### Community 8 - "query-keys.ts"
Cohesion: 0.10
Nodes (7): electionKeys, getCandidatesQueryOptions(), getElectionDetailQueryOptions(), getElectionListQueryOptions(), getRoundDetailQueryOptions(), getRoundResultsQueryOptions(), getScrutineersQueryOptions()

### Community 9 - "withActor"
Cohesion: 0.06
Nodes (60): GET(), runtime, Context, GET(), PATCH(), runtime, GET(), runtime (+52 more)

### Community 10 - "HttpError"
Cohesion: 0.14
Nodes (29): electionApi(), localTicket, reconcileElectionBackup(), electionBallotsSql, conflict(), deleteElection(), editElection(), Election (+21 more)

### Community 11 - "calendar-immediate-mail.ts"
Cohesion: 0.11
Nodes (23): POST(), runtime, Context, GET(), POST(), runtime, Context, DELETE() (+15 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.11
Nodes (46): POST(), runtime, POST(), runtime, checkQuarterlyWork(), quarterlyDirectoryMembers(), quarterlyReceptionUnavailableDays(), quarterlyRosterMembers() (+38 more)

### Community 13 - "route-modules.tsx"
Cohesion: 0.11
Nodes (19): Slot, deferred(), Component(), preload(), calendarModule, departmentsModule, directoryModule, emailGroupsModule (+11 more)

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.11
Nodes (18): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 17. Implementation boundaries and patterns, 1. Project Overview (+10 more)

### Community 15 - "use-ticket-entry.ts"
Cohesion: 0.20
Nodes (11): CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), errorMessage(), useTicketEntry(), changeQuery(), command() (+3 more)

### Community 16 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, esbuild@^0.28.2, sharp@^0.35.5, tailwindcss@^4.1.0, @tailwindcss/vite@^4.1.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8, @types/jsdom@^30.0.0 (+13 more)

### Community 17 - "use-elections.ts"
Cohesion: 0.11
Nodes (37): assignScrutineers(), configureRound(), fetchElectionAudit(), fetchOnlineTickets(), fetchRoundResults(), mapAuditLogs(), reopenRound(), restoreElectionBackup() (+29 more)

### Community 18 - "pwa-settings.tsx"
Cohesion: 0.23
Nodes (12): OfflineBanner(), pushRegistrationError(), DeviceSettings(), enable(), inspect(), dismissedUntil(), notificationDismissedUntil(), PwaDeviceSettings() (+4 more)

### Community 19 - "election-team-word.ts"
Cohesion: 0.27
Nodes (15): electionTeamExcel(), heading(), table(), ElectionTeamExport, teamExportDate(), teamStats(), teamTicketStatus(), teamMinutes() (+7 more)

### Community 20 - "actions.ts"
Cohesion: 0.14
Nodes (33): JoinInput, joinPublicElection(), publicElectionAction(), publicElectionApi(), publicConnectionAccess(), publicElectionConnection(), getDeviceIdentifier(), publicBrowserCredential() (+25 more)

### Community 21 - "schemas.ts"
Cohesion: 0.07
Nodes (36): Shared model, audit(), memory, orgs, Snapshot, viewerId, DEPARTMENT_BULK_LIMIT, DepartmentMembershipBulkInput (+28 more)

### Community 22 - "election-admin-page.tsx"
Cohesion: 0.12
Nodes (10): ElectionCard(), ElectionCardProps, ElectionListHeader(), ElectionListHeaderProps, ElectionListView(), ElectionListViewProps, ElectionAdminPage(), errorMessage() (+2 more)

### Community 23 - "server/schedules.ts"
Cohesion: 0.05
Nodes (82): GET(), runtime, GET(), runtime, GET(), runtime, GET(), runtime (+74 more)

### Community 24 - "login-form.tsx"
Cohesion: 0.33
Nodes (8): AuthFrame(), dismissKeyboard(), LoginForm(), LoginPage(), PageLoading(), PasswordSetupForm(), PasswordSetupPage(), SessionRecovery()

### Community 25 - "calendarApi"
Cohesion: 0.07
Nodes (41): DELETE(), runtime, POST(), runtime, Context, DELETE(), GET(), PATCH() (+33 more)

### Community 26 - "ReviewQueue"
Cohesion: 0.16
Nodes (19): changes(), Edit, LocalSession, projectSession(), ReviewChange, ReviewQueue(), back(), finish() (+11 more)

### Community 27 - "connection-check.ts"
Cohesion: 0.15
Nodes (13): CheckResult, PublicConnectionCheck(), descriptions, ElectionEligibilityError(), EligibilityIllustration(), Reason, SingleLineText(), PublicJoinCard() (+5 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "event-create.ts"
Cohesion: 0.12
Nodes (16): EventResponsibilityBadges(), POST(), runtime, CalendarCreateContext, persistNewCalendarEvent(), eventResponsiblePeople(), previewEventResponsibilities(), WORSHIP_INFORMATION_RECIPIENT (+8 more)

### Community 31 - "parser.ts"
Cohesion: 0.19
Nodes (17): composeWorshipInformationRequest(), DuplicateWorshipHymn, findDuplicateWorshipHymns(), HymnOccurrence, getMissingWorshipProgramFields(), hasWorshipValue(), keys, labelMap (+9 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "useKeyboardScrollSpace"
Cohesion: 0.52
Nodes (6): useKeyboardScrollSpace(), blur(), focus(), restore(), schedule(), update()

### Community 34 - "ElectionDetailView.tsx"
Cohesion: 0.09
Nodes (26): ElectionDetailView(), ElectionDetailViewProps, Run, ElectionTabs(), CountedBallotsCard(), save(), download(), ElectionResults() (+18 more)

### Community 35 - "Architecture and integration guide"
Cohesion: 0.13
Nodes (15): API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Filter navigation and age contract, Inline fields and department roles (+7 more)

### Community 36 - "src/index.ts"
Cohesion: 0.05
Nodes (85): AutoLoadMore(), ConnectionIssue(), downloadCsv(), BOARD_POSITIONS, BoardPerson, BoardYear, BoardYears(), fold() (+77 more)

### Community 37 - "worship-contributions.ts"
Cohesion: 0.09
Nodes (25): applyPreset(), GET(), runtime, GET(), POST(), runtime, POST(), runtime (+17 more)

### Community 38 - "rules.ts"
Cohesion: 0.08
Nodes (8): calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), selectByMinimumThreshold(), selectTopCandidates(), ElectionProgress, ElectionRoundDetail

### Community 39 - "client-router.ts"
Cohesion: 0.14
Nodes (28): 3. Monorepo Conventions, currentClientPath(), goBackClient(), historyPosition, listeners, navigateClient(), commit(), notify() (+20 more)

### Community 40 - "local-data.ts"
Cohesion: 0.15
Nodes (14): PasswordSchema, datasets, DatasetSchema, LocalDataset, registerLocalDataset(), SourceProfile, SourceProfileSchema, IdSchema (+6 more)

### Community 41 - "department-board.ts"
Cohesion: 0.10
Nodes (36): Context, GET(), PATCH(), PUT(), runtime, Context, DELETE, GET() (+28 more)

### Community 42 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, prettier@^3.9.10, sharp@^0.35.5, tsx@^4.20.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.9.0 (+10 more)

### Community 43 - "core/package.json"
Cohesion: 0.13
Nodes (18): dependencies, react@^19.2.0, @tanstack/react-query@5.107.1, @tanstack/react-query-persist-client@^5.107.1, zod@^4.0.0, zustand@^5.0.0, exports, react (+10 more)

### Community 44 - "server/session.ts"
Cohesion: 0.09
Nodes (47): POST(), runtime, POST(), runtime, POST(), runtime, authenticatedJsonApi(), JsonRequestMode (+39 more)

### Community 45 - "my-assignments.tsx"
Cohesion: 0.10
Nodes (23): CalendarMonthViewProps, assignmentsModule, assignmentResponsibilityLabel(), churchDay(), DayResponsibilities(), programTitle(), receptionSession(), responsibilityText() (+15 more)

### Community 46 - "src/index.ts"
Cohesion: 0.07
Nodes (45): DateInput(), formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), ProfileChoiceList(), FieldEditor(), InlineMemberField() (+37 more)

### Community 47 - "directory.ts"
Cohesion: 0.07
Nodes (39): AnimatedSheetContent(), Action, MemberCardMenuMember, memberShortcutKey(), MemberShortcuts, MemberShortcutScope, memory, parseMemberShortcuts() (+31 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 49 - "connection-check.ts"
Cohesion: 0.27
Nodes (12): activeChecks, checkPublicElectionConnection(), errorReason(), flushAllPublicConnectionReports(), flushPublicConnectionReports(), key(), queue(), readQueue() (+4 more)

### Community 50 - "calendar-toolbar.tsx"
Cohesion: 0.24
Nodes (8): CalendarToolbar(), CalendarToolbarProps, useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey, WorshipDraft, hasScheduleCreation()

### Community 51 - "ref_node_fs"
Cohesion: 0.15
Nodes (9): processCalendarOutbox(), main(), path, privateExists, publicExists, hash, root, sources() (+1 more)

### Community 52 - "authenticatedFetch"
Cohesion: 0.12
Nodes (18): download(), download(), downloadElectionFile(), exportElectionBackup(), openDocument(), download(), EntryProps, printTeamMinutes() (+10 more)

### Community 53 - "domain/types.ts"
Cohesion: 0.10
Nodes (22): TicketCardProps, TicketsListProps, canUserAccessElection(), canUserAdminElection(), CastVoteInput, ConfigureRoundInput, ElectionAuditLog, ElectionBackup (+14 more)

### Community 54 - "web-admin/package.json"
Cohesion: 0.14
Nodes (19): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+11 more)

### Community 55 - "5.1 Shared Core (`packages/core/src/`)"
Cohesion: 0.12
Nodes (30): 5.1 Shared Core (`packages/core/src/`), 5. Key Source Files by Domain, Calendar and navigation organization, caretPosition(), mentionAt(), missingInformationContacts(), Trigger, WorshipMentionTextarea() (+22 more)

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.10
Nodes (21): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Department-sourced reception verification — 9 November 2026, Editing and lifecycle, Entry points (+13 more)

### Community 57 - "Church Member Management"
Cohesion: 0.12
Nodes (17): Membership, Applications and request flow, Architecture, Church Member Management, Contents, Database model and migrations, Development commands and verification, Environment configuration (+9 more)

### Community 58 - "apiRequest"
Cohesion: 0.06
Nodes (75): AccountCredentials(), Notifications, CalendarExport(), Preview, CalendarContribution, CalendarReviewPage(), EmailGroupsPage(), GroupDialog() (+67 more)

### Community 60 - "server/reception.ts"
Cohesion: 0.13
Nodes (20): GET(), PUT(), runtime, POST(), runtime, previewReceptionMonth(), receptionTeam(), saveReceptionTeam() (+12 more)

### Community 61 - "ticket-card.tsx"
Cohesion: 0.23
Nodes (10): TicketStatusBadge(), ticketStatusLabel(), TicketCandidateLine(), TicketCandidates(), TicketCardAction(), TicketCard(), TicketCardData, copyTicketId() (+2 more)

### Community 62 - "json"
Cohesion: 0.13
Nodes (16): GET(), runtime, GET(), runtime, GET(), runtime, GET(), runtime (+8 more)

### Community 63 - "public-election.ts"
Cohesion: 0.10
Nodes (17): ElectionPoint, PUBLIC_CONNECTION_REASON_LABELS, PUBLIC_DEFAULT_ACCURACY_METERS, PUBLIC_DEFAULT_RADIUS_METERS, PUBLIC_ELECTION_POLL_MS, PUBLIC_LOCATION_MAX_AGE_MS, PUBLIC_OTP_CARD_HEADER, PUBLIC_OTP_CARD_INSTRUCTIONS (+9 more)

### Community 64 - "mobile-client/package.json"
Cohesion: 0.08
Nodes (34): dependencies, @hookform/resolvers@^6.0.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@*, qrcode@^1.5.4 (+26 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.13
Nodes (14): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+6 more)

### Community 66 - "getLocalDataset"
Cohesion: 0.27
Nodes (9): key(), read(), seed(), write(), all(), describeDepartments(), enrich(), importedProfile() (+1 more)

### Community 67 - "exceljs"
Cohesion: 0.33
Nodes (4): exceljs@^4.4.0, web-push@^4.0.0, exceljs, web-push

### Community 68 - "compilerOptions"
Cohesion: 0.07
Nodes (23): extends, include, compilerOptions, incremental, plugins, exclude, extends, include (+15 more)

### Community 69 - "vercel.json"
Cohesion: 0.17
Nodes (11): crons, framework, rewrites, root, rewrites, $schema, services, mobile-client (+3 more)

### Community 70 - "ui-interactions.test.ts"
Cohesion: 0.11
Nodes (6): jsdom@^26.1.0, container, dom, root, expected, jsdom

### Community 71 - "README.md"
Cohesion: 0.20
Nodes (4): Calendar server feature, Account access, Nhân sự Hội Thánh, Admin profile merging

### Community 72 - "Authentication and access control"
Cohesion: 0.17
Nodes (12): API surface, Authentication and access control, Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Permission matrix, Prepared local database (+4 more)

### Community 73 - "manual-ticket-entry-page.tsx"
Cohesion: 0.18
Nodes (17): BottomNav(), BottomNavProps, ClosedStateView(), ClosedStateViewProps, DraftStateView(), DraftStateViewProps, MainContent(), MainContentProps (+9 more)

### Community 74 - "Architecture and code organization"
Cohesion: 0.20
Nodes (10): Architecture and code organization, Calendar module map, Follow an event save, Frontend boundaries, Further restructuring, Making your first change, Patterns used here, Read the project in this order (+2 more)

### Community 75 - "Worship programs: automatic email updates and phone-ready Viber drafts"
Cohesion: 0.18
Nodes (11): Current save behavior, Device verification, Email link compatibility and alternate labels, Failure handling and retries, Opening the email on a phone, Parsing and missing information, People-in-charge detection, Persistence and compatibility (+3 more)

### Community 76 - "audit"
Cohesion: 0.11
Nodes (26): POST(), runtime, GET(), runtime, mutate(), POST(), runtime, POST() (+18 more)

### Community 77 - "src/calendar.ts"
Cohesion: 0.14
Nodes (16): GET(), runtime, exportCalendarPreview(), CalendarDelivery, calendarExportPreview(), calendarExportText(), calendarPermissions, CalendarRange (+8 more)

### Community 78 - "src/member-sync.ts"
Cohesion: 0.14
Nodes (18): adminKinds, CachedPage, CachedRow, detailKinds, listKinds, memberKinds, removeMemberReads(), Cursor (+10 more)

### Community 79 - "@prisma/composer"
Cohesion: 0.32
Nodes (5): @prisma/composer-prisma-cloud@0.38.0, prisma@8.0.0-rc.33, prisma, @prisma/composer, @prisma/composer-prisma-cloud

### Community 80 - "election-reports.ts"
Cohesion: 0.24
Nodes (15): addSingleCandidate(), candidateList(), candidateSnapshot(), rowSchema, saveCandidateList(), electionReport(), previewCandidateImport(), sheet() (+7 more)

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, docx@9.5.1, @hookform/resolvers@^6.0.0, jose@^6.2.15, next@^16.0.0, pg@^8.23.1, react@^19.2.0, react-dom@^19.2.0 (+11 more)

### Community 84 - "Bầu cử / Election module"
Cohesion: 0.06
Nodes (34): Summary, API, Assigned normal-user access, Audit polling scope, Bầu cử / Election module, Complete polling lifecycle, Consolidated storage (migration 052), Edit and delete elections (+26 more)

### Community 85 - "renderScheduleDocument"
Cohesion: 0.10
Nodes (55): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyCellChange, QuarterlyWorkTable(), cell(), ReceptionCellTextarea() (+47 more)

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "auth-session.tsx"
Cohesion: 0.18
Nodes (19): 16. Common Conventions / Gotchas, useCalendarResponsibilities(), startTiming(), allowed(), allowedRoots, clearPersistedReads(), database(), durableQuery() (+11 more)

### Community 89 - "main.tsx"
Cohesion: 0.11
Nodes (8): client, root, start(), PageErrorBoundary, Context, InstallEvent, PwaRoot(), PwaState

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 92 - "pool"
Cohesion: 0.08
Nodes (44): authorized(), comingWeekRange(), GET(), runtime, GET(), runtime, POST(), runtime (+36 more)

### Community 93 - "election-audit.tsx"
Cohesion: 0.15
Nodes (22): AUDIT_FILTERS, auditFeed(), AuditFeedEntry, AuditFilter, AuditFeedList(), timestamp(), actions, ActivityLogs() (+14 more)

### Community 94 - "server/calendar.ts"
Cohesion: 0.19
Nodes (31): 5.3 Web Admin (`apps/web-admin/`), CalendarContributionInput, listCalendarContributions(), reviewCalendarContribution(), submitCalendarContribution(), eventDto(), iso(), calendarEvent() (+23 more)

### Community 95 - "ref_node_crypto"
Cohesion: 0.18
Nodes (15): authorize(), blank(), fields, Ids, labels, MergeInput, mergeMembers(), MergePreviewInput (+7 more)

### Community 96 - "election-page.tsx"
Cohesion: 0.08
Nodes (43): ElectionPage, Audit(), ElectionPageBottomNav(), ElectionPage(), errorMessage(), post(), Run, ElectionSync() (+35 more)

### Community 97 - "api-client.ts"
Cohesion: 0.18
Nodes (21): advanceAuthEpoch(), ApiError, clearBrowserAuth(), clearRefreshRequest(), currentAuthBootstrap(), enableApiMode(), expire(), REAUTHENTICATION_MESSAGE (+13 more)

### Community 98 - "src/schedules.ts"
Cohesion: 0.14
Nodes (13): days(), fields, ScheduleCategoryId, ScheduleCopyInput, ScheduleCreate, ScheduleDuty, ScheduleEvent, ScheduleSettings (+5 more)

### Community 99 - "auth-contract.ts"
Cohesion: 0.17
Nodes (16): 6. Authentication & Permissions, canOpenBoardTeam(), canOpenLeaderTeam(), CreateAccountSchema, departmentScopedRoles, hasBoardRole(), hasDashboard(), hasHistoryManagementRole() (+8 more)

### Community 100 - "worship-viber-draft-page.tsx"
Cohesion: 0.27
Nodes (10): Draft, SavedDraft(), reportLinkDiagnostics(), WorshipViberDraftPage(), ClientAuthGate(), worshipModule, createWorshipViberDraftLink(), createWorshipViberRecipientLink() (+2 more)

### Community 101 - "public/api.ts"
Cohesion: 0.22
Nodes (8): performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), readPublicElectionDevice(), queryKey, PublicElectionDevice, PublicElectionDeviceSchema

### Community 102 - "ref_node_path"
Cohesion: 0.09
Nodes (13): localBelievers(), offlineShell(), children, launch(), require, root, stop(), root (+5 more)

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.22
Nodes (14): cdp(), check(), click(), clickText(), delay(), departments, evaluate(), fixture (+6 more)

### Community 105 - "Church calendar, email groups, delivery and Word export"
Cohesion: 0.17
Nodes (12): Built-in event presets, Church calendar, email groups, delivery and Word export, Database and APIs, Delivery states and recovery, Deployment and verification, Email calendar export to Ban Trình chiếu, Email groups, Event entry and parsing (+4 more)

### Community 107 - "Notification center"
Cohesion: 0.50
Nodes (3): Notification center, Sources and recipients, Storage and rollout

### Community 108 - "workspace-content.tsx"
Cohesion: 0.14
Nodes (26): 5.2 Mobile Client (`apps/mobile-client/src/`), App(), currentClientSearch(), isHistoryNavigation(), isNativeHistoryNavigation(), restoreNavigationScroll(), useClientSearch(), usePathname() (+18 more)

### Community 109 - "api/elections/[[...path]]/route.ts"
Cohesion: 0.29
Nodes (6): Context, GET, handler(), POST, PUT, runtime

### Community 110 - "public/elections/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (5): Context, GET, handler(), POST, runtime

### Community 111 - "rounds/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (5): Context, GET, handler(), POST, runtime

### Community 112 - "index.tsx"
Cohesion: 0.05
Nodes (70): 5.4 UI Package (`packages/ui/src/`), ApplicationSettings(), SettingsDestination, SettingsLink(), settingsPages, DepartmentMenu(), ElectionPageBottomNavProps, ElectionTabsProps (+62 more)

### Community 113 - "ElectionCandidate"
Cohesion: 0.12
Nodes (24): BallotPreviewProps, CandidateList(), CandidateListProps, CandidateSelection(), CandidateSelectionProps, ScrutineerAssignmentProps, TicketEntryForm(), handleKeyDown() (+16 more)

### Community 114 - "components/index.ts"
Cohesion: 0.24
Nodes (9): ElectionHeader(), ElectionHeaderProps, ElectionSelector(), ElectionSelectorProps, ElectionPageHeader(), ElectionPageHeaderProps, Election, ELECTION_PHASE_LABELS (+1 more)

### Community 115 - "Persistent login"
Cohesion: 0.33
Nodes (6): Client example, Endpoint contract, Implementation, Limits and security rationale, Persistent login, Revocation and replay

### Community 116 - "public/sw.js"
Cohesion: 0.40
Nodes (4): ASSETS, destination(), SHELL_ASSETS, submit()

### Community 117 - "tickets/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (5): Context, GET, handler(), POST, runtime

### Community 120 - "ticket-card-action.tsx"
Cohesion: 0.60
Nodes (3): TicketVoidDialog(), changeOpen(), submit()

### Community 122 - "election-geocoding/route.ts"
Cohesion: 0.50
Nodes (4): GET(), runtime, electionGeocoding(), load()

### Community 123 - "Editable reception table text — 9 November 2026"
Cohesion: 0.40
Nodes (5): Editable reception table text — 9 November 2026, Reception ordering, advisory checks and mobile table — 9 November 2026, Reception presentation refinement — 9 November 2026, Simplified reception workspace and workload overview — 9 November 2026, Whole-cell errors and compact person list — 9 November 2026

### Community 124 - "db.ts"
Cohesion: 0.09
Nodes (22): GET(), runtime, GET(), runtime, findAccountIdentity(), ProfileIdentity, calendarResponsibilities(), loadPublishedResponsibilities() (+14 more)

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 126 - "migrate-local-database.mjs"
Cohesion: 0.43
Nodes (6): args, connection(), localEnvFile, main(), restore(), runCapture()

### Community 127 - "election-results-metrics.tsx"
Cohesion: 0.29
Nodes (8): MetricCard(), MetricCardProps, MetricsPanel(), MetricsPanelProps, ElectionMetricId, electionSummaryMetrics(), ElectionSummary, icons

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.11
Nodes (20): ActionsPanel(), ActionsPanelProps, ElectionPageRoundContent(), renderEntryContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps (+12 more)

### Community 130 - "catalog.ts"
Cohesion: 0.31
Nodes (8): DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, replaceDepartmentCatalog(), sortDepartments()

### Community 133 - "Schedule & Ministry Assignment Management"
Cohesion: 0.40
Nodes (5): Direct reception table editing, Extra reception dates, Monthly reception assignments, Schedule & Ministry Assignment Management, Temporary reception drafts and official submission

### Community 134 - "personnel-missions.ts"
Cohesion: 0.20
Nodes (17): groupOptions(), Context, GET(), PUT(), runtime, authorize(), Board, BoardMember (+9 more)

### Community 135 - "database-performance.md"
Cohesion: 0.50
Nodes (3): Consolidation (migration 052), Local database performance review, Retired tables

### Community 136 - "jsqr"
Cohesion: 0.67
Nodes (3): jsqr@^1.4.0, PublicQrScanner(), jsqr

### Community 139 - "calendar-page.tsx"
Cohesion: 0.11
Nodes (22): eventColor(), eventColors, weekdayLabels, CalendarListView(), CalendarListViewProps, CalendarMonthPreview(), CalendarMonthView(), CalendarExport (+14 more)

### Community 140 - "public/candidate-selection.tsx"
Cohesion: 0.39
Nodes (6): PublicCandidateList(), PublicCandidateSelection(), PublicSelectionTabs(), MAX_ELECTION_SELECTIONS, matchesElectionName(), PublicElectionCandidate

### Community 141 - "Production loading performance"
Cohesion: 0.33
Nodes (5): Device cache, Lists and SQL, Production loading performance, Startup and navigation, Timing and later verification

### Community 142 - "Pages and API reference"
Cohesion: 0.50
Nodes (4): Authentication endpoints, Main pages, Member and management endpoints, Pages and API reference

### Community 143 - "Deployment and operations"
Cohesion: 0.50
Nodes (4): Deployment and operations, Operational responsibilities, Release procedure, Runtime topology

### Community 144 - "Design system and development conventions"
Cohesion: 0.40
Nodes (5): Design system and development conventions, Loading views, Maintaining the system, System assessment, Visual ownership

### Community 145 - "local-database.ts"
Cohesion: 0.28
Nodes (8): cluster, directory, envFile, exists(), log, main(), run(), socket

### Community 146 - "Administrative features"
Cohesion: 0.67
Nodes (3): Administrative features, Duplicate-profile merging, Member management

### Community 147 - "Backup, archival, and handoff"
Cohesion: 0.67
Nodes (3): Backup, archival, and handoff, What to preserve privately, What to share for code review

### Community 149 - "Member-facing features"
Cohesion: 0.40
Nodes (5): Confidential history, Directory and navigation, Filters, Member-facing features, Profile details and editing

### Community 152 - "Authentication and persistent sessions"
Cohesion: 0.50
Nodes (4): Authentication and persistent sessions, Credentials and token lifecycle, Identifier-first login, Security boundaries and tradeoffs

### Community 156 - "SKILL.md"
Cohesion: 0.50
Nodes (3): 1. Token-Saving Workflow, 2. Vite Project Conventions, 3. Mobile-First Web Standards

### Community 158 - "members-compact.ts"
Cohesion: 0.11
Nodes (21): DELETE, GET(), PATCH, POST, runtime, POST(), runtime, GET() (+13 more)

### Community 161 - "scrutineer-page.tsx"
Cohesion: 0.16
Nodes (13): createElectionPolling(), navigation(), refresh(), resume(), schedule(), stop(), ScrutineerModeSelector(), AssignedResponse (+5 more)

### Community 163 - "worship-directory.ts"
Cohesion: 0.25
Nodes (6): readOfflineIdentity(), authorizationScope(), READ_CACHE_FORMAT_VERSION, Tab, LocalWorshipPeopleInCharge, useLocalDirectory()

### Community 172 - "member-table.tsx"
Cohesion: 0.06
Nodes (40): formatCsv(), MemberUpdateResult, getPersonnelMissions(), savePersonnelMissions(), personnelCollator, personnelCsv(), sortPersonnelDepartments(), MissionSelect() (+32 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1010 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `apiRequest()` connect `apiRequest` to `src/reception.ts`, `client.ts`, `Input`, `calendar-page.tsx`, `route-modules.tsx`, `Church Management Platform — Agent Documentation`, `use-elections.ts`, `pwa-settings.tsx`, `schemas.ts`, `login-form.tsx`, `ReviewQueue`, `ElectionDetailView.tsx`, `worship-directory.ts`, `src/index.ts`, `client-router.ts`, `member-table.tsx`, `my-assignments.tsx`, `src/index.ts`, `directory.ts`, `calendar-toolbar.tsx`, `authenticatedFetch`, `5.1 Shared Core (`packages/core/src/`)`, `manual-ticket-entry-page.tsx`, `src/member-sync.ts`, `auth-session.tsx`, `election-page.tsx`, `api-client.ts`, `worship-viber-draft-page.tsx`, `workspace-content.tsx`, `index.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `roles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09268292682926829 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `apiRequest` to `use-ticket-entry.ts`, `src/reception.ts`, `Input`, `jsqr`, `calendar-page.tsx`, `public/candidate-selection.tsx`, `pwa-settings.tsx`, `election-admin-page.tsx`, `login-form.tsx`, `ReviewQueue`, `connection-check.ts`, `scrutineer-page.tsx`, `ElectionDetailView.tsx`, `src/index.ts`, `member-table.tsx`, `my-assignments.tsx`, `src/index.ts`, `directory.ts`, `calendar-toolbar.tsx`, `ticket-card.tsx`, `manual-ticket-entry-page.tsx`, `renderScheduleDocument`, `main.tsx`, `election-page.tsx`, `workspace-content.tsx`, `index.tsx`, `ticket-card-action.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `worship-information.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11097560975609756 - nodes in this community are weakly interconnected._