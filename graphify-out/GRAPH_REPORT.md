# Graph Report - church-management  (2026-12-04)

## Corpus Check
- 752 files · ~321,371 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .webmanifest 3, (none) 2, .example 1)

## Summary
- 3856 nodes · 12813 edges · 162 communities (148 shown, 14 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 249 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6994f697`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- member-card-menu.tsx
- members.ts
- roles.ts
- src/reception.ts
- client.ts
- route-modules.tsx
- src/index.ts
- public/api.ts
- query-keys.ts
- public-election/api.ts
- push-subscriptions.ts
- src/index.ts
- src/quarterly-work.ts
- candidate-manager.tsx
- Church Management Platform — Agent Documentation
- ref_lucide_react
- devDependencies
- use-elections.ts
- server/schedules.ts
- election-team-export-data.ts
- actions.ts
- schemas.ts
- location-settings-form.tsx
- client-router.ts
- use-workspace-route.ts
- calendarApi
- rowProps
- apiRequest
- ui/package.json
- with
- login-form.tsx
- ref_lucide_react
- scripts
- Input
- otp-manager.tsx
- Architecture and integration guide
- RoundManagement.tsx
- main.tsx
- rules.ts
- Button
- role-assign-dialog.tsx
- tickets/ticket-card.tsx
- package.json
- core/package.json
- server/session.ts
- my-assignments.tsx
- parser.ts
- server/elections.ts
- import-believers.py
- failure
- use-ticket-entry.ts
- db.ts
- LoadingView
- worship-mention-textarea.tsx
- web-admin/package.json
- election-header.tsx
- Schedule & Ministry Assignment Management
- Church Member Management
- useDepartmentMembers
- navigateClient
- calendar/event-editor.tsx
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
- layout.tsx
- Architecture and code organization
- Worship programs: automatic email updates and phone-ready Viber drafts
- use-external-audit.ts
- pwa-settings.tsx
- src/member-sync.ts
- @prisma/composer
- join-security.ts
- Calendar, event email and Word export
- Supporting documentation
- web-admin/package.json
- Bầu cử / Election module
- quarterly-table.tsx
- scripts
- Local believer workbook fixture
- department-board.ts
- calendar-page.tsx
- dependencies
- overrides
- db.ts
- election-external-audit/api.ts
- directory.ts
- createRequestId
- local-election.ts
- auth-session.tsx
- audit
- personnel-missions.ts
- connection-check.ts
- transaction
- push.ts
- scripts
- check-responsive-ui.mts
- election-geocoding.ts
- candidate-table.tsx
- navigateClient
- use-member-shortcuts.ts
- 5.1 Shared Core (`packages/core/src/`)
- dev.mjs
- index.tsx
- ElectionCandidate
- LoadingView
- public/sw.js
- ElectionTicket
- Church calendar, email groups, delivery and Word export
- public/pwa/sw.js
- core/pwa/sw.js
- rounds/[[...path]]/route.ts
- AGENTS.md
- PersonCardProps
- requirePermission
- migrate-local-database.mjs
- Local development
- docx
- election-results-metrics.tsx
- ElectionPageRoundContent.tsx
- exceljs
- Schedule & Ministry Assignment Management
- Design system and development conventions
- database-performance.md
- worship-information.ts
- AuthState
- member-read-sync.md
- calendar-page.tsx
- Production loading performance
- event-create.ts
- catalog.ts
- Editable reception table text — 9 November 2026
- ElectionDetailView.tsx
- server/reception.ts
- sync-production-to-local.mjs
- Member-facing features
- src/department-members.ts
- Authentication and persistent sessions
- ref_node_fs
- SKILL.md
- Pages and API reference
- schedule-editor.tsx
- election-page.tsx
- Deployment and operations
- Notification center
- Administrative features
- local-database.ts
- calendar-responsibilities.ts
- Backup, archival, and handoff
- createWorshipViberDraftLink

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
- `Assigned normal-user access` --references--> `electionAdmin()`  [INFERRED]
  docs/election.md → packages/core/src/elections.ts
- `4. Database (PostgreSQL, schema `church`)` --references--> `AccessRole`  [INFERRED]
  AGENTS.md → packages/core/src/auth-contract.ts
- `Registration troubleshooting` --references--> `subscribe()`  [INFERRED]
  docs/pwa.md → apps/mobile-client/src/client-router.ts
- `Lists and SQL` --references--> `getSchedule()`  [INFERRED]
  docs/performance.md → apps/web-admin/lib/server/schedules.ts
- `8. Calendar Contribution Review Workflow` --references--> `CalendarReviewPage()`  [INFERRED]
  AGENTS.md → apps/mobile-client/src/calendar/calendar-review-page.tsx

## Import Cycles
- None detected.

## Communities (162 total, 14 thin omitted)

### Community 0 - "member-card-menu.tsx"
Cohesion: 0.17
Nodes (19): Action, MemberCardMenu(), choose(), item(), MemberCardMenuMember, choirOptions, MemberChoirSheet(), DeleteHistoryEntry() (+11 more)

### Community 1 - "members.ts"
Cohesion: 0.07
Nodes (56): GET(), runtime, GET(), runtime, Context, GET(), PATCH(), runtime (+48 more)

### Community 2 - "roles.ts"
Cohesion: 0.09
Nodes (34): GET(), runtime, PUT(), runtime, GET(), runtime, GET(), POST() (+26 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.09
Nodes (36): ReceptionWorkloadSummary(), addReceptionExtraService(), cleanReceptionLine(), compareReceptionNames(), editReceptionCell(), eligible(), formatReceptionName(), generateReceptionSchedule() (+28 more)

### Community 4 - "client.ts"
Cohesion: 0.06
Nodes (46): castVote(), createElection(), downloadResults(), exportElectionBackup(), fetchCandidates(), fetchElection(), fetchElectionActivity(), fetchElections() (+38 more)

### Community 5 - "route-modules.tsx"
Cohesion: 0.11
Nodes (24): 5.2 Mobile Client (`apps/mobile-client/src/`), DepartmentManagement(), assignmentsModule, calendarModule, departmentDetailModule, departmentsModule, directoryModule, emailGroupsModule (+16 more)

### Community 6 - "src/index.ts"
Cohesion: 0.12
Nodes (19): 16. Common Conventions / Gotchas, deferred(), Component(), preload(), usePersonnel(), useCalendarResponsibilities(), ExportDraft, ExportHeadingRange (+11 more)

### Community 7 - "public/api.ts"
Cohesion: 0.25
Nodes (15): isRetryablePublicError(), performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), publicRetryDelay(), retryPublicElectionRequest(), waitForPublicRetry() (+7 more)

### Community 8 - "query-keys.ts"
Cohesion: 0.10
Nodes (7): electionKeys, getCandidatesQueryOptions(), getElectionDetailQueryOptions(), getElectionListQueryOptions(), getRoundDetailQueryOptions(), getRoundResultsQueryOptions(), getScrutineersQueryOptions()

### Community 9 - "public-election/api.ts"
Cohesion: 0.10
Nodes (25): Context, GET, handler(), POST, runtime, addTiming(), context, Metrics (+17 more)

### Community 10 - "push-subscriptions.ts"
Cohesion: 0.18
Nodes (16): GET(), runtime, POST(), runtime, POST(), runtime, POST(), runtime (+8 more)

### Community 11 - "src/index.ts"
Cohesion: 0.10
Nodes (35): 5.4 UI Package (`packages/ui/src/`), formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), Option, ProfileChoiceList(), InlineMemberField() (+27 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.12
Nodes (46): ScheduleEditor(), download(), requestAction(), checkQuarterlyWork(), quarterlyDirectoryMembers(), quarterlyReceptionUnavailableDays(), quarterlyRosterMembers(), receptionTextMembers() (+38 more)

### Community 13 - "candidate-manager.tsx"
Cohesion: 0.16
Nodes (13): CandidateManager, post(), AddResult, CandidateAddDialog(), CandidateAddDialogProps, CandidateEmptyState(), CandidateFilterList(), CandidateFilterListProps (+5 more)

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.10
Nodes (20): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 17. Implementation boundaries and patterns, 1. Project Overview (+12 more)

### Community 15 - "ref_lucide_react"
Cohesion: 0.06
Nodes (51): downloadCsv(), formatCsv(), DepartmentBulkAction, Page, useDepartmentRoster(), CandidateEmptyStateProps, CandidateToolbarProps, FilterChip (+43 more)

### Community 16 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, esbuild@^0.28.2, sharp@^0.35.5, tailwindcss@^4.1.0, @tailwindcss/vite@^4.1.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8, @types/jsdom@^30.0.0 (+13 more)

### Community 17 - "use-elections.ts"
Cohesion: 0.09
Nodes (41): assignScrutineers(), configureRound(), fetchElectionAudit(), fetchOnlineTickets(), fetchRoundResults(), fetchScrutineers(), mapAuditLogs(), mapPrepareNextPreview() (+33 more)

### Community 18 - "server/schedules.ts"
Cohesion: 0.03
Nodes (103): CalendarToolbar(), CalendarToolbarProps, editableDuty(), GET(), runtime, GET(), runtime, GET() (+95 more)

### Community 19 - "election-team-export-data.ts"
Cohesion: 0.25
Nodes (16): electionTeamExcel(), heading(), table(), ElectionTeamExport, electionTeamExportData(), teamExportDate(), teamStats(), teamTicketStatus() (+8 more)

### Community 20 - "actions.ts"
Cohesion: 0.15
Nodes (24): JoinInput, joinPublicElection(), publicElectionAction(), publicConnectionAccess(), publicElectionConnection(), publicCredentialHash(), publicNonce(), publicVoterCookieOptions (+16 more)

### Community 21 - "schemas.ts"
Cohesion: 0.06
Nodes (44): Membership, Shared model, historyActor(), key(), memory, read(), seed(), Snapshot (+36 more)

### Community 22 - "location-settings-form.tsx"
Cohesion: 0.15
Nodes (16): ElectionSettingsTabsProps, SettingsResponse, SubTabId, fromConfig(), LocationSettingsForm(), locate(), save(), PublicLocationSettings (+8 more)

### Community 23 - "client-router.ts"
Cohesion: 0.21
Nodes (15): historyPosition, listeners, notify(), observedPath, onPopState(), onScroll(), previousActiveTabIndex, routeScroll (+7 more)

### Community 24 - "use-workspace-route.ts"
Cohesion: 0.27
Nodes (11): App(), currentClientSearch(), isHistoryNavigation(), restoreNavigationScroll(), useClientSearch(), useWorkspaceRoute(), WorkspaceRoute, useWorkspaceScroll() (+3 more)

### Community 25 - "calendarApi"
Cohesion: 0.05
Nodes (62): DELETE(), runtime, POST(), runtime, Context, DELETE(), GET(), PATCH() (+54 more)

### Community 26 - "rowProps"
Cohesion: 0.16
Nodes (8): candidateInsertionIndex(), Drag, Drop, dropAt(), useCandidateReordering(), activate(), move(), rowProps()

### Community 27 - "apiRequest"
Cohesion: 0.09
Nodes (47): ApplicationSettings(), Notifications, SettingsDestination, SettingsLink(), settingsPages, AutoLoadMore(), CalendarExport(), Preview (+39 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "login-form.tsx"
Cohesion: 0.32
Nodes (9): AuthFrame(), dismissKeyboard(), ClientAuthGate(), LoginForm(), LoginPage(), PageLoading(), PasswordSetupForm(), PasswordSetupPage() (+1 more)

### Community 31 - "ref_lucide_react"
Cohesion: 0.14
Nodes (19): ClientError(), roleLabels, statusLabels, MemberDetail(), DirectoryCards(), DirectoryLoading(), DirectoryPagination(), DirectoryResults() (+11 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "Input"
Cohesion: 0.13
Nodes (19): AccountCredentials(), DateInput(), DropdownBox(), DropdownBoxProps, InviteDialog(), HistoryEntryForm(), CategorySettings(), ScheduleEventEditor() (+11 more)

### Community 34 - "otp-manager.tsx"
Cohesion: 0.17
Nodes (5): ElectionOtp, OtpCard(), OtpResponse, PublicOtpManager(), openDocument()

### Community 35 - "Architecture and integration guide"
Cohesion: 0.14
Nodes (14): API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Inline fields and department roles, Mobile member directory (+6 more)

### Community 36 - "RoundManagement.tsx"
Cohesion: 0.10
Nodes (21): download(), download(), downloadElectionFile(), download(), download(), post(), PreviewContent(), RoundManagement() (+13 more)

### Community 37 - "main.tsx"
Cohesion: 0.11
Nodes (8): client, root, start(), PageErrorBoundary, Context, InstallEvent, PwaRoot(), PwaState

### Community 38 - "rules.ts"
Cohesion: 0.07
Nodes (8): calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), selectByMinimumThreshold(), selectTopCandidates(), ElectionProgress, ElectionRoundDetail

### Community 39 - "Button"
Cohesion: 0.06
Nodes (45): AnimatedSheetContent(), ConnectionIssue(), BOARD_POSITIONS, BoardPerson, BoardRoleEditor(), BoardYear, BoardYears(), fold() (+37 more)

### Community 40 - "role-assign-dialog.tsx"
Cohesion: 0.07
Nodes (34): MemberRoleAssignment(), MemberUpdateResult, getPersonnelMissions(), savePersonnelMissions(), MissionSelect(), collect(), DraftMission, MissionsForm() (+26 more)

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
Cohesion: 0.13
Nodes (30): POST(), runtime, POST(), runtime, POST(), runtime, authBootstrap(), electionSessionLog() (+22 more)

### Community 45 - "my-assignments.tsx"
Cohesion: 0.25
Nodes (11): assignmentResponsibilityLabel(), Assignment, assignmentEvent(), googleCalendarUrl(), saveAssignmentToCalendar(), calendarFile(), CalendarFileEvent, CalendarFileEventSchema (+3 more)

### Community 46 - "parser.ts"
Cohesion: 0.21
Nodes (15): DuplicateWorshipHymn, HymnOccurrence, getMissingWorshipProgramFields(), hasWorshipValue(), keys, labelMap, normalize(), parseWorshipProgram() (+7 more)

### Community 47 - "server/elections.ts"
Cohesion: 0.07
Nodes (65): Context, GET, handler(), POST, PUT, runtime, Context, GET (+57 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 49 - "failure"
Cohesion: 0.06
Nodes (73): Context, PATCH(), PUT(), runtime, Context, GET(), PUT(), runtime (+65 more)

### Community 50 - "use-ticket-entry.ts"
Cohesion: 0.16
Nodes (15): ElectionSync(), CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), EntryProps, errorMessage(), changeQuery() (+7 more)

### Community 51 - "db.ts"
Cohesion: 0.10
Nodes (54): 5.3 Web Admin (`apps/web-admin/`), POST(), runtime, GET(), runtime, GET(), runtime, CalendarContributionInput (+46 more)

### Community 52 - "LoadingView"
Cohesion: 0.13
Nodes (20): MainContent(), MainContentProps, BallotActions(), BallotPreview(), CandidateResults(), commands, EntryInstructions(), EntrySearch() (+12 more)

### Community 53 - "worship-mention-textarea.tsx"
Cohesion: 0.30
Nodes (12): caretPosition(), mentionAt(), missingInformationContacts(), Trigger, WorshipMentionTextarea(), detectWorshipWorkerCategories(), normalizeWorshipWorkerText(), prependWorkerMentions() (+4 more)

### Community 54 - "web-admin/package.json"
Cohesion: 0.12
Nodes (17): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+9 more)

### Community 55 - "election-header.tsx"
Cohesion: 0.24
Nodes (9): ElectionHeader(), ElectionHeaderProps, ElectionSelector(), ElectionSelectorProps, ElectionPageHeader(), ElectionPageHeaderProps, Election, ELECTION_PHASE_LABELS (+1 more)

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.10
Nodes (21): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Department-sourced reception verification — 9 November 2026, Editing and lifecycle, Entry points (+13 more)

### Community 57 - "Church Member Management"
Cohesion: 0.13
Nodes (15): Applications and request flow, Architecture, Church Member Management, Contents, Database model and migrations, Development commands and verification, Environment configuration, Importing local test data (+7 more)

### Community 58 - "useDepartmentMembers"
Cohesion: 0.53
Nodes (5): useDepartmentMembers(), currentYear(), findProfiles(), leaveSelection(), openBoard()

### Community 60 - "navigateClient"
Cohesion: 0.12
Nodes (24): useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey, WorshipDraft, changes(), Edit, LocalSession (+16 more)

### Community 61 - "calendar/event-editor.tsx"
Cohesion: 0.21
Nodes (13): EventEditor(), applyPreset(), EventPresetSelector(), EventResponsibilityBadges(), CalendarDate, defaultEventPreset(), EVENT_PRESETS, EventPreset (+5 more)

### Community 62 - "use-public-election.ts"
Cohesion: 0.14
Nodes (15): publicErrorMessage(), readPublicElectionDevice(), key(), readPublicDraft(), storePublicDraft(), INELIGIBLE_ERROR_CODES, initialId(), initialPin() (+7 more)

### Community 63 - "public-election.ts"
Cohesion: 0.09
Nodes (24): PublicCandidateList(), PublicCandidateSelection(), PublicSelectionTabs(), MAX_ELECTION_SELECTIONS, ElectionPoint, PUBLIC_DEFAULT_ACCURACY_METERS, PUBLIC_DEFAULT_RADIUS_METERS, PUBLIC_ELECTION_POLL_MS (+16 more)

### Community 64 - "mobile-client/package.json"
Cohesion: 0.08
Nodes (35): dependencies, @hookform/resolvers@^6.0.0, jsqr@^1.4.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@* (+27 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.13
Nodes (14): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+6 more)

### Community 66 - "audit-log-list.tsx"
Cohesion: 0.17
Nodes (22): AUDIT_FILTERS, auditFeed(), AuditFeedEntry, AuditFilter, AuditFeedList(), timestamp(), actions, ActivityLogs() (+14 more)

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
Nodes (6): jsdom@^26.1.0, container, dom, root, expected, jsdom

### Community 71 - "README.md"
Cohesion: 0.13
Nodes (10): Calendar server feature, Account access, Client example, Endpoint contract, Implementation, Limits and security rationale, Persistent login, Revocation and replay (+2 more)

### Community 72 - "Authentication and access control"
Cohesion: 0.17
Nodes (12): API surface, Authentication and access control, Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Permission matrix, Prepared local database (+4 more)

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

### Community 80 - "join-security.ts"
Cohesion: 0.26
Nodes (10): networkKey(), recordJoinNetworkFailure(), requireJoinNetworkAvailable(), attemptPublicElectionJoin(), lockError(), logAttempt(), publicRequestLocation(), PublicRequestLocation (+2 more)

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "web-admin/package.json"
Cohesion: 0.06
Nodes (46): dependencies, argon2@^0.45.2, @hookform/resolvers@^6.0.0, jose@^6.2.15, lucide-react@^0.468.0, next@^16.0.0, next-themes@^0.4.6, nodemailer@^10.3.1 (+38 more)

### Community 84 - "Bầu cử / Election module"
Cohesion: 0.05
Nodes (40): Summary, API, Assigned normal-user access, Audit polling scope, Bầu cử / Election module, Complete polling lifecycle, Consolidated storage (migration 052), Edit and delete elections (+32 more)

### Community 85 - "quarterly-table.tsx"
Cohesion: 0.15
Nodes (28): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyWorkTable(), cell(), saveScheduleImage(), useKeyboardScrollSpace() (+20 more)

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "department-board.ts"
Cohesion: 0.11
Nodes (31): GET(), Context, DELETE, GET(), mutate(), PATCH, POST, runtime (+23 more)

### Community 89 - "calendar-page.tsx"
Cohesion: 0.08
Nodes (21): eventColor(), eventColors, weekdayLabels, CalendarListView(), CalendarListViewProps, CalendarMonthView(), CalendarMonthViewProps, CalendarExport (+13 more)

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 92 - "db.ts"
Cohesion: 0.14
Nodes (28): authorized(), comingWeekRange(), GET(), runtime, DatabasePoolSnapshot, pool(), setting(), shared (+20 more)

### Community 93 - "election-external-audit/api.ts"
Cohesion: 0.13
Nodes (29): externalAuditAction(), read(), deliverExternalAudit(), scheduleExternalAuditDelivery(), auditConfig(), AuditRow, auditUnavailable(), axiomRequest() (+21 more)

### Community 94 - "directory.ts"
Cohesion: 0.10
Nodes (28): Filter navigation and age contract, AgeBound, AgeRangeSchema, getAge(), localDateFormatter, isApiMode(), demo, all() (+20 more)

### Community 95 - "createRequestId"
Cohesion: 0.22
Nodes (10): sendEmail(), PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem(), Slot, publicWorshipModule (+2 more)

### Community 96 - "local-election.ts"
Cohesion: 0.14
Nodes (26): Action, append(), completed(), db(), digest(), exportElectionBackup(), localMeta(), LocalTicket (+18 more)

### Community 97 - "auth-session.tsx"
Cohesion: 0.11
Nodes (37): advanceAuthEpoch(), ApiError, clearBrowserAuth(), clearRefreshRequest(), currentAuthBootstrap(), enableApiMode(), expire(), REAUTHENTICATION_MESSAGE (+29 more)

### Community 98 - "audit"
Cohesion: 0.09
Nodes (29): POST(), runtime, DELETE, GET(), mutate(), PATCH, POST, runtime (+21 more)

### Community 99 - "personnel-missions.ts"
Cohesion: 0.36
Nodes (10): authorize(), Board, BoardMember, getPersonnelMissions(), missionKey(), ordered(), positionKind(), retainedChoirMission() (+2 more)

### Community 100 - "connection-check.ts"
Cohesion: 0.27
Nodes (12): activeChecks, checkPublicElectionConnection(), errorReason(), flushAllPublicConnectionReports(), flushPublicConnectionReports(), key(), queue(), readQueue() (+4 more)

### Community 101 - "transaction"
Cohesion: 0.08
Nodes (40): 6. Authentication & Permissions, CredentialSchema, POST(), runtime, findAccountIdentity(), AccessChangeSchema, login(), databasePoolSnapshot() (+32 more)

### Community 102 - "push.ts"
Cohesion: 0.22
Nodes (8): memberEventHash(), memberEventPath(), memberNotificationHash(), PushDestination, PushEndpoint, PushMessage, PushSubscribeInput, PushUnsubscribeInput

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.20
Nodes (15): orgs, cdp(), check(), click(), clickText(), delay(), departments, evaluate() (+7 more)

### Community 105 - "election-geocoding.ts"
Cohesion: 0.22
Nodes (9): GET(), runtime, cache, electionGeocoding(), load(), pending, Place, ResponseSchema (+1 more)

### Community 107 - "candidate-table.tsx"
Cohesion: 0.51
Nodes (6): CandidateDropPosition, CandidateRow(), CandidateRowProps, CandidateTable(), CandidateTableProps, Row

### Community 108 - "navigateClient"
Cohesion: 0.20
Nodes (19): 3. Monorepo Conventions, currentClientPath(), goBackClient(), isNativeHistoryNavigation(), navigateClient(), commit(), useClientRoute(), canonicalize() (+11 more)

### Community 109 - "use-member-shortcuts.ts"
Cohesion: 0.22
Nodes (15): memberShortcutKey(), MemberShortcuts, MemberShortcutScope, memory, parseMemberShortcuts(), readShortcutSnapshot(), recordMemberView(), subscribeMemberShortcuts() (+7 more)

### Community 110 - "5.1 Shared Core (`packages/core/src/`)"
Cohesion: 0.31
Nodes (8): 5.1 Shared Core (`packages/core/src/`), useOrganization(), findDuplicateWorshipHymns(), isWorshipProgramText(), stripLeadingWorkerMentions(), WorshipWorker, WorshipInformationPanel(), WorshipInformationPanelProps

### Community 111 - "dev.mjs"
Cohesion: 0.12
Nodes (8): localBelievers(), offlineShell(), children, launch(), require, root, stop(), root

### Community 112 - "index.tsx"
Cohesion: 0.05
Nodes (53): DepartmentMembersState, DepartmentMenu(), Election, ElectionActions(), save(), ElectionResultsActions(), ElectionResultsActionsProps, ElectionResultsCandidateTableProps (+45 more)

### Community 113 - "ElectionCandidate"
Cohesion: 0.12
Nodes (25): BallotPreviewProps, CandidateList(), CandidateListProps, CandidateSelection(), CandidateSelectionProps, renderEntryContent(), ScrutineerAssignmentProps, TicketEntryForm() (+17 more)

### Community 114 - "LoadingView"
Cohesion: 0.12
Nodes (17): BottomNav(), BottomNavProps, ClosedStateView(), ClosedStateViewProps, ElectionSettingsTabs(), DraftStateView(), DraftStateViewProps, ManualTicketEntryPage() (+9 more)

### Community 115 - "public/sw.js"
Cohesion: 0.40
Nodes (4): ASSETS, destination(), SHELL_ASSETS, submit()

### Community 116 - "ElectionTicket"
Cohesion: 0.47
Nodes (3): TicketCardProps, TicketsListProps, ElectionTicket

### Community 117 - "Church calendar, email groups, delivery and Word export"
Cohesion: 0.12
Nodes (17): Built-in event presets, Church calendar, email groups, delivery and Word export, Database and APIs, Delivery states and recovery, Deployment and verification, Email calendar export to Ban Trình chiếu, Email groups, Event entry and parsing (+9 more)

### Community 120 - "rounds/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (5): Context, GET, handler(), POST, runtime

### Community 123 - "requirePermission"
Cohesion: 0.15
Nodes (17): GET(), runtime, POST(), runtime, POST(), runtime, authorize(), blank() (+9 more)

### Community 124 - "migrate-local-database.mjs"
Cohesion: 0.43
Nodes (6): args, connection(), localEnvFile, main(), restore(), runCapture()

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 127 - "election-results-metrics.tsx"
Cohesion: 0.24
Nodes (10): MetricCard(), MetricCardProps, MetricsPanel(), MetricsPanelProps, ElectionMetricId, electionSummaryMetrics(), ElectionSummary, ElectionResultsMetrics() (+2 more)

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.11
Nodes (17): ActionsPanel(), ActionsPanelProps, ElectionPageRoundContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps, ResultsTable() (+9 more)

### Community 133 - "Schedule & Ministry Assignment Management"
Cohesion: 0.40
Nodes (5): Direct reception table editing, Extra reception dates, Monthly reception assignments, Schedule & Ministry Assignment Management, Temporary reception drafts and official submission

### Community 134 - "Design system and development conventions"
Cohesion: 0.40
Nodes (5): Design system and development conventions, Loading views, Maintaining the system, System assessment, Visual ownership

### Community 135 - "database-performance.md"
Cohesion: 0.40
Nodes (4): Consolidation (migration 052), Local database performance review, Retired tables, Vercel connection failures (2026-12-02)

### Community 136 - "worship-information.ts"
Cohesion: 0.09
Nodes (36): Context, GET(), POST(), runtime, POST(), runtime, POST(), runtime (+28 more)

### Community 139 - "calendar-page.tsx"
Cohesion: 0.07
Nodes (57): CalendarMonthPreview(), QuarterlyCellChange, ReceptionCellTextarea(), saveReceptionImage(), ReceptionTable(), content(), errorCell(), ReceptionCellChange (+49 more)

### Community 141 - "Production loading performance"
Cohesion: 0.33
Nodes (5): Device cache, Lists and SQL, Production loading performance, Startup and navigation, Timing and later verification

### Community 143 - "event-create.ts"
Cohesion: 0.16
Nodes (14): GET(), runtime, POST(), runtime, CalendarCreateContext, persistNewCalendarEvent(), eventResponsiblePeople(), previewEventResponsibilities() (+6 more)

### Community 144 - "catalog.ts"
Cohesion: 0.32
Nodes (7): DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, sortDepartments()

### Community 145 - "Editable reception table text — 9 November 2026"
Cohesion: 0.40
Nodes (5): Editable reception table text — 9 November 2026, Reception ordering, advisory checks and mobile table — 9 November 2026, Reception presentation refinement — 9 November 2026, Simplified reception workspace and workload overview — 9 November 2026, Whole-cell errors and compact person list — 9 November 2026

### Community 146 - "ElectionDetailView.tsx"
Cohesion: 0.08
Nodes (31): CreateElectionDialog(), ElectionCard(), ElectionCardProps, ElectionDetailView(), ElectionDetailViewProps, Run, ElectionListHeader(), ElectionListHeaderProps (+23 more)

### Community 147 - "server/reception.ts"
Cohesion: 0.36
Nodes (10): previewReceptionMonth(), receptionTeam(), saveReceptionTeam(), snapshot(), exportSchedule(), copySchedule(), getSchedule(), header() (+2 more)

### Community 148 - "sync-production-to-local.mjs"
Cohesion: 0.38
Nodes (5): args, connection(), localEnvFile, main(), restore()

### Community 149 - "Member-facing features"
Cohesion: 0.40
Nodes (5): Confidential history, Directory and navigation, Filters, Member-facing features, Profile details and editing

### Community 153 - "src/department-members.ts"
Cohesion: 0.50
Nodes (3): DEPARTMENT_BULK_LIMIT, DepartmentMembershipBulkInput, memberIds

### Community 154 - "Authentication and persistent sessions"
Cohesion: 0.50
Nodes (4): Authentication and persistent sessions, Credentials and token lifecycle, Identifier-first login, Security boundaries and tradeoffs

### Community 155 - "ref_node_fs"
Cohesion: 0.18
Nodes (7): path, privateExists, publicExists, hash, root, sources(), version

### Community 156 - "SKILL.md"
Cohesion: 0.50
Nodes (3): 1. Token-Saving Workflow, 2. Vite Project Conventions, 3. Mobile-First Web Standards

### Community 157 - "Pages and API reference"
Cohesion: 0.50
Nodes (4): Authentication endpoints, Main pages, Member and management endpoints, Pages and API reference

### Community 158 - "schedule-editor.tsx"
Cohesion: 0.15
Nodes (21): draftKey(), leaveEditor(), update(), ScheduleMenuAction, stableKey(), ScheduleCopy, ScheduleCreate, ScheduleEditor (+13 more)

### Community 159 - "election-page.tsx"
Cohesion: 0.08
Nodes (30): ElectionPage, Audit(), AuditProps, Run, BackupImport(), ElectionPage(), errorMessage(), post() (+22 more)

### Community 160 - "Deployment and operations"
Cohesion: 0.50
Nodes (4): Deployment and operations, Operational responsibilities, Release procedure, Runtime topology

### Community 162 - "Notification center"
Cohesion: 0.50
Nodes (3): Notification center, Sources and recipients, Storage and rollout

### Community 163 - "Administrative features"
Cohesion: 0.67
Nodes (3): Administrative features, Duplicate-profile merging, Member management

### Community 165 - "local-database.ts"
Cohesion: 0.28
Nodes (8): cluster, directory, envFile, exists(), log, main(), run(), socket

### Community 166 - "calendar-responsibilities.ts"
Cohesion: 0.26
Nodes (9): GET(), runtime, GET(), runtime, calendarResponsibilities(), loadPublishedResponsibilities(), responsibilitiesForDates(), clientSchedule() (+1 more)

### Community 167 - "Backup, archival, and handoff"
Cohesion: 0.67
Nodes (3): Backup, archival, and handoff, What to preserve privately, What to share for code review

### Community 168 - "createWorshipViberDraftLink"
Cohesion: 0.53
Nodes (5): reportLinkDiagnostics(), createWorshipViberDraftLink(), createWorshipViberRecipientLink(), encodeQueryValue(), getWorshipViberDiagnostics()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1049 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `apiRequest()` connect `apiRequest` to `member-card-menu.tsx`, `client.ts`, `route-modules.tsx`, `src/index.ts`, `src/index.ts`, `src/quarterly-work.ts`, `Church Management Platform — Agent Documentation`, `ref_lucide_react`, `use-elections.ts`, `ElectionDetailView.tsx`, `schemas.ts`, `login-form.tsx`, `election-page.tsx`, `ref_lucide_react`, `Input`, `schedule-editor.tsx`, `RoundManagement.tsx`, `Button`, `role-assign-dialog.tsx`, `LoadingView`, `useDepartmentMembers`, `navigateClient`, `calendar/event-editor.tsx`, `use-external-audit.ts`, `pwa-settings.tsx`, `src/member-sync.ts`, `calendar-page.tsx`, `directory.ts`, `local-election.ts`, `auth-session.tsx`, `navigateClient`, `use-member-shortcuts.ts`, `5.1 Shared Core (`packages/core/src/`)`, `index.tsx`, `LoadingView`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `members.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06583850931677018 - nodes in this community are weakly interconnected._
- **Why does `HttpError` connect `server/elections.ts` to `members.ts`, `roles.ts`, `worship-information.ts`, `public-election/api.ts`, `push-subscriptions.ts`, `calendar-page.tsx`, `src/quarterly-work.ts`, `event-create.ts`, `server/schedules.ts`, `election-team-export-data.ts`, `actions.ts`, `server/reception.ts`, `calendarApi`, `calendar-responsibilities.ts`, `server/session.ts`, `failure`, `db.ts`, `join-security.ts`, `department-board.ts`, `db.ts`, `election-external-audit/api.ts`, `audit`, `personnel-missions.ts`, `transaction`, `election-geocoding.ts`, `requirePermission`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `roles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09146341463414634 - nodes in this community are weakly interconnected._