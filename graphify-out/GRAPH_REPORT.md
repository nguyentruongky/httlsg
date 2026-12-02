# Graph Report - church-management  (2026-12-02)

## Corpus Check
- 730 files · ~313,383 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .webmanifest 3, (none) 2, .example 1)

## Summary
- 3720 nodes · 12516 edges · 162 communities (144 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 248 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `653a18bc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- use-ticket-entry.ts
- members.ts
- Card
- src/reception.ts
- client.ts
- Input
- email-groups.ts
- public/api.ts
- query-keys.ts
- failure
- db.ts
- Input
- src/quarterly-work.ts
- route-modules.tsx
- Church Management Platform — Agent Documentation
- use-ticket-entry.ts
- devDependencies
- use-elections.ts
- apiRequest
- election-team-word.ts
- HttpError
- demo.ts
- election-admin-page.tsx
- scheduleApi
- login-form.tsx
- calendarApi
- ReviewQueue
- role-assign-dialog.tsx
- ui/package.json
- with
- event-create.ts
- calendar/event-editor.tsx
- scripts
- useKeyboardScrollSpace
- ElectionDetailView.tsx
- Architecture and integration guide
- member-table.tsx
- calendar-immediate-mail.ts
- rules.ts
- client-router.ts
- directory.ts
- department-board.ts
- package.json
- core/package.json
- server/session.ts
- my-assignments.tsx
- src/index.ts
- use-member-detail.ts
- import-believers.py
- JsonRequestOptions
- calendar-toolbar.tsx
- ref_node_fs
- scrutineer-page.tsx
- domain/types.ts
- web-admin/package.json
- server/schedules.ts
- Schedule & Ministry Assignment Management
- Church Member Management
- Button
- server/reception.ts
- tickets/ticket-card.tsx
- use-public-election.ts
- public-election.ts
- mobile-client/package.json
- Hội Thánh PWA and device notifications
- displayCalendarDate
- public-election-page.tsx
- compilerOptions
- vercel.json
- ui-interactions.test.ts
- README.md
- Authentication and access control
- schemas.ts
- Architecture and code organization
- Worship programs: automatic email updates and phone-ready Viber drafts
- choir-memberships/route.ts
- src/calendar.ts
- src/member-sync.ts
- @prisma/composer
- navigateClient
- Calendar, event email and Word export
- Supporting documentation
- web-admin/package.json
- Bầu cử / Election module
- renderScheduleDocument
- scripts
- Local believer workbook fixture
- query-persistence.ts
- main.tsx
- dependencies
- overrides
- worship-contributions.ts
- election-audit.tsx
- server/calendar.ts
- ref_node_crypto
- election-page.tsx
- auth-session.tsx
- src/schedules.ts
- auth-contract.ts
- connection-check.ts
- createRequestId
- local-database.ts
- scripts
- check-responsive-ui.mts
- Church calendar, email groups, delivery and Word export
- members-compact.ts
- use-workspace-route.ts
- api/elections/[[...path]]/route.ts
- public/elections/[[...path]]/route.ts
- push.ts
- index.tsx
- ElectionCandidate
- components/index.ts
- schedule-editor.tsx
- public/sw.js
- capacity.ts
- public/pwa/sw.js
- core/pwa/sw.js
- CalendarMonthViewProps
- AGENTS.md
- CalendarListViewProps
- schedule-categories/route.ts
- generateReceptionSchedule
- Local development
- savedWorshipViberDraft
- election-results-metrics.tsx
- ElectionPageRoundContent.tsx
- catalog.ts
- Schedule & Ministry Assignment Management
- getLocalDataset
- database-performance.md
- public/candidate-selection.tsx
- copySchedule
- member-read-sync.md
- calendar-page.tsx
- local-data.ts
- Production loading performance
- Pages and API reference
- Deployment and operations
- local-database.ts
- grantScheduleLeader
- Administrative features
- Backup, archival, and handoff
- Persistent login
- Member-facing features
- AuthState
- PersonCardProps
- Authentication and persistent sessions
- Activity
- state.ts
- src/department-members.ts
- SKILL.md
- MissionSelect
- docx
- exceljs
- createElectionPolling
- member-table.tsx

## God Nodes (most connected - your core abstractions)
1. `Button()` - 249 edges
2. `HttpError` - 231 edges
3. `apiRequest()` - 172 edges
4. `failure()` - 128 edges
5. `json()` - 114 edges
6. `withActor()` - 113 edges
7. `useAuth()` - 109 edges
8. `Dialog()` - 100 edges
9. `ErrorMessage()` - 91 edges
10. `cn()` - 83 edges

## Surprising Connections (you probably didn't know these)
- `8. Calendar Contribution Review Workflow` --references--> `CalendarReviewPage()`  [INFERRED]
  AGENTS.md → apps/mobile-client/src/calendar/calendar-review-page.tsx
- `Follow an event save` --references--> `calendarApi()`  [INFERRED]
  docs/architecture.md → apps/web-admin/lib/server/calendar-api.ts
- `Lists and SQL` --references--> `getSchedule()`  [INFERRED]
  docs/performance.md → apps/web-admin/lib/server/schedules.ts
- `Durable jobs and after-commit work` --references--> `withActor()`  [INFERRED]
  docs/backend-development.md → apps/web-admin/lib/server/session.ts
- `Filter navigation and age contract` --references--> `getAge()`  [INFERRED]
  docs/architecture-history.md → packages/core/src/age.ts

## Import Cycles
- None detected.

## Communities (162 total, 18 thin omitted)

### Community 0 - "use-ticket-entry.ts"
Cohesion: 0.11
Nodes (26): BottomNav(), BottomNavProps, ClosedStateView(), ClosedStateViewProps, DraftStateView(), DraftStateViewProps, MainContent(), MainContentProps (+18 more)

### Community 1 - "members.ts"
Cohesion: 0.06
Nodes (82): groupOptions(), Context, DELETE, GET(), mutate(), PATCH, POST, runtime (+74 more)

### Community 2 - "Card"
Cohesion: 0.18
Nodes (18): 5.4 UI Package (`packages/ui/src/`), CalendarContribution, CalendarReviewPage(), Heading(), ActivityPage(), chartData, ChoirMembershipResult, ChurchStatusReportPage() (+10 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.14
Nodes (27): ReceptionWorkloadSummary(), addReceptionExtraService(), cleanReceptionLine(), compareReceptionNames(), editReceptionCell(), eligible(), formatReceptionName(), RECEPTION_ELIGIBILITY_LABELS (+19 more)

### Community 4 - "client.ts"
Cohesion: 0.08
Nodes (35): castVote(), createElection(), downloadResults(), exportElectionBackup(), fetchCandidates(), fetchElection(), fetchElectionActivity(), fetchElectionAudit() (+27 more)

### Community 5 - "Input"
Cohesion: 0.07
Nodes (35): CandidateManager, decorate(), post(), Row, ElectionSettingsTabs(), ElectionSettingsTabsProps, SettingsResponse, SubTabId (+27 more)

### Community 6 - "email-groups.ts"
Cohesion: 0.09
Nodes (26): DELETE(), runtime, POST(), runtime, Context, DELETE(), GET(), PATCH() (+18 more)

### Community 7 - "public/api.ts"
Cohesion: 0.23
Nodes (16): isRetryablePublicError(), performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), publicRetryDelay(), retryPublicElectionRequest(), waitForPublicRetry() (+8 more)

### Community 8 - "query-keys.ts"
Cohesion: 0.10
Nodes (7): electionKeys, getCandidatesQueryOptions(), getElectionDetailQueryOptions(), getElectionListQueryOptions(), getRoundDetailQueryOptions(), getRoundResultsQueryOptions(), getScrutineersQueryOptions()

### Community 9 - "failure"
Cohesion: 0.04
Nodes (110): 5.3 Web Admin (`apps/web-admin/`), GET(), runtime, DELETE, GET(), mutate(), PATCH, POST (+102 more)

### Community 10 - "db.ts"
Cohesion: 0.06
Nodes (69): Context, GET, handler(), POST, runtime, Context, GET, handler() (+61 more)

### Community 11 - "Input"
Cohesion: 0.09
Nodes (25): formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), Option, ProfileChoiceList(), FieldEditor(), InlineMemberField() (+17 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.15
Nodes (37): checkQuarterlyWork(), quarterlyDirectoryMembers(), quarterlyReceptionUnavailableDays(), quarterlyRosterMembers(), receptionTextMembers(), resolveQuarterlyText(), scheduledPeople(), validateQuarterlyConflicts() (+29 more)

### Community 13 - "route-modules.tsx"
Cohesion: 0.09
Nodes (28): Slot, deferred(), Component(), preload(), assignmentsModule, calendarModule, departmentDetailModule, departmentsModule (+20 more)

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.10
Nodes (20): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 17. Implementation boundaries and patterns, 1. Project Overview (+12 more)

### Community 15 - "use-ticket-entry.ts"
Cohesion: 0.16
Nodes (13): CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), EntryProps, errorMessage(), useTicketEntry(), changeQuery() (+5 more)

### Community 16 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, esbuild@^0.28.2, sharp@^0.35.5, tailwindcss@^4.1.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8, @types/jsdom@^30.0.0, @types/qrcode@^1.5.6 (+11 more)

### Community 17 - "use-elections.ts"
Cohesion: 0.12
Nodes (33): assignScrutineers(), configureRound(), fetchOnlineTickets(), fetchTickets(), manualChecking(), reopenRound(), startRound(), voidOnlineTicket() (+25 more)

### Community 18 - "apiRequest"
Cohesion: 0.06
Nodes (56): ApplicationSettings(), Notifications, SettingsDestination, SettingsLink(), settingsPages, AutoLoadMore(), CalendarExport(), Preview (+48 more)

### Community 19 - "election-team-word.ts"
Cohesion: 0.27
Nodes (15): electionTeamExcel(), heading(), table(), ElectionTeamExport, teamExportDate(), teamStats(), teamTicketStatus(), teamMinutes() (+7 more)

### Community 20 - "HttpError"
Cohesion: 0.10
Nodes (48): VerifyOtpInput, verifyScrutineerOtp(), HttpError, addTiming(), JoinInput, joinPublicElection(), publicElectionAction(), handlePublicElectionApi() (+40 more)

### Community 21 - "demo.ts"
Cohesion: 0.13
Nodes (17): audit(), historyActor(), memory, Snapshot, viewerId, ActivitySchema, canEditMemberDetails(), Invite (+9 more)

### Community 22 - "election-admin-page.tsx"
Cohesion: 0.13
Nodes (12): CreateElectionDialog(), CreateElectionDialogProps, ElectionCard(), ElectionCardProps, ElectionListHeader(), ElectionListHeaderProps, ElectionListView(), ElectionListViewProps (+4 more)

### Community 23 - "scheduleApi"
Cohesion: 0.08
Nodes (31): GET(), runtime, GET(), runtime, GET(), runtime, GET(), runtime (+23 more)

### Community 24 - "login-form.tsx"
Cohesion: 0.32
Nodes (9): AuthFrame(), dismissKeyboard(), ClientAuthGate(), LoginForm(), LoginPage(), PageLoading(), PasswordSetupForm(), PasswordSetupPage() (+1 more)

### Community 25 - "calendarApi"
Cohesion: 0.06
Nodes (43): GET(), runtime, GET(), runtime, GET(), runtime, POST(), runtime (+35 more)

### Community 26 - "ReviewQueue"
Cohesion: 0.16
Nodes (18): WorshipDraft, changes(), Edit, LocalSession, projectSession(), ReviewChange, ReviewQueue(), back() (+10 more)

### Community 27 - "role-assign-dialog.tsx"
Cohesion: 0.16
Nodes (10): AssignTarget, Department, Field(), RoleAssignDialog(), RoleAssignForm(), ScheduleAssignmentHint(), scheduleRules, AccessRole (+2 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "event-create.ts"
Cohesion: 0.14
Nodes (20): CalendarCreateContext, persistNewCalendarEvent(), WORSHIP_INFORMATION_RECIPIENT, EventInput, composeWorshipInformationRequest(), DuplicateWorshipHymn, findDuplicateWorshipHymns(), HymnOccurrence (+12 more)

### Community 31 - "calendar/event-editor.tsx"
Cohesion: 0.09
Nodes (42): 5.1 Shared Core (`packages/core/src/`), EventEditor(), applyPreset(), EventPresetSelector(), EventResponsibilityBadges(), caretPosition(), mentionAt(), missingInformationContacts() (+34 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "useKeyboardScrollSpace"
Cohesion: 0.52
Nodes (6): useKeyboardScrollSpace(), blur(), focus(), restore(), schedule(), update()

### Community 34 - "ElectionDetailView.tsx"
Cohesion: 0.13
Nodes (23): ElectionDetailView(), ElectionDetailViewProps, post(), Run, ElectionTabs(), CountedBallotsCard(), save(), ElectionAudit() (+15 more)

### Community 35 - "Architecture and integration guide"
Cohesion: 0.13
Nodes (15): API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Filter navigation and age contract, Inline fields and department roles (+7 more)

### Community 36 - "member-table.tsx"
Cohesion: 0.06
Nodes (62): downloadCsv(), BoardYear, DepartmentBulkAction, useDepartmentMembers(), currentYear(), findProfiles(), leaveSelection(), openBoard() (+54 more)

### Community 37 - "calendar-immediate-mail.ts"
Cohesion: 0.09
Nodes (25): Context, GET(), POST(), runtime, POST(), runtime, GET(), POST() (+17 more)

### Community 38 - "rules.ts"
Cohesion: 0.08
Nodes (8): calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), selectByMinimumThreshold(), selectTopCandidates(), ElectionProgress, ElectionRoundDetail

### Community 39 - "client-router.ts"
Cohesion: 0.17
Nodes (19): historyPosition, isHistoryNavigation(), listeners, notify(), observedPath, onPopState(), onScroll(), previousActiveTabIndex (+11 more)

### Community 40 - "directory.ts"
Cohesion: 0.11
Nodes (22): AgeBound, AgeRangeSchema, getAge(), localDateFormatter, isApiMode(), areas, locations, CompactMember (+14 more)

### Community 41 - "department-board.ts"
Cohesion: 0.17
Nodes (20): Context, GET(), PATCH(), PUT(), runtime, authorize(), BoardMember, canonical() (+12 more)

### Community 42 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, prettier@^3.9.10, sharp@^0.35.5, tsx@^4.20.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.9.0 (+10 more)

### Community 43 - "core/package.json"
Cohesion: 0.13
Nodes (18): dependencies, react@^19.2.0, @tanstack/react-query@5.107.1, @tanstack/react-query-persist-client@^5.107.1, zod@^4.0.0, zustand@^5.0.0, exports, react (+10 more)

### Community 44 - "server/session.ts"
Cohesion: 0.07
Nodes (56): POST(), runtime, POST(), runtime, POST(), runtime, POST(), runtime (+48 more)

### Community 45 - "my-assignments.tsx"
Cohesion: 0.16
Nodes (20): assignmentResponsibilityLabel(), churchDay(), DayResponsibilities(), programTitle(), receptionSession(), responsibilityText(), normalizeName(), person() (+12 more)

### Community 46 - "src/index.ts"
Cohesion: 0.17
Nodes (20): ClientError(), roleLabels, statusLabels, DirectoryCards(), DirectoryLoading(), DirectoryPagination(), DirectoryResults(), MemberDirectory() (+12 more)

### Community 47 - "use-member-detail.ts"
Cohesion: 0.33
Nodes (11): memberShortcutKey(), MemberShortcuts, MemberShortcutScope, memory, parseMemberShortcuts(), readShortcutSnapshot(), recordMemberView(), subscribeMemberShortcuts() (+3 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 50 - "calendar-toolbar.tsx"
Cohesion: 0.27
Nodes (7): CalendarToolbar(), CalendarToolbarProps, useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey, hasScheduleCreation()

### Community 51 - "ref_node_fs"
Cohesion: 0.11
Nodes (11): @tailwindcss/vite@^4.1.0, localBelievers(), offlineShell(), @tailwindcss/vite, path, privateExists, publicExists, hash (+3 more)

### Community 52 - "scrutineer-page.tsx"
Cohesion: 0.08
Nodes (29): download(), download(), downloadElectionFile(), openDocument(), download(), post(), Results(), ResultsProps (+21 more)

### Community 53 - "domain/types.ts"
Cohesion: 0.09
Nodes (28): ActionsPanel(), ActionsPanelProps, ElectionHeaderProps, RoundSelectorProps, AssignedElectionRound, canUserAccessElection(), canUserAdminElection(), CastVoteInput (+20 more)

### Community 54 - "web-admin/package.json"
Cohesion: 0.12
Nodes (17): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+9 more)

### Community 55 - "server/schedules.ts"
Cohesion: 0.15
Nodes (24): GET(), runtime, Context, POST(), runtime, POST(), runtime, queueScheduleNotifications() (+16 more)

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.08
Nodes (26): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Department-sourced reception verification — 9 November 2026, Editable reception table text — 9 November 2026, Editing and lifecycle (+18 more)

### Community 57 - "Church Member Management"
Cohesion: 0.13
Nodes (15): Applications and request flow, Architecture, Church Member Management, Contents, Database model and migrations, Development commands and verification, Environment configuration, Importing local test data (+7 more)

### Community 58 - "Button"
Cohesion: 0.07
Nodes (57): AccountCredentials(), AnimatedSheetContent(), ConnectionIssue(), BOARD_POSITIONS, BoardPerson, BoardRoleEditor(), BoardYears(), fold() (+49 more)

### Community 60 - "server/reception.ts"
Cohesion: 0.22
Nodes (14): GET(), PUT(), runtime, POST(), runtime, previewReceptionMonth(), receptionTeam(), saveReceptionTeam() (+6 more)

### Community 61 - "tickets/ticket-card.tsx"
Cohesion: 0.24
Nodes (9): TicketStatusBadge(), ticketStatusLabel(), TicketCandidateLine(), TicketCandidates(), TicketCard(), TicketCardData, copyTicketId(), TicketNumber() (+1 more)

### Community 62 - "use-public-election.ts"
Cohesion: 0.17
Nodes (16): publicErrorMessage(), readPublicElectionDevice(), key(), readPublicDraft(), storePublicDraft(), INELIGIBLE_ERROR_CODES, initialId(), initialPin() (+8 more)

### Community 63 - "public-election.ts"
Cohesion: 0.11
Nodes (16): ElectionPoint, PUBLIC_CONNECTION_REASON_LABELS, PUBLIC_DEFAULT_ACCURACY_METERS, PUBLIC_DEFAULT_RADIUS_METERS, PUBLIC_ELECTION_POLL_MS, PUBLIC_LOCATION_MAX_AGE_MS, PUBLIC_OTP_CARD_HEADER, PUBLIC_OTP_CARD_INSTRUCTIONS (+8 more)

### Community 64 - "mobile-client/package.json"
Cohesion: 0.08
Nodes (37): dependencies, @hookform/resolvers@^6.0.0, jsqr@^1.4.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@* (+29 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.14
Nodes (13): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+5 more)

### Community 66 - "displayCalendarDate"
Cohesion: 0.23
Nodes (13): CalendarMonthView(), ReceptionCellTextarea(), saveReceptionImage(), ReceptionTable(), content(), errorCell(), saveScheduleImage(), receptionWordLayout() (+5 more)

### Community 67 - "public-election-page.tsx"
Cohesion: 0.19
Nodes (12): CheckResult, PublicConnectionCheck(), descriptions, ElectionEligibilityError(), EligibilityIllustration(), Reason, SingleLineText(), PublicJoinCard() (+4 more)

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
Cohesion: 0.12
Nodes (11): Calendar server feature, Account access, Application services: one named use case, Backend development patterns, Boundaries to preserve, Durable jobs and after-commit work, Notification center, Sources and recipients (+3 more)

### Community 72 - "Authentication and access control"
Cohesion: 0.17
Nodes (12): API surface, Authentication and access control, Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Permission matrix, Prepared local database (+4 more)

### Community 73 - "schemas.ts"
Cohesion: 0.11
Nodes (16): AreaSchema, DepartmentIdSchema, EventDateSchema, localToday(), LocationSchema, MembershipSchema, MemberStatusHistoryEntrySchema, NoteVisibilitySchema (+8 more)

### Community 74 - "Architecture and code organization"
Cohesion: 0.20
Nodes (10): Architecture and code organization, Calendar module map, Follow an event save, Frontend boundaries, Further restructuring, Making your first change, Patterns used here, Read the project in this order (+2 more)

### Community 75 - "Worship programs: automatic email updates and phone-ready Viber drafts"
Cohesion: 0.18
Nodes (11): Current save behavior, Device verification, Email link compatibility and alternate labels, Failure handling and retries, Opening the email on a phone, Parsing and missing information, People-in-charge detection, Persistence and compatibility (+3 more)

### Community 76 - "choir-memberships/route.ts"
Cohesion: 0.29
Nodes (9): POST(), runtime, authorized(), GET(), runtime, currentChurchYear(), reassignChoirMemberships(), choirDepartmentForAge() (+1 more)

### Community 77 - "src/calendar.ts"
Cohesion: 0.13
Nodes (17): GET(), runtime, exportCalendarPreview(), CalendarDelivery, calendarExportPreview(), calendarExportText(), calendarPermissions, CalendarRange (+9 more)

### Community 78 - "src/member-sync.ts"
Cohesion: 0.14
Nodes (18): adminKinds, CachedPage, CachedRow, detailKinds, listKinds, memberKinds, removeMemberReads(), Cursor (+10 more)

### Community 79 - "@prisma/composer"
Cohesion: 0.32
Nodes (5): @prisma/composer-prisma-cloud@0.38.0, prisma@8.0.0-rc.33, prisma, @prisma/composer, @prisma/composer-prisma-cloud

### Community 80 - "navigateClient"
Cohesion: 0.20
Nodes (18): 5.2 Mobile Client (`apps/mobile-client/src/`), currentClientPath(), goBackClient(), isNativeHistoryNavigation(), navigateClient(), commit(), useClientRoute(), canonicalize() (+10 more)

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "web-admin/package.json"
Cohesion: 0.06
Nodes (45): dependencies, argon2@^0.45.2, @hookform/resolvers@^6.0.0, jose@^6.2.15, lucide-react@^0.468.0, next@^16.0.0, next-themes@^0.4.6, nodemailer@^10.3.1 (+37 more)

### Community 84 - "Bầu cử / Election module"
Cohesion: 0.05
Nodes (35): Summary, API, Assigned normal-user access, Audit polling scope, Bầu cử / Election module, Complete polling lifecycle, Consolidated storage (migration 052), Edit and delete elections (+27 more)

### Community 85 - "renderScheduleDocument"
Cohesion: 0.13
Nodes (40): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyCellChange, QuarterlyWorkTable(), cell(), ReceptionCellChange (+32 more)

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "query-persistence.ts"
Cohesion: 0.17
Nodes (20): 16. Common Conventions / Gotchas, usePersonnel(), useCalendarResponsibilities(), allowed(), allowedRoots, clearPersistedReads(), database(), durableQuery() (+12 more)

### Community 89 - "main.tsx"
Cohesion: 0.08
Nodes (24): client, root, start(), OfflineBanner(), PageErrorBoundary, Providers(), pushRegistrationError(), Context (+16 more)

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 92 - "worship-contributions.ts"
Cohesion: 0.06
Nodes (71): authorized(), comingWeekRange(), GET(), runtime, POST(), runtime, POST(), runtime (+63 more)

### Community 93 - "election-audit.tsx"
Cohesion: 0.16
Nodes (21): AUDIT_FILTERS, auditFeed(), AuditFeedEntry, AuditFilter, AuditFeedList(), timestamp(), actions, ActivityLogs() (+13 more)

### Community 94 - "server/calendar.ts"
Cohesion: 0.16
Nodes (31): GET(), runtime, GET(), runtime, reviewCalendarContribution(), eventDto(), iso(), calendarEvent() (+23 more)

### Community 95 - "ref_node_crypto"
Cohesion: 0.23
Nodes (12): POST(), runtime, authorize(), blank(), fields, Ids, labels, MergeInput (+4 more)

### Community 96 - "election-page.tsx"
Cohesion: 0.09
Nodes (44): ElectionPage, Audit(), ElectionPageBottomNav(), ElectionPage(), errorMessage(), post(), Run, ElectionSync() (+36 more)

### Community 97 - "auth-session.tsx"
Cohesion: 0.15
Nodes (25): advanceAuthEpoch(), ApiError, clearBrowserAuth(), clearRefreshRequest(), currentAuthBootstrap(), enableApiMode(), expire(), REAUTHENTICATION_MESSAGE (+17 more)

### Community 98 - "src/schedules.ts"
Cohesion: 0.11
Nodes (21): editableDuty(), managerAny(), canCreateScheduleCategory(), canEditScheduleDuty(), canManageScheduleCategory(), canViewSchedules(), copyScheduleDraft(), days() (+13 more)

### Community 99 - "auth-contract.ts"
Cohesion: 0.16
Nodes (16): 6. Authentication & Permissions, canOpenBoardTeam(), canOpenLeaderTeam(), CreateAccountSchema, departmentScopedRoles, hasBoardRole(), hasHistoryManagementRole(), hasLeaderRole() (+8 more)

### Community 100 - "connection-check.ts"
Cohesion: 0.32
Nodes (11): activeChecks, checkPublicElectionConnection(), errorReason(), flushAllPublicConnectionReports(), flushPublicConnectionReports(), key(), queue(), readQueue() (+3 more)

### Community 101 - "createRequestId"
Cohesion: 0.21
Nodes (9): sendEmail(), PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem(), save(), generate() (+1 more)

### Community 102 - "local-database.ts"
Cohesion: 0.10
Nodes (17): children, launch(), require, root, stop(), args, connection(), localEnvFile (+9 more)

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.22
Nodes (14): cdp(), check(), click(), clickText(), delay(), departments, evaluate(), fixture (+6 more)

### Community 105 - "Church calendar, email groups, delivery and Word export"
Cohesion: 0.15
Nodes (13): Built-in event presets, Church calendar, email groups, delivery and Word export, Database and APIs, Delivery states and recovery, Deployment and verification, Email calendar export to Ban Trình chiếu, Email groups, Event entry and parsing (+5 more)

### Community 107 - "members-compact.ts"
Cohesion: 0.26
Nodes (9): GET(), runtime, CompactMember, compactMemberDto(), CompactMembersPage, date(), iso(), listMembersCompact() (+1 more)

### Community 108 - "use-workspace-route.ts"
Cohesion: 0.30
Nodes (9): App(), currentClientSearch(), useClientSearch(), useWorkspaceRoute(), WorkspaceRoute, matchWorkspaceRoute(), resolveWorkspacePath(), WorkspaceTabs() (+1 more)

### Community 109 - "api/elections/[[...path]]/route.ts"
Cohesion: 0.29
Nodes (6): Context, GET, handler(), POST, PUT, runtime

### Community 110 - "public/elections/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (6): Context, GET, handler(), POST, runtime, publicElectionApi()

### Community 111 - "push.ts"
Cohesion: 0.15
Nodes (14): 3. Monorepo Conventions, Design system and development conventions, Frontend implementation, Loading views, Maintaining the system, System assessment, Visual ownership, clientPath() (+6 more)

### Community 112 - "index.tsx"
Cohesion: 0.05
Nodes (51): DepartmentMembersState, DepartmentMenu(), ElectionPageBottomNavProps, ElectionTabsProps, Election, ElectionActions(), save(), ElectionResultsActions() (+43 more)

### Community 113 - "ElectionCandidate"
Cohesion: 0.13
Nodes (23): BallotPreviewProps, CandidateList(), CandidateListProps, CandidateSelection(), CandidateSelectionProps, TicketEntryForm(), handleKeyDown(), TicketEntryFormProps (+15 more)

### Community 114 - "components/index.ts"
Cohesion: 0.36
Nodes (6): ElectionHeader(), ElectionSelector(), ElectionSelectorProps, ElectionPageHeader(), ElectionPageHeaderProps, Election

### Community 115 - "schedule-editor.tsx"
Cohesion: 0.09
Nodes (35): DateInput(), DropdownBox(), DropdownBoxProps, ScheduleEventEditor(), change(), move(), ScheduleCopy(), draftKey() (+27 more)

### Community 116 - "public/sw.js"
Cohesion: 0.40
Nodes (4): ASSETS, destination(), SHELL_ASSETS, submit()

### Community 117 - "capacity.ts"
Cohesion: 0.27
Nodes (9): Capacity, publicElectionBusy(), setting(), shared, Waiter, withPublicElectionCapacity(), cancel(), cleanup() (+1 more)

### Community 123 - "schedule-categories/route.ts"
Cohesion: 0.25
Nodes (9): GET(), PATCH(), runtime, GET(), POST(), runtime, configureScheduleCategory(), listSchedules() (+1 more)

### Community 124 - "generateReceptionSchedule"
Cohesion: 0.31
Nodes (8): generateReceptionSchedule(), add(), assign(), canSwapInto(), dayKey(), dutiesFor(), serviceKey(), defaultScheduleSettings()

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 126 - "savedWorshipViberDraft"
Cohesion: 0.29
Nodes (8): reportLinkDiagnostics(), GET(), runtime, savedWorshipViberDraft(), createWorshipViberDraftLink(), createWorshipViberRecipientLink(), encodeQueryValue(), getWorshipViberDiagnostics()

### Community 127 - "election-results-metrics.tsx"
Cohesion: 0.29
Nodes (8): MetricCard(), MetricCardProps, MetricsPanel(), MetricsPanelProps, ElectionMetricId, electionSummaryMetrics(), ElectionSummary, icons

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.11
Nodes (18): ElectionPageRoundContent(), renderEntryContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps, ResultsTable(), ResultsTableProps (+10 more)

### Community 130 - "catalog.ts"
Cohesion: 0.32
Nodes (7): DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, sortDepartments()

### Community 133 - "Schedule & Ministry Assignment Management"
Cohesion: 0.40
Nodes (5): Direct reception table editing, Extra reception dates, Monthly reception assignments, Schedule & Ministry Assignment Management, Temporary reception drafts and official submission

### Community 134 - "getLocalDataset"
Cohesion: 0.27
Nodes (9): key(), read(), seed(), write(), all(), describeDepartments(), enrich(), importedProfile() (+1 more)

### Community 135 - "database-performance.md"
Cohesion: 0.40
Nodes (4): Consolidation (migration 052), Local database performance review, Retired tables, Vercel connection failures (2026-12-02)

### Community 136 - "public/candidate-selection.tsx"
Cohesion: 0.39
Nodes (6): PublicCandidateList(), PublicCandidateSelection(), PublicSelectionTabs(), MAX_ELECTION_SELECTIONS, matchesElectionName(), PublicElectionCandidate

### Community 137 - "copySchedule"
Cohesion: 0.28
Nodes (7): Context, POST(), runtime, Context, POST(), runtime, copySchedule()

### Community 139 - "calendar-page.tsx"
Cohesion: 0.12
Nodes (22): eventColor(), eventColors, weekdayLabels, CalendarListView(), CalendarMonthPreview(), CalendarExport, CalendarPage(), handleTouchEnd() (+14 more)

### Community 140 - "local-data.ts"
Cohesion: 0.22
Nodes (8): datasets, DatasetSchema, LocalDataset, SourceProfile, SourceProfileSchema, IdSchema, MemberDetailInputSchema, MemberSchema

### Community 141 - "Production loading performance"
Cohesion: 0.33
Nodes (5): Device cache, Lists and SQL, Production loading performance, Startup and navigation, Timing and later verification

### Community 142 - "Pages and API reference"
Cohesion: 0.50
Nodes (4): Authentication endpoints, Main pages, Member and management endpoints, Pages and API reference

### Community 143 - "Deployment and operations"
Cohesion: 0.50
Nodes (4): Deployment and operations, Operational responsibilities, Release procedure, Runtime topology

### Community 144 - "local-database.ts"
Cohesion: 0.28
Nodes (8): cluster, directory, envFile, exists(), log, main(), run(), socket

### Community 145 - "grantScheduleLeader"
Cohesion: 0.43
Nodes (7): GET(), PATCH(), runtime, administrators(), grantScheduleLeader(), grantToken(), scheduleLeaders()

### Community 146 - "Administrative features"
Cohesion: 0.67
Nodes (3): Administrative features, Duplicate-profile merging, Member management

### Community 147 - "Backup, archival, and handoff"
Cohesion: 0.67
Nodes (3): Backup, archival, and handoff, What to preserve privately, What to share for code review

### Community 148 - "Persistent login"
Cohesion: 0.33
Nodes (6): Client example, Endpoint contract, Implementation, Limits and security rationale, Persistent login, Revocation and replay

### Community 149 - "Member-facing features"
Cohesion: 0.40
Nodes (5): Confidential history, Directory and navigation, Filters, Member-facing features, Profile details and editing

### Community 152 - "Authentication and persistent sessions"
Cohesion: 0.50
Nodes (4): Authentication and persistent sessions, Credentials and token lifecycle, Identifier-first login, Security boundaries and tradeoffs

### Community 153 - "Activity"
Cohesion: 0.50
Nodes (4): Membership, Shared model, Activity, Project scope and implementation status

### Community 155 - "src/department-members.ts"
Cohesion: 0.50
Nodes (3): DEPARTMENT_BULK_LIMIT, DepartmentMembershipBulkInput, memberIds

### Community 156 - "SKILL.md"
Cohesion: 0.50
Nodes (3): 1. Token-Saving Workflow, 2. Vite Project Conventions, 3. Mobile-First Web Standards

### Community 161 - "createElectionPolling"
Cohesion: 0.60
Nodes (6): createElectionPolling(), navigation(), refresh(), resume(), schedule(), stop()

### Community 172 - "member-table.tsx"
Cohesion: 0.12
Nodes (24): formatCsv(), MemberUpdateResult, getPersonnelMissions(), savePersonnelMissions(), personnelCollator, personnelCsv(), sortPersonnelDepartments(), DraftMission (+16 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 990 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `HttpError` connect `HttpError` to `members.ts`, `email-groups.ts`, `failure`, `db.ts`, `copySchedule`, `src/quarterly-work.ts`, `grantScheduleLeader`, `election-team-word.ts`, `scheduleApi`, `calendarApi`, `event-create.ts`, `calendar-immediate-mail.ts`, `department-board.ts`, `server/session.ts`, `server/schedules.ts`, `server/reception.ts`, `choir-memberships/route.ts`, `src/calendar.ts`, `renderScheduleDocument`, `worship-contributions.ts`, `server/calendar.ts`, `ref_node_crypto`, `members-compact.ts`, `capacity.ts`, `schedule-categories/route.ts`, `savedWorshipViberDraft`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `use-ticket-entry.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11149825783972125 - nodes in this community are weakly interconnected._
- **Why does `apiRequest()` connect `apiRequest` to `use-ticket-entry.ts`, `Card`, `client.ts`, `Input`, `calendar-page.tsx`, `Input`, `Church Management Platform — Agent Documentation`, `use-elections.ts`, `demo.ts`, `election-admin-page.tsx`, `login-form.tsx`, `ReviewQueue`, `role-assign-dialog.tsx`, `calendar/event-editor.tsx`, `ElectionDetailView.tsx`, `member-table.tsx`, `directory.ts`, `member-table.tsx`, `src/index.ts`, `use-member-detail.ts`, `calendar-toolbar.tsx`, `scrutineer-page.tsx`, `Button`, `src/member-sync.ts`, `navigateClient`, `query-persistence.ts`, `main.tsx`, `election-audit.tsx`, `election-page.tsx`, `auth-session.tsx`, `push.ts`, `index.tsx`, `schedule-editor.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `members.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05554386703134862 - nodes in this community are weakly interconnected._