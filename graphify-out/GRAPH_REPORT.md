# Graph Report - church-management  (2026-12-01)

## Corpus Check
- 719 files · ~308,669 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 3, .webmanifest 3, .example 1)

## Summary
- 3684 nodes · 12336 edges · 162 communities (147 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 245 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `709f7377`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- use-ticket-entry.ts
- roles.ts
- http.ts
- src/reception.ts
- election-page.tsx
- Bầu cử / Election module
- workspace-pages.tsx
- use-public-election.ts
- query-keys.ts
- http.ts
- HttpError
- calendar-page.tsx
- src/quarterly-work.ts
- apiRequest
- Church Management Platform — Agent Documentation
- HttpError
- devDependencies
- use-elections.ts
- pwa-settings.tsx
- election-team-word.ts
- actions.ts
- directory.ts
- ref_react
- scheduleApi
- login-form.tsx
- calendarApi
- ReviewQueue
- connection-check.ts
- ui/package.json
- with
- location-settings-form.tsx
- department-members.tsx
- scripts
- auth-contract.ts
- scrutineer-page.tsx
- Architecture and integration guide
- Dialog
- calendar-immediate-mail.ts
- rules.ts
- client-router.ts
- worship-information.ts
- HttpError
- package.json
- core/package.json
- persistent-session.ts
- phone-calendar.ts
- use-member-directory.ts
- use-member-detail.ts
- import-believers.py
- connection-check.ts
- election-admin-page.tsx
- worship-contributions.ts
- deferred-route.tsx
- domain/types.ts
- web-admin/package.json
- worship-mention-textarea.tsx
- Schedule & Ministry Assignment Management
- Church Member Management
- vite.config.ts
- server/reception.ts
- ticket-card.tsx
- local-schedule-drafts.ts
- public-election.ts
- mobile-client/package.json
- Hội Thánh PWA and device notifications
- push.ts
- createElectionPolling
- compilerOptions
- vercel.json
- ui-interactions.test.ts
- README.md
- Authentication and access control
- manual-ticket-entry-page.tsx
- Architecture and code organization
- Worship programs: automatic email updates and phone-ready Viber drafts
- members.ts
- useKeyboardScrollSpace
- src/member-sync.ts
- @prisma/composer
- generateReceptionSchedule
- Calendar, event email and Word export
- Supporting documentation
- web-admin/package.json
- Public election voting
- renderScheduleDocument
- scripts
- Local believer workbook fixture
- src/index.ts
- main.tsx
- dependencies
- overrides
- Scrutineer export menu
- election-audit.tsx
- server/calendar.ts
- department-profile-workspace.tsx
- local-election.ts
- parser.ts
- src/schedules.ts
- catalog.ts
- public-election/api.ts
- public/api.ts
- ref_node_path
- scripts
- check-responsive-ui.mts
- AuthEventStream
- Notification center
- use-workspace-route.ts
- server/schedules.ts
- day-responsibilities.tsx
- CalendarMonthViewProps
- index.tsx
- ElectionCandidate
- components/index.ts
- Persistent login
- public/sw.js
- copySchedule
- public/pwa/sw.js
- core/pwa/sw.js
- calendar-export.ts
- AGENTS.md
- getSchedule
- merge-members.ts
- audit
- Local development
- local-database.ts
- election-results-metrics.tsx
- ElectionPageRoundContent.tsx
- sync-production-to-local.mjs
- Schedule & Ministry Assignment Management
- member-table.tsx
- database-performance.md
- Backend development patterns
- src/department-members.ts
- member-read-sync.md
- calendar-page.tsx
- server/schedules.ts
- Production loading performance
- Pages and API reference
- Deployment and operations
- Design system and development conventions
- migrate-local-database.mjs
- Administrative features
- Backup, archival, and handoff
- export-orders.ts
- Member-facing features
- AuthState
- PersonCardProps
- Authentication and persistent sessions
- schedule-categories/route.ts
- search.ts
- Church calendar, email groups, delivery and Word export
- SKILL.md
- Monthly reception team generator
- qr-entry.tsx
- ElectionDetailView.tsx
- member-table.tsx
- 5.1 Shared Core (`packages/core/src/`)

## God Nodes (most connected - your core abstractions)
1. `Button()` - 247 edges
2. `HttpError` - 227 edges
3. `apiRequest()` - 168 edges
4. `failure()` - 125 edges
5. `json()` - 114 edges
6. `withActor()` - 113 edges
7. `useAuth()` - 109 edges
8. `Dialog()` - 100 edges
9. `ErrorMessage()` - 91 edges
10. `cn()` - 81 edges

## Surprising Connections (you probably didn't know these)
- `Assigned normal-user access` --references--> `electionAdmin()`  [INFERRED]
  docs/election.md → packages/core/src/elections.ts
- `4. Database (PostgreSQL, schema `church`)` --references--> `AccessRole`  [INFERRED]
  AGENTS.md → packages/core/src/auth-contract.ts
- `People-in-charge detection` --references--> `matchEventResponsibilities()`  [INFERRED]
  docs/worship-programs.md → packages/core/src/event-responsibility.ts
- `Lists and SQL` --references--> `getSchedule()`  [INFERRED]
  docs/performance.md → apps/web-admin/lib/server/schedules.ts
- `Durable jobs and after-commit work` --references--> `withActor()`  [INFERRED]
  docs/backend-development.md → apps/web-admin/lib/server/session.ts

## Import Cycles
- None detected.

## Communities (162 total, 15 thin omitted)

### Community 0 - "use-ticket-entry.ts"
Cohesion: 0.14
Nodes (14): CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), EntryProps, errorMessage(), useTicketEntry(), changeQuery() (+6 more)

