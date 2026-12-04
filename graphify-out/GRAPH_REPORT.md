# Graph Report - church-management  (2026-12-04)

## Corpus Check
- 762 files · ~325,522 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .webmanifest 3, (none) 2, .example 1)

## Summary
- 3912 nodes · 12948 edges · 167 communities (147 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 251 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `10721b5f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Card
- http.ts
- worship-contributions.ts
- src/reception.ts
- client.ts
- route-modules.tsx
- PageErrorBoundary
- canCreateScheduleCategory
- query-keys.ts
- visit-history.tsx
- event-service.ts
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
- directory.ts
- Input
- client-router.ts
- domain/types.ts
- audit
- personnel-missions-dialog.tsx
- apiRequest
- ui/package.json
- with
- merge-members.ts
- use-member-directory.ts
- scripts
- role-assign-dialog.tsx
- calendar-page.tsx
- Architecture and integration guide
- AuthEventStream
- main.tsx
- rules.ts
- schedule-editor.tsx
- personnel/api.ts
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
- LoadingView
- prioritizePersonnelAssignments
- web-admin/package.json
- election-header.tsx
- Schedule & Ministry Assignment Management
- Church Member Management
- db.ts
- sync-production-to-local.mjs
- public/candidate-selection.tsx
- HttpError
- use-public-election.ts
- public-election.ts
- mobile-client/package.json
- Hội Thánh PWA and device notifications
- audit-log-list.tsx
- calendarApi
- compilerOptions
- vercel.json
- ui-interactions.test.ts
- README.md
- Authentication and access control
- next
- Architecture and code organization
- Worship programs: automatic email updates and phone-ready Viber drafts
- schedules/route.ts
- useAuth
- src/member-sync.ts
- @prisma/composer
- Authentication and persistent sessions
- Calendar, event email and Word export
- Supporting documentation
- web-admin/package.json
- Bầu cử / Election module
- ReceptionTable
- scripts
- Local believer workbook fixture
- Deployment and operations
- CalendarMonthViewProps
- dependencies
- overrides
- election-external-audit/api.ts
- query-persistence.ts
- local-database.ts
- election-page.tsx
- auth-session.tsx
- choir-memberships.ts
- Administrative features
- local-schedule-drafts.ts
- auth-contract.ts
- listDirectory
- scripts
- check-responsive-ui.mts
- api/elections/[[...path]]/route.ts
- server/reception.ts
- login-form.tsx
- use-workspace-route.ts
- Backup, archival, and handoff
- vite.config.ts
- index.tsx
- ElectionCandidate
- docx
- public/sw.js
- public/api.ts
- Church calendar, email groups, delivery and Word export
- public/pwa/sw.js
- core/pwa/sw.js
- personnel-missions.ts
- AGENTS.md
- PersonCardProps
- members.ts
- ReviewQueue
- Local development
- src/schedules.ts
- election-results-metrics.tsx
- ElectionPageRoundContent.tsx
- use-member-shortcuts.ts
- ref_node_path
- Design system and development conventions
- database-performance.md
- CalendarListViewProps
- AuthState
- member-read-sync.md
- calendar-page.tsx
- calendar-toolbar.tsx
- Production loading performance
- worship-viber-draft-page.tsx
- grantScheduleLeader
- catalog.ts
- exceljs
- Button
- server/schedules.ts
- connection-check.ts
- collect
- my-assignments/[id]/route.ts
- generateReceptionSchedule
- day-responsibilities.tsx
- src/department-members.ts
- copySchedule
- SKILL.md
- join-card.tsx
- pwa-assets.mjs
- calendar-immediate-mail.ts
- dev.mjs
- Member-facing features
- Schedule & Ministry Assignment Management
- schedule-members/route.ts
- worship-information.ts
- Pages and API reference
- JsonRequestOptions
- search.ts

## God Nodes (most connected - your core abstractions)
1. `Button()` - 263 edges
2. `HttpError` - 242 edges
3. `apiRequest()` - 162 edges
4. `failure()` - 130 edges
5. `json()` - 116 edges
6. `withActor()` - 115 edges
7. `useAuth()` - 109 edges
8. `Dialog()` - 103 edges
9. `ErrorMessage()` - 91 edges
10. `Input()` - 84 edges

## Surprising Connections (you probably didn't know these)
- `Location and integrity` --references--> `publicRequestLocation()`  [INFERRED]
  docs/public-elections.md → apps/web-admin/lib/server/public-election/request-location.ts
- `4. Database (PostgreSQL, schema `church`)` --references--> `AccessRole`  [INFERRED]
  AGENTS.md → packages/core/src/auth-contract.ts
- `Filter navigation and age contract` --references--> `getAge()`  [INFERRED]
  docs/architecture-history.md → packages/core/src/age.ts
- `Lists and SQL` --references--> `getSchedule()`  [INFERRED]
  docs/performance.md → apps/web-admin/lib/server/schedules.ts
- `Registration troubleshooting` --references--> `subscribe()`  [INFERRED]
  docs/pwa.md → apps/mobile-client/src/client-router.ts

## Import Cycles
- None detected.

## Communities (167 total, 20 thin omitted)

### Community 0 - "Card"
Cohesion: 0.13
Nodes (25): 5.4 UI Package (`packages/ui/src/`), CalendarContribution, CalendarReviewPage(), MergeProfilesDialog(), Preview, PersonCard(), Leader, LeaderGrant() (+17 more)

### Community 1 - "http.ts"
Cohesion: 0.04
Nodes (107): GET(), runtime, Context, DELETE, mutate(), PATCH, POST, runtime (+99 more)

### Community 2 - "worship-contributions.ts"
Cohesion: 0.18
Nodes (19): GET(), POST(), runtime, POST(), runtime, sendSavedCalendarEvent(), listWorshipContributions(), notifyNewWorshipContribution() (+11 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.12
Nodes (31): ReceptionCellTextarea(), ReceptionTable(), content(), errorCell(), addReceptionExtraService(), cleanReceptionLine(), compareReceptionNames(), editReceptionCell() (+23 more)

### Community 4 - "client.ts"
Cohesion: 0.07
Nodes (52): assignScrutineers(), castVote(), configureRound(), createElection(), downloadResults(), exportElectionBackup(), fetchCandidates(), fetchElection() (+44 more)

### Community 5 - "route-modules.tsx"
Cohesion: 0.14
Nodes (15): usePathname(), DepartmentDetail(), DepartmentManagement(), assignmentsModule, calendarModule, departmentDetailModule, departmentsModule, directoryModule (+7 more)

### Community 6 - "PageErrorBoundary"
Cohesion: 0.23
Nodes (5): deferred(), Component(), preload(), PageErrorBoundary, restoreLocalReads()

### Community 7 - "canCreateScheduleCategory"
Cohesion: 0.24
Nodes (11): editableDuty(), GET(), PATCH(), runtime, configureScheduleCategory(), managerAny(), scheduleCategories(), canCreateScheduleCategory() (+3 more)

### Community 8 - "query-keys.ts"
Cohesion: 0.09
Nodes (8): getCandidatesQueryOptions(), getElectionDetailQueryOptions(), getElectionListQueryOptions(), getRoundDetailQueryOptions(), getRoundResultsQueryOptions(), getScrutineersQueryOptions(), electionApi, localElection

### Community 9 - "visit-history.tsx"
Cohesion: 0.35
Nodes (10): DeleteHistoryEntry(), formatVisitDate(), HistoryEntryForm(), MemberNotes(), useMemberHistory(), VisitHistory(), isApiMode(), canManageMemberHistory() (+2 more)

### Community 10 - "event-service.ts"
Cohesion: 0.13
Nodes (30): 5.3 Web Admin (`apps/web-admin/`), CalendarContributionInput, listCalendarContributions(), reviewCalendarContribution(), submitCalendarContribution(), CalendarCreateContext, persistNewCalendarEvent(), eventDto() (+22 more)

### Community 11 - "Input"
Cohesion: 0.13
Nodes (23): formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), Option, ProfileChoiceList(), InlineMemberField(), displayDate() (+15 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.13
Nodes (42): requestAction(), checkQuarterlyWork(), quarterlyDirectoryMembers(), quarterlyReceptionUnavailableDays(), quarterlyRosterMembers(), receptionTextMembers(), resolveQuarterlyText(), scheduledPeople() (+34 more)

### Community 13 - "candidate-manager.tsx"
Cohesion: 0.14
Nodes (15): CandidateDropPosition, candidateInsertionIndex(), reorderCandidateRows(), CandidateRow(), CandidateRowProps, CandidateTable(), CandidateTableProps, Row (+7 more)

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.10
Nodes (19): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 17. Implementation boundaries and patterns, 1. Project Overview (+11 more)

### Community 15 - "member-table.tsx"
Cohesion: 0.07
Nodes (46): downloadCsv(), BoardYear, DepartmentBulkAction, DepartmentMember, useDepartmentMembers(), currentYear(), findProfiles(), leaveSelection() (+38 more)

### Community 16 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, esbuild@^0.28.2, sharp@^0.35.5, tailwindcss@^4.1.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8, @types/jsdom@^30.0.0, @types/qrcode@^1.5.6 (+7 more)

### Community 17 - "use-election-page.ts"
Cohesion: 0.21
Nodes (17): canCheckElection(), canUserAccessElection(), canUserAdminElection(), useElectionPage(), useResultsView(), useRoundManagement(), useScrutineerPage(), useTicketEntry() (+9 more)

### Community 18 - "scheduleApi"
Cohesion: 0.10
Nodes (25): GET(), runtime, GET(), runtime, Context, POST(), runtime, Context (+17 more)

### Community 19 - "election-team-word.ts"
Cohesion: 0.26
Nodes (15): electionTeamExcel(), heading(), table(), ElectionTeamExport, teamExportDate(), teamStats(), teamTicketStatus(), teamMinutes() (+7 more)

### Community 20 - "actions.ts"
Cohesion: 0.06
Nodes (61): Context, GET, handler(), POST, runtime, JoinInput, joinPublicElection(), publicElectionAction() (+53 more)

### Community 21 - "directory.ts"
Cohesion: 0.07
Nodes (49): audit(), key(), memory, read(), seed(), Snapshot, viewerId, write() (+41 more)

### Community 22 - "Input"
Cohesion: 0.05
Nodes (43): CandidateManager, post(), AddResult, CandidateAddDialog(), CandidateAddDialogProps, CandidateEmptyState(), CandidateEmptyStateProps, CandidateFilterList() (+35 more)

### Community 23 - "client-router.ts"
Cohesion: 0.19
Nodes (17): currentClientPath(), historyPosition, listeners, commit(), notify(), observedPath, onPopState(), onScroll() (+9 more)

### Community 24 - "domain/types.ts"
Cohesion: 0.09
Nodes (27): ActionsPanel(), ActionsPanelProps, ElectionHeaderProps, RoundSelectorProps, AssignedElectionRound, canUserAccessElection(), canUserAdminElection(), CastVoteInput (+19 more)

### Community 25 - "audit"
Cohesion: 0.12
Nodes (36): POST(), runtime, Context, DELETE(), GET(), PATCH(), runtime, POST() (+28 more)

### Community 26 - "personnel-missions-dialog.tsx"
Cohesion: 0.17
Nodes (12): MissionSelect(), collect(), DraftMission, MissionsForm(), PersonnelMissionsDialog(), Target, PERSONNEL_CHOIR_NAMES, PERSONNEL_MISSION_LABELS (+4 more)

### Community 27 - "apiRequest"
Cohesion: 0.05
Nodes (83): AccountCredentials(), AnimatedSheetContent(), Notifications, AutoLoadMore(), EmailGroupsPage(), GroupDialog(), GroupForm(), Failure (+75 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "merge-members.ts"
Cohesion: 0.22
Nodes (13): POST(), runtime, authorize(), blank(), fields, Ids, labels, MergeInput (+5 more)

### Community 31 - "use-member-directory.ts"
Cohesion: 0.13
Nodes (23): ClientError(), roleLabels, statusLabels, MemberDetail(), DirectoryCards(), DirectoryLoading(), DirectoryPagination(), DirectoryResults() (+15 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "role-assign-dialog.tsx"
Cohesion: 0.17
Nodes (8): AssignRoleEntry, AssignTarget, Department, Field(), RoleAssignDialog(), RoleAssignForm(), ScheduleAssignmentHint(), scheduleRules

### Community 34 - "calendar-page.tsx"
Cohesion: 0.08
Nodes (39): eventColor(), eventColors, weekdayLabels, CalendarListView(), CalendarMonthPreview(), CalendarMonthView(), CalendarExport, CalendarPage() (+31 more)

### Community 35 - "Architecture and integration guide"
Cohesion: 0.12
Nodes (16): API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Filter navigation and age contract, Inline fields and department roles (+8 more)

### Community 37 - "main.tsx"
Cohesion: 0.10
Nodes (15): PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem(), Slot, client, root (+7 more)

### Community 38 - "rules.ts"
Cohesion: 0.07
Nodes (8): calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), selectByMinimumThreshold(), selectTopCandidates(), ElectionProgress, ElectionRoundDetail

### Community 39 - "schedule-editor.tsx"
Cohesion: 0.08
Nodes (28): CalendarExport(), sendEmail(), Preview, DateInput(), DropdownBox(), DropdownBoxProps, FieldEditor(), useFieldEditorDismiss() (+20 more)

### Community 40 - "personnel/api.ts"
Cohesion: 0.22
Nodes (11): formatCsv(), MemberUpdateResult, getPersonnelMissions(), savePersonnelMissions(), personnelCollator, personnelCsv(), sortPersonnelDepartments(), AssignedData (+3 more)

### Community 41 - "tickets/ticket-card.tsx"
Cohesion: 0.21
Nodes (10): TicketCandidateLine(), TicketCandidates(), TicketCardAction(), TicketCardData, copyTicketId(), TicketNumber(), copy(), TicketVoidDialog() (+2 more)

### Community 42 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, prettier@^3.9.10, sharp@^0.35.5, tsx@^4.20.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.9.0 (+10 more)

### Community 43 - "core/package.json"
Cohesion: 0.13
Nodes (18): dependencies, react@^19.2.0, @tanstack/react-query@5.107.1, @tanstack/react-query-persist-client@^5.107.1, zod@^4.0.0, zustand@^5.0.0, exports, react (+10 more)

### Community 44 - "server/session.ts"
Cohesion: 0.08
Nodes (49): POST(), runtime, POST(), runtime, POST(), runtime, POST(), runtime (+41 more)

### Community 45 - "my-assignments.tsx"
Cohesion: 0.25
Nodes (11): assignmentResponsibilityLabel(), Assignment, assignmentEvent(), googleCalendarUrl(), saveAssignmentToCalendar(), calendarFile(), CalendarFileEvent, CalendarFileEventSchema (+3 more)

### Community 46 - "parser.ts"
Cohesion: 0.21
Nodes (15): DuplicateWorshipHymn, findDuplicateWorshipHymns(), HymnOccurrence, getMissingWorshipProgramFields(), keys, labelMap, normalize(), parseWorshipProgram() (+7 more)

### Community 47 - "server/elections.ts"
Cohesion: 0.05
Nodes (75): MainContentProps, Context, GET, handler(), POST, runtime, Context, GET (+67 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 49 - "worship-mention-textarea.tsx"
Cohesion: 0.13
Nodes (22): EventResponsibilityBadges(), caretPosition(), mentionAt(), missingInformationContacts(), Trigger, WorshipMentionTextarea(), EventResponsibilityMatch, append() (+14 more)

### Community 50 - "use-ticket-entry.ts"
Cohesion: 0.20
Nodes (12): CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), errorMessage(), useTicketEntry(), changeQuery(), command() (+4 more)

### Community 51 - "event-presets.ts"
Cohesion: 0.17
Nodes (22): 5.1 Shared Core (`packages/core/src/`), EventEditor(), applyPreset(), EventPresetSelector(), Event entry and parsing, CalendarDate, canCalendar(), clock() (+14 more)

### Community 52 - "LoadingView"
Cohesion: 0.09
Nodes (32): BottomNav(), BottomNavProps, ClosedStateView(), ClosedStateViewProps, DraftStateView(), DraftStateViewProps, MainContent(), ManualTicketEntryPage() (+24 more)

### Community 53 - "prioritizePersonnelAssignments"
Cohesion: 0.38
Nodes (6): groupOptions(), PersonnelAssignment(), retainedChoirMission(), personnelDepartmentKey(), prioritizePersonnelAssignments(), rank()

### Community 54 - "web-admin/package.json"
Cohesion: 0.12
Nodes (17): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+9 more)

### Community 55 - "election-header.tsx"
Cohesion: 0.36
Nodes (6): ElectionHeader(), ElectionSelector(), ElectionSelectorProps, ElectionPageHeader(), ElectionPageHeaderProps, Election

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.08
Nodes (26): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Department-sourced reception verification — 9 November 2026, Editable reception table text — 9 November 2026, Editing and lifecycle (+18 more)

### Community 57 - "Church Member Management"
Cohesion: 0.12
Nodes (17): Membership, Applications and request flow, Architecture, Church Member Management, Contents, Database model and migrations, Development commands and verification, Environment configuration (+9 more)

### Community 58 - "db.ts"
Cohesion: 0.07
Nodes (54): authorized(), comingWeekRange(), GET(), runtime, GET(), runtime, POST(), runtime (+46 more)

### Community 59 - "sync-production-to-local.mjs"
Cohesion: 0.38
Nodes (5): args, connection(), localEnvFile, main(), restore()

### Community 60 - "public/candidate-selection.tsx"
Cohesion: 0.43
Nodes (5): PublicCandidateList(), PublicCandidateSelection(), PublicSelectionTabs(), MAX_ELECTION_SELECTIONS, PublicElectionCandidate

### Community 61 - "HttpError"
Cohesion: 0.12
Nodes (25): GET(), runtime, GET(), runtime, changeAccess(), manageDepartment(), calendarResponsibilities(), loadPublishedResponsibilities() (+17 more)

### Community 62 - "use-public-election.ts"
Cohesion: 0.11
Nodes (19): electionKeys, publicErrorMessage(), readPublicElectionDevice(), key(), readPublicDraft(), storePublicDraft(), Approval, useEntryLocation() (+11 more)

### Community 63 - "public-election.ts"
Cohesion: 0.07
Nodes (25): electionDistanceMeters(), ElectionPoint, PUBLIC_CONNECTION_REASON_LABELS, PUBLIC_DEFAULT_ACCURACY_METERS, PUBLIC_DEFAULT_RADIUS_METERS, PUBLIC_ELECTION_POLL_MS, PUBLIC_LOCATION_CHALLENGE_MS, PUBLIC_LOCATION_MAX_AGE_MS (+17 more)

### Community 64 - "mobile-client/package.json"
Cohesion: 0.08
Nodes (36): dependencies, @hookform/resolvers@^6.0.0, jsqr@^1.4.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@* (+28 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.13
Nodes (14): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+6 more)

### Community 66 - "audit-log-list.tsx"
Cohesion: 0.14
Nodes (23): AUDIT_FILTERS, auditFeed(), AuditFeedEntry, AuditFilter, AuditFeedList(), timestamp(), actions, ActivityLogs() (+15 more)

### Community 67 - "calendarApi"
Cohesion: 0.06
Nodes (40): GET(), runtime, DELETE(), runtime, POST(), runtime, GET(), GET() (+32 more)

### Community 68 - "compilerOptions"
Cohesion: 0.07
Nodes (23): extends, include, compilerOptions, incremental, plugins, exclude, extends, include (+15 more)

### Community 69 - "vercel.json"
Cohesion: 0.17
Nodes (11): crons, framework, rewrites, root, rewrites, $schema, services, mobile-client (+3 more)

### Community 70 - "ui-interactions.test.ts"
Cohesion: 0.09
Nodes (9): jsdom@^26.1.0, container, dom, root, expected, jsdom, path, privateExists (+1 more)

### Community 71 - "README.md"
Cohesion: 0.11
Nodes (13): Calendar server feature, Account access, Notification center, Sources and recipients, Storage and rollout, Client example, Endpoint contract, Implementation (+5 more)

### Community 72 - "Authentication and access control"
Cohesion: 0.17
Nodes (12): API surface, Authentication and access control, Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Permission matrix, Prepared local database (+4 more)

### Community 73 - "next"
Cohesion: 0.18
Nodes (5): metadata, viewport, config, next@^16.0.0, next

### Community 74 - "Architecture and code organization"
Cohesion: 0.20
Nodes (10): Architecture and code organization, Calendar module map, Follow an event save, Frontend boundaries, Further restructuring, Making your first change, Patterns used here, Read the project in this order (+2 more)

### Community 75 - "Worship programs: automatic email updates and phone-ready Viber drafts"
Cohesion: 0.18
Nodes (11): Current save behavior, Device verification, Email link compatibility and alternate labels, Failure handling and retries, Opening the email on a phone, Parsing and missing information, People-in-charge detection, Persistence and compatibility (+3 more)

### Community 76 - "schedules/route.ts"
Cohesion: 0.50
Nodes (4): GET(), POST(), runtime, listSchedules()

### Community 77 - "useAuth"
Cohesion: 0.14
Nodes (16): ConnectionIssue(), BackupImportProps, post(), Run, ListLoading(), ProfileSettings(), OfflineBanner(), pushRegistrationError() (+8 more)

### Community 78 - "src/member-sync.ts"
Cohesion: 0.15
Nodes (19): adminKinds, CachedPage, CachedRow, detailKinds, listKinds, memberKinds, removeMemberReads(), updateMemberReads() (+11 more)

### Community 79 - "@prisma/composer"
Cohesion: 0.32
Nodes (5): @prisma/composer-prisma-cloud@0.38.0, prisma@8.0.0-rc.33, prisma, @prisma/composer, @prisma/composer-prisma-cloud

### Community 80 - "Authentication and persistent sessions"
Cohesion: 0.50
Nodes (4): Authentication and persistent sessions, Credentials and token lifecycle, Identifier-first login, Security boundaries and tradeoffs

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "web-admin/package.json"
Cohesion: 0.06
Nodes (44): dependencies, argon2@^0.45.2, @hookform/resolvers@^6.0.0, jose@^6.2.15, lucide-react@^0.468.0, next-themes@^0.4.6, nodemailer@^10.3.1, @org/core@* (+36 more)

### Community 84 - "Bầu cử / Election module"
Cohesion: 0.05
Nodes (41): Summary, API, Assigned normal-user access, Audit polling scope, Bầu cử / Election module, Complete polling lifecycle, Consolidated storage (migration 052), Edit and delete elections (+33 more)

### Community 85 - "ReceptionTable"
Cohesion: 0.24
Nodes (10): useKeyboardScrollSpace(), blur(), focus(), restore(), schedule(), update(), demo, localToday() (+2 more)

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "Deployment and operations"
Cohesion: 0.50
Nodes (4): Deployment and operations, Operational responsibilities, Release procedure, Runtime topology

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 93 - "election-external-audit/api.ts"
Cohesion: 0.11
Nodes (34): deliverExternalAudit(), fetchExternalAuditStatus(), path(), reconcileExternalAudit(), useExternalAudit(), externalAuditAction(), read(), deliverExternalAudit() (+26 more)

### Community 94 - "query-persistence.ts"
Cohesion: 0.13
Nodes (26): 16. Common Conventions / Gotchas, useCalendarResponsibilities(), emptyDirectoryQuery, organizationActivityKey(), organizationMembersKey(), useOrganization(), useOrganizationMembers(), allowed() (+18 more)

### Community 95 - "local-database.ts"
Cohesion: 0.28
Nodes (8): cluster, directory, envFile, exists(), log, main(), run(), socket

### Community 96 - "election-page.tsx"
Cohesion: 0.04
Nodes (86): Requests, contracts, and pure rules, download(), Audit(), AuditProps, Run, BackupImport(), ElectionPageBottomNav(), ElectionPageBottomNavProps (+78 more)

### Community 97 - "auth-session.tsx"
Cohesion: 0.17
Nodes (22): advanceAuthEpoch(), clearBrowserAuth(), clearRefreshRequest(), currentAuthBootstrap(), enableApiMode(), expire(), REAUTHENTICATION_MESSAGE, refreshRequestId() (+14 more)

### Community 98 - "choir-memberships.ts"
Cohesion: 0.21
Nodes (13): POST(), runtime, authorized(), GET(), runtime, currentChurchYear(), reassignChoirMemberships(), AgeBound (+5 more)

### Community 99 - "Administrative features"
Cohesion: 0.67
Nodes (3): Administrative features, Duplicate-profile merging, Member management

### Community 100 - "local-schedule-drafts.ts"
Cohesion: 0.31
Nodes (10): leaveEditor(), openPeriod(), key(), listLocalScheduleDrafts(), LocalScheduleDraftSchema, readLocalScheduleDraft(), removeLocalScheduleDraft(), storage() (+2 more)

### Community 101 - "auth-contract.ts"
Cohesion: 0.17
Nodes (16): 6. Authentication & Permissions, canOpenBoardTeam(), canOpenLeaderTeam(), CreateAccountSchema, departmentScopedRoles, hasBoardRole(), hasDashboard(), hasHistoryManagementRole() (+8 more)

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.17
Nodes (16): orgs, Tab, cdp(), check(), click(), clickText(), delay(), departments (+8 more)

### Community 105 - "api/elections/[[...path]]/route.ts"
Cohesion: 0.29
Nodes (6): Context, GET, handler(), POST, PUT, runtime

### Community 107 - "server/reception.ts"
Cohesion: 0.25
Nodes (13): GET(), PUT(), runtime, POST(), runtime, previewReceptionMonth(), receptionTeam(), saveReceptionTeam() (+5 more)

### Community 108 - "login-form.tsx"
Cohesion: 0.31
Nodes (10): AuthFrame(), dismissKeyboard(), ClientAuthGate(), LoginForm(), LoginPage(), PageLoading(), PasswordSetupForm(), PasswordSetupPage() (+2 more)

### Community 109 - "use-workspace-route.ts"
Cohesion: 0.18
Nodes (20): App(), currentClientSearch(), goBackClient(), isHistoryNavigation(), isNativeHistoryNavigation(), restoreNavigationScroll(), onClick(), useClientSearch() (+12 more)

### Community 110 - "Backup, archival, and handoff"
Cohesion: 0.67
Nodes (3): Backup, archival, and handoff, What to preserve privately, What to share for code review

### Community 111 - "vite.config.ts"
Cohesion: 0.15
Nodes (8): @tailwindcss/vite@^4.1.0, vite@^6.4.0, @vitejs/plugin-react@^4.7.0, localBelievers(), offlineShell(), @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 112 - "index.tsx"
Cohesion: 0.06
Nodes (54): ApplicationSettings(), ElectionPage, SettingsDestination, SettingsLink(), settingsPages, DepartmentMembersState, DepartmentMenu(), ElectionTabs() (+46 more)

### Community 113 - "ElectionCandidate"
Cohesion: 0.12
Nodes (24): BallotPreviewProps, CandidateList(), CandidateListProps, CandidateSelection(), CandidateSelectionProps, ScrutineerAssignmentProps, TicketEntryForm(), handleKeyDown() (+16 more)

### Community 115 - "public/sw.js"
Cohesion: 0.40
Nodes (4): ASSETS, destination(), SHELL_ASSETS, submit()

### Community 116 - "public/api.ts"
Cohesion: 0.22
Nodes (13): isRetryablePublicError(), performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), publicRetryDelay(), readPublicEntryLocation(), retryPublicElectionRequest() (+5 more)

### Community 117 - "Church calendar, email groups, delivery and Word export"
Cohesion: 0.18
Nodes (11): Built-in event presets, Church calendar, email groups, delivery and Word export, Database and APIs, Delivery states and recovery, Deployment and verification, Email calendar export to Ban Trình chiếu, Email groups, Immediate delivery and optional recovery worker (+3 more)

### Community 120 - "personnel-missions.ts"
Cohesion: 0.10
Nodes (32): Context, GET(), PATCH(), PUT(), runtime, Context, GET(), PUT() (+24 more)

### Community 123 - "members.ts"
Cohesion: 0.05
Nodes (73): GET(), GET(), runtime, PUT(), runtime, GET(), POST(), runtime (+65 more)

### Community 124 - "ReviewQueue"
Cohesion: 0.16
Nodes (19): changes(), Edit, LocalSession, projectSession(), ReviewChange, ReviewQueue(), back(), finish() (+11 more)

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 126 - "src/schedules.ts"
Cohesion: 0.12
Nodes (15): affectedAssignments(), copyScheduleDraft(), days(), fields, ScheduleCategoryId, ScheduleCopyInput, ScheduleCreate, ScheduleDuty (+7 more)

### Community 127 - "election-results-metrics.tsx"
Cohesion: 0.24
Nodes (10): MetricCard(), MetricCardProps, MetricsPanel(), MetricsPanelProps, ElectionMetricId, electionSummaryMetrics(), ElectionSummary, ElectionResultsMetrics() (+2 more)

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.11
Nodes (15): ElectionPageRoundContent(), renderEntryContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps, ResultsTable(), ResultsTableProps (+7 more)

### Community 130 - "use-member-shortcuts.ts"
Cohesion: 0.22
Nodes (15): memberShortcutKey(), MemberShortcuts, MemberShortcutScope, memory, parseMemberShortcuts(), readShortcutSnapshot(), recordMemberView(), subscribeMemberShortcuts() (+7 more)

### Community 133 - "ref_node_path"
Cohesion: 0.16
Nodes (6): args, connection(), localEnvFile, main(), restore(), runCapture()

### Community 134 - "Design system and development conventions"
Cohesion: 0.40
Nodes (5): Design system and development conventions, Loading views, Maintaining the system, System assessment, Visual ownership

### Community 135 - "database-performance.md"
Cohesion: 0.40
Nodes (4): Consolidation (migration 052), Local database performance review, Retired tables, Vercel connection failures (2026-12-02)

### Community 139 - "calendar-page.tsx"
Cohesion: 0.11
Nodes (47): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyCellChange, QuarterlyWorkTable(), cell(), saveReceptionImage() (+39 more)

### Community 140 - "calendar-toolbar.tsx"
Cohesion: 0.15
Nodes (17): 3. Monorepo Conventions, 5.2 Mobile Client (`apps/mobile-client/src/`), CalendarToolbar(), CalendarToolbarProps, useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey (+9 more)

### Community 141 - "Production loading performance"
Cohesion: 0.33
Nodes (5): Device cache, Lists and SQL, Production loading performance, Startup and navigation, Timing and later verification

### Community 142 - "worship-viber-draft-page.tsx"
Cohesion: 0.29
Nodes (9): Draft, SavedDraft(), reportLinkDiagnostics(), WorshipViberDraftPage(), worshipModule, createWorshipViberDraftLink(), createWorshipViberRecipientLink(), encodeQueryValue() (+1 more)

### Community 143 - "grantScheduleLeader"
Cohesion: 0.43
Nodes (7): GET(), PATCH(), runtime, administrators(), grantScheduleLeader(), grantToken(), scheduleLeaders()

### Community 144 - "catalog.ts"
Cohesion: 0.24
Nodes (9): areas, DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, locations (+1 more)

### Community 146 - "Button"
Cohesion: 0.07
Nodes (38): CreateElectionDialog(), CreateElectionDialogProps, ElectionCard(), ElectionCardProps, ElectionDetailView(), ElectionDetailViewProps, Run, ElectionListHeader() (+30 more)

### Community 147 - "server/schedules.ts"
Cohesion: 0.19
Nodes (18): Context, POST(), runtime, POST(), runtime, queueScheduleNotifications(), assignmentDepartments(), header() (+10 more)

### Community 148 - "connection-check.ts"
Cohesion: 0.23
Nodes (11): activeChecks, checkPublicElectionConnection(), errorReason(), flushAllPublicConnectionReports(), flushPublicConnectionReports(), key(), queue(), readQueue() (+3 more)

### Community 150 - "my-assignments/[id]/route.ts"
Cohesion: 0.28
Nodes (7): GET(), runtime, GET(), runtime, getAssignedSchedule(), getNotifiedSchedule(), sharedSchedule()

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

### Community 156 - "SKILL.md"
Cohesion: 0.50
Nodes (3): 1. Token-Saving Workflow, 2. Vite Project Conventions, 3. Mobile-First Web Standards

### Community 157 - "join-card.tsx"
Cohesion: 0.10
Nodes (13): CheckResult, PublicConnectionCheck(), descriptions, ElectionEligibilityError(), EligibilityIllustration(), Reason, SingleLineText(), PublicJoinCard() (+5 more)

### Community 159 - "pwa-assets.mjs"
Cohesion: 0.33
Nodes (4): hash, root, sources(), version

### Community 164 - "calendar-immediate-mail.ts"
Cohesion: 0.22
Nodes (11): Context, GET(), POST(), runtime, POST(), runtime, sendCalendarNotificationNow(), dispatch() (+3 more)

### Community 165 - "dev.mjs"
Cohesion: 0.22
Nodes (6): children, launch(), require, root, stop(), root

### Community 169 - "Member-facing features"
Cohesion: 0.40
Nodes (5): Confidential history, Directory and navigation, Filters, Member-facing features, Profile details and editing

### Community 170 - "Schedule & Ministry Assignment Management"
Cohesion: 0.40
Nodes (5): Direct reception table editing, Extra reception dates, Monthly reception assignments, Schedule & Ministry Assignment Management, Temporary reception drafts and official submission

### Community 172 - "schedule-members/route.ts"
Cohesion: 0.67
Nodes (3): GET(), runtime, searchScheduleMembers()

### Community 173 - "worship-information.ts"
Cohesion: 0.10
Nodes (36): Context, GET(), POST(), runtime, POST(), runtime, POST(), runtime (+28 more)

### Community 174 - "Pages and API reference"
Cohesion: 0.50
Nodes (4): Authentication endpoints, Main pages, Member and management endpoints, Pages and API reference

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1077 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Church Member Management` connect `Church Member Management` to `Administrative features`, `README.md`, `Member-facing features`, `Schedule & Ministry Assignment Management`, `Backup, archival, and handoff`, `Pages and API reference`, `Authentication and persistent sessions`, `Calendar, event email and Word export`, `Supporting documentation`, `Deployment and operations`, `Local development`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Card` be split into smaller, more focused modules?**
  _Cohesion score 0.13063063063063063 - nodes in this community are weakly interconnected._
- **Why does `HttpError` connect `HttpError` to `http.ts`, `worship-contributions.ts`, `canCreateScheduleCategory`, `event-service.ts`, `calendar-page.tsx`, `src/quarterly-work.ts`, `grantScheduleLeader`, `scheduleApi`, `server/schedules.ts`, `actions.ts`, `my-assignments/[id]/route.ts`, `audit`, `copySchedule`, `merge-members.ts`, `server/session.ts`, `worship-information.ts`, `server/elections.ts`, `db.ts`, `calendarApi`, `schedules/route.ts`, `election-external-audit/api.ts`, `choir-memberships.ts`, `server/reception.ts`, `personnel-missions.ts`, `members.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `http.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04307982994803968 - nodes in this community are weakly interconnected._