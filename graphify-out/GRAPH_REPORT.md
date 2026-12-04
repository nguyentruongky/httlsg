# Graph Report - church-management  (2026-12-04)

## Corpus Check
- 755 files · ~322,783 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .webmanifest 3, (none) 2, .example 1)

## Summary
- 3877 nodes · 12863 edges · 156 communities (133 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 249 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9a93a10c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- JsonRequestOptions
- http.ts
- roles.ts
- src/reception.ts
- client.ts
- role-assign-dialog.tsx
- restoreLocalReads
- schedule-categories/route.ts
- query-keys.ts
- public-election/api.ts
- ref_zod
- member-information.tsx
- src/quarterly-work.ts
- candidate-manager.tsx
- Church Management Platform — Agent Documentation
- member-table.tsx
- devDependencies
- use-elections.ts
- scheduleApi
- election-team-export-data.ts
- actions.ts
- schemas.ts
- Input
- useAuth
- use-external-audit.ts
- calendarApi
- src/calendar.ts
- apiRequest
- ui/package.json
- with
- createElectionPolling
- ref_lucide_react
- scripts
- exceljs
- calendar-page.tsx
- Architecture and integration guide
- authenticatedFetch
- main.tsx
- rules.ts
- Button
- personnel/api.ts
- tickets/ticket-card.tsx
- package.json
- core/package.json
- server/session.ts
- my-assignments.tsx
- parser.ts
- server/elections.ts
- import-believers.py
- server/session.ts
- use-ticket-entry.ts
- event-service.ts
- LoadingView
- worship-mention-textarea.tsx
- web-admin/package.json
- election-header.tsx
- Schedule & Ministry Assignment Management
- Church Member Management
- worship-information.ts
- election-page.tsx
- docx
- join-security.ts
- use-public-election.ts
- public-election.ts
- mobile-client/package.json
- Hội Thánh PWA and device notifications
- audit-log-list.tsx
- @hookform/resolvers@^6.0.0
- compilerOptions
- vercel.json
- ui-interactions.test.ts
- README.md
- Authentication and access control
- worship-contributions.ts
- Architecture and code organization
- Worship programs: automatic email updates and phone-ready Viber drafts
- lucide-react@^0.468.0
- pwa-settings.tsx
- src/member-sync.ts
- @prisma/composer
- nodemailer
- Calendar, event email and Word export
- Supporting documentation
- dependencies
- Bầu cử / Election module
- visit-history.tsx
- scripts
- Local believer workbook fixture
- HttpError
- CalendarMonthViewProps
- dependencies
- overrides
- db.ts
- election-external-audit/api.ts
- queries.ts
- react-hook-form@^7.65.0
- local-election.ts
- auth-session.tsx
- audit
- otps.ts
- @tanstack/react-table@^8.21.0
- auth-contract.ts
- @vercel/functions
- scripts
- check-responsive-ui.mts
- merge-members.ts
- server/reception.ts
- zod@^4.0.0
- Persistent login
- dev.mjs
- index.tsx
- ElectionCandidate
- LoadingView
- public/sw.js
- ElectionTicket
- Church calendar, email groups, delivery and Word export
- public/pwa/sw.js
- core/pwa/sw.js
- electionApi
- AGENTS.md
- PersonCardProps
- members.ts
- migrate-local-database.mjs
- Local development
- src/schedules.ts
- election-results-metrics.tsx
- ElectionPageRoundContent.tsx
- use-member-shortcuts.ts
- Design system and development conventions
- database-performance.md
- CalendarListViewProps
- AuthState
- member-read-sync.md
- calendar-page.tsx
- CalendarToolbarProps
- Production loading performance
- grantScheduleLeader
- catalog.ts
- Button
- server/schedules.ts
- sync-production-to-local.mjs
- header
- generateReceptionSchedule
- src/department-members.ts
- copySchedule
- web-push
- SKILL.md
- Deployment and operations
- Notification center
- next
- local-database.ts
- Member-facing features

## God Nodes (most connected - your core abstractions)
1. `Button()` - 259 edges
2. `HttpError` - 238 edges
3. `apiRequest()` - 162 edges
4. `failure()` - 130 edges
5. `json()` - 116 edges
6. `withActor()` - 115 edges
7. `useAuth()` - 109 edges
8. `Dialog()` - 101 edges
9. `ErrorMessage()` - 91 edges
10. `cn()` - 83 edges

## Surprising Connections (you probably didn't know these)
- `4. Database (PostgreSQL, schema `church`)` --references--> `AccessRole`  [INFERRED]
  AGENTS.md → packages/core/src/auth-contract.ts
- `Durable jobs and after-commit work` --references--> `withActor()`  [INFERRED]
  docs/backend-development.md → apps/web-admin/lib/server/session.ts
- `Lists and SQL` --references--> `getSchedule()`  [INFERRED]
  docs/performance.md → apps/web-admin/lib/server/schedules.ts
- `Assigned normal-user access` --references--> `electionAdmin()`  [INFERRED]
  docs/election.md → packages/core/src/elections.ts
- `Follow an event save` --references--> `calendarApi()`  [INFERRED]
  docs/architecture.md → apps/web-admin/lib/server/calendar-api.ts

## Import Cycles
- None detected.

## Communities (156 total, 23 thin omitted)

### Community 1 - "http.ts"
Cohesion: 0.05
Nodes (92): GET(), runtime, Context, GET(), PATCH(), PUT(), runtime, POST() (+84 more)

### Community 2 - "roles.ts"
Cohesion: 0.08
Nodes (32): DELETE, GET(), mutate(), PATCH, POST, runtime, GET(), runtime (+24 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.11
Nodes (36): ReceptionCellTextarea(), saveReceptionImage(), ReceptionTable(), content(), errorCell(), ReceptionWorkloadSummary(), receptionWordLayout(), calendarWeekday() (+28 more)

### Community 4 - "client.ts"
Cohesion: 0.07
Nodes (45): castVote(), createElection(), downloadResults(), exportElectionBackup(), fetchCandidates(), fetchElection(), fetchElectionActivity(), fetchElections() (+37 more)

### Community 5 - "role-assign-dialog.tsx"
Cohesion: 0.12
Nodes (15): AssignTarget, Department, Field(), RoleAssignDialog(), RoleAssignForm(), Data, Permission, Role (+7 more)

### Community 6 - "restoreLocalReads"
Cohesion: 0.70
Nodes (4): deferred(), Component(), preload(), restoreLocalReads()

### Community 7 - "schedule-categories/route.ts"
Cohesion: 0.25
Nodes (9): GET(), PATCH(), runtime, GET(), POST(), runtime, configureScheduleCategory(), listSchedules() (+1 more)

### Community 8 - "query-keys.ts"
Cohesion: 0.10
Nodes (7): electionKeys, getCandidatesQueryOptions(), getElectionDetailQueryOptions(), getElectionListQueryOptions(), getRoundDetailQueryOptions(), getRoundResultsQueryOptions(), getScrutineersQueryOptions()

### Community 9 - "public-election/api.ts"
Cohesion: 0.10
Nodes (25): POST(), runtime, Context, GET, handler(), POST, runtime, addTiming() (+17 more)

### Community 10 - "ref_zod"
Cohesion: 0.13
Nodes (32): POST(), runtime, GET(), POST(), runtime, GET(), runtime, CalendarContributionInput (+24 more)

### Community 11 - "member-information.tsx"
Cohesion: 0.11
Nodes (22): formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), Option, ProfileChoiceList(), FieldEditor(), InlineMemberField() (+14 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.08
Nodes (62): draftKey(), ScheduleEditor(), download(), leaveEditor(), requestAction(), update(), ScheduleMenuAction, stableKey() (+54 more)

### Community 13 - "candidate-manager.tsx"
Cohesion: 0.09
Nodes (26): CandidateManager, post(), CandidateAddDialog(), CandidateEmptyState(), CandidateEmptyStateProps, CandidateFilterList(), CandidateFilterListProps, FilterMember (+18 more)

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.07
Nodes (29): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 17. Implementation boundaries and patterns, 1. Project Overview (+21 more)

### Community 15 - "member-table.tsx"
Cohesion: 0.08
Nodes (50): downloadCsv(), FilterChip, memberFilterChips(), ListControls(), ListPageHeader(), ListResultsSummary(), ListSearchToolbar(), MemberCardMenu() (+42 more)

### Community 16 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, esbuild@^0.28.2, sharp@^0.35.5, tailwindcss@^4.1.0, @tailwindcss/vite@^4.1.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8, @types/jsdom@^30.0.0 (+13 more)

### Community 17 - "use-elections.ts"
Cohesion: 0.09
Nodes (42): assignScrutineers(), configureRound(), fetchElectionAudit(), fetchOnlineTickets(), fetchRoundResults(), fetchScrutineers(), manualChecking(), mapAuditLogs() (+34 more)

### Community 18 - "scheduleApi"
Cohesion: 0.11
Nodes (24): GET(), runtime, GET(), runtime, GET(), runtime, Context, POST() (+16 more)

### Community 19 - "election-team-export-data.ts"
Cohesion: 0.25
Nodes (16): electionTeamExcel(), heading(), table(), ElectionTeamExport, electionTeamExportData(), teamExportDate(), teamStats(), teamTicketStatus() (+8 more)

### Community 20 - "actions.ts"
Cohesion: 0.17
Nodes (23): JoinInput, joinPublicElection(), publicElectionAction(), respond(), publicConnectionAccess(), publicElectionConnection(), publicBrowserCredential(), publicCredentialHash() (+15 more)

### Community 21 - "schemas.ts"
Cohesion: 0.05
Nodes (60): Filter navigation and age contract, Shared model, AgeBound, AgeRangeSchema, getAge(), localDateFormatter, audit(), historyActor() (+52 more)

### Community 22 - "Input"
Cohesion: 0.07
Nodes (31): AddResult, CandidateAddDialogProps, ElectionSettingsTabs(), ElectionSettingsTabsProps, SettingsResponse, SubTabId, fromConfig(), LocationSettingsForm() (+23 more)

### Community 23 - "useAuth"
Cohesion: 0.06
Nodes (66): 5.2 Mobile Client (`apps/mobile-client/src/`), App(), ApplicationSettings(), SettingsDestination, SettingsLink(), settingsPages, AuthFrame(), Draft (+58 more)

### Community 24 - "use-external-audit.ts"
Cohesion: 0.44
Nodes (6): deliverExternalAudit(), fetchExternalAuditStatus(), path(), reconcileExternalAudit(), ExternalAuditPanel(), useExternalAudit()

### Community 25 - "calendarApi"
Cohesion: 0.05
Nodes (46): GET(), runtime, GET(), runtime, GET(), runtime, DELETE(), runtime (+38 more)

### Community 26 - "src/calendar.ts"
Cohesion: 0.08
Nodes (36): EventEditor(), applyPreset(), EventPresetSelector(), GET(), runtime, exportCalendarPreview(), BulkEmailInput, CalendarDate (+28 more)

### Community 27 - "apiRequest"
Cohesion: 0.05
Nodes (64): AccountCredentials(), Notifications, AutoLoadMore(), CalendarExport(), Preview, CalendarContribution, CalendarReviewPage(), EmailGroupsPage() (+56 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "createElectionPolling"
Cohesion: 0.60
Nodes (6): createElectionPolling(), navigation(), refresh(), resume(), schedule(), stop()

### Community 31 - "ref_lucide_react"
Cohesion: 0.06
Nodes (47): ConnectionIssue(), FilterChips(), ListLoading(), ClientError(), roleLabels, statusLabels, MemberDetail(), DirectoryCards() (+39 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "exceljs"
Cohesion: 0.20
Nodes (6): exceljs@^4.4.0, react@^19.2.0, @tanstack/react-query@5.107.1, react, @tanstack/react-query, exceljs

### Community 34 - "calendar-page.tsx"
Cohesion: 0.12
Nodes (26): eventColor(), eventColors, weekdayLabels, CalendarListView(), CalendarMonthPreview(), CalendarMonthView(), CalendarExport, CalendarPage() (+18 more)

### Community 35 - "Architecture and integration guide"
Cohesion: 0.14
Nodes (14): API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Inline fields and department roles, Mobile member directory (+6 more)

### Community 36 - "authenticatedFetch"
Cohesion: 0.11
Nodes (18): download(), download(), downloadElectionFile(), openDocument(), download(), download(), printTeamMinutes(), ScrutineerExportKind (+10 more)

### Community 37 - "main.tsx"
Cohesion: 0.08
Nodes (14): PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem(), Slot, client, root (+6 more)

### Community 38 - "rules.ts"
Cohesion: 0.07
Nodes (8): calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), selectByMinimumThreshold(), selectTopCandidates(), ElectionProgress, ElectionRoundDetail

### Community 39 - "Button"
Cohesion: 0.06
Nodes (51): AnimatedSheetContent(), BOARD_POSITIONS, BoardPerson, BoardRoleEditor(), BoardYear, BoardYears(), fold(), ChangeDepartmentStatusDialog() (+43 more)

### Community 40 - "personnel/api.ts"
Cohesion: 0.11
Nodes (23): formatCsv(), MemberUpdateResult, getPersonnelMissions(), savePersonnelMissions(), personnelCollator, personnelCsv(), sortPersonnelDepartments(), groupOptions() (+15 more)

### Community 41 - "tickets/ticket-card.tsx"
Cohesion: 0.24
Nodes (9): TicketStatusBadge(), ticketStatusLabel(), TicketCandidateLine(), TicketCandidates(), TicketCard(), TicketCardData, copyTicketId(), TicketNumber() (+1 more)

### Community 42 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, prettier@^3.9.10, sharp@^0.35.5, tsx@^4.20.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.9.0 (+10 more)

### Community 43 - "core/package.json"
Cohesion: 0.13
Nodes (18): dependencies, react@^19.2.0, @tanstack/react-query@5.107.1, @tanstack/react-query-persist-client@^5.107.1, zod@^4.0.0, zustand@^5.0.0, exports, react (+10 more)

### Community 44 - "server/session.ts"
Cohesion: 0.10
Nodes (42): POST(), runtime, POST(), runtime, POST(), runtime, POST(), runtime (+34 more)

### Community 45 - "my-assignments.tsx"
Cohesion: 0.17
Nodes (19): assignmentResponsibilityLabel(), churchDay(), DayResponsibilities(), programTitle(), receptionSession(), responsibilityText(), normalizeName(), person() (+11 more)

### Community 46 - "parser.ts"
Cohesion: 0.15
Nodes (21): reportLinkDiagnostics(), DuplicateWorshipHymn, findDuplicateWorshipHymns(), HymnOccurrence, getMissingWorshipProgramFields(), hasWorshipValue(), keys, labelMap (+13 more)

### Community 47 - "server/elections.ts"
Cohesion: 0.11
Nodes (37): localTicket, reconcileElectionBackup(), electionBallotsSql, addSingleCandidate(), candidateList(), candidateSnapshot(), downloadCandidateTemplate(), rowSchema (+29 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 49 - "server/session.ts"
Cohesion: 0.16
Nodes (18): POST(), runtime, GET(), runtime, POST(), runtime, POST(), runtime (+10 more)

### Community 50 - "use-ticket-entry.ts"
Cohesion: 0.14
Nodes (16): CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), errorMessage(), useTicketEntry(), changeQuery(), command() (+8 more)

### Community 51 - "event-service.ts"
Cohesion: 0.13
Nodes (27): Context, GET(), PATCH(), runtime, GET(), POST(), runtime, CalendarCreateContext (+19 more)

### Community 52 - "LoadingView"
Cohesion: 0.11
Nodes (21): PublicCandidateList(), PublicCandidateSelection(), PublicSelectionTabs(), BallotActions(), BallotPreview(), CandidateResults(), commands, EntryInstructions() (+13 more)

### Community 53 - "worship-mention-textarea.tsx"
Cohesion: 0.14
Nodes (25): 5.1 Shared Core (`packages/core/src/`), EventResponsibilityBadges(), caretPosition(), mentionAt(), missingInformationContacts(), Trigger, WorshipMentionTextarea(), mentionSuggestions() (+17 more)

### Community 54 - "web-admin/package.json"
Cohesion: 0.14
Nodes (19): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+11 more)

### Community 55 - "election-header.tsx"
Cohesion: 0.18
Nodes (13): ElectionHeader(), ElectionHeaderProps, ElectionSelector(), ElectionSelectorProps, ElectionCard(), ElectionCardProps, ElectionListView(), ElectionListViewProps (+5 more)

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.08
Nodes (26): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Department-sourced reception verification — 9 November 2026, Editable reception table text — 9 November 2026, Editing and lifecycle (+18 more)

### Community 57 - "Church Member Management"
Cohesion: 0.06
Nodes (36): Membership, Administrative features, Applications and request flow, Architecture, Authentication and persistent sessions, Authentication endpoints, Backup, archival, and handoff, Church Member Management (+28 more)

### Community 58 - "worship-information.ts"
Cohesion: 0.06
Nodes (59): 5.3 Web Admin (`apps/web-admin/`), authorized(), comingWeekRange(), GET(), runtime, GET(), maxDuration, runtime (+51 more)

### Community 59 - "election-page.tsx"
Cohesion: 0.07
Nodes (32): ElectionPage, Audit(), AuditProps, Run, BackupImport(), ElectionPageBottomNav(), ElectionPageBottomNavProps, ElectionPage() (+24 more)

### Community 61 - "join-security.ts"
Cohesion: 0.24
Nodes (11): networkKey(), recordJoinNetworkFailure(), requireJoinNetworkAvailable(), attemptPublicElectionJoin(), lockError(), logAttempt(), publicRequestLocation(), PublicRequestLocation (+3 more)

### Community 62 - "use-public-election.ts"
Cohesion: 0.06
Nodes (50): isRetryablePublicError(), performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), publicErrorMessage(), publicRetryDelay(), readPublicElectionDevice() (+42 more)

### Community 63 - "public-election.ts"
Cohesion: 0.09
Nodes (21): electionDistanceMeters(), ElectionPoint, PUBLIC_DEFAULT_ACCURACY_METERS, PUBLIC_DEFAULT_RADIUS_METERS, PUBLIC_ELECTION_POLL_MS, PUBLIC_LOCATION_CHALLENGE_MS, PUBLIC_LOCATION_MAX_AGE_MS, PUBLIC_OTP_CARD_HEADER (+13 more)

### Community 64 - "mobile-client/package.json"
Cohesion: 0.08
Nodes (35): dependencies, @hookform/resolvers@^6.0.0, jsqr@^1.4.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@* (+27 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.14
Nodes (13): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+5 more)

### Community 66 - "audit-log-list.tsx"
Cohesion: 0.17
Nodes (22): AUDIT_FILTERS, auditFeed(), AuditFeedEntry, AuditFilter, AuditFeedList(), timestamp(), actions, ActivityLogs() (+14 more)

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

### Community 73 - "worship-contributions.ts"
Cohesion: 0.07
Nodes (47): Context, GET(), POST(), runtime, POST(), runtime, GET(), POST() (+39 more)

### Community 74 - "Architecture and code organization"
Cohesion: 0.20
Nodes (10): Architecture and code organization, Calendar module map, Follow an event save, Frontend boundaries, Further restructuring, Making your first change, Patterns used here, Read the project in this order (+2 more)

### Community 75 - "Worship programs: automatic email updates and phone-ready Viber drafts"
Cohesion: 0.18
Nodes (11): Current save behavior, Device verification, Email link compatibility and alternate labels, Failure handling and retries, Opening the email on a phone, Parsing and missing information, People-in-charge detection, Persistence and compatibility (+3 more)

### Community 77 - "pwa-settings.tsx"
Cohesion: 0.23
Nodes (12): OfflineBanner(), pushRegistrationError(), DeviceSettings(), enable(), inspect(), dismissedUntil(), notificationDismissedUntil(), PwaDeviceSettings() (+4 more)

### Community 78 - "src/member-sync.ts"
Cohesion: 0.14
Nodes (18): adminKinds, CachedPage, CachedRow, detailKinds, listKinds, memberKinds, removeMemberReads(), Cursor (+10 more)

### Community 79 - "@prisma/composer"
Cohesion: 0.32
Nodes (5): @prisma/composer-prisma-cloud@0.38.0, prisma@8.0.0-rc.33, prisma, @prisma/composer, @prisma/composer-prisma-cloud

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, argon2@^0.45.2, jose@^6.2.15, next-themes@^0.4.6, @org/core@*, @org/ui@*, pdfkit@^0.21.0, pg@^8.23.1 (+14 more)

### Community 84 - "Bầu cử / Election module"
Cohesion: 0.05
Nodes (41): Summary, API, Assigned normal-user access, Audit polling scope, Bầu cử / Election module, Complete polling lifecycle, Consolidated storage (migration 052), Edit and delete elections (+33 more)

### Community 85 - "visit-history.tsx"
Cohesion: 0.18
Nodes (16): DeleteHistoryEntry(), formatVisitDate(), HistoryEntryForm(), MemberNotes(), useMemberHistory(), VisitHistory(), useKeyboardScrollSpace(), blur() (+8 more)

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "HttpError"
Cohesion: 0.08
Nodes (58): Context, DELETE, GET(), mutate(), PATCH, POST, runtime, Context (+50 more)

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 92 - "db.ts"
Cohesion: 0.11
Nodes (19): MainContentProps, loadPublishedResponsibilities(), responsibilitiesForDates(), DatabasePoolSnapshot, DB, setting(), shared, createFollowupElection() (+11 more)

### Community 93 - "election-external-audit/api.ts"
Cohesion: 0.13
Nodes (29): externalAuditAction(), read(), deliverExternalAudit(), scheduleExternalAuditDelivery(), auditConfig(), AuditRow, auditUnavailable(), axiomRequest() (+21 more)

### Community 94 - "queries.ts"
Cohesion: 0.24
Nodes (11): 16. Common Conventions / Gotchas, usePersonnel(), listMembersCompact(), emptyDirectoryQuery, organizationActivityKey(), organizationMembersKey(), useOrganization(), useOrganizationMembers() (+3 more)

### Community 96 - "local-election.ts"
Cohesion: 0.13
Nodes (26): ElectionSync(), Action, append(), completed(), db(), digest(), exportElectionBackup(), localMeta() (+18 more)

### Community 97 - "auth-session.tsx"
Cohesion: 0.10
Nodes (40): advanceAuthEpoch(), ApiError, clearBrowserAuth(), clearRefreshRequest(), currentAuthBootstrap(), enableApiMode(), expire(), REAUTHENTICATION_MESSAGE (+32 more)

### Community 98 - "audit"
Cohesion: 0.33
Nodes (9): POST(), runtime, authorized(), GET(), runtime, currentChurchYear(), reassignChoirMemberships(), choirDepartmentForAge() (+1 more)

### Community 99 - "otps.ts"
Cohesion: 0.14
Nodes (14): DEVELOPMENT_ELECTION_PIN, decryptElectionOtp(), encryptElectionOtp(), encryptionKey(), generateElectionOtp(), BatchInput, publicElectionOtps(), Config (+6 more)

### Community 101 - "auth-contract.ts"
Cohesion: 0.11
Nodes (20): 6. Authentication & Permissions, CredentialSchema, runtime, AccessChangeSchema, CHOIR_DEPARTMENT_AGE_BANDS, AccessRoleSchema, canOpenBoardTeam(), canOpenLeaderTeam() (+12 more)

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.15
Nodes (17): demo, orgs, Tab, cdp(), check(), click(), clickText(), delay() (+9 more)

### Community 105 - "merge-members.ts"
Cohesion: 0.24
Nodes (10): POST(), runtime, blank(), fields, Ids, labels, MergeInput, MergePreviewInput (+2 more)

### Community 107 - "server/reception.ts"
Cohesion: 0.16
Nodes (19): editableDuty(), GET(), PUT(), runtime, POST(), runtime, previewReceptionMonth(), receptionTeam() (+11 more)

### Community 110 - "Persistent login"
Cohesion: 0.33
Nodes (6): Client example, Endpoint contract, Implementation, Limits and security rationale, Persistent login, Revocation and replay

### Community 111 - "dev.mjs"
Cohesion: 0.08
Nodes (15): localBelievers(), offlineShell(), children, launch(), require, root, stop(), root (+7 more)

### Community 112 - "index.tsx"
Cohesion: 0.05
Nodes (63): 5.4 UI Package (`packages/ui/src/`), CalendarToolbar(), useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey, WorshipDraft, Edit (+55 more)

### Community 113 - "ElectionCandidate"
Cohesion: 0.12
Nodes (24): BallotPreviewProps, CandidateList(), CandidateListProps, CandidateSelection(), CandidateSelectionProps, ScrutineerAssignmentProps, TicketEntryForm(), handleKeyDown() (+16 more)

### Community 114 - "LoadingView"
Cohesion: 0.18
Nodes (16): BottomNav(), BottomNavProps, ClosedStateView(), DraftStateView(), DraftStateViewProps, MainContent(), ManualTicketEntryPage(), RoundSelector() (+8 more)

### Community 115 - "public/sw.js"
Cohesion: 0.40
Nodes (4): ASSETS, destination(), SHELL_ASSETS, submit()

### Community 116 - "ElectionTicket"
Cohesion: 0.47
Nodes (3): TicketCardProps, TicketsListProps, ElectionTicket

### Community 117 - "Church calendar, email groups, delivery and Word export"
Cohesion: 0.17
Nodes (12): Built-in event presets, Church calendar, email groups, delivery and Word export, Database and APIs, Delivery states and recovery, Deployment and verification, Email calendar export to Ban Trình chiếu, Email groups, Event entry and parsing (+4 more)

### Community 120 - "electionApi"
Cohesion: 0.12
Nodes (17): Context, GET, handler(), POST, PUT, runtime, Context, GET (+9 more)

### Community 123 - "members.ts"
Cohesion: 0.09
Nodes (41): GET(), runtime, GET(), runtime, DELETE(), POST(), runtime, GET() (+33 more)

### Community 124 - "migrate-local-database.mjs"
Cohesion: 0.43
Nodes (6): args, connection(), localEnvFile, main(), restore(), runCapture()

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 126 - "src/schedules.ts"
Cohesion: 0.09
Nodes (24): sendEmail(), changes(), projectSession(), ReviewQueue(), back(), finish(), save(), update() (+16 more)

### Community 127 - "election-results-metrics.tsx"
Cohesion: 0.24
Nodes (10): MetricCard(), MetricCardProps, MetricsPanel(), MetricsPanelProps, ElectionMetricId, electionSummaryMetrics(), ElectionSummary, ElectionResultsMetrics() (+2 more)

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.10
Nodes (18): ActionsPanel(), ActionsPanelProps, ElectionPageRoundContent(), renderEntryContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps (+10 more)

### Community 130 - "use-member-shortcuts.ts"
Cohesion: 0.20
Nodes (16): memberShortcutKey(), MemberShortcuts, MemberShortcutScope, memory, parseMemberShortcuts(), readShortcutSnapshot(), recordMemberView(), subscribeMemberShortcuts() (+8 more)

### Community 134 - "Design system and development conventions"
Cohesion: 0.40
Nodes (5): Design system and development conventions, Loading views, Maintaining the system, System assessment, Visual ownership

### Community 135 - "database-performance.md"
Cohesion: 0.40
Nodes (4): Consolidation (migration 052), Local database performance review, Retired tables, Vercel connection failures (2026-12-02)

### Community 139 - "calendar-page.tsx"
Cohesion: 0.13
Nodes (41): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyCellChange, QuarterlyWorkTable(), cell(), saveScheduleImage() (+33 more)

### Community 141 - "Production loading performance"
Cohesion: 0.33
Nodes (5): Device cache, Lists and SQL, Production loading performance, Startup and navigation, Timing and later verification

### Community 143 - "grantScheduleLeader"
Cohesion: 0.43
Nodes (7): GET(), PATCH(), runtime, administrators(), grantScheduleLeader(), grantToken(), scheduleLeaders()

### Community 144 - "catalog.ts"
Cohesion: 0.24
Nodes (9): areas, DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, locations (+1 more)

### Community 146 - "Button"
Cohesion: 0.06
Nodes (40): CreateElectionDialog(), CreateElectionDialogProps, ElectionDetailView(), ElectionDetailViewProps, Run, ElectionListHeader(), ElectionListHeaderProps, ElectionTabs() (+32 more)

### Community 147 - "server/schedules.ts"
Cohesion: 0.16
Nodes (20): Context, POST(), runtime, Context, POST(), runtime, POST(), runtime (+12 more)

### Community 148 - "sync-production-to-local.mjs"
Cohesion: 0.38
Nodes (5): args, connection(), localEnvFile, main(), restore()

### Community 150 - "header"
Cohesion: 0.24
Nodes (9): GET(), runtime, GET(), runtime, getAssignedSchedule(), getNotifiedSchedule(), header(), hydrate() (+1 more)

### Community 151 - "generateReceptionSchedule"
Cohesion: 0.31
Nodes (8): generateReceptionSchedule(), add(), assign(), canSwapInto(), dayKey(), dutiesFor(), serviceKey(), defaultScheduleSettings()

### Community 153 - "src/department-members.ts"
Cohesion: 0.50
Nodes (3): DEPARTMENT_BULK_LIMIT, DepartmentMembershipBulkInput, memberIds

### Community 154 - "copySchedule"
Cohesion: 0.28
Nodes (7): Context, POST(), runtime, Context, POST(), runtime, copySchedule()

### Community 156 - "SKILL.md"
Cohesion: 0.50
Nodes (3): 1. Token-Saving Workflow, 2. Vite Project Conventions, 3. Mobile-First Web Standards

### Community 160 - "Deployment and operations"
Cohesion: 0.50
Nodes (4): Deployment and operations, Operational responsibilities, Release procedure, Runtime topology

### Community 162 - "Notification center"
Cohesion: 0.50
Nodes (3): Notification center, Sources and recipients, Storage and rollout

### Community 164 - "next"
Cohesion: 0.18
Nodes (5): metadata, viewport, config, next@^16.0.0, next

### Community 165 - "local-database.ts"
Cohesion: 0.28
Nodes (8): cluster, directory, envFile, exists(), log, main(), run(), socket

### Community 169 - "Member-facing features"
Cohesion: 0.40
Nodes (5): Confidential history, Directory and navigation, Filters, Member-facing features, Profile details and editing

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1060 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Button()` connect `Button` to `src/reception.ts`, `role-assign-dialog.tsx`, `member-information.tsx`, `src/quarterly-work.ts`, `candidate-manager.tsx`, `calendar-page.tsx`, `member-table.tsx`, `Input`, `useAuth`, `use-external-audit.ts`, `src/calendar.ts`, `apiRequest`, `ref_lucide_react`, `calendar-page.tsx`, `authenticatedFetch`, `main.tsx`, `Button`, `LoadingView`, `election-page.tsx`, `use-public-election.ts`, `pwa-settings.tsx`, `visit-history.tsx`, `local-election.ts`, `index.tsx`, `LoadingView`, `src/schedules.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `http.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.052 - nodes in this community are weakly interconnected._
- **Why does `HttpError` connect `HttpError` to `http.ts`, `roles.ts`, `schedule-categories/route.ts`, `public-election/api.ts`, `ref_zod`, `calendar-page.tsx`, `src/quarterly-work.ts`, `grantScheduleLeader`, `scheduleApi`, `server/schedules.ts`, `election-team-export-data.ts`, `actions.ts`, `header`, `calendarApi`, `src/calendar.ts`, `copySchedule`, `server/session.ts`, `server/elections.ts`, `server/session.ts`, `event-service.ts`, `worship-information.ts`, `join-security.ts`, `worship-contributions.ts`, `db.ts`, `election-external-audit/api.ts`, `audit`, `otps.ts`, `auth-contract.ts`, `merge-members.ts`, `server/reception.ts`, `electionApi`, `members.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `roles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08205128205128205 - nodes in this community are weakly interconnected._