### Community 1 - "roles.ts"
Cohesion: 0.12
Nodes (27): GET(), runtime, PUT(), runtime, GET(), POST(), runtime, personnelMemberScope() (+19 more)

### Community 2 - "http.ts"
Cohesion: 0.09
Nodes (34): Context, PATCH(), PUT(), runtime, POST(), runtime, POST(), runtime (+26 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.10
Nodes (35): ReceptionWorkloadSummary(), draftKey(), ScheduleEditor(), download(), editableDuty(), requestAction(), update(), ScheduleMenuAction (+27 more)

### Community 4 - "election-page.tsx"
Cohesion: 0.10
Nodes (20): ElectionPage, Audit(), AuditProps, Run, BackupImport(), CandidateManager, decorate(), ElectionPageBottomNav() (+12 more)

### Community 5 - "Bầu cử / Election module"
Cohesion: 0.17
Nodes (12): Summary, API, Bầu cử / Election module, Consolidated storage (migration 052), Election and team identity (migration 054), Keyboard entry, Limits and delivery notes, Offline storage and recovery (+4 more)

### Community 6 - "workspace-pages.tsx"
Cohesion: 0.23
Nodes (13): Heading(), ActivityPage(), chartData, ChoirMembershipResult, ChurchStatusReportPage(), EngagementChart, Loading(), MembersPage() (+5 more)

### Community 7 - "use-public-election.ts"
Cohesion: 0.14
Nodes (17): publicErrorMessage(), key(), publicVoteRequestId(), readPublicDraft(), storePublicDraft(), currentElectionLocation(), positionInput(), locate() (+9 more)

### Community 8 - "query-keys.ts"
Cohesion: 0.10
Nodes (7): electionKeys, getCandidatesQueryOptions(), getElectionDetailQueryOptions(), getElectionListQueryOptions(), getRoundDetailQueryOptions(), getRoundResultsQueryOptions(), getScrutineersQueryOptions()

### Community 9 - "http.ts"
Cohesion: 0.08
Nodes (45): GET(), runtime, Context, GET(), PUT(), runtime, GET(), runtime (+37 more)

### Community 10 - "HttpError"
Cohesion: 0.07
Nodes (52): MainContentProps, loadPublishedResponsibilities(), responsibilitiesForDates(), DB, shared, localTicket, reconcileElectionBackup(), electionBallotsSql (+44 more)

### Community 11 - "calendar-page.tsx"
Cohesion: 0.13
Nodes (18): eventColor(), eventColors, weekdayLabels, CalendarListView(), CalendarListViewProps, CalendarMonthView(), CalendarExport, CalendarPage() (+10 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.13
Nodes (43): checkQuarterlyWork(), quarterlyDirectoryMembers(), quarterlyReceptionUnavailableDays(), quarterlyRosterMembers(), receptionTextMembers(), resolveQuarterlyText(), scheduledPeople(), validateQuarterlyConflicts() (+35 more)

### Community 13 - "apiRequest"
Cohesion: 0.05
Nodes (84): ApplicationSettings(), Notifications, SettingsDestination, SettingsLink(), settingsPages, CalendarExport(), Preview, CalendarContribution (+76 more)

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.11
Nodes (18): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 17. Implementation boundaries and patterns, 1. Project Overview (+10 more)

### Community 15 - "HttpError"
Cohesion: 0.10
Nodes (26): Context, GET, handler(), POST, PUT, runtime, DELETE(), POST() (+18 more)

### Community 16 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, esbuild@^0.28.2, sharp@^0.35.5, tailwindcss@^4.1.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8, @types/jsdom@^30.0.0, @types/qrcode@^1.5.6 (+7 more)

### Community 17 - "use-elections.ts"
Cohesion: 0.06
Nodes (68): assignScrutineers(), castVote(), configureRound(), createElection(), downloadResults(), exportElectionBackup(), fetchCandidates(), fetchElection() (+60 more)

### Community 18 - "pwa-settings.tsx"
Cohesion: 0.23
Nodes (12): OfflineBanner(), pushRegistrationError(), DeviceSettings(), enable(), inspect(), dismissedUntil(), notificationDismissedUntil(), PwaDeviceSettings() (+4 more)

### Community 19 - "election-team-word.ts"
Cohesion: 0.25
Nodes (16): electionTeamExcel(), heading(), table(), ElectionTeamExport, electionTeamExportData(), teamExportDate(), teamStats(), teamTicketStatus() (+8 more)

### Community 20 - "actions.ts"
Cohesion: 0.15
Nodes (28): JoinInput, joinPublicElection(), publicElectionAction(), publicConnectionAccess(), publicElectionConnection(), getDeviceIdentifier(), publicCredentialHash(), publicDeviceFingerprint() (+20 more)

### Community 21 - "directory.ts"
Cohesion: 0.06
Nodes (56): Shared model, audit(), historyActor(), key(), memory, read(), seed(), Snapshot (+48 more)

### Community 22 - "ref_react"
Cohesion: 0.13
Nodes (20): formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), Option, ProfileChoiceList(), InlineMemberField(), displayDate() (+12 more)

### Community 23 - "scheduleApi"
Cohesion: 0.10
Nodes (23): GET(), runtime, GET(), runtime, GET(), PATCH(), runtime, Context (+15 more)

### Community 24 - "login-form.tsx"
Cohesion: 0.32
Nodes (9): AuthFrame(), dismissKeyboard(), ClientAuthGate(), LoginForm(), LoginPage(), PageLoading(), PasswordSetupForm(), PasswordSetupPage() (+1 more)

### Community 25 - "calendarApi"
Cohesion: 0.05
Nodes (52): GET(), runtime, GET(), runtime, GET(), runtime, DELETE(), runtime (+44 more)

### Community 26 - "ReviewQueue"
Cohesion: 0.10
Nodes (25): CalendarToolbarProps, useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey, WorshipDraft, changes(), Edit (+17 more)

### Community 27 - "connection-check.ts"
Cohesion: 0.13
Nodes (17): PublicCandidateList(), PublicCandidateSelection(), CheckResult, PublicConnectionCheck(), descriptions, ElectionEligibilityError(), EligibilityIllustration(), Reason (+9 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "location-settings-form.tsx"
Cohesion: 0.23
Nodes (12): fromConfig(), LocationSettingsForm(), save(), PublicLocationSettings, PublicSessionConfig, VenueAddressSearch(), VenuePreview(), validVenueCoordinates() (+4 more)

### Community 31 - "department-members.tsx"
Cohesion: 0.11
Nodes (25): ConnectionIssue(), BOARD_POSITIONS, BoardPerson, BoardRoleEditor(), BoardYear, BoardYears(), fold(), DepartmentMemberCards() (+17 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "auth-contract.ts"
Cohesion: 0.15
Nodes (17): 6. Authentication & Permissions, canOpenBoardTeam(), canOpenLeaderTeam(), CreateAccountSchema, departmentScopedRoles, hasBoardRole(), hasHistoryManagementRole(), hasLeaderRole() (+9 more)

### Community 34 - "scrutineer-page.tsx"
Cohesion: 0.14
Nodes (13): ScrutineerModeSelector(), AssignedResponse, ScrutineerPage(), printTeamMinutes(), ScrutineerExportKind, ScrutineerHeader(), ScrutineerNavigation(), exportScrutineerJson() (+5 more)

### Community 35 - "Architecture and integration guide"
Cohesion: 0.10
Nodes (19): API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Filter navigation and age contract, Inline fields and department roles (+11 more)

### Community 36 - "Dialog"
Cohesion: 0.06
Nodes (44): AccountCredentials(), AnimatedSheetContent(), DateInput(), ChangeDepartmentStatusDialog(), DropdownBox(), DropdownBoxProps, CreateElectionDialog(), CreateElectionDialogProps (+36 more)

### Community 37 - "calendar-immediate-mail.ts"
Cohesion: 0.07
Nodes (28): POST(), runtime, Context, GET(), POST(), runtime, Context, DELETE() (+20 more)

### Community 38 - "rules.ts"
Cohesion: 0.08
Nodes (8): calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), selectByMinimumThreshold(), selectTopCandidates(), ElectionProgress, ElectionRoundDetail

### Community 39 - "client-router.ts"
Cohesion: 0.21
Nodes (15): historyPosition, listeners, notify(), observedPath, onPopState(), onScroll(), previousActiveTabIndex, routeScroll (+7 more)

### Community 40 - "worship-information.ts"
Cohesion: 0.08
Nodes (50): authorized(), comingWeekRange(), GET(), runtime, findAccountIdentity(), ProfileIdentity, login(), definiteFailure() (+42 more)

### Community 41 - "HttpError"
Cohesion: 0.08
Nodes (45): groupOptions(), GET(), Context, DELETE, GET(), mutate(), PATCH, POST (+37 more)

### Community 42 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, prettier@^3.9.10, sharp@^0.35.5, tsx@^4.20.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.9.0 (+10 more)

### Community 43 - "core/package.json"
Cohesion: 0.13
Nodes (18): dependencies, react@^19.2.0, @tanstack/react-query@5.107.1, @tanstack/react-query-persist-client@^5.107.1, zod@^4.0.0, zustand@^5.0.0, exports, react (+10 more)

### Community 44 - "persistent-session.ts"
Cohesion: 0.08
Nodes (45): POST(), runtime, POST(), runtime, POST(), runtime, POST(), runtime (+37 more)

### Community 45 - "phone-calendar.ts"
Cohesion: 0.25
Nodes (11): assignmentResponsibilityLabel(), Assignment, assignmentEvent(), googleCalendarUrl(), saveAssignmentToCalendar(), calendarFile(), CalendarFileEvent, CalendarFileEventSchema (+3 more)

### Community 46 - "use-member-directory.ts"
Cohesion: 0.16
Nodes (21): ClientError(), roleLabels, statusLabels, DirectoryCards(), DirectoryLoading(), DirectoryPagination(), DirectoryResults(), MemberDirectory() (+13 more)

### Community 47 - "use-member-detail.ts"
Cohesion: 0.21
Nodes (16): memberShortcutKey(), MemberShortcuts, MemberShortcutScope, memory, parseMemberShortcuts(), readShortcutSnapshot(), recordMemberView(), subscribeMemberShortcuts() (+8 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 49 - "connection-check.ts"
Cohesion: 0.23
Nodes (14): activeChecks, checkPublicElectionConnection(), errorReason(), flushAllPublicConnectionReports(), flushPublicConnectionReports(), key(), queue(), readQueue() (+6 more)

### Community 50 - "election-admin-page.tsx"
Cohesion: 0.14
Nodes (13): ElectionCard(), ElectionCardProps, ElectionDetailView(), ElectionListHeader(), ElectionListView(), ElectionListViewProps, ElectionTabs(), ElectionTabsProps (+5 more)

### Community 51 - "worship-contributions.ts"
Cohesion: 0.19
Nodes (18): GET(), POST(), runtime, POST(), runtime, sendSavedCalendarEvent(), listWorshipContributions(), notifyNewWorshipContribution() (+10 more)

### Community 52 - "deferred-route.tsx"
Cohesion: 0.70
Nodes (4): deferred(), Component(), preload(), restoreLocalReads()

### Community 53 - "domain/types.ts"
Cohesion: 0.10
Nodes (22): TicketCardProps, TicketsListProps, canUserAccessElection(), canUserAdminElection(), CastVoteInput, ConfigureRoundInput, ElectionAuditLog, ElectionBackup (+14 more)

### Community 54 - "web-admin/package.json"
Cohesion: 0.12
Nodes (17): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+9 more)

### Community 55 - "worship-mention-textarea.tsx"
Cohesion: 0.08
Nodes (38): EventResponsibilityBadges(), caretPosition(), mentionAt(), missingInformationContacts(), Trigger, WorshipMentionTextarea(), POST(), runtime (+30 more)

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.10
Nodes (21): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Editable reception table text — 9 November 2026, Editing and lifecycle, Entry points (+13 more)

### Community 57 - "Church Member Management"
Cohesion: 0.12
Nodes (17): Membership, Applications and request flow, Architecture, Church Member Management, Contents, Database model and migrations, Development commands and verification, Environment configuration (+9 more)

### Community 58 - "vite.config.ts"
Cohesion: 0.17
Nodes (8): @tailwindcss/vite@^4.1.0, vite@^6.4.0, @vitejs/plugin-react@^4.7.0, localBelievers(), offlineShell(), @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 60 - "server/reception.ts"
Cohesion: 0.24
Nodes (12): GET(), PUT(), runtime, POST(), runtime, previewReceptionMonth(), receptionTeam(), saveReceptionTeam() (+4 more)

### Community 61 - "ticket-card.tsx"
Cohesion: 0.24
Nodes (9): TicketStatusBadge(), ticketStatusLabel(), TicketCandidateLine(), TicketCandidates(), TicketCard(), TicketCardData, copyTicketId(), TicketNumber() (+1 more)

### Community 62 - "local-schedule-drafts.ts"
Cohesion: 0.31
Nodes (10): leaveEditor(), openPeriod(), key(), listLocalScheduleDrafts(), LocalScheduleDraft, LocalScheduleDraftSchema, readLocalScheduleDraft(), removeLocalScheduleDraft() (+2 more)

### Community 63 - "public-election.ts"
Cohesion: 0.13
Nodes (13): ElectionOtp, ElectionPoint, PUBLIC_DEFAULT_ACCURACY_METERS, PUBLIC_DEFAULT_RADIUS_METERS, PUBLIC_ELECTION_POLL_MS, PUBLIC_LOCATION_MAX_AGE_MS, PUBLIC_OTP_CARD_HEADER, PUBLIC_OTP_CARD_INSTRUCTIONS (+5 more)

### Community 64 - "mobile-client/package.json"
Cohesion: 0.08
Nodes (35): dependencies, @hookform/resolvers@^6.0.0, jsqr@^1.4.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@* (+27 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.13
Nodes (14): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+6 more)

### Community 66 - "push.ts"
Cohesion: 0.22
Nodes (8): memberEventHash(), memberEventPath(), memberNotificationHash(), PushDestination, PushEndpoint, PushMessage, PushSubscribeInput, PushUnsubscribeInput

### Community 67 - "createElectionPolling"
Cohesion: 0.29
Nodes (8): electionApi, localElection, createElectionPolling(), navigation(), refresh(), resume(), schedule(), stop()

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
Cohesion: 0.24
Nodes (14): BottomNav(), BottomNavProps, ClosedStateView(), DraftStateView(), DraftStateViewProps, ManualTicketEntryPage(), RoundSelector(), RoundSelectorProps (+6 more)

### Community 74 - "Architecture and code organization"
Cohesion: 0.20
Nodes (10): Architecture and code organization, Calendar module map, Follow an event save, Frontend boundaries, Further restructuring, Making your first change, Patterns used here, Read the project in this order (+2 more)

### Community 75 - "Worship programs: automatic email updates and phone-ready Viber drafts"
Cohesion: 0.18
Nodes (11): Current save behavior, Device verification, Email link compatibility and alternate labels, Failure handling and retries, Opening the email on a phone, Parsing and missing information, People-in-charge detection, Persistence and compatibility (+3 more)

### Community 76 - "members.ts"
Cohesion: 0.07
Nodes (49): DELETE, GET(), PATCH, POST, runtime, GET(), runtime, GET() (+41 more)

### Community 77 - "useKeyboardScrollSpace"
Cohesion: 0.31
Nodes (11): ReceptionCellTextarea(), ReceptionTable(), content(), errorCell(), useKeyboardScrollSpace(), blur(), focus(), restore() (+3 more)

### Community 78 - "src/member-sync.ts"
Cohesion: 0.14
Nodes (18): adminKinds, CachedPage, CachedRow, detailKinds, listKinds, memberKinds, removeMemberReads(), Cursor (+10 more)

### Community 79 - "@prisma/composer"
Cohesion: 0.32
Nodes (5): @prisma/composer-prisma-cloud@0.38.0, prisma@8.0.0-rc.33, prisma, @prisma/composer, @prisma/composer-prisma-cloud

### Community 80 - "generateReceptionSchedule"
Cohesion: 0.31
Nodes (8): generateReceptionSchedule(), add(), assign(), canSwapInto(), dayKey(), dutiesFor(), serviceKey(), defaultScheduleSettings()

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "web-admin/package.json"
Cohesion: 0.06
Nodes (46): dependencies, argon2@^0.45.2, docx@9.5.1, exceljs@^4.4.0, @hookform/resolvers@^6.0.0, jose@^6.2.15, lucide-react@^0.468.0, next@^16.0.0 (+38 more)

### Community 84 - "Public election voting"
Cohesion: 0.15
Nodes (11): API and storage, Components and shared rules, Location and integrity, Online intake and manual checking, Organizer setup, OTP attempt logging, lockout and device admission, Polling and connection-report retries, Production rollout — 25 November 2026 (+3 more)

### Community 85 - "renderScheduleDocument"
Cohesion: 0.14
Nodes (35): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyWorkTable(), cell(), saveScheduleImage(), QUARTERLY_WORD_COLUMNS (+27 more)

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "src/index.ts"
Cohesion: 0.10
Nodes (42): advanceAuthEpoch(), ApiError, clearBrowserAuth(), clearRefreshRequest(), currentAuthBootstrap(), enableApiMode(), expire(), REAUTHENTICATION_MESSAGE (+34 more)

### Community 89 - "main.tsx"
Cohesion: 0.11
Nodes (8): client, root, start(), PageErrorBoundary, Context, InstallEvent, PwaRoot(), PwaState

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 92 - "Scrutineer export menu"
Cohesion: 0.25
Nodes (8): Assigned normal-user access, Audit polling scope, Complete polling lifecycle, Edit and delete elections, Four-stage election workflow, Results polling scope, Scrutineer export menu, Scrutineer OTP verification

### Community 93 - "election-audit.tsx"
Cohesion: 0.24
Nodes (14): actions, ActivityLogs(), ConnectionLogs(), phaseLabel(), SubmissionLogs(), time(), AuditSummary(), ActivityLog (+6 more)

### Community 94 - "server/calendar.ts"
Cohesion: 0.10
Nodes (49): 5.3 Web Admin (`apps/web-admin/`), POST(), runtime, GET(), POST(), runtime, GET(), runtime (+41 more)

### Community 95 - "department-profile-workspace.tsx"
Cohesion: 0.20
Nodes (19): 3. Monorepo Conventions, currentClientPath(), goBackClient(), isNativeHistoryNavigation(), navigateClient(), commit(), useClientRoute(), canonicalize() (+11 more)

### Community 96 - "local-election.ts"
Cohesion: 0.10
Nodes (36): ElectionSync(), Action, append(), completed(), db(), digest(), exportElectionBackup(), localMeta() (+28 more)

### Community 97 - "parser.ts"
Cohesion: 0.15
Nodes (21): reportLinkDiagnostics(), DuplicateWorshipHymn, findDuplicateWorshipHymns(), HymnOccurrence, getMissingWorshipProgramFields(), hasWorshipValue(), keys, labelMap (+13 more)

### Community 98 - "src/schedules.ts"
Cohesion: 0.10
Nodes (23): sendEmail(), CalendarToolbar(), PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem(), generate() (+15 more)

### Community 99 - "catalog.ts"
Cohesion: 0.31
Nodes (8): DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, replaceDepartmentCatalog(), sortDepartments()

### Community 100 - "public-election/api.ts"
Cohesion: 0.10
Nodes (28): Context, GET, handler(), POST, runtime, GET(), runtime, POST() (+20 more)

### Community 101 - "public/api.ts"
Cohesion: 0.29
Nodes (7): performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), readPublicElectionDevice(), PublicElectionDevice, PublicElectionDeviceSchema

### Community 102 - "ref_node_path"
Cohesion: 0.12
Nodes (10): children, launch(), require, root, stop(), root, hash, root (+2 more)

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.18
Nodes (16): demo, orgs, cdp(), check(), click(), clickText(), delay(), departments (+8 more)

### Community 107 - "Notification center"
Cohesion: 0.50
Nodes (3): Notification center, Sources and recipients, Storage and rollout

### Community 108 - "use-workspace-route.ts"
Cohesion: 0.19
Nodes (16): 5.2 Mobile Client (`apps/mobile-client/src/`), 5. Key Source Files by Domain, Calendar and navigation organization, App(), currentClientSearch(), isHistoryNavigation(), restoreNavigationScroll(), useClientSearch() (+8 more)

### Community 109 - "server/schedules.ts"
Cohesion: 0.15
Nodes (18): Context, DELETE(), PUT(), runtime, Context, POST(), runtime, POST() (+10 more)

### Community 110 - "day-responsibilities.tsx"
Cohesion: 0.36
Nodes (9): churchDay(), DayResponsibilities(), programTitle(), receptionSession(), responsibilityText(), normalizeName(), person(), sessionOrder() (+1 more)

### Community 112 - "index.tsx"
Cohesion: 0.04
Nodes (76): 5.4 UI Package (`packages/ui/src/`), DepartmentMenu(), ClosedStateViewProps, ElectionListHeaderProps, Election, ElectionResultsActions(), ElectionResultsActionsProps, ElectionResultsCandidateTableProps (+68 more)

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

### Community 117 - "copySchedule"
Cohesion: 0.28
Nodes (7): Context, POST(), runtime, Context, POST(), runtime, copySchedule()

### Community 120 - "calendar-export.ts"
Cohesion: 0.38
Nodes (5): GET(), runtime, exportCalendarPreview(), CalendarRange, ExportInput

### Community 122 - "getSchedule"
Cohesion: 0.21
Nodes (11): GET(), runtime, GET(), runtime, GET(), getAssignedSchedule(), getNotifiedSchedule(), getSchedule() (+3 more)

### Community 123 - "merge-members.ts"
Cohesion: 0.19
Nodes (14): POST(), runtime, POST(), runtime, authorize(), blank(), fields, Ids (+6 more)

### Community 124 - "audit"
Cohesion: 0.11
Nodes (27): POST(), runtime, mutate(), POST(), runtime, CredentialSchema, POST(), runtime (+19 more)

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 126 - "local-database.ts"
Cohesion: 0.14
Nodes (13): web-push@^4.0.0, web-push, cluster, directory, envFile, exists(), log, main() (+5 more)

### Community 127 - "election-results-metrics.tsx"
Cohesion: 0.27
Nodes (9): MetricCard(), MetricCardProps, MetricsPanel(), MetricsPanelProps, ElectionMetricId, electionSummaryMetrics(), ElectionSummary, ElectionResultsMetrics() (+1 more)

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.11
Nodes (20): ActionsPanel(), ActionsPanelProps, ElectionPageRoundContent(), renderEntryContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps (+12 more)

### Community 130 - "sync-production-to-local.mjs"
Cohesion: 0.38
Nodes (5): args, connection(), localEnvFile, main(), restore()

### Community 133 - "Schedule & Ministry Assignment Management"
Cohesion: 0.40
Nodes (5): Direct reception table editing, Extra reception dates, Monthly reception assignments, Schedule & Ministry Assignment Management, Temporary reception drafts and official submission

### Community 134 - "member-table.tsx"
Cohesion: 0.06
Nodes (56): AutoLoadMore(), downloadCsv(), formatCsv(), post(), Row, FilterChip, FilterChips(), memberFilterChips() (+48 more)

### Community 135 - "database-performance.md"
Cohesion: 0.50
Nodes (3): Consolidation (migration 052), Local database performance review, Retired tables

### Community 136 - "Backend development patterns"
Cohesion: 0.50
Nodes (4): Application services: one named use case, Backend development patterns, Boundaries to preserve, Durable jobs and after-commit work

### Community 137 - "src/department-members.ts"
Cohesion: 0.50
Nodes (3): DEPARTMENT_BULK_LIMIT, DepartmentMembershipBulkInput, memberIds

### Community 139 - "calendar-page.tsx"
Cohesion: 0.09
Nodes (35): CalendarMonthPreview(), QuarterlyCellChange, saveReceptionImage(), ReceptionCellChange, ScheduleTable(), ReceptionCellChange, ScheduleViews(), move() (+27 more)

### Community 140 - "server/schedules.ts"
Cohesion: 0.16
Nodes (15): GET(), runtime, administrators(), grantScheduleLeader(), grantToken(), Id, List, managerAny() (+7 more)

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

### Community 145 - "migrate-local-database.mjs"
Cohesion: 0.43
Nodes (6): args, connection(), localEnvFile, main(), restore(), runCapture()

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

### Community 153 - "schedule-categories/route.ts"
Cohesion: 0.25
Nodes (9): GET(), PATCH(), runtime, GET(), POST(), runtime, configureScheduleCategory(), listSchedules() (+1 more)

### Community 155 - "Church calendar, email groups, delivery and Word export"
Cohesion: 0.15
Nodes (13): Built-in event presets, Church calendar, email groups, delivery and Word export, Database and APIs, Delivery states and recovery, Deployment and verification, Email calendar export to Ban Trình chiếu, Email groups, Event entry and parsing (+5 more)

### Community 156 - "SKILL.md"
Cohesion: 0.50
Nodes (3): 1. Token-Saving Workflow, 2. Vite Project Conventions, 3. Mobile-First Web Standards

### Community 158 - "Monthly reception team generator"
Cohesion: 0.40
Nodes (5): Department-sourced reception verification — 9 November 2026, Monthly reception team generator, Reception API and files, Reception verification — 8 November 2026, Required positions

### Community 160 - "qr-entry.tsx"
Cohesion: 0.17
Nodes (12): MainContent(), BallotActions(), BallotPreview(), CandidateResults(), commands, EntryInstructions(), EntrySearch(), verifyScrutineerOtp() (+4 more)

### Community 161 - "ElectionDetailView.tsx"
Cohesion: 0.09
Nodes (33): download(), ElectionDetailViewProps, post(), Run, CountedBallotsCard(), save(), download(), download() (+25 more)

### Community 172 - "member-table.tsx"
Cohesion: 0.09
Nodes (26): MemberUpdateResult, getPersonnelMissions(), savePersonnelMissions(), DraftMission, MissionsForm(), Target, AssignedData, AssignedMember (+18 more)

### Community 173 - "5.1 Shared Core (`packages/core/src/`)"
Cohesion: 0.16
Nodes (16): 16. Common Conventions / Gotchas, 5.1 Shared Core (`packages/core/src/`), usePersonnel(), isApiMode(), listDirectory(), listMembersCompact(), compareNamesByLastWord(), emptyDirectoryQuery (+8 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 993 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `HttpError` connect `HttpError` to `roles.ts`, `http.ts`, `http.ts`, `HttpError`, `src/quarterly-work.ts`, `server/schedules.ts`, `election-team-word.ts`, `actions.ts`, `scheduleApi`, `calendarApi`, `schedule-categories/route.ts`, `worship-information.ts`, `HttpError`, `persistent-session.ts`, `worship-contributions.ts`, `worship-mention-textarea.tsx`, `server/reception.ts`, `members.ts`, `renderScheduleDocument`, `server/calendar.ts`, `public-election/api.ts`, `server/schedules.ts`, `copySchedule`, `calendar-export.ts`, `getSchedule`, `merge-members.ts`, `audit`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `use-ticket-entry.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14153846153846153 - nodes in this community are weakly interconnected._
- **Why does `apiRequest()` connect `apiRequest` to `src/reception.ts`, `election-page.tsx`, `member-table.tsx`, `workspace-pages.tsx`, `calendar-page.tsx`, `Church Management Platform — Agent Documentation`, `use-elections.ts`, `pwa-settings.tsx`, `directory.ts`, `login-form.tsx`, `ReviewQueue`, `location-settings-form.tsx`, `department-members.tsx`, `ElectionDetailView.tsx`, `Dialog`, `member-table.tsx`, `5.1 Shared Core (`packages/core/src/`)`, `use-member-directory.ts`, `use-member-detail.ts`, `election-admin-page.tsx`, `manual-ticket-entry-page.tsx`, `src/member-sync.ts`, `src/index.ts`, `election-audit.tsx`, `department-profile-workspace.tsx`, `local-election.ts`, `index.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `roles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11895161290322581 - nodes in this community are weakly interconnected._