# Graph Report - church-management  (2026-12-03)

## Corpus Check
- 737 files · ~314,523 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .webmanifest 3, (none) 2, .example 1)

## Summary
- 3756 nodes · 12581 edges · 168 communities (140 shown, 28 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 248 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2b3aae62`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- LoadingView
- members.ts
- roles.ts
- src/reception.ts
- client.ts
- location-settings-form.tsx
- src/index.ts
- public/api.ts
- query-keys.ts
- http.ts
- ref_zod
- Input
- src/quarterly-work.ts
- candidate-manager.tsx
- Church Management Platform — Agent Documentation
- use-ticket-entry.ts
- devDependencies
- use-elections.ts
- cn
- election-team-word.ts
- public-election/api.ts
- demo.ts
- ElectionDetailView.tsx
- server/schedules.ts
- login-form.tsx
- calendarApi
- ReviewQueue
- role-assign-dialog.tsx
- ui/package.json
- with
- server/event-responsibility.ts
- worship-mention-textarea.tsx
- scripts
- useKeyboardScrollSpace
- ElectionDetailView.tsx
- Architecture and integration guide
- member-table.tsx
- worship-contributions.ts
- rules.ts
- client-router.ts
- Card
- department-board.ts
- package.json
- core/package.json
- server/session.ts
- my-assignments.tsx
- use-member-directory.ts
- ref_tanstack_react_query
- import-believers.py
- failure
- ElectionSettingsTabs.tsx
- actions.ts
- scrutineer-page.tsx
- domain/types.ts
- web-admin/package.json
- requireElection
- Schedule & Ministry Assignment Management
- Church Member Management
- Button
- isAdministrativeRead
- tickets/ticket-card.tsx
- use-public-election.ts
- public-election.ts
- mobile-client/package.json
- Hội Thánh PWA and device notifications
- directory.ts
- public-election-page.tsx
- compilerOptions
- vercel.json
- ui-interactions.test.ts
- README.md
- Authentication and access control
- personnel-missions.ts
- Architecture and code organization
- Worship programs: automatic email updates and phone-ready Viber drafts
- audit
- pwa-settings.tsx
- src/member-sync.ts
- @prisma/composer
- navigateClient
- Calendar, event email and Word export
- Supporting documentation
- dependencies
- Bầu cử / Election module
- renderScheduleDocument
- scripts
- Local believer workbook fixture
- query-persistence.ts
- main.tsx
- dependencies
- overrides
- push-subscriptions.ts
- election-audit.tsx
- server/calendar.ts
- requirePermission
- election-page.tsx
- auth-session.tsx
- schemas.ts
- db.ts
- connection-check.ts
- auth-contract.ts
- local-database.ts
- scripts
- check-responsive-ui.mts
- calendar-responsibilities.ts
- server/department-members.ts
- use-workspace-route.ts
- api/elections/[[...path]]/route.ts
- push.ts
- otps.ts
- index.tsx
- ElectionCandidate
- components/index.ts
- createRequestId
- public/sw.js
- local-schedule-drafts.ts
- public/pwa/sw.js
- core/pwa/sw.js
- CalendarMonthViewProps
- AGENTS.md
- ticket-card-action.tsx
- rounds/[[...path]]/route.ts
- tickets/[[...path]]/route.ts
- Local development
- Persistent login
- election-results-metrics.tsx
- ElectionPageRoundContent.tsx
- catalog.ts
- Schedule & Ministry Assignment Management
- Design system and development conventions
- database-performance.md
- public/candidate-selection.tsx
- AuthState
- member-read-sync.md
- calendar-page.tsx
- lucide-react@^0.468.0
- Production loading performance
- src/department-members.ts
- Deployment and operations
- local-database.ts
- search.ts
- jose
- nodemailer
- migrate-local-database.mjs
- Member-facing features
- AuthEventStream
- PersonCardProps
- @org/core@*
- pdfkit
- layout.tsx
- age.ts
- SKILL.md
- qrcode@^1.5.4
- react-dom@^19.2.0
- exceljs
- CalendarToolbarProps
- Backend development patterns
- Notification center
- react-hook-form@^7.65.0
- @tanstack/react-query@5.107.1
- @tanstack/react-table@^8.21.0
- @vercel/functions
- zod@^4.0.0

## God Nodes (most connected - your core abstractions)
1. `Button()` - 255 edges
2. `HttpError` - 231 edges
3. `apiRequest()` - 165 edges
4. `failure()` - 128 edges
5. `json()` - 114 edges
6. `withActor()` - 113 edges
7. `useAuth()` - 107 edges
8. `Dialog()` - 101 edges
9. `ErrorMessage()` - 91 edges
10. `cn()` - 83 edges

## Surprising Connections (you probably didn't know these)
- `4. Database (PostgreSQL, schema `church`)` --references--> `AccessRole`  [INFERRED]
  AGENTS.md → packages/core/src/auth-contract.ts
- `Lists and SQL` --references--> `getSchedule()`  [INFERRED]
  docs/performance.md → apps/web-admin/lib/server/schedules.ts
- `Follow an event save` --references--> `calendarApi()`  [INFERRED]
  docs/architecture.md → apps/web-admin/lib/server/calendar-api.ts
- `People-in-charge detection` --references--> `matchEventResponsibilities()`  [INFERRED]
  docs/worship-programs.md → packages/core/src/event-responsibility.ts
- `Registration troubleshooting` --references--> `subscribe()`  [INFERRED]
  docs/pwa.md → apps/mobile-client/src/client-router.ts

## Import Cycles
- None detected.

## Communities (168 total, 28 thin omitted)

### Community 0 - "LoadingView"
Cohesion: 0.21
Nodes (13): BottomNav(), BottomNavProps, ClosedStateView(), ClosedStateViewProps, DraftStateView(), DraftStateViewProps, ManualTicketEntryPage(), RoundSelector() (+5 more)

### Community 1 - "members.ts"
Cohesion: 0.08
Nodes (39): Context, GET(), PATCH(), runtime, GET(), runtime, GET(), runtime (+31 more)

### Community 2 - "roles.ts"
Cohesion: 0.11
Nodes (29): GET(), runtime, PUT(), runtime, GET(), runtime, GET(), POST() (+21 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.08
Nodes (43): draftKey(), ScheduleEditor(), download(), editableDuty(), requestAction(), update(), ScheduleMenuAction, stableKey() (+35 more)

### Community 4 - "client.ts"
Cohesion: 0.09
Nodes (33): castVote(), configureRound(), createElection(), exportElectionBackup(), fetchCandidates(), fetchElection(), fetchElectionActivity(), fetchElectionAudit() (+25 more)

### Community 5 - "location-settings-form.tsx"
Cohesion: 0.16
Nodes (14): fromConfig(), LocationSettingsForm(), locate(), save(), PublicLocationSettings, PublicSessionConfig, VenueAddressSearch(), VenuePreview() (+6 more)

### Community 6 - "src/index.ts"
Cohesion: 0.08
Nodes (14): EventResponsibilityBadges(), ConnectionIssue(), ElectionResultsCandidateTableProps, PublicLocationCard(), ElectionOtp, OtpCard(), OtpResponse, PublicOtpManager() (+6 more)

### Community 7 - "public/api.ts"
Cohesion: 0.27
Nodes (14): isRetryablePublicError(), performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), publicRetryDelay(), retryPublicElectionRequest(), waitForPublicRetry() (+6 more)

### Community 8 - "query-keys.ts"
Cohesion: 0.10
Nodes (7): electionKeys, getCandidatesQueryOptions(), getElectionDetailQueryOptions(), getElectionListQueryOptions(), getRoundDetailQueryOptions(), getRoundResultsQueryOptions(), getScrutineersQueryOptions()

### Community 9 - "http.ts"
Cohesion: 0.11
Nodes (15): GET(), runtime, POST(), runtime, POST(), runtime, authenticatedJsonApi(), JsonRequestMode (+7 more)

### Community 10 - "ref_zod"
Cohesion: 0.11
Nodes (30): electionApi(), localTicket, reconcileElectionBackup(), electionBallotsSql, createFollowupElection(), conflict(), deleteElection(), editElection() (+22 more)

### Community 11 - "Input"
Cohesion: 0.07
Nodes (37): AnimatedSheetContent(), DateInput(), formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), Option, ProfileChoiceList() (+29 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.13
Nodes (42): checkQuarterlyWork(), quarterlyDirectoryMembers(), quarterlyReceptionUnavailableDays(), quarterlyRosterMembers(), receptionTextMembers(), resolveQuarterlyText(), scheduledPeople(), validateQuarterlyConflicts() (+34 more)

### Community 13 - "candidate-manager.tsx"
Cohesion: 0.14
Nodes (17): CandidateManager, post(), CandidateAddDialog(), CandidateEmptyState(), CandidateEmptyStateProps, CandidateFilterList(), CandidateFilterListProps, FilterMember (+9 more)

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.11
Nodes (18): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 17. Implementation boundaries and patterns, 1. Project Overview (+10 more)

### Community 15 - "use-ticket-entry.ts"
Cohesion: 0.14
Nodes (16): CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), EntryProps, errorMessage(), useTicketEntry(), changeQuery() (+8 more)

### Community 16 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, esbuild@^0.28.2, jsdom@^26.1.0, sharp@^0.35.5, tailwindcss@^4.1.0, @tailwindcss/vite@^4.1.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8 (+16 more)

### Community 17 - "use-elections.ts"
Cohesion: 0.11
Nodes (35): assignScrutineers(), fetchOnlineTickets(), fetchTickets(), previewElectionBackup(), reopenRound(), restoreElectionBackup(), stopRound(), voidOnlineTicket() (+27 more)

### Community 18 - "cn"
Cohesion: 0.06
Nodes (54): ApplicationSettings(), Notifications, SettingsDestination, SettingsLink(), settingsPages, eventColor(), eventColors, weekdayLabels (+46 more)

### Community 19 - "election-team-word.ts"
Cohesion: 0.27
Nodes (15): electionTeamExcel(), heading(), table(), ElectionTeamExport, teamExportDate(), teamStats(), teamTicketStatus(), teamMinutes() (+7 more)

### Community 20 - "public-election/api.ts"
Cohesion: 0.10
Nodes (30): Context, GET, handler(), POST, runtime, handlePublicElectionApi(), respond(), publicElectionApi() (+22 more)

### Community 21 - "demo.ts"
Cohesion: 0.11
Nodes (22): audit(), historyActor(), key(), memory, read(), seed(), Snapshot, viewerId (+14 more)

### Community 22 - "ElectionDetailView.tsx"
Cohesion: 0.10
Nodes (19): CreateElectionDialog(), ElectionCard(), ElectionCardProps, ElectionDetailView(), ElectionDetailViewProps, Run, ElectionListHeader(), ElectionListHeaderProps (+11 more)

### Community 23 - "server/schedules.ts"
Cohesion: 0.03
Nodes (111): GET(), runtime, GET(), runtime, GET(), runtime, GET(), runtime (+103 more)

### Community 24 - "login-form.tsx"
Cohesion: 0.31
Nodes (10): AuthFrame(), dismissKeyboard(), ClientAuthGate(), LoginForm(), LoginPage(), PageLoading(), PasswordSetupForm(), PasswordSetupPage() (+2 more)

### Community 25 - "calendarApi"
Cohesion: 0.05
Nodes (57): DELETE(), runtime, POST(), runtime, Context, DELETE(), GET(), PATCH() (+49 more)

### Community 26 - "ReviewQueue"
Cohesion: 0.15
Nodes (20): WorshipDraft, changes(), Edit, LocalSession, projectSession(), ReviewChange, ReviewQueue(), back() (+12 more)

### Community 27 - "role-assign-dialog.tsx"
Cohesion: 0.07
Nodes (33): MemberRoleAssignment(), MemberUpdateResult, getPersonnelMissions(), savePersonnelMissions(), MissionSelect(), collect(), DraftMission, MissionsForm() (+25 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "server/event-responsibility.ts"
Cohesion: 0.16
Nodes (15): GET(), runtime, POST(), runtime, CalendarCreateContext, persistNewCalendarEvent(), eventResponsiblePeople(), previewEventResponsibilities() (+7 more)

### Community 31 - "worship-mention-textarea.tsx"
Cohesion: 0.05
Nodes (59): 5.1 Shared Core (`packages/core/src/`), caretPosition(), mentionAt(), missingInformationContacts(), Trigger, WorshipMentionTextarea(), reportLinkDiagnostics(), Built-in event presets (+51 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "useKeyboardScrollSpace"
Cohesion: 0.67
Nodes (6): useKeyboardScrollSpace(), blur(), focus(), restore(), schedule(), update()

### Community 34 - "ElectionDetailView.tsx"
Cohesion: 0.06
Nodes (46): ElectionPage, download(), downloadResults(), Audit(), AuditProps, Run, CountedBallotsCard(), save() (+38 more)

### Community 35 - "Architecture and integration guide"
Cohesion: 0.11
Nodes (18): Membership, API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Inline fields and department roles (+10 more)

### Community 36 - "member-table.tsx"
Cohesion: 0.05
Nodes (64): 16. Common Conventions / Gotchas, downloadCsv(), formatCsv(), DepartmentMemberCards(), DepartmentBulkAction, DepartmentMember, useDepartmentMembers(), currentYear() (+56 more)

### Community 37 - "worship-contributions.ts"
Cohesion: 0.23
Nodes (14): GET(), runtime, listCalendarContributions(), listWorshipContributions(), reviewer(), reviewWorshipContribution(), saveWorshipReviewSession(), slot() (+6 more)

### Community 38 - "rules.ts"
Cohesion: 0.07
Nodes (9): calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), selectByMinimumThreshold(), selectTopCandidates(), ElectionProgress, ElectionRoundDetail (+1 more)

### Community 39 - "client-router.ts"
Cohesion: 0.21
Nodes (15): historyPosition, listeners, notify(), observedPath, onPopState(), onScroll(), previousActiveTabIndex, routeScroll (+7 more)

### Community 40 - "Card"
Cohesion: 0.12
Nodes (25): 5.4 UI Package (`packages/ui/src/`), CalendarContribution, CalendarReviewPage(), Heading(), ActivityPage(), chartData, ChoirMembershipResult, ChurchStatusReportPage() (+17 more)

### Community 41 - "department-board.ts"
Cohesion: 0.29
Nodes (13): authorize(), BoardMember, canonical(), changeDepartmentBoardMember(), currentYear(), Input, listDepartmentBoard(), persist() (+5 more)

### Community 42 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, prettier@^3.9.10, sharp@^0.35.5, tsx@^4.20.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.9.0 (+10 more)

### Community 43 - "core/package.json"
Cohesion: 0.13
Nodes (18): dependencies, react@^19.2.0, @tanstack/react-query@5.107.1, @tanstack/react-query-persist-client@^5.107.1, zod@^4.0.0, zustand@^5.0.0, exports, react (+10 more)

### Community 44 - "server/session.ts"
Cohesion: 0.10
Nodes (41): POST(), runtime, POST(), runtime, POST(), runtime, POST(), runtime (+33 more)

### Community 45 - "my-assignments.tsx"
Cohesion: 0.16
Nodes (20): assignmentResponsibilityLabel(), churchDay(), DayResponsibilities(), programTitle(), receptionSession(), responsibilityText(), normalizeName(), person() (+12 more)

### Community 46 - "use-member-directory.ts"
Cohesion: 0.17
Nodes (16): ClientError(), roleLabels, statusLabels, DirectoryCards(), DirectoryLoading(), DirectoryPagination(), DirectoryResults(), MemberDirectory() (+8 more)

### Community 47 - "ref_tanstack_react_query"
Cohesion: 0.09
Nodes (41): Action, MemberCardMenu(), choose(), item(), MemberCardMenuMember, choirOptions, MemberChoirSheet(), memberShortcutKey() (+33 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 49 - "failure"
Cohesion: 0.07
Nodes (66): Context, GET(), PATCH(), PUT(), runtime, POST(), runtime, POST() (+58 more)

### Community 50 - "ElectionSettingsTabs.tsx"
Cohesion: 0.10
Nodes (21): ElectionSettingsTabs(), ElectionSettingsTabsProps, SettingsResponse, SubTabId, MainContent(), MainContentProps, BallotActions(), BallotPreview() (+13 more)

### Community 51 - "actions.ts"
Cohesion: 0.19
Nodes (24): JoinInput, joinPublicElection(), publicElectionAction(), publicConnectionAccess(), publicElectionConnection(), publicCredentialHash(), publicNonce(), DEVELOPMENT_ELECTION_PIN (+16 more)

### Community 52 - "scrutineer-page.tsx"
Cohesion: 0.20
Nodes (11): AssignedResponse, ScrutineerPage(), printTeamMinutes(), ScrutineerExportKind, ScrutineerHeader(), ScrutineerNavigation(), exportScrutineerJson(), filename() (+3 more)

### Community 53 - "domain/types.ts"
Cohesion: 0.10
Nodes (25): ActionsPanel(), ActionsPanelProps, RoundSelectorProps, AssignedElectionRound, canUserAccessElection(), canUserAdminElection(), CastVoteInput, ConfigureRoundInput (+17 more)

### Community 54 - "web-admin/package.json"
Cohesion: 0.14
Nodes (19): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+11 more)

### Community 55 - "requireElection"
Cohesion: 0.20
Nodes (18): addSingleCandidate(), candidateList(), candidateSnapshot(), downloadCandidateTemplate(), rowSchema, saveCandidateList(), electionReport(), previewCandidateImport() (+10 more)

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.08
Nodes (26): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Department-sourced reception verification — 9 November 2026, Editable reception table text — 9 November 2026, Editing and lifecycle (+18 more)

### Community 57 - "Church Member Management"
Cohesion: 0.07
Nodes (29): Administrative features, Applications and request flow, Architecture, Authentication and persistent sessions, Authentication endpoints, Backup, archival, and handoff, Church Member Management, Contents (+21 more)

### Community 58 - "Button"
Cohesion: 0.07
Nodes (71): AccountCredentials(), AutoLoadMore(), CalendarExport(), Preview, EmailGroupsPage(), GroupDialog(), GroupForm(), EventEditor() (+63 more)

### Community 60 - "isAdministrativeRead"
Cohesion: 0.13
Nodes (18): Context, GET(), POST(), runtime, POST(), runtime, POST(), runtime (+10 more)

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
Nodes (35): dependencies, @hookform/resolvers@^6.0.0, jsqr@^1.4.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@* (+27 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.13
Nodes (14): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+6 more)

### Community 66 - "directory.ts"
Cohesion: 0.15
Nodes (17): all(), CompactMembersPage, describeDepartments(), DirectoryMemberSchema, enrich(), importedProfile(), datasets, DatasetSchema (+9 more)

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
Cohesion: 0.13
Nodes (4): container, dom, root, jsdom

### Community 71 - "README.md"
Cohesion: 0.20
Nodes (4): Calendar server feature, Account access, Nhân sự Hội Thánh, Admin profile merging

### Community 72 - "Authentication and access control"
Cohesion: 0.17
Nodes (12): API surface, Authentication and access control, Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Permission matrix, Prepared local database (+4 more)

### Community 73 - "personnel-missions.ts"
Cohesion: 0.15
Nodes (21): groupOptions(), Context, GET(), PUT(), runtime, LEGACY_BOARD, MEMBERSHIP_TITLE, authorize() (+13 more)

### Community 74 - "Architecture and code organization"
Cohesion: 0.20
Nodes (10): Architecture and code organization, Calendar module map, Follow an event save, Frontend boundaries, Further restructuring, Making your first change, Patterns used here, Read the project in this order (+2 more)

### Community 75 - "Worship programs: automatic email updates and phone-ready Viber drafts"
Cohesion: 0.18
Nodes (11): Current save behavior, Device verification, Email link compatibility and alternate labels, Failure handling and retries, Opening the email on a phone, Parsing and missing information, People-in-charge detection, Persistence and compatibility (+3 more)

### Community 76 - "audit"
Cohesion: 0.11
Nodes (24): POST(), runtime, DELETE, GET(), mutate(), PATCH, POST, runtime (+16 more)

### Community 77 - "pwa-settings.tsx"
Cohesion: 0.23
Nodes (12): OfflineBanner(), pushRegistrationError(), DeviceSettings(), enable(), inspect(), dismissedUntil(), notificationDismissedUntil(), PwaDeviceSettings() (+4 more)

### Community 78 - "src/member-sync.ts"
Cohesion: 0.14
Nodes (18): adminKinds, CachedPage, CachedRow, detailKinds, listKinds, memberKinds, removeMemberReads(), Cursor (+10 more)

### Community 79 - "@prisma/composer"
Cohesion: 0.32
Nodes (5): @prisma/composer-prisma-cloud@0.38.0, prisma@8.0.0-rc.33, prisma, @prisma/composer, @prisma/composer-prisma-cloud

### Community 80 - "navigateClient"
Cohesion: 0.20
Nodes (19): 3. Monorepo Conventions, currentClientPath(), goBackClient(), isNativeHistoryNavigation(), navigateClient(), commit(), useClientRoute(), canonicalize() (+11 more)

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, argon2@^0.45.2, docx@9.5.1, @hookform/resolvers@^6.0.0, next@^16.0.0, @org/ui@*, pg@^8.23.1, react@^19.2.0 (+12 more)

### Community 84 - "Bầu cử / Election module"
Cohesion: 0.05
Nodes (35): Summary, API, Assigned normal-user access, Audit polling scope, Bầu cử / Election module, Complete polling lifecycle, Consolidated storage (migration 052), Edit and delete elections (+27 more)

### Community 85 - "renderScheduleDocument"
Cohesion: 0.11
Nodes (54): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyCellChange, QuarterlyWorkTable(), cell(), ReceptionCellTextarea() (+46 more)

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "query-persistence.ts"
Cohesion: 0.17
Nodes (17): startTiming(), allowed(), allowedRoots, clearPersistedReads(), database(), DurableRead, durableWrites, readOfflineIdentity() (+9 more)

### Community 89 - "main.tsx"
Cohesion: 0.11
Nodes (13): client, root, start(), deferred(), Component(), preload(), PageErrorBoundary, Context (+5 more)

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 92 - "push-subscriptions.ts"
Cohesion: 0.11
Nodes (25): GET(), runtime, GET(), runtime, POST(), runtime, POST(), runtime (+17 more)

### Community 93 - "election-audit.tsx"
Cohesion: 0.16
Nodes (22): AUDIT_FILTERS, auditFeed(), AuditFeedEntry, AuditFilter, AuditFeedList(), timestamp(), actions, ActivityLogs() (+14 more)

### Community 94 - "server/calendar.ts"
Cohesion: 0.12
Nodes (50): 5.3 Web Admin (`apps/web-admin/`), GET(), runtime, GET(), runtime, CalendarContributionInput, reviewCalendarContribution(), submitCalendarContribution() (+42 more)

### Community 95 - "requirePermission"
Cohesion: 0.14
Nodes (18): GET(), runtime, GET(), runtime, boardDepartments(), leaderDepartments(), DIRECTORY_ID, authorize() (+10 more)

### Community 96 - "election-page.tsx"
Cohesion: 0.10
Nodes (34): ElectionSync(), electionApi, localElection, Action, append(), completed(), db(), digest() (+26 more)

### Community 97 - "auth-session.tsx"
Cohesion: 0.18
Nodes (21): advanceAuthEpoch(), ApiError, clearBrowserAuth(), clearRefreshRequest(), currentAuthBootstrap(), enableApiMode(), expire(), REAUTHENTICATION_MESSAGE (+13 more)

### Community 98 - "schemas.ts"
Cohesion: 0.12
Nodes (14): AreaSchema, DepartmentIdSchema, EventDateSchema, localToday(), MembershipSchema, MemberStatusHistoryEntrySchema, NoteVisibilitySchema, Organization (+6 more)

### Community 99 - "db.ts"
Cohesion: 0.08
Nodes (54): authorized(), comingWeekRange(), GET(), runtime, definiteFailure(), deliverCalendarItems(), deliverNext(), escapeEventHtml() (+46 more)

### Community 100 - "connection-check.ts"
Cohesion: 0.32
Nodes (11): activeChecks, checkPublicElectionConnection(), errorReason(), flushAllPublicConnectionReports(), flushPublicConnectionReports(), key(), queue(), readQueue() (+3 more)

### Community 101 - "auth-contract.ts"
Cohesion: 0.17
Nodes (14): 6. Authentication & Permissions, canOpenBoardTeam(), canOpenLeaderTeam(), CreateAccountSchema, departmentScopedRoles, hasBoardRole(), hasLeaderRole(), IdentifierSchema (+6 more)

### Community 102 - "local-database.ts"
Cohesion: 0.12
Nodes (10): children, launch(), require, root, stop(), root, hash, root (+2 more)

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.20
Nodes (15): orgs, cdp(), check(), click(), clickText(), delay(), departments, evaluate() (+7 more)

### Community 105 - "calendar-responsibilities.ts"
Cohesion: 0.29
Nodes (8): GET(), runtime, GET(), runtime, calendarResponsibilities(), loadPublishedResponsibilities(), responsibilitiesForDates(), clientSchedule()

### Community 107 - "server/department-members.ts"
Cohesion: 0.11
Nodes (25): Context, DELETE, GET(), mutate(), PATCH, POST, runtime, GET() (+17 more)

### Community 108 - "use-workspace-route.ts"
Cohesion: 0.19
Nodes (16): 5.2 Mobile Client (`apps/mobile-client/src/`), 5. Key Source Files by Domain, Calendar and navigation organization, App(), currentClientSearch(), isHistoryNavigation(), restoreNavigationScroll(), useClientSearch() (+8 more)

### Community 109 - "api/elections/[[...path]]/route.ts"
Cohesion: 0.29
Nodes (6): Context, GET, handler(), POST, PUT, runtime

### Community 110 - "push.ts"
Cohesion: 0.22
Nodes (8): memberEventHash(), memberEventPath(), memberNotificationHash(), PushDestination, PushEndpoint, PushMessage, PushSubscribeInput, PushUnsubscribeInput

### Community 111 - "otps.ts"
Cohesion: 0.57
Nodes (5): decryptElectionOtp(), encryptElectionOtp(), encryptionKey(), BatchInput, publicElectionOtps()

### Community 112 - "index.tsx"
Cohesion: 0.05
Nodes (55): CalendarToolbar(), useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey, DepartmentMembersToolbar(), DepartmentMembersState, DepartmentMenu() (+47 more)

### Community 113 - "ElectionCandidate"
Cohesion: 0.12
Nodes (25): BallotPreviewProps, CandidateList(), CandidateListProps, CandidateSelection(), CandidateSelectionProps, renderEntryContent(), ScrutineerAssignmentProps, TicketEntryForm() (+17 more)

### Community 114 - "components/index.ts"
Cohesion: 0.27
Nodes (8): ElectionHeader(), ElectionHeaderProps, ElectionSelector(), ElectionSelectorProps, ElectionPageHeader(), ElectionPageHeaderProps, Election, ElectionPhase

### Community 115 - "createRequestId"
Cohesion: 0.11
Nodes (19): sendEmail(), applyPreset(), EventPresetSelector(), PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem() (+11 more)

### Community 116 - "public/sw.js"
Cohesion: 0.40
Nodes (4): ASSETS, destination(), SHELL_ASSETS, submit()

### Community 117 - "local-schedule-drafts.ts"
Cohesion: 0.31
Nodes (10): leaveEditor(), openPeriod(), key(), listLocalScheduleDrafts(), LocalScheduleDraft, LocalScheduleDraftSchema, readLocalScheduleDraft(), removeLocalScheduleDraft() (+2 more)

### Community 122 - "ticket-card-action.tsx"
Cohesion: 0.53
Nodes (4): TicketCardAction(), TicketVoidDialog(), changeOpen(), submit()

### Community 123 - "rounds/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (5): Context, GET, handler(), POST, runtime

### Community 124 - "tickets/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (5): Context, GET, handler(), POST, runtime

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 126 - "Persistent login"
Cohesion: 0.33
Nodes (6): Client example, Endpoint contract, Implementation, Limits and security rationale, Persistent login, Revocation and replay

### Community 127 - "election-results-metrics.tsx"
Cohesion: 0.29
Nodes (8): MetricCard(), MetricCardProps, MetricsPanel(), MetricsPanelProps, ElectionMetricId, electionSummaryMetrics(), ElectionResultsMetrics(), icons

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.12
Nodes (16): ElectionPageRoundContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps, ResultsTable(), ResultsTableProps, RoundSelector() (+8 more)

### Community 130 - "catalog.ts"
Cohesion: 0.24
Nodes (10): areas, DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, locations (+2 more)

### Community 133 - "Schedule & Ministry Assignment Management"
Cohesion: 0.40
Nodes (5): Direct reception table editing, Extra reception dates, Monthly reception assignments, Schedule & Ministry Assignment Management, Temporary reception drafts and official submission

### Community 134 - "Design system and development conventions"
Cohesion: 0.40
Nodes (5): Design system and development conventions, Loading views, Maintaining the system, System assessment, Visual ownership

### Community 135 - "database-performance.md"
Cohesion: 0.40
Nodes (4): Consolidation (migration 052), Local database performance review, Retired tables, Vercel connection failures (2026-12-02)

### Community 136 - "public/candidate-selection.tsx"
Cohesion: 0.43
Nodes (5): PublicCandidateList(), PublicCandidateSelection(), PublicSelectionTabs(), MAX_ELECTION_SELECTIONS, PublicElectionCandidate

### Community 139 - "calendar-page.tsx"
Cohesion: 0.09
Nodes (26): CalendarMonthPreview(), move(), publicWorship(), upcomingWorshipSunday(), addCalendarDays(), BulkEmailInput, CALENDAR_ZONE, calendarDateInChurch() (+18 more)

### Community 140 - "lucide-react@^0.468.0"
Cohesion: 0.33
Nodes (4): lucide-react@^0.468.0, next-themes@^0.4.6, lucide-react, next-themes

### Community 141 - "Production loading performance"
Cohesion: 0.33
Nodes (5): Device cache, Lists and SQL, Production loading performance, Startup and navigation, Timing and later verification

### Community 142 - "src/department-members.ts"
Cohesion: 0.50
Nodes (3): DEPARTMENT_BULK_LIMIT, DepartmentMembershipBulkInput, memberIds

### Community 143 - "Deployment and operations"
Cohesion: 0.50
Nodes (4): Deployment and operations, Operational responsibilities, Release procedure, Runtime topology

### Community 144 - "local-database.ts"
Cohesion: 0.14
Nodes (11): cluster, directory, envFile, exists(), log, main(), run(), socket (+3 more)

### Community 148 - "migrate-local-database.mjs"
Cohesion: 0.18
Nodes (11): args, connection(), localEnvFile, main(), restore(), runCapture(), args, connection() (+3 more)

### Community 149 - "Member-facing features"
Cohesion: 0.40
Nodes (5): Confidential history, Directory and navigation, Filters, Member-facing features, Profile details and editing

### Community 155 - "age.ts"
Cohesion: 0.29
Nodes (5): Filter navigation and age contract, AgeBound, AgeRangeSchema, getAge(), localDateFormatter

### Community 156 - "SKILL.md"
Cohesion: 0.50
Nodes (3): 1. Token-Saving Workflow, 2. Vite Project Conventions, 3. Mobile-First Web Standards

### Community 161 - "Backend development patterns"
Cohesion: 0.50
Nodes (4): Application services: one named use case, Backend development patterns, Boundaries to preserve, Durable jobs and after-commit work

### Community 162 - "Notification center"
Cohesion: 0.50
Nodes (3): Notification center, Sources and recipients, Storage and rollout

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1009 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `HttpError` connect `server/calendar.ts` to `members.ts`, `roles.ts`, `http.ts`, `ref_zod`, `src/quarterly-work.ts`, `election-team-word.ts`, `public-election/api.ts`, `server/schedules.ts`, `calendarApi`, `server/event-responsibility.ts`, `worship-contributions.ts`, `department-board.ts`, `server/session.ts`, `failure`, `actions.ts`, `requireElection`, `isAdministrativeRead`, `personnel-missions.ts`, `audit`, `renderScheduleDocument`, `push-subscriptions.ts`, `requirePermission`, `db.ts`, `calendar-responsibilities.ts`, `server/department-members.ts`, `otps.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `members.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08313725490196078 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `LoadingView`, `src/reception.ts`, `location-settings-form.tsx`, `src/index.ts`, `public/candidate-selection.tsx`, `calendar-page.tsx`, `Input`, `candidate-manager.tsx`, `cn`, `ElectionDetailView.tsx`, `login-form.tsx`, `ReviewQueue`, `role-assign-dialog.tsx`, `ElectionDetailView.tsx`, `member-table.tsx`, `Card`, `use-member-directory.ts`, `ref_tanstack_react_query`, `ElectionSettingsTabs.tsx`, `scrutineer-page.tsx`, `public-election-page.tsx`, `pwa-settings.tsx`, `renderScheduleDocument`, `main.tsx`, `election-page.tsx`, `index.tsx`, `ticket-card-action.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `roles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10873440285204991 - nodes in this community are weakly interconnected._