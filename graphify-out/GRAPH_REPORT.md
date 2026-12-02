# Graph Report - church-management  (2026-12-02)

## Corpus Check
- 729 files · ~312,598 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .webmanifest 3, (none) 2, .example 1)

## Summary
- 3753 nodes · 12444 edges · 154 communities (137 shown, 17 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 248 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `350ad3b4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- use-ticket-entry.ts
- members.ts
- workspace-pages.tsx
- src/reception.ts
- client.ts
- LoadingView
- assertOrigin
- use-public-election.ts
- query-keys.ts
- failure
- db.ts
- Input
- src/quarterly-work.ts
- deferred-route.tsx
- Church Management Platform — Agent Documentation
- use-ticket-entry.ts
- devDependencies
- use-elections.ts
- useAuth
- election-team-word.ts
- public-election/api.ts
- schemas.ts
- election-admin-page.tsx
- server/schedules.ts
- login-form.tsx
- calendarApi
- ReviewQueue
- role-assign-dialog.tsx
- ui/package.json
- with
- event-create.ts
- worship-mention-textarea.tsx
- scripts
- useKeyboardScrollSpace
- ElectionDetailView.tsx
- Architecture and integration guide
- member-table.tsx
- next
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
- http.ts
- Button
- push-keys.mjs
- authenticatedFetch
- domain/types.ts
- web-admin/package.json
- credentials/route.ts
- Schedule & Ministry Assignment Management
- Church Member Management
- apiRequest
- server/reception.ts
- election-page.tsx
- worship/route.ts
- public-election.ts
- mobile-client/package.json
- Hội Thánh PWA and device notifications
- actions.ts
- push-api.ts
- compilerOptions
- vercel.json
- ui-interactions.test.ts
- README.md
- Authentication and access control
- location-settings-form.tsx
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
- 5.1 Shared Core (`packages/core/src/`)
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
- listMembers
- ScheduleViews
- local-database.ts
- scripts
- check-responsive-ui.mts
- Church calendar, email groups, delivery and Word export
- Notification center
- use-workspace-route.ts
- election-api.ts
- public/elections/[[...path]]/route.ts
- push.ts
- index.tsx
- ElectionCandidate
- components/index.ts
- local-schedule-drafts.ts
- public/sw.js
- capacity.ts
- public/pwa/sw.js
- core/pwa/sw.js
- CalendarMonthViewProps
- AGENTS.md
- CalendarListViewProps
- Editable reception table text — 9 November 2026
- settings.ts
- Local development
- CalendarToolbarProps
- election-results-metrics.tsx
- ElectionPageRoundContent.tsx
- catalog.ts
- Schedule & Ministry Assignment Management
- collect
- database-performance.md
- ScrutineerQrScanner
- member-read-sync.md
- calendar-page.tsx
- Production loading performance
- Pages and API reference
- Deployment and operations
- Design system and development conventions
- Administrative features
- Backup, archival, and handoff
- Member-facing features
- AuthState
- PersonCardProps
- Authentication and persistent sessions
- search.ts
- nodemailer
- SKILL.md
- scrutineer-page.tsx
- member-table.tsx

## God Nodes (most connected - your core abstractions)
1. `Button()` - 249 edges
2. `HttpError` - 231 edges
3. `apiRequest()` - 156 edges
4. `failure()` - 125 edges
5. `json()` - 114 edges
6. `withActor()` - 113 edges
7. `useAuth()` - 101 edges
8. `Dialog()` - 100 edges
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

## Communities (154 total, 17 thin omitted)

### Community 0 - "use-ticket-entry.ts"
Cohesion: 0.11
Nodes (24): BottomNav(), BottomNavProps, ClosedStateView(), MainContent(), MainContentProps, ManualTicketEntryPage(), RoundSelector(), RoundSelectorProps (+16 more)

### Community 1 - "members.ts"
Cohesion: 0.06
Nodes (84): groupOptions(), AccessChangeSchema, changeAccess(), createAccount(), manageDepartment(), setManualChoirMembership(), boardExpressions(), authorize() (+76 more)

### Community 2 - "workspace-pages.tsx"
Cohesion: 0.09
Nodes (31): BOARD_POSITIONS, BoardPerson, BoardRoleEditor(), BoardYears(), fold(), ChangeDepartmentStatusDialog(), DepartmentMemberCards(), DepartmentMembers() (+23 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.11
Nodes (31): addReceptionExtraService(), cleanReceptionLine(), compareReceptionNames(), editReceptionCell(), eligible(), formatReceptionName(), generateReceptionSchedule(), add() (+23 more)

### Community 4 - "client.ts"
Cohesion: 0.08
Nodes (35): castVote(), createElection(), downloadResults(), exportElectionBackup(), fetchCandidates(), fetchElection(), fetchElectionActivity(), fetchElectionAudit() (+27 more)

### Community 5 - "LoadingView"
Cohesion: 0.09
Nodes (14): CandidateManager, decorate(), post(), Row, ElectionSettingsTabs(), ElectionSettingsTabsProps, SettingsResponse, SubTabId (+6 more)

### Community 6 - "assertOrigin"
Cohesion: 0.08
Nodes (37): Context, GET(), PATCH(), PUT(), runtime, POST(), runtime, POST() (+29 more)

### Community 7 - "use-public-election.ts"
Cohesion: 0.06
Nodes (53): isRetryablePublicError(), performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), publicErrorMessage(), publicRetryDelay(), readPublicElectionDevice() (+45 more)

### Community 8 - "query-keys.ts"
Cohesion: 0.10
Nodes (7): electionKeys, getCandidatesQueryOptions(), getElectionDetailQueryOptions(), getElectionListQueryOptions(), getRoundDetailQueryOptions(), getRoundResultsQueryOptions(), getScrutineersQueryOptions()

### Community 9 - "failure"
Cohesion: 0.05
Nodes (75): GET(), runtime, Context, DELETE, GET(), mutate(), PATCH, POST (+67 more)

### Community 10 - "db.ts"
Cohesion: 0.07
Nodes (55): DB, shared, localTicket, reconcileElectionBackup(), electionBallotsSql, addSingleCandidate(), candidateList(), candidateSnapshot() (+47 more)

### Community 11 - "Input"
Cohesion: 0.14
Nodes (20): formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), Option, ProfileChoiceList(), displayDate(), InfoRow() (+12 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.09
Nodes (53): draftKey(), ScheduleEditor(), download(), requestAction(), update(), stableKey(), POST(), runtime (+45 more)

### Community 13 - "deferred-route.tsx"
Cohesion: 0.70
Nodes (4): deferred(), Component(), preload(), restoreLocalReads()

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.11
Nodes (18): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 17. Implementation boundaries and patterns, 1. Project Overview (+10 more)

### Community 15 - "use-ticket-entry.ts"
Cohesion: 0.13
Nodes (15): CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), EntryProps, errorMessage(), useTicketEntry(), changeQuery() (+7 more)

### Community 16 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, esbuild@^0.28.2, sharp@^0.35.5, tailwindcss@^4.1.0, @tailwindcss/vite@^4.1.0, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8, @types/jsdom@^30.0.0 (+13 more)

### Community 17 - "use-elections.ts"
Cohesion: 0.12
Nodes (33): assignScrutineers(), configureRound(), fetchOnlineTickets(), fetchTickets(), manualChecking(), reopenRound(), startRound(), voidOnlineTicket() (+25 more)

### Community 18 - "useAuth"
Cohesion: 0.05
Nodes (58): ApplicationSettings(), Notifications, SettingsDestination, SettingsLink(), settingsPages, Draft, SavedDraft(), WorshipViberDraftPage() (+50 more)

### Community 19 - "election-team-word.ts"
Cohesion: 0.25
Nodes (16): electionTeamExcel(), heading(), table(), ElectionTeamExport, electionTeamExportData(), teamExportDate(), teamStats(), teamTicketStatus() (+8 more)

### Community 20 - "public-election/api.ts"
Cohesion: 0.20
Nodes (15): handlePublicElectionApi(), respond(), getDeviceIdentifier(), publicBrowserCredential(), publicVoterCookie(), publicVoterCookieOptions, attemptPublicElectionJoin(), getDeviceLockStatus() (+7 more)

### Community 21 - "schemas.ts"
Cohesion: 0.06
Nodes (44): Shared model, audit(), historyActor(), key(), memory, read(), seed(), Snapshot (+36 more)

### Community 22 - "election-admin-page.tsx"
Cohesion: 0.10
Nodes (16): CreateElectionDialog(), ElectionCard(), ElectionCardProps, ElectionListHeader(), ElectionListHeaderProps, ElectionListView(), ElectionListViewProps, ElectionPageBottomNav() (+8 more)

### Community 23 - "server/schedules.ts"
Cohesion: 0.05
Nodes (81): editableDuty(), GET(), runtime, GET(), runtime, GET(), runtime, GET() (+73 more)

### Community 24 - "login-form.tsx"
Cohesion: 0.32
Nodes (9): AuthFrame(), dismissKeyboard(), ClientAuthGate(), LoginForm(), LoginPage(), PageLoading(), PasswordSetupForm(), PasswordSetupPage() (+1 more)

### Community 25 - "calendarApi"
Cohesion: 0.04
Nodes (66): GET(), runtime, GET(), runtime, DELETE(), runtime, POST(), runtime (+58 more)

### Community 26 - "ReviewQueue"
Cohesion: 0.19
Nodes (13): changes(), projectSession(), ReviewQueue(), back(), finish(), save(), update(), apply() (+5 more)

### Community 27 - "role-assign-dialog.tsx"
Cohesion: 0.12
Nodes (15): AssignTarget, Department, Field(), RoleAssignDialog(), RoleAssignForm(), Data, Permission, Role (+7 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "event-create.ts"
Cohesion: 0.17
Nodes (14): GET(), runtime, POST(), runtime, CalendarCreateContext, persistNewCalendarEvent(), eventResponsiblePeople(), previewEventResponsibilities() (+6 more)

### Community 31 - "worship-mention-textarea.tsx"
Cohesion: 0.08
Nodes (39): caretPosition(), mentionAt(), missingInformationContacts(), Trigger, WorshipMentionTextarea(), reportLinkDiagnostics(), EventResponsibilityMatch, append() (+31 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "useKeyboardScrollSpace"
Cohesion: 0.67
Nodes (6): useKeyboardScrollSpace(), blur(), focus(), restore(), schedule(), update()

### Community 34 - "ElectionDetailView.tsx"
Cohesion: 0.10
Nodes (24): ElectionDetailView(), ElectionDetailViewProps, Run, CountedBallotsCard(), save(), download(), ElectionResults(), handleCloseRound() (+16 more)

### Community 35 - "Architecture and integration guide"
Cohesion: 0.14
Nodes (14): API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Inline fields and department roles, Mobile member directory (+6 more)

### Community 36 - "member-table.tsx"
Cohesion: 0.08
Nodes (42): AutoLoadMore(), downloadCsv(), BoardYear, Page, useDepartmentRoster(), FilterChip, FilterChips(), memberFilterChips() (+34 more)

### Community 37 - "next"
Cohesion: 0.18
Nodes (5): metadata, viewport, config, next@^16.0.0, next

### Community 38 - "rules.ts"
Cohesion: 0.08
Nodes (8): calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), selectByMinimumThreshold(), selectTopCandidates(), ElectionProgress, ElectionRoundDetail

### Community 39 - "client-router.ts"
Cohesion: 0.15
Nodes (22): currentClientPath(), currentClientSearch(), historyPosition, listeners, commit(), notify(), observedPath, onPopState() (+14 more)

### Community 40 - "directory.ts"
Cohesion: 0.11
Nodes (24): Filter navigation and age contract, AgeBound, AgeRangeSchema, getAge(), localDateFormatter, isApiMode(), all(), CompactMembersPage (+16 more)

### Community 41 - "department-board.ts"
Cohesion: 0.23
Nodes (15): authorize(), BoardMember, canonical(), changeDepartmentBoardMember(), currentYear(), Input, listDepartmentBoard(), persist() (+7 more)

### Community 42 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, prettier@^3.9.10, sharp@^0.35.5, tsx@^4.20.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.9.0 (+10 more)

### Community 43 - "core/package.json"
Cohesion: 0.13
Nodes (18): dependencies, react@^19.2.0, @tanstack/react-query@5.107.1, @tanstack/react-query-persist-client@^5.107.1, zod@^4.0.0, zustand@^5.0.0, exports, react (+10 more)

### Community 44 - "server/session.ts"
Cohesion: 0.15
Nodes (30): POST(), runtime, POST(), runtime, authBootstrap(), electionSessionLog(), run(), clearCookies() (+22 more)

### Community 45 - "my-assignments.tsx"
Cohesion: 0.16
Nodes (20): assignmentResponsibilityLabel(), churchDay(), DayResponsibilities(), programTitle(), receptionSession(), responsibilityText(), normalizeName(), person() (+12 more)

### Community 46 - "src/index.ts"
Cohesion: 0.07
Nodes (43): AnimatedSheetContent(), PublicCandidateList(), PublicCandidateSelection(), PublicSelectionTabs(), FieldEditor(), InlineMemberField(), ClientError(), roleLabels (+35 more)

### Community 47 - "use-member-detail.ts"
Cohesion: 0.21
Nodes (16): memberShortcutKey(), MemberShortcuts, MemberShortcutScope, memory, parseMemberShortcuts(), readShortcutSnapshot(), recordMemberView(), subscribeMemberShortcuts() (+8 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 49 - "http.ts"
Cohesion: 0.13
Nodes (12): POST(), runtime, POST(), runtime, authenticatedJsonApi(), JsonRequestMode, JsonRequestOptions, addTiming() (+4 more)

### Community 50 - "Button"
Cohesion: 0.06
Nodes (44): CalendarToolbar(), useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey, WorshipDraft, Edit, LocalSession (+36 more)

### Community 51 - "push-keys.mjs"
Cohesion: 0.33
Nodes (5): web-push@^4.0.0, web-push, path, privateExists, publicExists

### Community 52 - "authenticatedFetch"
Cohesion: 0.12
Nodes (16): download(), download(), downloadElectionFile(), PublicOtpManager(), generate(), openDocument(), PublicSessionSettings(), download() (+8 more)

### Community 53 - "domain/types.ts"
Cohesion: 0.09
Nodes (28): ActionsPanel(), ActionsPanelProps, ElectionHeaderProps, RoundSelectorProps, AssignedElectionRound, canUserAccessElection(), canUserAdminElection(), CastVoteInput (+20 more)

### Community 54 - "web-admin/package.json"
Cohesion: 0.12
Nodes (17): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+9 more)

### Community 55 - "credentials/route.ts"
Cohesion: 0.18
Nodes (15): CredentialSchema, POST(), runtime, POST(), runtime, POST(), runtime, findAccountIdentity() (+7 more)

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.10
Nodes (21): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Department-sourced reception verification — 9 November 2026, Editing and lifecycle, Entry points (+13 more)

### Community 57 - "Church Member Management"
Cohesion: 0.12
Nodes (17): Membership, Applications and request flow, Architecture, Church Member Management, Contents, Database model and migrations, Development commands and verification, Environment configuration (+9 more)

### Community 58 - "apiRequest"
Cohesion: 0.07
Nodes (60): AccountCredentials(), CalendarExport(), sendEmail(), Preview, CalendarContribution, CalendarReviewPage(), EmailGroupsPage(), GroupDialog() (+52 more)

### Community 60 - "server/reception.ts"
Cohesion: 0.22
Nodes (12): GET(), PUT(), runtime, POST(), runtime, previewReceptionMonth(), receptionTeam(), saveReceptionTeam() (+4 more)

### Community 61 - "election-page.tsx"
Cohesion: 0.09
Nodes (24): ElectionPage, Audit(), AuditProps, Run, BackupImport(), ElectionPage(), errorMessage(), post() (+16 more)

### Community 62 - "worship/route.ts"
Cohesion: 0.38
Nodes (6): GET(), POST(), runtime, publicWorship(), submitWorship(), worshipContributionNotifyEnabled()

### Community 63 - "public-election.ts"
Cohesion: 0.10
Nodes (21): recordPublicLocation(), validatePublicLocation(), electionDistanceMeters(), ElectionPoint, PUBLIC_DEFAULT_ACCURACY_METERS, PUBLIC_DEFAULT_RADIUS_METERS, PUBLIC_ELECTION_POLL_MS, PUBLIC_LOCATION_CHALLENGE_MS (+13 more)

### Community 64 - "mobile-client/package.json"
Cohesion: 0.08
Nodes (34): dependencies, @hookform/resolvers@^6.0.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@*, qrcode@^1.5.4 (+26 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.13
Nodes (14): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+6 more)

### Community 66 - "actions.ts"
Cohesion: 0.26
Nodes (12): JoinInput, publicElectionAction(), publicConnectionAccess(), publicElectionConnection(), publicCredentialHash(), locationIsVerified(), publicAdmission(), publicCandidates() (+4 more)

### Community 67 - "push-api.ts"
Cohesion: 0.20
Nodes (12): GET(), runtime, POST(), runtime, POST(), runtime, POST(), runtime (+4 more)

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

### Community 73 - "location-settings-form.tsx"
Cohesion: 0.24
Nodes (12): fromConfig(), LocationSettingsForm(), save(), PublicLocationSettings, PublicSessionConfig, VenuePreview(), VenueRadius(), validVenueCoordinates() (+4 more)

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
Cohesion: 0.07
Nodes (37): applyPreset(), GET(), runtime, GET(), runtime, exportCalendarDocument(), exportCalendarPreview(), calendarResponsibilities() (+29 more)

### Community 78 - "src/member-sync.ts"
Cohesion: 0.14
Nodes (18): adminKinds, CachedPage, CachedRow, detailKinds, listKinds, memberKinds, removeMemberReads(), Cursor (+10 more)

### Community 79 - "@prisma/composer"
Cohesion: 0.32
Nodes (5): @prisma/composer-prisma-cloud@0.38.0, prisma@8.0.0-rc.33, prisma, @prisma/composer, @prisma/composer-prisma-cloud

### Community 80 - "navigateClient"
Cohesion: 0.30
Nodes (11): goBackClient(), isNativeHistoryNavigation(), navigateClient(), onClick(), usePathname(), DepartmentDetail(), DepartmentManagement(), DepartmentProfileWorkspace() (+3 more)

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "web-admin/package.json"
Cohesion: 0.07
Nodes (43): dependencies, argon2@^0.45.2, docx@9.5.1, exceljs@^4.4.0, @hookform/resolvers@^6.0.0, jose@^6.2.15, lucide-react@^0.468.0, next-themes@^0.4.6 (+35 more)

### Community 84 - "Bầu cử / Election module"
Cohesion: 0.05
Nodes (35): Summary, API, Assigned normal-user access, Audit polling scope, Bầu cử / Election module, Complete polling lifecycle, Consolidated storage (migration 052), Edit and delete elections (+27 more)

### Community 85 - "renderScheduleDocument"
Cohesion: 0.10
Nodes (52): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyCellChange, QuarterlyWorkTable(), cell(), ReceptionCellTextarea() (+44 more)

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "5.1 Shared Core (`packages/core/src/`)"
Cohesion: 0.24
Nodes (11): 5.1 Shared Core (`packages/core/src/`), demo, emptyDirectoryQuery, organizationActivityKey(), organizationMembersKey(), useCompleteTask(), useOrganization(), useOrganizationActivity() (+3 more)

### Community 89 - "main.tsx"
Cohesion: 0.08
Nodes (15): PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem(), Slot, client, root (+7 more)

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 92 - "worship-contributions.ts"
Cohesion: 0.05
Nodes (73): localBelievers(), offlineShell(), authorized(), comingWeekRange(), GET(), runtime, Context, GET() (+65 more)

### Community 93 - "election-audit.tsx"
Cohesion: 0.15
Nodes (23): AUDIT_FILTERS, auditFeed(), AuditFeedEntry, AuditFilter, AuditFeedList(), timestamp(), actions, ActivityLogs() (+15 more)

### Community 94 - "server/calendar.ts"
Cohesion: 0.11
Nodes (50): 5.3 Web Admin (`apps/web-admin/`), POST(), runtime, Context, DELETE(), GET(), PATCH(), runtime (+42 more)

### Community 95 - "ref_node_crypto"
Cohesion: 0.29
Nodes (10): authorize(), blank(), fields, Ids, labels, MergeInput, mergeMembers(), MergePreviewInput (+2 more)

### Community 96 - "election-page.tsx"
Cohesion: 0.11
Nodes (32): ElectionSync(), Action, append(), completed(), db(), digest(), exportElectionBackup(), localMeta() (+24 more)

### Community 97 - "auth-session.tsx"
Cohesion: 0.10
Nodes (41): advanceAuthEpoch(), ApiError, clearBrowserAuth(), clearRefreshRequest(), currentAuthBootstrap(), enableApiMode(), expire(), REAUTHENTICATION_MESSAGE (+33 more)

### Community 98 - "src/schedules.ts"
Cohesion: 0.12
Nodes (15): affectedAssignments(), days(), fields, ScheduleCategoryId, ScheduleCopyInput, ScheduleCreate, ScheduleDraftValue, ScheduleDuty (+7 more)

### Community 99 - "auth-contract.ts"
Cohesion: 0.16
Nodes (16): 6. Authentication & Permissions, canOpenBoardTeam(), canOpenLeaderTeam(), CreateAccountSchema, departmentScopedRoles, hasBoardRole(), hasHistoryManagementRole(), hasLeaderRole() (+8 more)

### Community 100 - "listMembers"
Cohesion: 0.17
Nodes (10): GET(), runtime, GET(), runtime, GET(), runtime, GET(), runtime (+2 more)

### Community 101 - "ScheduleViews"
Cohesion: 0.22
Nodes (9): ScheduleViews(), move(), upcomingWorshipSunday(), addCalendarDays(), calendarMonth(), calendarWeek(), CalendarEventLane, calendarMonthWeeks() (+1 more)

### Community 102 - "local-database.ts"
Cohesion: 0.06
Nodes (29): children, launch(), require, root, stop(), cluster, directory, envFile (+21 more)

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.16
Nodes (16): orgs, Tab, cdp(), check(), click(), clickText(), delay(), departments (+8 more)

### Community 105 - "Church calendar, email groups, delivery and Word export"
Cohesion: 0.15
Nodes (13): Built-in event presets, Church calendar, email groups, delivery and Word export, Database and APIs, Delivery states and recovery, Deployment and verification, Email calendar export to Ban Trình chiếu, Email groups, Event entry and parsing (+5 more)

### Community 107 - "Notification center"
Cohesion: 0.50
Nodes (3): Notification center, Sources and recipients, Storage and rollout

### Community 108 - "use-workspace-route.ts"
Cohesion: 0.21
Nodes (14): 5.2 Mobile Client (`apps/mobile-client/src/`), 5. Key Source Files by Domain, Calendar and navigation organization, App(), isHistoryNavigation(), restoreNavigationScroll(), useClientSearch(), useWorkspaceRoute() (+6 more)

### Community 109 - "election-api.ts"
Cohesion: 0.12
Nodes (17): Context, GET, handler(), POST, PUT, runtime, Context, GET (+9 more)

### Community 110 - "public/elections/[[...path]]/route.ts"
Cohesion: 0.33
Nodes (6): Context, GET, handler(), POST, runtime, publicElectionApi()

### Community 111 - "push.ts"
Cohesion: 0.21
Nodes (10): 16. Common Conventions / Gotchas, 3. Monorepo Conventions, Frontend implementation, clientPath(), memberEventHash(), memberEventPath(), memberNotificationHash(), PushDestination (+2 more)

### Community 112 - "index.tsx"
Cohesion: 0.06
Nodes (50): 5.4 UI Package (`packages/ui/src/`), ClosedStateViewProps, Election, ElectionResultsActions(), ElectionResultsActionsProps, ElectionResultsCandidateTableProps, ElectionOtp, OtpCard() (+42 more)

### Community 113 - "ElectionCandidate"
Cohesion: 0.13
Nodes (23): BallotPreviewProps, CandidateList(), CandidateListProps, CandidateSelection(), CandidateSelectionProps, TicketEntryForm(), handleKeyDown(), TicketEntryFormProps (+15 more)

### Community 114 - "components/index.ts"
Cohesion: 0.36
Nodes (6): ElectionHeader(), ElectionSelector(), ElectionSelectorProps, ElectionPageHeader(), ElectionPageHeaderProps, Election

### Community 115 - "local-schedule-drafts.ts"
Cohesion: 0.33
Nodes (10): leaveEditor(), openPeriod(), clearLocalScheduleDrafts(), key(), listLocalScheduleDrafts(), LocalScheduleDraftSchema, readLocalScheduleDraft(), removeLocalScheduleDraft() (+2 more)

### Community 116 - "public/sw.js"
Cohesion: 0.40
Nodes (4): ASSETS, destination(), SHELL_ASSETS, submit()

### Community 117 - "capacity.ts"
Cohesion: 0.27
Nodes (9): Capacity, publicElectionBusy(), setting(), shared, Waiter, withPublicElectionCapacity(), cancel(), cleanup() (+1 more)

### Community 123 - "Editable reception table text — 9 November 2026"
Cohesion: 0.40
Nodes (5): Editable reception table text — 9 November 2026, Reception ordering, advisory checks and mobile table — 9 November 2026, Reception presentation refinement — 9 November 2026, Simplified reception workspace and workload overview — 9 November 2026, Whole-cell errors and compact person list — 9 November 2026

### Community 124 - "settings.ts"
Cohesion: 0.31
Nodes (8): joinPublicElection(), publicNonce(), DEVELOPMENT_ELECTION_PIN, developmentElectionSession(), isDevelopmentElectionPin(), Config, currentSettings(), publicElectionSettings()

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 127 - "election-results-metrics.tsx"
Cohesion: 0.29
Nodes (8): MetricCard(), MetricCardProps, MetricsPanel(), MetricsPanelProps, ElectionMetricId, electionSummaryMetrics(), ElectionSummary, icons

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.11
Nodes (18): ElectionPageRoundContent(), renderEntryContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps, ResultsTable(), ResultsTableProps (+10 more)

### Community 130 - "catalog.ts"
Cohesion: 0.31
Nodes (8): DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, replaceDepartmentCatalog(), sortDepartments()

### Community 133 - "Schedule & Ministry Assignment Management"
Cohesion: 0.40
Nodes (5): Direct reception table editing, Extra reception dates, Monthly reception assignments, Schedule & Ministry Assignment Management, Temporary reception drafts and official submission

### Community 135 - "database-performance.md"
Cohesion: 0.50
Nodes (3): Consolidation (migration 052), Local database performance review, Retired tables

### Community 136 - "ScrutineerQrScanner"
Cohesion: 0.50
Nodes (5): jsqr@^1.4.0, ScrutineerQrScanner(), handleManualSubmit(), submitCode(), jsqr

### Community 139 - "calendar-page.tsx"
Cohesion: 0.15
Nodes (17): eventColor(), eventColors, weekdayLabels, CalendarListView(), CalendarMonthPreview(), CalendarMonthView(), CalendarExport, CalendarPage() (+9 more)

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

### Community 161 - "scrutineer-page.tsx"
Cohesion: 0.16
Nodes (13): createElectionPolling(), navigation(), refresh(), resume(), schedule(), stop(), ScrutineerModeSelector(), AssignedResponse (+5 more)

### Community 172 - "member-table.tsx"
Cohesion: 0.12
Nodes (23): formatCsv(), MemberUpdateResult, getPersonnelMissions(), savePersonnelMissions(), personnelCollator, personnelCsv(), sortPersonnelDepartments(), DraftMission (+15 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1023 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `HttpError` connect `server/calendar.ts` to `members.ts`, `assertOrigin`, `failure`, `db.ts`, `src/quarterly-work.ts`, `election-team-word.ts`, `public-election/api.ts`, `server/schedules.ts`, `calendarApi`, `event-create.ts`, `department-board.ts`, `server/session.ts`, `http.ts`, `credentials/route.ts`, `server/reception.ts`, `worship/route.ts`, `public-election.ts`, `actions.ts`, `push-api.ts`, `choir-memberships/route.ts`, `src/calendar.ts`, `renderScheduleDocument`, `worship-contributions.ts`, `ref_node_crypto`, `listMembers`, `election-api.ts`, `capacity.ts`, `settings.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `use-ticket-entry.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11463414634146342 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `use-ticket-entry.ts`, `workspace-pages.tsx`, `LoadingView`, `use-public-election.ts`, `ScrutineerQrScanner`, `calendar-page.tsx`, `Input`, `src/quarterly-work.ts`, `useAuth`, `election-admin-page.tsx`, `login-form.tsx`, `ReviewQueue`, `role-assign-dialog.tsx`, `scrutineer-page.tsx`, `ElectionDetailView.tsx`, `member-table.tsx`, `member-table.tsx`, `src/index.ts`, `authenticatedFetch`, `apiRequest`, `election-page.tsx`, `location-settings-form.tsx`, `renderScheduleDocument`, `main.tsx`, `election-page.tsx`, `ScheduleViews`, `index.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `members.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05554386703134862 - nodes in this community are weakly interconnected._