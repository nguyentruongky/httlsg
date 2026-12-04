# Graph Report - church-management  (2026-12-04)

## Corpus Check
- 759 files · ~324,168 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .webmanifest 3, (none) 2, .example 1)

## Summary
- 3894 nodes · 12881 edges · 177 communities (162 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 250 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e754520c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Card
- http.ts
- schedule-export.ts
- src/reception.ts
- client.ts
- route-modules.tsx
- restoreLocalReads
- schedule-categories/route.ts
- query-keys.ts
- public-election/api.ts
- HttpError
- Input
- src/quarterly-work.ts
- candidate-manager.tsx
- Church Management Platform — Agent Documentation
- member-table.tsx
- devDependencies
- use-election-page.ts
- scheduleApi
- election-team-word.ts
- actions.ts
- schemas.ts
- location-settings-form.tsx
- client-router.ts
- domain/types.ts
- calendarApi
- ScrutineerManager
- apiRequest
- ui/package.json
- with
- scrutineer-page.tsx
- use-member-directory.ts
- scripts
- role-assign-dialog.tsx
- calendar-page.tsx
- Architecture and integration guide
- authenticatedFetch
- main.tsx
- rules.ts
- department-members.tsx
- src/index.ts
- tickets/ticket-card.tsx
- package.json
- core/package.json
- server/session.ts
- my-assignments.tsx
- parser.ts
- server/elections.ts
- import-believers.py
- worship-mention-textarea.tsx
- use-ticket-entry.ts
- event-presets.ts
- qr-entry.tsx
- people-in-charge/route.ts
- web-admin/package.json
- election-header.tsx
- Schedule & Ministry Assignment Management
- Church Member Management
- db.ts
- election-page.tsx
- public-election-page.tsx
- calendar-api.ts
- use-public-election.ts
- public-election.ts
- mobile-client/package.json
- Hội Thánh PWA and device notifications
- audit-log-list.tsx
- api/events/[id]/route.ts
- compilerOptions
- vercel.json
- ui-interactions.test.ts
- README.md
- Authentication and access control
- next
- Architecture and code organization
- Worship programs: automatic email updates and phone-ready Viber drafts
- public-worship-page.tsx
- useAuth
- src/member-sync.ts
- @prisma/composer
- matchEventResponsibilities
- Calendar, event email and Word export
- Supporting documentation
- web-admin/package.json
- Bầu cử / Election module
- ReceptionTable
- scripts
- Local believer workbook fixture
- capacity.ts
- CalendarMonthViewProps
- dependencies
- overrides
- createElectionPolling
- election-external-audit/api.ts
- query-persistence.ts
- local-database.ts
- local-election.ts
- auth-session.tsx
- ref_zod
- otp-document.ts
- local-schedule-drafts.ts
- auth-contract.ts
- directory.ts
- scripts
- check-responsive-ui.mts
- api/elections/[[...path]]/route.ts
- server/reception.ts
- login-form.tsx
- use-workspace-route.ts
- Persistent login
- vite.config.ts
- index.tsx
- ElectionCandidate
- public/elections/[[...path]]/route.ts
- public/sw.js
- public/api.ts
- Church calendar, email groups, delivery and Word export
- public/pwa/sw.js
- core/pwa/sw.js
- department-board.ts
- AGENTS.md
- PersonCardProps
- members.ts
- ReviewQueue
- Local development
- src/schedules.ts
- election-results-metrics.tsx
- ElectionPageRoundContent.tsx
- use-member-shortcuts.ts
- migrate-local-database.mjs
- Design system and development conventions
- database-performance.md
- CalendarListViewProps
- AuthState
- member-read-sync.md
- calendar-page.tsx
- calendar-toolbar.tsx
- Production loading performance
- createWorshipViberDraftLink
- grantScheduleLeader
- catalog.ts
- rounds/[[...path]]/route.ts
- Button
- server/schedules.ts
- connection-check.ts
- tickets/[[...path]]/route.ts
- my-assignments/[id]/route.ts
- generateReceptionSchedule
- day-responsibilities.tsx
- src/department-members.ts
- copySchedule
- push-keys.mjs
- SKILL.md
- join-card.tsx
- composeWorshipInformationRequest
- pwa-assets.mjs
- election-geocoding/route.ts
- local-data.ts
- Notification center
- exportCalendarPreview
- calendar-immediate-mail.ts
- ref_node_path
- my-notifications/schedules/[id]/route.ts
- getLocalDataset
- failures/route.ts
- Member-facing features
- Schedule & Ministry Assignment Management
- api/notifications/route.ts
- schedule-members/route.ts
- worship-viber-drafts/[id]/retry/route.ts
- Pages and API reference
- JsonRequestOptions
- search.ts

## God Nodes (most connected - your core abstractions)
1. `Button()` - 261 edges
2. `HttpError` - 239 edges
3. `apiRequest()` - 162 edges
4. `failure()` - 130 edges
5. `json()` - 116 edges
6. `withActor()` - 115 edges
7. `useAuth()` - 109 edges
8. `Dialog()` - 103 edges
9. `ErrorMessage()` - 91 edges
10. `Input()` - 84 edges

## Surprising Connections (you probably didn't know these)
- `4. Database (PostgreSQL, schema `church`)` --references--> `AccessRole`  [INFERRED]
  AGENTS.md → packages/core/src/auth-contract.ts
- `Durable jobs and after-commit work` --references--> `withActor()`  [INFERRED]
  docs/backend-development.md → apps/web-admin/lib/server/session.ts
- `Lists and SQL` --references--> `getSchedule()`  [INFERRED]
  docs/performance.md → apps/web-admin/lib/server/schedules.ts
- `Location and integrity` --references--> `publicRequestLocation()`  [INFERRED]
  docs/public-elections.md → apps/web-admin/lib/server/public-election/request-location.ts
- `Registration troubleshooting` --references--> `subscribe()`  [INFERRED]
  docs/pwa.md → apps/mobile-client/src/client-router.ts

## Import Cycles
- None detected.

## Communities (177 total, 15 thin omitted)

### Community 0 - "Card"
Cohesion: 0.10
Nodes (34): 5.1 Shared Core (`packages/core/src/`), 5.4 UI Package (`packages/ui/src/`), Draft, SavedDraft(), WorshipViberDraftPage(), MemberTable(), TaskCard(), Heading() (+26 more)

### Community 1 - "http.ts"
Cohesion: 0.05
Nodes (111): POST(), GET(), runtime, Context, GET(), PATCH(), PUT(), runtime (+103 more)

### Community 2 - "schedule-export.ts"
Cohesion: 0.15
Nodes (27): ReceptionCellTextarea(), saveReceptionImage(), ReceptionTable(), content(), errorCell(), QUARTERLY_WORD_COLUMNS, quarterlyWordFontSize(), lines() (+19 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.11
Nodes (34): ReceptionWorkloadSummary(), draftKey(), ScheduleEditor(), download(), requestAction(), update(), ScheduleMenuAction, stableKey() (+26 more)

### Community 4 - "client.ts"
Cohesion: 0.07
Nodes (53): assignScrutineers(), castVote(), configureRound(), createElection(), downloadResults(), exportElectionBackup(), fetchCandidates(), fetchElection() (+45 more)

### Community 5 - "route-modules.tsx"
Cohesion: 0.12
Nodes (22): DepartmentManagement(), assignmentsModule, calendarModule, departmentDetailModule, departmentsModule, directoryModule, emailGroupsModule, eventModule (+14 more)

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
Cohesion: 0.18
Nodes (13): addTiming(), context, Metrics, handlePublicElectionApi(), getDeviceIdentifier(), networkKey(), recordJoinNetworkFailure(), requireJoinNetworkAvailable() (+5 more)

### Community 10 - "HttpError"
Cohesion: 0.07
Nodes (77): 5.3 Web Admin (`apps/web-admin/`), GET(), runtime, GET(), Context, GET(), POST(), runtime (+69 more)

### Community 11 - "Input"
Cohesion: 0.08
Nodes (30): formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), Option, ProfileChoiceList(), AddResult, CandidateAddDialog() (+22 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.13
Nodes (40): checkQuarterlyWork(), quarterlyDirectoryMembers(), quarterlyReceptionUnavailableDays(), quarterlyRosterMembers(), receptionTextMembers(), resolveQuarterlyText(), scheduledPeople(), validateQuarterlyConflicts() (+32 more)

### Community 13 - "candidate-manager.tsx"
Cohesion: 0.09
Nodes (26): CandidateManager, post(), CandidateEmptyState(), CandidateEmptyStateProps, CandidateFilterList(), CandidateFilterListProps, FilterMember, CandidateDropPosition (+18 more)

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.07
Nodes (30): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 16. Common Conventions / Gotchas, 17. Implementation boundaries and patterns (+22 more)

### Community 15 - "member-table.tsx"
Cohesion: 0.12
Nodes (21): FilterChip, memberFilterChips(), FilterRow(), Selection(), SelectionList(), ageRangeLabel(), emptyMemberFilters, MemberFilters() (+13 more)

### Community 16 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, esbuild@^0.28.2, sharp@^0.35.5, tailwindcss@^4.1.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8, @types/jsdom@^30.0.0, @types/qrcode@^1.5.6 (+7 more)

### Community 17 - "use-election-page.ts"
Cohesion: 0.22
Nodes (16): canCheckElection(), canUserAccessElection(), canUserAdminElection(), useElectionPage(), useResultsView(), useRoundManagement(), useScrutineerPage(), useTicketEntry() (+8 more)

### Community 18 - "scheduleApi"
Cohesion: 0.10
Nodes (25): GET(), runtime, GET(), runtime, Context, POST(), runtime, Context (+17 more)

### Community 19 - "election-team-word.ts"
Cohesion: 0.26
Nodes (15): electionTeamExcel(), heading(), table(), ElectionTeamExport, teamExportDate(), teamStats(), teamTicketStatus(), teamMinutes() (+7 more)

### Community 20 - "actions.ts"
Cohesion: 0.12
Nodes (29): JoinInput, joinPublicElection(), publicElectionAction(), respond(), publicConnectionAccess(), publicElectionConnection(), publicBrowserCredential(), publicCredentialHash() (+21 more)

### Community 21 - "schemas.ts"
Cohesion: 0.08
Nodes (31): Shared model, audit(), historyActor(), memory, orgs, Snapshot, Activity, ActivitySchema (+23 more)

### Community 22 - "location-settings-form.tsx"
Cohesion: 0.15
Nodes (13): currentElectionLocation(), fromConfig(), LocationSettingsForm(), locate(), save(), VenueAddressSearch(), VenuePreview(), VenueRadius() (+5 more)

### Community 23 - "client-router.ts"
Cohesion: 0.13
Nodes (32): currentClientPath(), goBackClient(), historyPosition, isNativeHistoryNavigation(), listeners, navigateClient(), commit(), notify() (+24 more)

### Community 24 - "domain/types.ts"
Cohesion: 0.10
Nodes (21): TicketCardProps, TicketsListProps, canUserAccessElection(), canUserAdminElection(), CastVoteInput, ConfigureRoundInput, ElectionAuditLog, ElectionBackup (+13 more)

### Community 25 - "calendarApi"
Cohesion: 0.10
Nodes (21): DELETE(), runtime, Context, DELETE(), GET(), PATCH(), runtime, POST() (+13 more)

### Community 26 - "ScrutineerManager"
Cohesion: 0.33
Nodes (3): ScrutineerManager(), addPerson(), change()

### Community 27 - "apiRequest"
Cohesion: 0.07
Nodes (72): AccountCredentials(), AnimatedSheetContent(), CalendarExport(), sendEmail(), Preview, CalendarContribution, CalendarReviewPage(), EmailGroupsPage() (+64 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "scrutineer-page.tsx"
Cohesion: 0.11
Nodes (22): BottomNav(), BottomNavProps, ClosedStateView(), ClosedStateViewProps, DraftStateView(), DraftStateViewProps, ManualTicketEntryPage(), RoundSelector() (+14 more)

### Community 31 - "use-member-directory.ts"
Cohesion: 0.10
Nodes (32): FilterChips(), ClientError(), roleLabels, statusLabels, MemberDetail(), DirectoryCards(), DirectoryLoading(), DirectoryPagination() (+24 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "role-assign-dialog.tsx"
Cohesion: 0.16
Nodes (10): AssignRoleEntry, AssignTarget, Department, Field(), RoleAssignDialog(), RoleAssignForm(), ScheduleAssignmentHint(), scheduleRules (+2 more)

### Community 34 - "calendar-page.tsx"
Cohesion: 0.08
Nodes (38): eventColor(), eventColors, weekdayLabels, CalendarListView(), CalendarMonthPreview(), CalendarMonthView(), CalendarExport, CalendarPage() (+30 more)

### Community 35 - "Architecture and integration guide"
Cohesion: 0.14
Nodes (14): API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Inline fields and department roles, Mobile member directory (+6 more)

### Community 36 - "authenticatedFetch"
Cohesion: 0.11
Nodes (18): download(), download(), downloadElectionFile(), openDocument(), download(), post(), Results(), ResultsProps (+10 more)

### Community 37 - "main.tsx"
Cohesion: 0.11
Nodes (8): client, root, start(), PageErrorBoundary, Context, InstallEvent, PwaRoot(), PwaState

### Community 38 - "rules.ts"
Cohesion: 0.07
Nodes (8): calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), selectByMinimumThreshold(), selectTopCandidates(), ElectionProgress, ElectionRoundDetail

### Community 39 - "department-members.tsx"
Cohesion: 0.08
Nodes (32): BOARD_POSITIONS, BoardPerson, BoardYear, BoardYears(), fold(), DepartmentMemberCards(), DepartmentMembers(), MoveDepartmentMembersDialog() (+24 more)

### Community 40 - "src/index.ts"
Cohesion: 0.06
Nodes (48): downloadCsv(), formatCsv(), Page, useDepartmentRoster(), ListControls(), ListPageHeader(), ListResultsSummary(), ListSearchToolbar() (+40 more)

### Community 41 - "tickets/ticket-card.tsx"
Cohesion: 0.23
Nodes (10): TicketStatusBadge(), ticketStatusLabel(), TicketCandidateLine(), TicketCandidates(), TicketCardAction(), TicketCard(), TicketCardData, copyTicketId() (+2 more)

### Community 42 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, prettier@^3.9.10, sharp@^0.35.5, tsx@^4.20.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.9.0 (+10 more)

### Community 43 - "core/package.json"
Cohesion: 0.13
Nodes (18): dependencies, react@^19.2.0, @tanstack/react-query@5.107.1, @tanstack/react-query-persist-client@^5.107.1, zod@^4.0.0, zustand@^5.0.0, exports, react (+10 more)

### Community 44 - "server/session.ts"
Cohesion: 0.10
Nodes (37): POST(), runtime, POST(), runtime, POST(), runtime, findAccountIdentity(), ProfileIdentity (+29 more)

### Community 45 - "my-assignments.tsx"
Cohesion: 0.25
Nodes (11): assignmentResponsibilityLabel(), Assignment, assignmentEvent(), googleCalendarUrl(), saveAssignmentToCalendar(), calendarFile(), CalendarFileEvent, CalendarFileEventSchema (+3 more)

### Community 46 - "parser.ts"
Cohesion: 0.21
Nodes (15): DuplicateWorshipHymn, HymnOccurrence, getMissingWorshipProgramFields(), hasWorshipValue(), keys, labelMap, normalize(), parseWorshipProgram() (+7 more)

### Community 47 - "server/elections.ts"
Cohesion: 0.07
Nodes (53): electionApi(), localTicket, reconcileElectionBackup(), electionBallotsSql, addSingleCandidate(), candidateList(), candidateSnapshot(), downloadCandidateTemplate() (+45 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 49 - "worship-mention-textarea.tsx"
Cohesion: 0.27
Nodes (13): caretPosition(), mentionAt(), missingInformationContacts(), Trigger, WorshipMentionTextarea(), detectWorshipWorkerCategories(), normalizeWorshipWorkerText(), prependWorkerMentions() (+5 more)

### Community 50 - "use-ticket-entry.ts"
Cohesion: 0.15
Nodes (15): CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), EntryProps, errorMessage(), useTicketEntry(), changeQuery() (+7 more)

### Community 51 - "event-presets.ts"
Cohesion: 0.24
Nodes (11): EventPresetSelector(), clock(), isValidEventTime(), parseEventText(), parseEventTime(), defaultEventPreset(), EventPreset, EventPresetContext (+3 more)

### Community 52 - "qr-entry.tsx"
Cohesion: 0.21
Nodes (13): BallotActions(), BallotPreview(), CandidateResults(), commands, EntryInstructions(), EntrySearch(), verifyScrutineerOtp(), ScrutineerQrEntry() (+5 more)

### Community 53 - "people-in-charge/route.ts"
Cohesion: 0.67
Nodes (3): GET(), runtime, worshipPeopleInCharge()

### Community 54 - "web-admin/package.json"
Cohesion: 0.12
Nodes (17): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+9 more)

### Community 55 - "election-header.tsx"
Cohesion: 0.24
Nodes (9): ElectionHeader(), ElectionHeaderProps, ElectionSelector(), ElectionSelectorProps, ElectionPageHeader(), ElectionPageHeaderProps, Election, ELECTION_PHASE_LABELS (+1 more)

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.08
Nodes (26): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Department-sourced reception verification — 9 November 2026, Editable reception table text — 9 November 2026, Editing and lifecycle (+18 more)

### Community 57 - "Church Member Management"
Cohesion: 0.06
Nodes (31): Membership, Administrative features, Applications and request flow, Architecture, Authentication and persistent sessions, Backup, archival, and handoff, Church Member Management, Contents (+23 more)

### Community 58 - "db.ts"
Cohesion: 0.05
Nodes (84): authorized(), comingWeekRange(), GET(), runtime, GET(), runtime, GET(), runtime (+76 more)

### Community 59 - "election-page.tsx"
Cohesion: 0.09
Nodes (24): ElectionPage, Audit(), BackupImport(), ElectionPageBottomNav(), ElectionPage(), errorMessage(), post(), Run (+16 more)

### Community 60 - "public-election-page.tsx"
Cohesion: 0.13
Nodes (14): PublicCandidateList(), PublicCandidateSelection(), CheckResult, PublicConnectionCheck(), flushPublicConnectionReports(), sendReport(), ElectionEligibilityError(), PublicLocationCard() (+6 more)

### Community 61 - "calendar-api.ts"
Cohesion: 0.14
Nodes (10): GET(), runtime, POST(), runtime, GET(), runtime, PATCH(), runtime (+2 more)

### Community 62 - "use-public-election.ts"
Cohesion: 0.15
Nodes (16): publicErrorMessage(), readPublicElectionDevice(), key(), readPublicDraft(), storePublicDraft(), INELIGIBLE_ERROR_CODES, initialId(), initialPin() (+8 more)

### Community 63 - "public-election.ts"
Cohesion: 0.07
Nodes (27): ELECTION_OTP_ALPHABET, ELECTION_OTP_LENGTH, ELECTION_OTP_PATTERN, ElectionOtpSchema, electionDistanceMeters(), ElectionPoint, PUBLIC_CONNECTION_REASON_LABELS, PUBLIC_DEFAULT_ACCURACY_METERS (+19 more)

### Community 64 - "mobile-client/package.json"
Cohesion: 0.08
Nodes (37): dependencies, @hookform/resolvers@^6.0.0, jsqr@^1.4.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@* (+29 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.13
Nodes (14): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+6 more)

### Community 66 - "audit-log-list.tsx"
Cohesion: 0.16
Nodes (20): AUDIT_FILTERS, auditFeed(), AuditFeedEntry, AuditFilter, AuditFeedList(), timestamp(), actions, ActivityLogs() (+12 more)

### Community 67 - "api/events/[id]/route.ts"
Cohesion: 0.17
Nodes (12): POST(), runtime, Context, DELETE(), GET(), PATCH(), runtime, GET() (+4 more)

### Community 68 - "compilerOptions"
Cohesion: 0.07
Nodes (23): extends, include, compilerOptions, incremental, plugins, exclude, extends, include (+15 more)

### Community 69 - "vercel.json"
Cohesion: 0.17
Nodes (11): crons, framework, rewrites, root, rewrites, $schema, services, mobile-client (+3 more)

### Community 70 - "ui-interactions.test.ts"
Cohesion: 0.11
Nodes (5): jsdom@^26.1.0, container, dom, root, jsdom

### Community 71 - "README.md"
Cohesion: 0.20
Nodes (4): Calendar server feature, Account access, Nhân sự Hội Thánh, Admin profile merging

### Community 72 - "Authentication and access control"
Cohesion: 0.17
Nodes (12): API surface, Authentication and access control, Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Permission matrix, Prepared local database (+4 more)

### Community 73 - "next"
Cohesion: 0.12
Nodes (12): GET(), POST(), runtime, POST(), runtime, metadata, viewport, sendSavedCalendarEvent() (+4 more)

### Community 74 - "Architecture and code organization"
Cohesion: 0.20
Nodes (10): Architecture and code organization, Calendar module map, Follow an event save, Frontend boundaries, Further restructuring, Making your first change, Patterns used here, Read the project in this order (+2 more)

### Community 75 - "Worship programs: automatic email updates and phone-ready Viber drafts"
Cohesion: 0.18
Nodes (11): Current save behavior, Device verification, Email link compatibility and alternate labels, Failure handling and retries, Opening the email on a phone, Parsing and missing information, People-in-charge detection, Persistence and compatibility (+3 more)

### Community 76 - "public-worship-page.tsx"
Cohesion: 0.19
Nodes (10): applyPreset(), PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem(), Slot, publicWorshipModule (+2 more)

### Community 77 - "useAuth"
Cohesion: 0.07
Nodes (38): Notifications, AutoLoadMore(), ConnectionIssue(), AuditProps, Run, BackupImportProps, post(), Run (+30 more)

### Community 78 - "src/member-sync.ts"
Cohesion: 0.14
Nodes (18): adminKinds, CachedPage, CachedRow, detailKinds, listKinds, memberKinds, removeMemberReads(), Cursor (+10 more)

### Community 79 - "@prisma/composer"
Cohesion: 0.32
Nodes (5): @prisma/composer-prisma-cloud@0.38.0, prisma@8.0.0-rc.33, prisma, @prisma/composer, @prisma/composer-prisma-cloud

### Community 80 - "matchEventResponsibilities"
Cohesion: 0.25
Nodes (8): EventResponsibilityBadges(), EventResponsibilityMatch, EventResponsiblePerson, matchEventResponsibilities(), append(), normalize(), roles, useLocalWorshipPeopleInCharge()

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "web-admin/package.json"
Cohesion: 0.07
Nodes (42): dependencies, argon2@^0.45.2, docx@9.5.1, exceljs@^4.4.0, @hookform/resolvers@^6.0.0, jose@^6.2.15, lucide-react@^0.468.0, next-themes@^0.4.6 (+34 more)

### Community 84 - "Bầu cử / Election module"
Cohesion: 0.05
Nodes (41): Summary, API, Assigned normal-user access, Audit polling scope, Bầu cử / Election module, Complete polling lifecycle, Consolidated storage (migration 052), Edit and delete elections (+33 more)

### Community 85 - "ReceptionTable"
Cohesion: 0.52
Nodes (6): useKeyboardScrollSpace(), blur(), focus(), restore(), schedule(), update()

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "capacity.ts"
Cohesion: 0.27
Nodes (9): Capacity, publicElectionBusy(), setting(), shared, Waiter, withPublicElectionCapacity(), cancel(), cleanup() (+1 more)

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 92 - "createElectionPolling"
Cohesion: 0.29
Nodes (8): electionApi, localElection, createElectionPolling(), navigation(), refresh(), resume(), schedule(), stop()

### Community 93 - "election-external-audit/api.ts"
Cohesion: 0.09
Nodes (38): deliverExternalAudit(), fetchExternalAuditStatus(), path(), reconcileExternalAudit(), ExternalAuditPanel(), useExternalAudit(), GET(), maxDuration (+30 more)

### Community 94 - "query-persistence.ts"
Cohesion: 0.19
Nodes (17): useCalendarResponsibilities(), startTiming(), allowed(), allowedRoots, clearPersistedReads(), database(), durableQuery(), DurableRead (+9 more)

### Community 95 - "local-database.ts"
Cohesion: 0.28
Nodes (8): cluster, directory, envFile, exists(), log, main(), run(), socket

### Community 96 - "local-election.ts"
Cohesion: 0.14
Nodes (28): Action, append(), completed(), db(), digest(), exportElectionBackup(), localMeta(), LocalTicket (+20 more)

### Community 97 - "auth-session.tsx"
Cohesion: 0.18
Nodes (22): advanceAuthEpoch(), clearBrowserAuth(), clearRefreshRequest(), currentAuthBootstrap(), enableApiMode(), expire(), REAUTHENTICATION_MESSAGE, refreshRequestId() (+14 more)

### Community 98 - "ref_zod"
Cohesion: 0.15
Nodes (18): runtime, authorized(), GET(), runtime, currentChurchYear(), reassignChoirMemberships(), authorize(), blank() (+10 more)

### Community 100 - "local-schedule-drafts.ts"
Cohesion: 0.43
Nodes (7): leaveEditor(), clearLocalScheduleDrafts(), key(), LocalScheduleDraftSchema, removeLocalScheduleDraft(), storage(), writeLocalScheduleDraft()

### Community 101 - "auth-contract.ts"
Cohesion: 0.15
Nodes (16): 6. Authentication & Permissions, canOpenBoardTeam(), canOpenLeaderTeam(), CreateAccountSchema, departmentScopedRoles, hasBoardRole(), hasLeaderRole(), IdentifierSchema (+8 more)

### Community 102 - "directory.ts"
Cohesion: 0.11
Nodes (22): Filter navigation and age contract, AgeBound, AgeRangeSchema, getAge(), localDateFormatter, isApiMode(), viewerId, all() (+14 more)

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.22
Nodes (14): cdp(), check(), click(), clickText(), delay(), departments, evaluate(), fixture (+6 more)

### Community 105 - "api/elections/[[...path]]/route.ts"
Cohesion: 0.29
Nodes (6): Context, GET, handler(), POST, PUT, runtime

### Community 107 - "server/reception.ts"
Cohesion: 0.17
Nodes (18): editableDuty(), GET(), PUT(), runtime, POST(), runtime, previewReceptionMonth(), receptionTeam() (+10 more)

### Community 108 - "login-form.tsx"
Cohesion: 0.32
Nodes (9): AuthFrame(), dismissKeyboard(), ClientAuthGate(), LoginForm(), LoginPage(), PageLoading(), PasswordSetupForm(), PasswordSetupPage() (+1 more)

### Community 109 - "use-workspace-route.ts"
Cohesion: 0.24
Nodes (12): 5.2 Mobile Client (`apps/mobile-client/src/`), App(), currentClientSearch(), isHistoryNavigation(), useClientSearch(), useWorkspaceRoute(), WorkspaceRoute, useWorkspaceScroll() (+4 more)

### Community 110 - "Persistent login"
Cohesion: 0.33
Nodes (6): Client example, Endpoint contract, Implementation, Limits and security rationale, Persistent login, Revocation and replay

### Community 111 - "vite.config.ts"
Cohesion: 0.17
Nodes (8): @tailwindcss/vite@^4.1.0, vite@^6.4.0, @vitejs/plugin-react@^4.7.0, localBelievers(), offlineShell(), @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 112 - "index.tsx"
Cohesion: 0.04
Nodes (68): ApplicationSettings(), SettingsDestination, SettingsLink(), settingsPages, DepartmentMembersToolbar(), DepartmentMembersState, DepartmentMenu(), ElectionPageBottomNavProps (+60 more)

### Community 113 - "ElectionCandidate"
Cohesion: 0.12
Nodes (24): BallotPreviewProps, CandidateList(), CandidateListProps, CandidateSelection(), CandidateSelectionProps, ScrutineerAssignmentProps, TicketEntryForm(), handleKeyDown() (+16 more)

### Community 114 - "public/elections/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (6): Context, GET, handler(), POST, runtime, publicElectionApi()

### Community 115 - "public/sw.js"
Cohesion: 0.40
Nodes (4): ASSETS, destination(), SHELL_ASSETS, submit()

### Community 116 - "public/api.ts"
Cohesion: 0.25
Nodes (12): isRetryablePublicError(), performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), publicRetryDelay(), retryPublicElectionRequest(), waitForPublicRetry() (+4 more)

### Community 117 - "Church calendar, email groups, delivery and Word export"
Cohesion: 0.15
Nodes (13): Built-in event presets, Church calendar, email groups, delivery and Word export, Database and APIs, Delivery states and recovery, Deployment and verification, Email calendar export to Ban Trình chiếu, Email groups, Event entry and parsing (+5 more)

### Community 120 - "department-board.ts"
Cohesion: 0.12
Nodes (27): Context, DELETE, PATCH, POST, runtime, authorize(), BoardMember, canonical() (+19 more)

### Community 123 - "members.ts"
Cohesion: 0.04
Nodes (87): DELETE, PATCH, POST, runtime, GET(), runtime, GET(), runtime (+79 more)

### Community 124 - "ReviewQueue"
Cohesion: 0.16
Nodes (19): changes(), Edit, LocalSession, projectSession(), ReviewChange, ReviewQueue(), back(), finish() (+11 more)

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 126 - "src/schedules.ts"
Cohesion: 0.14
Nodes (14): copyScheduleDraft(), days(), fields, ScheduleCategoryId, ScheduleCopyInput, ScheduleCreate, ScheduleDuty, ScheduleEvent (+6 more)

### Community 127 - "election-results-metrics.tsx"
Cohesion: 0.24
Nodes (10): MetricCard(), MetricCardProps, MetricsPanel(), MetricsPanelProps, ElectionMetricId, electionSummaryMetrics(), ElectionSummary, ElectionResultsMetrics() (+2 more)

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.10
Nodes (18): ActionsPanel(), ActionsPanelProps, ElectionPageRoundContent(), renderEntryContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps (+10 more)

### Community 130 - "use-member-shortcuts.ts"
Cohesion: 0.21
Nodes (16): memberShortcutKey(), MemberShortcuts, MemberShortcutScope, memory, parseMemberShortcuts(), readShortcutSnapshot(), recordMemberView(), subscribeMemberShortcuts() (+8 more)

### Community 133 - "migrate-local-database.mjs"
Cohesion: 0.43
Nodes (6): args, connection(), localEnvFile, main(), restore(), runCapture()

### Community 134 - "Design system and development conventions"
Cohesion: 0.40
Nodes (5): Design system and development conventions, Loading views, Maintaining the system, System assessment, Visual ownership

### Community 135 - "database-performance.md"
Cohesion: 0.40
Nodes (4): Consolidation (migration 052), Local database performance review, Retired tables, Vercel connection failures (2026-12-02)

### Community 139 - "calendar-page.tsx"
Cohesion: 0.17
Nodes (28): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyCellChange, QuarterlyWorkTable(), cell(), saveScheduleImage() (+20 more)

### Community 140 - "calendar-toolbar.tsx"
Cohesion: 0.23
Nodes (9): CalendarToolbar(), CalendarToolbarProps, useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey, WorshipDraft, canViewSchedules() (+1 more)

### Community 141 - "Production loading performance"
Cohesion: 0.33
Nodes (5): Device cache, Lists and SQL, Production loading performance, Startup and navigation, Timing and later verification

### Community 142 - "createWorshipViberDraftLink"
Cohesion: 0.53
Nodes (5): reportLinkDiagnostics(), createWorshipViberDraftLink(), createWorshipViberRecipientLink(), encodeQueryValue(), getWorshipViberDiagnostics()

### Community 143 - "grantScheduleLeader"
Cohesion: 0.43
Nodes (7): GET(), PATCH(), runtime, administrators(), grantScheduleLeader(), grantToken(), scheduleLeaders()

### Community 144 - "catalog.ts"
Cohesion: 0.32
Nodes (7): DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, sortDepartments()

### Community 145 - "rounds/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (5): Context, GET, handler(), POST, runtime

### Community 146 - "Button"
Cohesion: 0.09
Nodes (28): ElectionCard(), ElectionCardProps, ElectionDetailView(), ElectionDetailViewProps, Run, ElectionListHeader(), ElectionListHeaderProps, ElectionListView() (+20 more)

### Community 147 - "server/schedules.ts"
Cohesion: 0.17
Nodes (21): Context, POST(), runtime, POST(), runtime, queueScheduleNotifications(), assignmentDepartments(), header() (+13 more)

### Community 148 - "connection-check.ts"
Cohesion: 0.23
Nodes (9): activeChecks, checkPublicElectionConnection(), errorReason(), flushAllPublicConnectionReports(), key(), queue(), readQueue(), remove() (+1 more)

### Community 149 - "tickets/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (5): Context, GET, handler(), POST, runtime

### Community 150 - "my-assignments/[id]/route.ts"
Cohesion: 0.67
Nodes (3): GET(), runtime, getAssignedSchedule()

### Community 151 - "generateReceptionSchedule"
Cohesion: 0.31
Nodes (8): generateReceptionSchedule(), add(), assign(), canSwapInto(), dayKey(), dutiesFor(), serviceKey(), defaultScheduleSettings()

### Community 152 - "day-responsibilities.tsx"
Cohesion: 0.36
Nodes (9): churchDay(), DayResponsibilities(), programTitle(), receptionSession(), responsibilityText(), normalizeName(), person(), sessionOrder() (+1 more)

### Community 153 - "src/department-members.ts"
Cohesion: 0.50
Nodes (3): DEPARTMENT_BULK_LIMIT, DepartmentMembershipBulkInput, memberIds

### Community 154 - "copySchedule"
Cohesion: 0.28
Nodes (7): Context, POST(), runtime, Context, POST(), runtime, copySchedule()

### Community 155 - "push-keys.mjs"
Cohesion: 0.33
Nodes (5): web-push@^4.0.0, web-push, path, privateExists, publicExists

### Community 156 - "SKILL.md"
Cohesion: 0.50
Nodes (3): 1. Token-Saving Workflow, 2. Vite Project Conventions, 3. Mobile-First Web Standards

### Community 157 - "join-card.tsx"
Cohesion: 0.14
Nodes (6): descriptions, EligibilityIllustration(), Reason, SingleLineText(), PublicJoinCard(), LocationPermissionHelp()

### Community 158 - "composeWorshipInformationRequest"
Cohesion: 0.53
Nodes (5): composeWorshipInformationRequest(), findDuplicateWorshipHymns(), WorshipInformationPanel(), WorshipInformationPanelProps, WorshipMissingInformation()

### Community 159 - "pwa-assets.mjs"
Cohesion: 0.33
Nodes (4): hash, root, sources(), version

### Community 160 - "election-geocoding/route.ts"
Cohesion: 0.50
Nodes (4): GET(), runtime, electionGeocoding(), load()

### Community 161 - "local-data.ts"
Cohesion: 0.17
Nodes (11): datasets, DatasetSchema, LocalDataset, registerLocalDataset(), SourceProfile, SourceProfileSchema, IdSchema, MemberDetailInputSchema (+3 more)

### Community 162 - "Notification center"
Cohesion: 0.50
Nodes (3): Notification center, Sources and recipients, Storage and rollout

### Community 163 - "exportCalendarPreview"
Cohesion: 0.67
Nodes (3): GET(), runtime, exportCalendarPreview()

### Community 164 - "calendar-immediate-mail.ts"
Cohesion: 0.20
Nodes (12): Context, GET(), POST(), runtime, POST(), runtime, sendCalendarNotificationNow(), dispatch() (+4 more)

### Community 165 - "ref_node_path"
Cohesion: 0.11
Nodes (13): nodemailer@^10.3.1, nodemailer, children, launch(), require, root, stop(), root (+5 more)

### Community 166 - "my-notifications/schedules/[id]/route.ts"
Cohesion: 0.67
Nodes (3): GET(), runtime, getNotifiedSchedule()

### Community 167 - "getLocalDataset"
Cohesion: 0.40
Nodes (5): key(), read(), seed(), write(), getLocalDataset()

### Community 168 - "failures/route.ts"
Cohesion: 0.67
Nodes (3): GET(), runtime, calendarFailureNotifications()

### Community 169 - "Member-facing features"
Cohesion: 0.40
Nodes (5): Confidential history, Directory and navigation, Filters, Member-facing features, Profile details and editing

### Community 170 - "Schedule & Ministry Assignment Management"
Cohesion: 0.40
Nodes (5): Direct reception table editing, Extra reception dates, Monthly reception assignments, Schedule & Ministry Assignment Management, Temporary reception drafts and official submission

### Community 171 - "api/notifications/route.ts"
Cohesion: 0.67
Nodes (3): GET(), runtime, allNotificationHistory()

### Community 172 - "schedule-members/route.ts"
Cohesion: 0.67
Nodes (3): GET(), runtime, searchScheduleMembers()

### Community 173 - "worship-viber-drafts/[id]/retry/route.ts"
Cohesion: 0.67
Nodes (3): POST(), runtime, sendWorshipViberRetry()

### Community 174 - "Pages and API reference"
Cohesion: 0.50
Nodes (4): Authentication endpoints, Main pages, Member and management endpoints, Pages and API reference

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1071 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `HttpError` connect `HttpError` to `http.ts`, `schedule-export.ts`, `schedule-categories/route.ts`, `public-election/api.ts`, `calendar-page.tsx`, `src/quarterly-work.ts`, `grantScheduleLeader`, `scheduleApi`, `server/schedules.ts`, `actions.ts`, `my-assignments/[id]/route.ts`, `copySchedule`, `election-geocoding/route.ts`, `exportCalendarPreview`, `my-notifications/schedules/[id]/route.ts`, `server/session.ts`, `server/elections.ts`, `people-in-charge/route.ts`, `db.ts`, `calendar-api.ts`, `capacity.ts`, `election-external-audit/api.ts`, `ref_zod`, `server/reception.ts`, `department-board.ts`, `members.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Card` be split into smaller, more focused modules?**
  _Cohesion score 0.0966183574879227 - nodes in this community are weakly interconnected._
- **Why does `apiRequest()` connect `apiRequest` to `Card`, `use-member-shortcuts.ts`, `src/reception.ts`, `client.ts`, `route-modules.tsx`, `Input`, `calendar-toolbar.tsx`, `Church Management Platform — Agent Documentation`, `member-table.tsx`, `Button`, `schemas.ts`, `scrutineer-page.tsx`, `use-member-directory.ts`, `role-assign-dialog.tsx`, `calendar-page.tsx`, `authenticatedFetch`, `department-members.tsx`, `src/index.ts`, `qr-entry.tsx`, `election-page.tsx`, `useAuth`, `src/member-sync.ts`, `election-external-audit/api.ts`, `query-persistence.ts`, `local-election.ts`, `auth-session.tsx`, `directory.ts`, `login-form.tsx`, `index.tsx`, `ReviewQueue`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `http.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04910560715514276 - nodes in this community are weakly interconnected._