# Graph Report - church-management  (2026-12-04)

## Corpus Check
- 749 files · ~319,765 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .webmanifest 3, (none) 2, .example 1)

## Summary
- 3835 nodes · 12767 edges · 178 communities (151 shown, 27 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 249 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `80bc7704`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- worship-mention-textarea.tsx
- members.ts
- roles.ts
- src/reception.ts
- client.ts
- client-router.ts
- query-persistence.ts
- public/api.ts
- query-keys.ts
- http.ts
- departments
- Input
- src/quarterly-work.ts
- candidate-manager.tsx
- Church Management Platform — Agent Documentation
- apiRequest
- devDependencies
- use-elections.ts
- scheduleApi
- election-api.ts
- public-election/api.ts
- demo.ts
- ElectionDetailView.tsx
- server/schedules.ts
- use-workspace-route.ts
- server/calendar.ts
- calendar-immediate-mail.ts
- apiRequest
- ui/package.json
- with
- login-form.tsx
- ref_lucide_react
- scripts
- reception-table.tsx
- election-admin-page.tsx
- Architecture and integration guide
- downloadElectionFile
- main.tsx
- rules.ts
- Button
- role-assign-dialog.tsx
- join-security.ts
- package.json
- core/package.json
- server/session.ts
- my-assignments.tsx
- parser.ts
- server/elections.ts
- import-believers.py
- failure
- use-ticket-entry.ts
- event-service.ts
- LoadingView
- domain/types.ts
- web-admin/package.json
- push-api.ts
- Schedule & Ministry Assignment Management
- Church Member Management
- Button
- navigateClient
- src/calendar.ts
- use-public-election.ts
- public-election.ts
- mobile-client/package.json
- Hội Thánh PWA and device notifications
- audit-log-list.tsx
- public-election-page.tsx
- compilerOptions
- vercel.json
- ui-interactions.test.ts
- README.md
- Authentication and access control
- personnel-missions.ts
- Architecture and code organization
- Worship programs: automatic email updates and phone-ready Viber drafts
- use-external-audit.ts
- pwa-settings.tsx
- src/member-sync.ts
- @prisma/composer
- src/schedules.ts
- Calendar, event email and Word export
- Supporting documentation
- dependencies
- Bầu cử / Election module
- renderScheduleDocument
- scripts
- Local believer workbook fixture
- department-board.ts
- domain/index.ts
- dependencies
- overrides
- pool
- election-external-audit/api.ts
- listDirectory
- generateReceptionSchedule
- local-election.ts
- auth-session.tsx
- choir-memberships.ts
- JsonRequestOptions
- connection-check.ts
- auth-contract.ts
- election-page.tsx
- scripts
- check-responsive-ui.mts
- calendarApi
- worship-contributions.ts
- navigateClient
- use-member-shortcuts.ts
- age.ts
- ref_node_path
- index.tsx
- ElectionCandidate
- @org/ui@*
- public/sw.js
- 5.3 Web Admin (`apps/web-admin/`)
- Church calendar, email groups, delivery and Word export
- public/pwa/sw.js
- core/pwa/sw.js
- CalendarMonthViewProps
- AGENTS.md
- CalendarToolbarProps
- HttpError
- PersonCardProps
- Local development
- Persistent login
- election-results-metrics.tsx
- ElectionPageRoundContent.tsx
- nodemailer
- Schedule & Ministry Assignment Management
- Design system and development conventions
- database-performance.md
- calendar-export-email.ts
- AuthState
- member-read-sync.md
- calendarWeekday
- search.ts
- getSchedule
- ref_node_crypto
- event-create.ts
- catalog.ts
- push-subscriptions.ts
- election-results.tsx
- server/reception.ts
- sync-production-to-local.mjs
- createRequestId
- AuthEventStream
- vite.config.ts
- requireScheduleCategory
- capacity.ts
- recharts@^3.3.0
- push-keys.mjs
- SKILL.md
- @vercel/functions
- local-schedule-drafts.ts
- scrutineer-page.tsx
- database.ts
- copySchedule
- Notification center
- worship-contributions.ts
- calendar-page.tsx
- local-database.ts
- calendar-responsibilities.ts
- public/elections/[[...path]]/route.ts
- createWorshipViberDraftLink
- schedules/route.ts
- schedule-members/route.ts
- exceljs
- lucide-react@^0.468.0
- @org/core@*
- qrcode@^1.5.4
- react-dom@^19.2.0
- react-hook-form@^7.65.0
- @tanstack/react-table@^8.21.0

## God Nodes (most connected - your core abstractions)
1. `Button()` - 257 edges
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
- `Assigned normal-user access` --references--> `electionAdmin()`  [INFERRED]
  docs/election.md → packages/core/src/elections.ts
- `Follow an event save` --references--> `calendarApi()`  [INFERRED]
  docs/architecture.md → apps/web-admin/lib/server/calendar-api.ts
- `Filter navigation and age contract` --references--> `getAge()`  [INFERRED]
  docs/architecture-history.md → packages/core/src/age.ts
- `People-in-charge detection` --references--> `matchEventResponsibilities()`  [INFERRED]
  docs/worship-programs.md → packages/core/src/event-responsibility.ts

## Import Cycles
- None detected.

## Communities (178 total, 27 thin omitted)

### Community 0 - "worship-mention-textarea.tsx"
Cohesion: 0.18
Nodes (19): caretPosition(), mentionAt(), missingInformationContacts(), Trigger, WorshipMentionTextarea(), GET(), runtime, mentionSuggestions() (+11 more)

### Community 1 - "members.ts"
Cohesion: 0.08
Nodes (43): GET(), runtime, GET(), runtime, GET(), runtime, Context, DELETE() (+35 more)

### Community 2 - "roles.ts"
Cohesion: 0.12
Nodes (23): GET(), runtime, PUT(), runtime, GET(), runtime, allowed, AssignInput (+15 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.17
Nodes (23): addReceptionExtraService(), cleanReceptionLine(), compareReceptionNames(), editReceptionCell(), eligible(), formatReceptionName(), RECEPTION_REQUIREMENTS, receptionCellText() (+15 more)

### Community 4 - "client.ts"
Cohesion: 0.09
Nodes (32): castVote(), createElection(), exportElectionBackup(), fetchCandidates(), fetchElection(), fetchElectionActivity(), fetchElectionAudit(), fetchElections() (+24 more)

### Community 5 - "client-router.ts"
Cohesion: 0.18
Nodes (18): currentClientSearch(), historyPosition, listeners, notify(), observedPath, onPopState(), onScroll(), previousActiveTabIndex (+10 more)

### Community 6 - "query-persistence.ts"
Cohesion: 0.15
Nodes (24): deferred(), Component(), preload(), useCalendarResponsibilities(), allowed(), allowedRoots, clearPersistedReads(), database() (+16 more)

### Community 7 - "public/api.ts"
Cohesion: 0.25
Nodes (15): isRetryablePublicError(), performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), publicRetryDelay(), retryPublicElectionRequest(), waitForPublicRetry() (+7 more)

### Community 8 - "query-keys.ts"
Cohesion: 0.10
Nodes (7): electionKeys, getCandidatesQueryOptions(), getElectionDetailQueryOptions(), getElectionListQueryOptions(), getRoundDetailQueryOptions(), getRoundResultsQueryOptions(), getScrutineersQueryOptions()

### Community 9 - "http.ts"
Cohesion: 0.14
Nodes (12): POST(), runtime, exportCalendarDocument(), databaseErrorDetails(), logDatabaseFailure(), reported, databasePoolSnapshot(), addTiming() (+4 more)

### Community 10 - "departments"
Cohesion: 0.10
Nodes (22): DELETE, GET(), mutate(), PATCH, POST, runtime, GET(), runtime (+14 more)

### Community 11 - "Input"
Cohesion: 0.07
Nodes (38): DateInput(), formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), Option, ProfileChoiceList(), DropdownBox() (+30 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.10
Nodes (50): draftKey(), ScheduleEditor(), download(), requestAction(), update(), stableKey(), POST(), runtime (+42 more)

### Community 13 - "candidate-manager.tsx"
Cohesion: 0.11
Nodes (21): CandidateManager, post(), AddResult, CandidateAddDialog(), CandidateAddDialogProps, CandidateEmptyState(), CandidateFilterList(), CandidateFilterListProps (+13 more)

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.12
Nodes (15): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 16. Common Conventions / Gotchas, 1. Project Overview (+7 more)

### Community 15 - "apiRequest"
Cohesion: 0.07
Nodes (55): 5.1 Shared Core (`packages/core/src/`), downloadCsv(), formatCsv(), useDepartmentRoster(), ListControls(), ListPageHeader(), ListResultsSummary(), ListSearchToolbar() (+47 more)

### Community 16 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, esbuild@^0.28.2, sharp@^0.35.5, tailwindcss@^4.1.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8, @types/jsdom@^30.0.0, @types/qrcode@^1.5.6 (+7 more)

### Community 17 - "use-elections.ts"
Cohesion: 0.11
Nodes (34): assignScrutineers(), configureRound(), fetchOnlineTickets(), fetchTickets(), previewElectionBackup(), reopenRound(), startRound(), stopRound() (+26 more)

### Community 18 - "scheduleApi"
Cohesion: 0.10
Nodes (26): GET(), runtime, GET(), runtime, GET(), PATCH(), runtime, Context (+18 more)

### Community 19 - "election-api.ts"
Cohesion: 0.10
Nodes (34): Context, GET, handler(), POST, PUT, runtime, Context, GET (+26 more)

### Community 20 - "public-election/api.ts"
Cohesion: 0.14
Nodes (30): JoinInput, joinPublicElection(), publicElectionAction(), handlePublicElectionApi(), respond(), publicConnectionAccess(), publicElectionConnection(), getDeviceIdentifier() (+22 more)

### Community 21 - "demo.ts"
Cohesion: 0.05
Nodes (59): Membership, Shared model, historyActor(), key(), memory, read(), seed(), Snapshot (+51 more)

### Community 22 - "ElectionDetailView.tsx"
Cohesion: 0.07
Nodes (29): ElectionDetailView(), ElectionDetailViewProps, Run, ElectionSettingsTabs(), ElectionSettingsTabsProps, SettingsResponse, SubTabId, ElectionTabs() (+21 more)

### Community 23 - "server/schedules.ts"
Cohesion: 0.13
Nodes (27): GET(), runtime, GET(), runtime, Context, POST(), runtime, POST() (+19 more)

### Community 24 - "use-workspace-route.ts"
Cohesion: 0.19
Nodes (16): 5.2 Mobile Client (`apps/mobile-client/src/`), 5. Key Source Files by Domain, Calendar and navigation organization, App(), isHistoryNavigation(), restoreNavigationScroll(), useWorkspaceRoute(), WorkspaceRoute (+8 more)

### Community 25 - "server/calendar.ts"
Cohesion: 0.10
Nodes (35): DELETE(), runtime, POST(), runtime, POST(), runtime, GET(), POST() (+27 more)

### Community 26 - "calendar-immediate-mail.ts"
Cohesion: 0.09
Nodes (24): Context, GET(), POST(), runtime, POST(), runtime, GET(), POST() (+16 more)

### Community 27 - "apiRequest"
Cohesion: 0.05
Nodes (91): ApplicationSettings(), Notifications, SettingsDestination, SettingsLink(), settingsPages, AutoLoadMore(), CalendarExport(), Preview (+83 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "login-form.tsx"
Cohesion: 0.31
Nodes (10): AuthFrame(), dismissKeyboard(), ClientAuthGate(), LoginForm(), LoginPage(), PageLoading(), PasswordSetupForm(), PasswordSetupPage() (+2 more)

### Community 31 - "ref_lucide_react"
Cohesion: 0.06
Nodes (45): ConnectionIssue(), CandidateEmptyStateProps, CandidateToolbarProps, FilterChip, FilterChips(), memberFilterChips(), ListLoading(), ClientError() (+37 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "reception-table.tsx"
Cohesion: 0.21
Nodes (14): ReceptionCellTextarea(), ReceptionTable(), content(), errorCell(), useKeyboardScrollSpace(), blur(), focus(), restore() (+6 more)

### Community 34 - "election-admin-page.tsx"
Cohesion: 0.14
Nodes (12): CreateElectionDialog(), CreateElectionDialogProps, ElectionCard(), ElectionCardProps, ElectionListHeader(), ElectionListHeaderProps, ElectionListView(), ElectionListViewProps (+4 more)

### Community 35 - "Architecture and integration guide"
Cohesion: 0.13
Nodes (15): API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Filter navigation and age contract, Inline fields and department roles (+7 more)

### Community 36 - "downloadElectionFile"
Cohesion: 0.24
Nodes (11): download(), downloadElectionFile(), openDocument(), download(), printTeamMinutes(), ScrutineerExportKind, exportScrutineerJson(), filename() (+3 more)

### Community 37 - "main.tsx"
Cohesion: 0.11
Nodes (8): client, root, start(), PageErrorBoundary, Context, InstallEvent, PwaRoot(), PwaState

### Community 38 - "rules.ts"
Cohesion: 0.07
Nodes (8): calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), selectByMinimumThreshold(), selectTopCandidates(), ElectionProgress, ElectionRoundDetail

### Community 39 - "Button"
Cohesion: 0.07
Nodes (36): CalendarToolbar(), useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey, DepartmentMembersToolbar(), DepartmentMenu(), Election (+28 more)

### Community 40 - "role-assign-dialog.tsx"
Cohesion: 0.08
Nodes (27): AuditProps, Run, MemberUpdateResult, getPersonnelMissions(), savePersonnelMissions(), MissionSelect(), collect(), DraftMission (+19 more)

### Community 41 - "join-security.ts"
Cohesion: 0.26
Nodes (10): networkKey(), recordJoinNetworkFailure(), requireJoinNetworkAvailable(), attemptPublicElectionJoin(), lockError(), logAttempt(), publicRequestLocation(), PublicRequestLocation (+2 more)

### Community 42 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, prettier@^3.9.10, sharp@^0.35.5, tsx@^4.20.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.9.0 (+10 more)

### Community 43 - "core/package.json"
Cohesion: 0.13
Nodes (18): dependencies, react@^19.2.0, @tanstack/react-query@5.107.1, @tanstack/react-query-persist-client@^5.107.1, zod@^4.0.0, zustand@^5.0.0, exports, react (+10 more)

### Community 44 - "server/session.ts"
Cohesion: 0.09
Nodes (49): POST(), runtime, POST(), runtime, POST(), runtime, POST(), runtime (+41 more)

### Community 45 - "my-assignments.tsx"
Cohesion: 0.16
Nodes (20): assignmentResponsibilityLabel(), churchDay(), DayResponsibilities(), programTitle(), receptionSession(), responsibilityText(), normalizeName(), person() (+12 more)

### Community 46 - "parser.ts"
Cohesion: 0.20
Nodes (16): composeWorshipInformationRequest(), DuplicateWorshipHymn, findDuplicateWorshipHymns(), HymnOccurrence, getMissingWorshipProgramFields(), keys, labelMap, normalize() (+8 more)

### Community 47 - "server/elections.ts"
Cohesion: 0.08
Nodes (50): DatabasePoolSnapshot, DB, shared, localTicket, reconcileElectionBackup(), electionBallotsSql, addSingleCandidate(), candidateList() (+42 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 49 - "failure"
Cohesion: 0.05
Nodes (85): GET(), runtime, POST(), runtime, GET(), POST(), runtime, GET() (+77 more)

### Community 50 - "use-ticket-entry.ts"
Cohesion: 0.14
Nodes (16): CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), EntryProps, errorMessage(), useTicketEntry(), changeQuery() (+8 more)

### Community 51 - "event-service.ts"
Cohesion: 0.23
Nodes (15): CalendarCreateContext, persistNewCalendarEvent(), eventDto(), iso(), calendarEvent(), listCalendarEvents(), lockCalendarReviewEvents(), CalendarEventRow (+7 more)

### Community 52 - "LoadingView"
Cohesion: 0.12
Nodes (25): BottomNav(), BottomNavProps, ClosedStateView(), ClosedStateViewProps, DraftStateView(), DraftStateViewProps, MainContent(), MainContentProps (+17 more)

### Community 53 - "domain/types.ts"
Cohesion: 0.09
Nodes (27): ActionsPanel(), ActionsPanelProps, RoundSelectorProps, AssignedElectionRound, canUserAccessElection(), canUserAdminElection(), CastVoteInput, ConfigureRoundInput (+19 more)

### Community 54 - "web-admin/package.json"
Cohesion: 0.14
Nodes (19): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+11 more)

### Community 55 - "push-api.ts"
Cohesion: 0.22
Nodes (10): GET(), runtime, POST(), runtime, POST(), runtime, POST(), runtime (+2 more)

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.08
Nodes (26): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Department-sourced reception verification — 9 November 2026, Editable reception table text — 9 November 2026, Editing and lifecycle (+18 more)

### Community 57 - "Church Member Management"
Cohesion: 0.05
Nodes (38): Administrative features, Applications and request flow, Architecture, Authentication and persistent sessions, Authentication endpoints, Backup, archival, and handoff, Church Member Management, Confidential history (+30 more)

### Community 58 - "Button"
Cohesion: 0.06
Nodes (52): AccountCredentials(), AnimatedSheetContent(), BOARD_POSITIONS, BoardPerson, BoardRoleEditor(), BoardYear, BoardYears(), fold() (+44 more)

### Community 60 - "navigateClient"
Cohesion: 0.19
Nodes (14): changes(), projectSession(), ReviewQueue(), back(), finish(), save(), update(), apply() (+6 more)

### Community 61 - "src/calendar.ts"
Cohesion: 0.10
Nodes (22): applyPreset(), EventPresetSelector(), BulkEmailInput, CalendarDate, CalendarDelivery, calendarExportPreview(), calendarExportText(), calendarPermissions (+14 more)

### Community 62 - "use-public-election.ts"
Cohesion: 0.14
Nodes (15): publicErrorMessage(), readPublicElectionDevice(), key(), readPublicDraft(), storePublicDraft(), INELIGIBLE_ERROR_CODES, initialId(), initialPin() (+7 more)

### Community 63 - "public-election.ts"
Cohesion: 0.10
Nodes (20): ElectionPoint, PUBLIC_DEFAULT_ACCURACY_METERS, PUBLIC_DEFAULT_RADIUS_METERS, PUBLIC_ELECTION_POLL_MS, PUBLIC_LOCATION_CHALLENGE_MS, PUBLIC_LOCATION_MAX_AGE_MS, PUBLIC_OTP_CARD_HEADER, PUBLIC_OTP_CARD_INSTRUCTIONS (+12 more)

### Community 64 - "mobile-client/package.json"
Cohesion: 0.08
Nodes (35): dependencies, @hookform/resolvers@^6.0.0, jsqr@^1.4.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@* (+27 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.14
Nodes (13): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+5 more)

### Community 66 - "audit-log-list.tsx"
Cohesion: 0.09
Nodes (33): AUDIT_FILTERS, auditFeed(), AuditFeedEntry, AuditFilter, AuditFeedList(), timestamp(), actions, ActivityLogs() (+25 more)

### Community 67 - "public-election-page.tsx"
Cohesion: 0.14
Nodes (17): PublicCandidateList(), PublicCandidateSelection(), CheckResult, PublicConnectionCheck(), descriptions, ElectionEligibilityError(), EligibilityIllustration(), Reason (+9 more)

### Community 68 - "compilerOptions"
Cohesion: 0.07
Nodes (23): extends, include, compilerOptions, incremental, plugins, exclude, extends, include (+15 more)

### Community 69 - "vercel.json"
Cohesion: 0.17
Nodes (11): crons, framework, rewrites, root, rewrites, $schema, services, mobile-client (+3 more)

### Community 70 - "ui-interactions.test.ts"
Cohesion: 0.12
Nodes (6): jsdom@^26.1.0, container, dom, root, expected, jsdom

### Community 71 - "README.md"
Cohesion: 0.20
Nodes (4): Calendar server feature, Account access, Nhân sự Hội Thánh, Admin profile merging

### Community 72 - "Authentication and access control"
Cohesion: 0.17
Nodes (12): API surface, Authentication and access control, Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Permission matrix, Prepared local database (+4 more)

### Community 73 - "personnel-missions.ts"
Cohesion: 0.17
Nodes (18): groupOptions(), Context, GET(), PUT(), runtime, LEGACY_BOARD, MEMBERSHIP_TITLE, Board (+10 more)

### Community 74 - "Architecture and code organization"
Cohesion: 0.20
Nodes (10): Architecture and code organization, Calendar module map, Follow an event save, Frontend boundaries, Further restructuring, Making your first change, Patterns used here, Read the project in this order (+2 more)

### Community 75 - "Worship programs: automatic email updates and phone-ready Viber drafts"
Cohesion: 0.18
Nodes (11): Current save behavior, Device verification, Email link compatibility and alternate labels, Failure handling and retries, Opening the email on a phone, Parsing and missing information, People-in-charge detection, Persistence and compatibility (+3 more)

### Community 76 - "use-external-audit.ts"
Cohesion: 0.44
Nodes (6): deliverExternalAudit(), fetchExternalAuditStatus(), path(), reconcileExternalAudit(), ExternalAuditPanel(), useExternalAudit()

### Community 77 - "pwa-settings.tsx"
Cohesion: 0.23
Nodes (12): OfflineBanner(), pushRegistrationError(), DeviceSettings(), enable(), inspect(), dismissedUntil(), notificationDismissedUntil(), PwaDeviceSettings() (+4 more)

### Community 78 - "src/member-sync.ts"
Cohesion: 0.14
Nodes (18): adminKinds, CachedPage, CachedRow, detailKinds, listKinds, memberKinds, removeMemberReads(), Cursor (+10 more)

### Community 79 - "@prisma/composer"
Cohesion: 0.32
Nodes (5): @prisma/composer-prisma-cloud@0.38.0, prisma@8.0.0-rc.33, prisma, @prisma/composer, @prisma/composer-prisma-cloud

### Community 80 - "src/schedules.ts"
Cohesion: 0.14
Nodes (14): copyScheduleDraft(), days(), fields, ScheduleCategoryId, ScheduleCopyInput, ScheduleCreate, ScheduleDuty, ScheduleEvent (+6 more)

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, argon2@^0.45.2, docx@9.5.1, jose@^6.2.15, next@^16.0.0, next-themes@^0.4.6, pdfkit@^0.21.0, pg@^8.23.1 (+13 more)

### Community 84 - "Bầu cử / Election module"
Cohesion: 0.05
Nodes (40): Summary, API, Assigned normal-user access, Audit polling scope, Bầu cử / Election module, Complete polling lifecycle, Consolidated storage (migration 052), Edit and delete elections (+32 more)

### Community 85 - "renderScheduleDocument"
Cohesion: 0.15
Nodes (33): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyWorkTable(), cell(), saveScheduleImage(), QUARTERLY_WORD_COLUMNS (+25 more)

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "department-board.ts"
Cohesion: 0.20
Nodes (17): Context, GET(), PATCH(), PUT(), runtime, BoardMember, canonical(), changeDepartmentBoardMember() (+9 more)

### Community 89 - "domain/index.ts"
Cohesion: 0.20
Nodes (12): ResultsTableProps, createCandidateVoteMap(), enrichCandidatesWithVotes(), filterCandidatesBySearch(), filterEnabledCandidates(), getCandidateById(), getCandidatesByIds(), getNextCandidateNumber() (+4 more)

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 92 - "pool"
Cohesion: 0.22
Nodes (19): authorized(), comingWeekRange(), GET(), runtime, pool(), setting(), decryptSubscription(), encryptSubscription() (+11 more)

### Community 93 - "election-external-audit/api.ts"
Cohesion: 0.13
Nodes (29): externalAuditAction(), read(), deliverExternalAudit(), scheduleExternalAuditDelivery(), auditConfig(), AuditRow, auditUnavailable(), axiomRequest() (+21 more)

### Community 95 - "generateReceptionSchedule"
Cohesion: 0.31
Nodes (8): generateReceptionSchedule(), add(), assign(), canSwapInto(), dayKey(), dutiesFor(), serviceKey(), defaultScheduleSettings()

### Community 96 - "local-election.ts"
Cohesion: 0.22
Nodes (20): ElectionSync(), Action, append(), completed(), db(), digest(), exportElectionBackup(), localMeta() (+12 more)

### Community 97 - "auth-session.tsx"
Cohesion: 0.11
Nodes (30): 17. Implementation boundaries and patterns, Components and state ownership, Presentation and file organization, Requests, contracts, and pure rules, download(), downloadResults(), advanceAuthEpoch(), ApiError (+22 more)

### Community 98 - "choir-memberships.ts"
Cohesion: 0.29
Nodes (10): POST(), runtime, authorized(), GET(), runtime, currentChurchYear(), reassignChoirMemberships(), CHOIR_DEPARTMENT_AGE_BANDS (+2 more)

### Community 100 - "connection-check.ts"
Cohesion: 0.27
Nodes (12): activeChecks, checkPublicElectionConnection(), errorReason(), flushAllPublicConnectionReports(), flushPublicConnectionReports(), key(), queue(), readQueue() (+4 more)

### Community 101 - "auth-contract.ts"
Cohesion: 0.19
Nodes (14): 6. Authentication & Permissions, canOpenBoardTeam(), canOpenLeaderTeam(), CreateAccountSchema, departmentScopedRoles, hasBoardRole(), hasHistoryManagementRole(), hasLeaderRole() (+6 more)

### Community 102 - "election-page.tsx"
Cohesion: 0.11
Nodes (22): ElectionPage, Audit(), ElectionPageBottomNav(), ElectionPageBottomNavProps, ElectionPage(), errorMessage(), post(), Run (+14 more)

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.16
Nodes (16): orgs, Tab, cdp(), check(), click(), clickText(), delay(), departments (+8 more)

### Community 105 - "calendarApi"
Cohesion: 0.09
Nodes (28): GET(), runtime, GET(), runtime, Context, DELETE(), GET(), PATCH() (+20 more)

### Community 107 - "worship-contributions.ts"
Cohesion: 0.16
Nodes (19): Context, GET(), POST(), runtime, POST(), runtime, POST(), runtime (+11 more)

### Community 108 - "navigateClient"
Cohesion: 0.20
Nodes (19): 3. Monorepo Conventions, currentClientPath(), goBackClient(), isNativeHistoryNavigation(), navigateClient(), commit(), useClientRoute(), canonicalize() (+11 more)

### Community 109 - "use-member-shortcuts.ts"
Cohesion: 0.18
Nodes (17): memberShortcutKey(), MemberShortcuts, MemberShortcutScope, memory, parseMemberShortcuts(), readShortcutSnapshot(), recordMemberView(), subscribeMemberShortcuts() (+9 more)

### Community 110 - "age.ts"
Cohesion: 0.50
Nodes (3): AgeBound, AgeRangeSchema, localDateFormatter

### Community 111 - "ref_node_path"
Cohesion: 0.10
Nodes (16): children, launch(), require, root, stop(), args, connection(), localEnvFile (+8 more)

### Community 112 - "index.tsx"
Cohesion: 0.07
Nodes (43): 5.4 UI Package (`packages/ui/src/`), ElectionResultsActions(), ElectionResultsActionsProps, ElectionResultsCandidateTableProps, TicketVoidDialog(), changeOpen(), submit(), Providers() (+35 more)

### Community 113 - "ElectionCandidate"
Cohesion: 0.12
Nodes (22): BallotPreviewProps, CandidateList(), CandidateListProps, CandidateSelection(), CandidateSelectionProps, ElectionHeader(), ElectionHeaderProps, ElectionSelector() (+14 more)

### Community 115 - "public/sw.js"
Cohesion: 0.40
Nodes (4): ASSETS, destination(), SHELL_ASSETS, submit()

### Community 116 - "5.3 Web Admin (`apps/web-admin/`)"
Cohesion: 0.16
Nodes (18): 5.3 Web Admin (`apps/web-admin/`), POST(), runtime, GET(), CalendarContributionInput, listCalendarContributions(), reviewCalendarContribution(), submitCalendarContribution() (+10 more)

### Community 117 - "Church calendar, email groups, delivery and Word export"
Cohesion: 0.15
Nodes (13): Built-in event presets, Church calendar, email groups, delivery and Word export, Database and APIs, Delivery states and recovery, Deployment and verification, Email calendar export to Ban Trình chiếu, Email groups, Event entry and parsing (+5 more)

### Community 123 - "HttpError"
Cohesion: 0.10
Nodes (37): Context, DELETE, GET(), mutate(), PATCH, POST, runtime, POST() (+29 more)

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 126 - "Persistent login"
Cohesion: 0.33
Nodes (6): Client example, Endpoint contract, Implementation, Limits and security rationale, Persistent login, Revocation and replay

### Community 127 - "election-results-metrics.tsx"
Cohesion: 0.29
Nodes (8): MetricCard(), MetricCardProps, MetricsPanel(), MetricsPanelProps, ElectionMetricId, electionSummaryMetrics(), ElectionSummary, icons

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.14
Nodes (13): ElectionPageRoundContent(), renderEntryContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps, ResultsTable(), RoundSelector() (+5 more)

### Community 130 - "nodemailer"
Cohesion: 0.33
Nodes (4): @hookform/resolvers@^6.0.0, nodemailer@^10.3.1, @hookform/resolvers, nodemailer

### Community 133 - "Schedule & Ministry Assignment Management"
Cohesion: 0.40
Nodes (5): Direct reception table editing, Extra reception dates, Monthly reception assignments, Schedule & Ministry Assignment Management, Temporary reception drafts and official submission

### Community 134 - "Design system and development conventions"
Cohesion: 0.40
Nodes (5): Design system and development conventions, Loading views, Maintaining the system, System assessment, Visual ownership

### Community 135 - "database-performance.md"
Cohesion: 0.40
Nodes (4): Consolidation (migration 052), Local database performance review, Retired tables, Vercel connection failures (2026-12-02)

### Community 136 - "calendar-export-email.ts"
Cohesion: 0.20
Nodes (16): definiteFailure(), deliverCalendarItems(), deliverNext(), escapeEventHtml(), eventEmail(), processCalendarOutbox(), sendCalendarNotificationNow(), Input (+8 more)

### Community 139 - "calendarWeekday"
Cohesion: 0.13
Nodes (23): CalendarMonthPreview(), QuarterlyCellChange, saveReceptionImage(), ReceptionCellChange, ScheduleTable(), ReceptionCellChange, ScheduleViews(), move() (+15 more)

### Community 141 - "getSchedule"
Cohesion: 0.17
Nodes (11): Context, DELETE(), GET(), PUT(), runtime, getSchedule(), Device cache, Lists and SQL (+3 more)

### Community 142 - "ref_node_crypto"
Cohesion: 0.18
Nodes (6): decryptElectionOtp(), encryptElectionOtp(), encryptionKey(), BatchInput, publicElectionOtps(), WORSHIP_INFORMATION_RECIPIENT

### Community 143 - "event-create.ts"
Cohesion: 0.18
Nodes (14): GET(), runtime, POST(), runtime, eventResponsiblePeople(), previewEventResponsibilities(), saveEventResponsibilities(), worshipPeopleInCharge() (+6 more)

### Community 144 - "catalog.ts"
Cohesion: 0.24
Nodes (9): areas, DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, locations (+1 more)

### Community 145 - "push-subscriptions.ts"
Cohesion: 0.16
Nodes (13): endpointHash(), family(), pushStatus(), subscribePush(), requestToken(), memberEventHash(), memberEventPath(), memberNotificationHash() (+5 more)

### Community 146 - "election-results.tsx"
Cohesion: 0.12
Nodes (19): CountedBallotsCard(), save(), download(), ElectionResults(), handleCloseRound(), errorMessage(), ElectionResultsHeader(), ElectionResultsMetrics() (+11 more)

### Community 147 - "server/reception.ts"
Cohesion: 0.23
Nodes (11): GET(), PUT(), runtime, POST(), runtime, previewReceptionMonth(), receptionTeam(), saveReceptionTeam() (+3 more)

### Community 148 - "sync-production-to-local.mjs"
Cohesion: 0.38
Nodes (5): args, connection(), localEnvFile, main(), restore()

### Community 149 - "createRequestId"
Cohesion: 0.22
Nodes (10): sendEmail(), PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem(), Slot, publicWorshipModule (+2 more)

### Community 151 - "vite.config.ts"
Cohesion: 0.17
Nodes (8): @tailwindcss/vite@^4.1.0, vite@^6.4.0, @vitejs/plugin-react@^4.7.0, localBelievers(), offlineShell(), @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 152 - "requireScheduleCategory"
Cohesion: 0.27
Nodes (11): editableDuty(), GET(), PATCH(), runtime, configureScheduleCategory(), managerAny(), requireScheduleCategory(), scheduleCategories() (+3 more)

### Community 153 - "capacity.ts"
Cohesion: 0.27
Nodes (9): Capacity, publicElectionBusy(), setting(), shared, Waiter, withPublicElectionCapacity(), cancel(), cleanup() (+1 more)

### Community 155 - "push-keys.mjs"
Cohesion: 0.33
Nodes (5): web-push@^4.0.0, web-push, path, privateExists, publicExists

### Community 156 - "SKILL.md"
Cohesion: 0.50
Nodes (3): 1. Token-Saving Workflow, 2. Vite Project Conventions, 3. Mobile-First Web Standards

### Community 158 - "local-schedule-drafts.ts"
Cohesion: 0.36
Nodes (9): leaveEditor(), openPeriod(), key(), listLocalScheduleDrafts(), LocalScheduleDraftSchema, readLocalScheduleDraft(), removeLocalScheduleDraft(), storage() (+1 more)

### Community 159 - "scrutineer-page.tsx"
Cohesion: 0.13
Nodes (19): descriptions, phases, createElectionPolling(), navigation(), refresh(), resume(), schedule(), stop() (+11 more)

### Community 160 - "database.ts"
Cohesion: 0.24
Nodes (6): PasswordSchema, registerLocalDataset(), main(), importMembers(), root(), migrate()

### Community 161 - "copySchedule"
Cohesion: 0.28
Nodes (7): Context, POST(), runtime, Context, POST(), runtime, copySchedule()

### Community 162 - "Notification center"
Cohesion: 0.50
Nodes (3): Notification center, Sources and recipients, Storage and rollout

### Community 163 - "worship-contributions.ts"
Cohesion: 0.36
Nodes (8): notifyNewWorshipContribution(), reviewLinkHtml(), slot(), slotFromRows(), Submission, submitWorship(), worshipContributionNotifyEnabled(), WorshipEventRow

### Community 164 - "calendar-page.tsx"
Cohesion: 0.18
Nodes (13): eventColor(), eventColors, weekdayLabels, CalendarListView(), CalendarListViewProps, CalendarMonthView(), CalendarExport, CalendarPage() (+5 more)

### Community 165 - "local-database.ts"
Cohesion: 0.28
Nodes (8): cluster, directory, envFile, exists(), log, main(), run(), socket

### Community 166 - "calendar-responsibilities.ts"
Cohesion: 0.39
Nodes (6): GET(), runtime, calendarResponsibilities(), loadPublishedResponsibilities(), responsibilitiesForDates(), CalendarRange

### Community 167 - "public/elections/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (6): Context, GET, handler(), POST, runtime, publicElectionApi()

### Community 168 - "createWorshipViberDraftLink"
Cohesion: 0.53
Nodes (5): reportLinkDiagnostics(), createWorshipViberDraftLink(), createWorshipViberRecipientLink(), encodeQueryValue(), getWorshipViberDiagnostics()

### Community 169 - "schedules/route.ts"
Cohesion: 0.50
Nodes (4): GET(), POST(), runtime, listSchedules()

### Community 170 - "schedule-members/route.ts"
Cohesion: 0.67
Nodes (3): GET(), runtime, searchScheduleMembers()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1041 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `HttpError` connect `HttpError` to `members.ts`, `roles.ts`, `calendar-export-email.ts`, `http.ts`, `departments`, `src/quarterly-work.ts`, `getSchedule`, `ref_node_crypto`, `event-create.ts`, `push-subscriptions.ts`, `scheduleApi`, `election-api.ts`, `public-election/api.ts`, `server/reception.ts`, `server/schedules.ts`, `requireScheduleCategory`, `server/calendar.ts`, `capacity.ts`, `calendar-immediate-mail.ts`, `copySchedule`, `worship-contributions.ts`, `calendar-responsibilities.ts`, `join-security.ts`, `schedules/route.ts`, `server/session.ts`, `server/elections.ts`, `failure`, `event-service.ts`, `personnel-missions.ts`, `renderScheduleDocument`, `department-board.ts`, `election-external-audit/api.ts`, `choir-memberships.ts`, `calendarApi`, `worship-contributions.ts`, `5.3 Web Admin (`apps/web-admin/`)`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `members.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08282828282828283 - nodes in this community are weakly interconnected._
- **Why does `apiRequest()` connect `apiRequest` to `client.ts`, `query-persistence.ts`, `Input`, `src/quarterly-work.ts`, `apiRequest`, `use-elections.ts`, `election-results.tsx`, `demo.ts`, `ElectionDetailView.tsx`, `login-form.tsx`, `scrutineer-page.tsx`, `ref_lucide_react`, `election-admin-page.tsx`, `calendar-page.tsx`, `Button`, `role-assign-dialog.tsx`, `LoadingView`, `Button`, `navigateClient`, `use-external-audit.ts`, `pwa-settings.tsx`, `src/member-sync.ts`, `listDirectory`, `local-election.ts`, `auth-session.tsx`, `election-page.tsx`, `navigateClient`, `use-member-shortcuts.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `roles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11965811965811966 - nodes in this community are weakly interconnected._