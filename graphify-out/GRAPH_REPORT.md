# Graph Report - church-management  (2026-12-01)

## Corpus Check
- 713 files · ~305,910 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .webmanifest 3, (none) 2, .example 1)

## Summary
- 3653 nodes · 12272 edges · 159 communities (142 shown, 17 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 245 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e6123f30`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- worship-information.ts
- listAssignedRoles
- apiRequest
- src/reception.ts
- election-page.tsx
- Bầu cử / Election module
- ref_lucide_react
- use-public-election.ts
- query-keys.ts
- json
- HttpError
- schedule-export.ts
- src/quarterly-work.ts
- connection-check.ts
- Church Management Platform — Agent Documentation
- HttpError
- devDependencies
- use-elections.ts
- useAuth
- failure
- actions.ts
- directory.ts
- ref_react
- scheduleApi
- login-form.tsx
- server/calendar.ts
- ReviewQueue
- public-election-page.tsx
- ui/package.json
- with
- location-settings-form.tsx
- ref_tanstack_react_query
- scripts
- auth-contract.ts
- scrutineer-page.tsx
- Architecture and integration guide
- Button
- ref_node_path
- rules.ts
- client-router.ts
- worship-contributions.ts
- credentials/route.ts
- package.json
- core/package.json
- persistent-session.ts
- phone-calendar.ts
- route-modules.tsx
- use-member-detail.ts
- import-believers.py
- election-admin-page.tsx
- useTicketEntry
- layout.tsx
- election-team-export-data.ts
- client.ts
- web-admin/package.json
- worship-mention-textarea.tsx
- Schedule & Ministry Assignment Management
- Church Member Management
- listMembers
- server/reception.ts
- ticket-card.tsx
- schedule-manager.tsx
- public-election.ts
- mobile-client/package.json
- Hội Thánh PWA and device notifications
- calendar-toolbar.tsx
- push.ts
- compilerOptions
- vercel.json
- ui-interactions.test.ts
- README.md
- Authentication and access control
- manual-ticket-entry-page.tsx
- Architecture and code organization
- Worship programs: automatic email updates and phone-ready Viber drafts
- src/index.ts
- ReceptionTable
- src/member-sync.ts
- @prisma/composer
- listReadScope
- Calendar, event email and Word export
- Supporting documentation
- web-admin/package.json
- Public election voting
- http.ts
- scripts
- Local believer workbook fixture
- src/index.ts
- main.tsx
- dependencies
- overrides
- api/elections/[[...path]]/route.ts
- election-audit.tsx
- event-service.ts
- notifications.tsx
- local-election.ts
- migrate-local-database.mjs
- src/schedules.ts
- catalog.ts
- push-subscriptions.ts
- election-geocoding.ts
- local-database.ts
- scripts
- check-responsive-ui.mts
- authenticatedFetch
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
- Church calendar, email groups, delivery and Word export
- AGENTS.md
- header
- merge-members.ts
- choir-memberships.ts
- Local development
- calendarApi
- election-venue-settings.test.ts
- ElectionPageRoundContent.tsx
- Monthly reception team generator
- Schedule & Ministry Assignment Management
- Card
- database-performance.md
- nodemailer
- CalendarListViewProps
- member-read-sync.md
- calendar-page.tsx
- grantScheduleLeader
- Production loading performance
- Pages and API reference
- Deployment and operations
- Design system and development conventions
- search.ts
- Administrative features
- Backup, archival, and handoff
- sync-production-to-local.mjs
- Member-facing features
- AuthState
- PersonCardProps
- Authentication and persistent sessions
- schedule-categories/route.ts
- SKILL.md
- directory.ts
- schedule-members/route.ts
- src/index.ts
- ElectionDetailView.tsx

## God Nodes (most connected - your core abstractions)
1. `Button()` - 239 edges
2. `HttpError` - 225 edges
3. `apiRequest()` - 169 edges
4. `failure()` - 125 edges
5. `json()` - 114 edges
6. `withActor()` - 113 edges
7. `useAuth()` - 111 edges
8. `Dialog()` - 98 edges
9. `ErrorMessage()` - 91 edges
10. `cn()` - 81 edges

## Surprising Connections (you probably didn't know these)
- `4. Database (PostgreSQL, schema `church`)` --references--> `AccessRole`  [INFERRED]
  AGENTS.md → packages/core/src/auth-contract.ts
- `Follow an event save` --references--> `calendarApi()`  [INFERRED]
  docs/architecture.md → apps/web-admin/lib/server/calendar-api.ts
- `8. Calendar Contribution Review Workflow` --references--> `CalendarReviewPage()`  [INFERRED]
  AGENTS.md → apps/mobile-client/src/calendar/calendar-review-page.tsx
- `Filter navigation and age contract` --references--> `getAge()`  [INFERRED]
  docs/architecture-history.md → packages/core/src/age.ts
- `Lists and SQL` --references--> `getSchedule()`  [INFERRED]
  docs/performance.md → apps/web-admin/lib/server/schedules.ts

## Import Cycles
- None detected.

## Communities (159 total, 17 thin omitted)

### Community 0 - "worship-information.ts"
Cohesion: 0.08
Nodes (43): Context, GET(), POST(), runtime, POST(), runtime, POST(), runtime (+35 more)

### Community 1 - "listAssignedRoles"
Cohesion: 0.24
Nodes (9): GET(), runtime, GET(), runtime, isPersonnelPosition(), listAssignedRoles(), personnelPosition(), roleSet() (+1 more)

### Community 2 - "apiRequest"
Cohesion: 0.06
Nodes (46): AnimatedSheetContent(), Action, MemberCardMenu(), choose(), item(), MemberCardMenuMember, choirOptions, MemberChoirSheet() (+38 more)

### Community 3 - "src/reception.ts"
Cohesion: 0.11
Nodes (30): addReceptionExtraService(), cleanReceptionLine(), compareReceptionNames(), editReceptionCell(), eligible(), formatReceptionName(), generateReceptionSchedule(), add() (+22 more)

### Community 4 - "election-page.tsx"
Cohesion: 0.11
Nodes (18): ElectionPage, Audit(), AuditProps, Run, ElectionPageBottomNav(), ElectionPageBottomNavProps, ElectionPage(), errorMessage() (+10 more)

### Community 5 - "Bầu cử / Election module"
Cohesion: 0.11
Nodes (19): Summary, API, Assigned normal-user access, Audit polling scope, Bầu cử / Election module, Complete polling lifecycle, Consolidated storage (migration 052), Edit and delete elections (+11 more)

### Community 6 - "ref_lucide_react"
Cohesion: 0.08
Nodes (28): DepartmentMembersToolbar(), DepartmentMembersState, DepartmentMenu(), CandidateManager, decorate(), post(), Row, ClosedStateViewProps (+20 more)

### Community 7 - "use-public-election.ts"
Cohesion: 0.12
Nodes (18): publicErrorMessage(), readPublicElectionDevice(), key(), publicVoteRequestId(), readPublicDraft(), storePublicDraft(), currentElectionLocation(), positionInput() (+10 more)

### Community 8 - "query-keys.ts"
Cohesion: 0.10
Nodes (7): electionKeys, getCandidatesQueryOptions(), getElectionDetailQueryOptions(), getElectionListQueryOptions(), getRoundDetailQueryOptions(), getRoundResultsQueryOptions(), getScrutineersQueryOptions()

### Community 9 - "json"
Cohesion: 0.08
Nodes (35): GET(), runtime, GET(), runtime, GET(), runtime, GET(), runtime (+27 more)

### Community 10 - "HttpError"
Cohesion: 0.08
Nodes (58): Context, GET, handler(), POST, runtime, Context, GET, handler() (+50 more)

### Community 11 - "schedule-export.ts"
Cohesion: 0.11
Nodes (45): saveQuarterlyImage(), dutyText(), ErrorCell(), PlainCellInput(), QuarterlyCellChange, QuarterlyWorkTable(), cell(), saveReceptionImage() (+37 more)

### Community 12 - "src/quarterly-work.ts"
Cohesion: 0.13
Nodes (43): ScheduleEditor(), download(), requestAction(), update(), checkQuarterlyWork(), quarterlyDirectoryMembers(), quarterlyReceptionUnavailableDays(), quarterlyRosterMembers() (+35 more)

### Community 13 - "connection-check.ts"
Cohesion: 0.15
Nodes (20): performPublicElectionRequest(), PublicElectionError, publicElectionRequest(), join(), activeChecks, checkPublicElectionConnection(), errorReason(), flushAllPublicConnectionReports() (+12 more)

### Community 14 - "Church Management Platform — Agent Documentation"
Cohesion: 0.09
Nodes (22): 10. Adding a New API Endpoint (Web Admin), 11. Adding a New Database Migration, 12. Typecheck & Lint, 13. Environment Variables, 14. Deployment (Vercel), 15. Graphify (Knowledge Graph), 16. Common Conventions / Gotchas, 17. Implementation boundaries and patterns (+14 more)

### Community 15 - "HttpError"
Cohesion: 0.05
Nodes (67): AccessChangeSchema, changeAccess(), manageDepartment(), setManualChoirMembership(), authorize(), BoardMember, canonical(), changeDepartmentBoardMember() (+59 more)

### Community 16 - "devDependencies"
Cohesion: 0.09
Nodes (21): devDependencies, esbuild@^0.28.2, sharp@^0.35.5, tailwindcss@^4.1.0, @tailwindcss/vite@^4.1.0, @testing-library/user-event@^14.6.8, @types/jsdom@^30.0.0, @types/qrcode@^1.5.6 (+13 more)

### Community 17 - "use-elections.ts"
Cohesion: 0.10
Nodes (38): assignScrutineers(), configureRound(), fetchElectionAudit(), fetchOnlineTickets(), fetchTickets(), mapAuditLogs(), mapPrepareNextPreview(), prepareNextElection() (+30 more)

### Community 18 - "useAuth"
Cohesion: 0.06
Nodes (42): CalendarExport(), sendEmail(), Preview, EmailGroupsPage(), GroupDialog(), GroupForm(), EventEditor(), EventPresetSelector() (+34 more)

### Community 19 - "failure"
Cohesion: 0.06
Nodes (69): Context, GET(), PATCH(), PUT(), runtime, Context, DELETE, GET() (+61 more)

### Community 20 - "actions.ts"
Cohesion: 0.19
Nodes (24): JoinInput, joinPublicElection(), publicElectionAction(), publicConnectionAccess(), publicElectionConnection(), getDeviceIdentifier(), publicCredentialHash(), publicDeviceFingerprint() (+16 more)

### Community 21 - "directory.ts"
Cohesion: 0.08
Nodes (33): Shared model, audit(), historyActor(), key(), memory, read(), seed(), Snapshot (+25 more)

### Community 22 - "ref_react"
Cohesion: 0.08
Nodes (34): DateInput(), formatDate(), AreaPicker(), DepartmentChoices(), LocationPicker(), Option, ProfileChoiceList(), FieldEditor() (+26 more)

### Community 23 - "scheduleApi"
Cohesion: 0.09
Nodes (26): GET(), runtime, GET(), runtime, Context, POST(), runtime, Context (+18 more)

### Community 24 - "login-form.tsx"
Cohesion: 0.29
Nodes (10): AuthFrame(), dismissKeyboard(), ClientAuthGate(), LoginForm(), LoginPage(), PageLoading(), PasswordSetupForm(), PasswordSetupPage() (+2 more)

### Community 25 - "server/calendar.ts"
Cohesion: 0.11
Nodes (41): 5.3 Web Admin (`apps/web-admin/`), POST(), runtime, Context, DELETE(), GET(), PATCH(), runtime (+33 more)

### Community 26 - "ReviewQueue"
Cohesion: 0.15
Nodes (20): WorshipDraft, changes(), Edit, LocalSession, projectSession(), ReviewChange, ReviewQueue(), back() (+12 more)

### Community 27 - "public-election-page.tsx"
Cohesion: 0.15
Nodes (15): PublicCandidateList(), PublicCandidateSelection(), CheckResult, PublicConnectionCheck(), descriptions, ElectionEligibilityError(), EligibilityIllustration(), Reason (+7 more)

### Community 28 - "ui/package.json"
Cohesion: 0.10
Nodes (24): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, lucide-react@^0.468.0, radix-ui@^1.4.0, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 29 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, if, runs-on, steps, jobs, deploy (+15 more)

### Community 30 - "location-settings-form.tsx"
Cohesion: 0.21
Nodes (13): fromConfig(), LocationSettingsForm(), save(), PublicLocationSettings, PublicSessionConfig, VenueAddressSearch(), VenuePreview(), VenueRadius() (+5 more)

### Community 31 - "ref_tanstack_react_query"
Cohesion: 0.08
Nodes (41): AutoLoadMore(), downloadCsv(), formatCsv(), BoardYear, DepartmentBulkAction, Page, useDepartmentRoster(), ListControls() (+33 more)

### Community 32 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, b, calendar:deliver, d, db:bootstrap, db:import, db:local:setup, db:local:start (+15 more)

### Community 33 - "auth-contract.ts"
Cohesion: 0.19
Nodes (14): 6. Authentication & Permissions, canOpenBoardTeam(), canOpenLeaderTeam(), CreateAccountSchema, departmentScopedRoles, hasBoardRole(), hasHistoryManagementRole(), hasLeaderRole() (+6 more)

### Community 34 - "scrutineer-page.tsx"
Cohesion: 0.12
Nodes (23): electionApi, localElection, exportElectionBackup(), createElectionPolling(), navigation(), refresh(), resume(), schedule() (+15 more)

### Community 35 - "Architecture and integration guide"
Cohesion: 0.13
Nodes (15): API contract to replace the demo adapter, Architecture and integration guide, Authorization matrix, Client state and real-time, Custom mobile dropdowns and type scale, Design and deployment, Filter navigation and age contract, Inline fields and department roles (+7 more)

### Community 36 - "Button"
Cohesion: 0.06
Nodes (65): AccountCredentials(), FailureNotifications(), BOARD_POSITIONS, BoardPerson, BoardRoleEditor(), BoardYears(), fold(), ChangeDepartmentStatusDialog() (+57 more)

### Community 37 - "ref_node_path"
Cohesion: 0.13
Nodes (10): children, launch(), require, root, stop(), root, hash, root (+2 more)

### Community 38 - "rules.ts"
Cohesion: 0.07
Nodes (13): ResultsTable(), ResultsTableProps, calculateElectionStats(), calculatePendingCount(), calculateRankings(), meetsMinimumThreshold(), searchResults(), selectByMinimumThreshold() (+5 more)

### Community 39 - "client-router.ts"
Cohesion: 0.11
Nodes (33): 5.2 Mobile Client (`apps/mobile-client/src/`), currentClientPath(), goBackClient(), historyPosition, isHistoryNavigation(), isNativeHistoryNavigation(), listeners, commit() (+25 more)

### Community 40 - "worship-contributions.ts"
Cohesion: 0.11
Nodes (35): authorized(), comingWeekRange(), GET(), runtime, GET(), POST(), runtime, GET() (+27 more)

### Community 41 - "credentials/route.ts"
Cohesion: 0.17
Nodes (15): CredentialSchema, POST(), runtime, POST(), runtime, POST(), runtime, findAccountIdentity() (+7 more)

### Community 42 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, prettier@^3.9.10, sharp@^0.35.5, tsx@^4.20.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.9.0 (+10 more)

### Community 43 - "core/package.json"
Cohesion: 0.13
Nodes (18): dependencies, react@^19.2.0, @tanstack/react-query@5.107.1, @tanstack/react-query-persist-client@^5.107.1, zod@^4.0.0, zustand@^5.0.0, exports, react (+10 more)

### Community 44 - "persistent-session.ts"
Cohesion: 0.16
Nodes (29): POST(), runtime, POST(), runtime, authBootstrap(), electionSessionLog(), run(), clearCookies() (+21 more)

### Community 45 - "phone-calendar.ts"
Cohesion: 0.25
Nodes (11): assignmentResponsibilityLabel(), Assignment, assignmentEvent(), googleCalendarUrl(), saveAssignmentToCalendar(), calendarFile(), CalendarFileEvent, CalendarFileEventSchema (+3 more)

### Community 46 - "route-modules.tsx"
Cohesion: 0.08
Nodes (40): Slot, DepartmentManagement(), ClientError(), roleLabels, statusLabels, MemberDetail(), DirectoryCards(), DirectoryLoading() (+32 more)

### Community 47 - "use-member-detail.ts"
Cohesion: 0.16
Nodes (20): memberShortcutKey(), MemberShortcuts, MemberShortcutScope, memory, parseMemberShortcuts(), readShortcutSnapshot(), recordMemberView(), subscribeMemberShortcuts() (+12 more)

### Community 48 - "import-believers.py"
Cohesion: 0.18
Nodes (4): main(), map_workbook(), normalize(), read_workbook()

### Community 49 - "election-admin-page.tsx"
Cohesion: 0.21
Nodes (9): CreateElectionDialog(), ElectionCard(), ElectionCardProps, ElectionListHeader(), ElectionListHeaderProps, ElectionListView(), ElectionListViewProps, ElectionAdminPage() (+1 more)

### Community 50 - "useTicketEntry"
Cohesion: 0.15
Nodes (16): CommandPlan, entryFilter(), filterEntryCandidates(), planEntryCommand(), EntryProps, errorMessage(), useTicketEntry(), changeQuery() (+8 more)

### Community 52 - "election-team-export-data.ts"
Cohesion: 0.27
Nodes (15): electionTeamExcel(), heading(), table(), ElectionTeamExport, teamExportDate(), teamStats(), teamTicketStatus(), teamMinutes() (+7 more)

### Community 53 - "client.ts"
Cohesion: 0.06
Nodes (49): castVote(), createElection(), downloadResults(), exportElectionBackup(), fetchCandidates(), fetchElection(), fetchElectionActivity(), fetchElections() (+41 more)

### Community 54 - "web-admin/package.json"
Cohesion: 0.12
Nodes (17): devDependencies, jszip@^3.10.1, tailwindcss@^4.1.0, @tailwindcss/postcss@^4.1.0, @types/nodemailer@^8.0.2, @types/pdfkit@^0.17.7, @types/pg@^8.23.1, @types/qrcode@^1.5.6 (+9 more)

### Community 55 - "worship-mention-textarea.tsx"
Cohesion: 0.07
Nodes (49): 5.1 Shared Core (`packages/core/src/`), caretPosition(), mentionAt(), missingInformationContacts(), Trigger, WorshipMentionTextarea(), reportLinkDiagnostics(), clock() (+41 more)

### Community 56 - "Schedule & Ministry Assignment Management"
Cohesion: 0.10
Nodes (21): Cancellation and deletion, Categories and configuration, Copying, Creation and editing permissions, Database and API knowledge base, Editable reception table text — 9 November 2026, Editing and lifecycle, Entry points (+13 more)

### Community 57 - "Church Member Management"
Cohesion: 0.12
Nodes (17): Membership, Applications and request flow, Architecture, Church Member Management, Contents, Database model and migrations, Development commands and verification, Environment configuration (+9 more)

### Community 58 - "listMembers"
Cohesion: 0.11
Nodes (16): GET(), runtime, GET(), runtime, GET(), runtime, GET(), runtime (+8 more)

### Community 60 - "server/reception.ts"
Cohesion: 0.22
Nodes (14): GET(), PUT(), runtime, POST(), runtime, previewReceptionMonth(), receptionTeam(), saveReceptionTeam() (+6 more)

### Community 61 - "ticket-card.tsx"
Cohesion: 0.23
Nodes (10): TicketStatusBadge(), ticketStatusLabel(), TicketCandidateLine(), TicketCandidates(), TicketCardAction(), TicketCard(), TicketCardData, copyTicketId() (+2 more)

### Community 62 - "schedule-manager.tsx"
Cohesion: 0.36
Nodes (9): leaveEditor(), openPeriod(), key(), listLocalScheduleDrafts(), LocalScheduleDraftSchema, readLocalScheduleDraft(), removeLocalScheduleDraft(), storage() (+1 more)

### Community 63 - "public-election.ts"
Cohesion: 0.12
Nodes (13): ElectionPoint, PUBLIC_DEFAULT_ACCURACY_METERS, PUBLIC_DEFAULT_RADIUS_METERS, PUBLIC_ELECTION_POLL_MS, PUBLIC_LOCATION_MAX_AGE_MS, PUBLIC_OTP_CARD_HEADER, PUBLIC_OTP_CARD_INSTRUCTIONS, PublicConnectionAccess (+5 more)

### Community 64 - "mobile-client/package.json"
Cohesion: 0.08
Nodes (36): dependencies, @hookform/resolvers@^6.0.0, jsqr@^1.4.0, lucide-react@^0.468.0, next-themes@^0.4.6, @noble/hashes@2.4.0, @org/core@*, @org/ui@* (+28 more)

### Community 65 - "Hội Thánh PWA and device notifications"
Cohesion: 0.13
Nodes (14): APIs, Calendar changes for admins, Event integration, recipients and delivery recovery, Explicit local reception draft exception, Hội Thánh PWA and device notifications, Installation and device support, Local development and HTTPS, Main implementation files (+6 more)

### Community 66 - "calendar-toolbar.tsx"
Cohesion: 0.23
Nodes (9): CalendarToolbar(), CalendarToolbarProps, useWorshipContributions(), WorshipContributions(), WorshipContributionsBadge(), worshipContributionsKey, navigateClient(), canonicalize() (+1 more)

### Community 67 - "push.ts"
Cohesion: 0.23
Nodes (9): Frontend implementation, clientPath(), memberEventHash(), memberEventPath(), memberNotificationHash(), PushDestination, PushEndpoint, PushMessage (+1 more)

### Community 68 - "compilerOptions"
Cohesion: 0.07
Nodes (23): extends, include, compilerOptions, incremental, plugins, exclude, extends, include (+15 more)

### Community 69 - "vercel.json"
Cohesion: 0.17
Nodes (11): crons, framework, rewrites, root, rewrites, $schema, services, mobile-client (+3 more)

### Community 70 - "ui-interactions.test.ts"
Cohesion: 0.10
Nodes (9): jsdom@^26.1.0, container, dom, root, expected, jsdom, path, privateExists (+1 more)

### Community 71 - "README.md"
Cohesion: 0.20
Nodes (4): Calendar server feature, Account access, Nhân sự Hội Thánh, Admin profile merging

### Community 72 - "Authentication and access control"
Cohesion: 0.17
Nodes (12): API surface, Authentication and access control, Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Permission matrix, Prepared local database (+4 more)

### Community 73 - "manual-ticket-entry-page.tsx"
Cohesion: 0.20
Nodes (15): BottomNav(), BottomNavProps, ClosedStateView(), DraftStateView(), DraftStateViewProps, MainContent(), MainContentProps, ManualTicketEntryPage() (+7 more)

### Community 74 - "Architecture and code organization"
Cohesion: 0.20
Nodes (10): Architecture and code organization, Calendar module map, Follow an event save, Frontend boundaries, Further restructuring, Making your first change, Patterns used here, Read the project in this order (+2 more)

### Community 75 - "Worship programs: automatic email updates and phone-ready Viber drafts"
Cohesion: 0.18
Nodes (11): Current save behavior, Device verification, Email link compatibility and alternate labels, Failure handling and retries, Opening the email on a phone, Parsing and missing information, People-in-charge detection, Persistence and compatibility (+3 more)

### Community 76 - "src/index.ts"
Cohesion: 0.08
Nodes (28): GET(), runtime, ProfileIdentity, calendarResponsibilities(), loadPublishedResponsibilities(), responsibilitiesForDates(), DB, shared (+20 more)

### Community 77 - "ReceptionTable"
Cohesion: 0.27
Nodes (12): ReceptionCellTextarea(), ReceptionTable(), content(), errorCell(), useKeyboardScrollSpace(), blur(), focus(), restore() (+4 more)

### Community 78 - "src/member-sync.ts"
Cohesion: 0.14
Nodes (18): adminKinds, CachedPage, CachedRow, detailKinds, listKinds, memberKinds, removeMemberReads(), Cursor (+10 more)

### Community 79 - "@prisma/composer"
Cohesion: 0.32
Nodes (5): @prisma/composer-prisma-cloud@0.38.0, prisma@8.0.0-rc.33, prisma, @prisma/composer, @prisma/composer-prisma-cloud

### Community 80 - "listReadScope"
Cohesion: 0.19
Nodes (11): GET(), runtime, GET(), runtime, listMembersCompact(), personnelScope(), departmentMemberScope(), editScope() (+3 more)

### Community 81 - "Calendar, event email and Word export"
Cohesion: 0.29
Nodes (7): Calendar and event editor, Calendar, event email and Word export, Editable Word export, Immediate email delivery and recovery, Mẫu chương trình — built-in event presets, Recipient groups and notifications, Worship program updates and automatic Viber-draft email

### Community 82 - "Supporting documentation"
Cohesion: 0.29
Nodes (7): Concurrent devices, Department bulk status and contextual profile navigation, Department detail pages and bulk membership changes, Department member management, Email calendar export to Ban Trình chiếu, Supporting documentation, Testing email links on a phone over Wi-Fi

### Community 83 - "web-admin/package.json"
Cohesion: 0.06
Nodes (45): dependencies, argon2@^0.45.2, docx@9.5.1, exceljs@^4.4.0, @hookform/resolvers@^6.0.0, jose@^6.2.15, lucide-react@^0.468.0, next@^16.0.0 (+37 more)

### Community 84 - "Public election voting"
Cohesion: 0.15
Nodes (11): API and storage, Components and shared rules, Location and integrity, Online intake and manual checking, Organizer setup, OTP attempt logging, lockout and device admission, Polling and connection-report retries, Production rollout — 25 November 2026 (+3 more)

### Community 85 - "http.ts"
Cohesion: 0.14
Nodes (12): POST(), runtime, POST(), runtime, authenticatedJsonApi(), JsonRequestMode, JsonRequestOptions, addTiming() (+4 more)

### Community 86 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 87 - "Local believer workbook fixture"
Cohesion: 0.33
Nodes (5): Field mapping, Local believer workbook fixture, Local-only delivery and verification, Mapping results for this file, Run locally

### Community 88 - "src/index.ts"
Cohesion: 0.11
Nodes (38): advanceAuthEpoch(), ApiError, clearBrowserAuth(), clearRefreshRequest(), currentAuthBootstrap(), enableApiMode(), expire(), REAUTHENTICATION_MESSAGE (+30 more)

### Community 89 - "main.tsx"
Cohesion: 0.08
Nodes (17): PublicWorshipPage(), isOpen(), submit(), submitNew(), toggleItem(), client, root, start() (+9 more)

### Community 90 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, effect@4.0.5, @prisma/composer@0.38.0, @prisma/orm-postgres@8.0.0-rc.23, effect, @prisma/orm-postgres

### Community 91 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, effect, @effect/platform-bun, @effect/platform-node, @effect/platform-node-shared, @effect/vitest

### Community 92 - "api/elections/[[...path]]/route.ts"
Cohesion: 0.29
Nodes (6): Context, GET, handler(), POST, PUT, runtime

### Community 93 - "election-audit.tsx"
Cohesion: 0.12
Nodes (24): actions, ActivityLogs(), ConnectionLogs(), phaseLabel(), SubmissionLogs(), time(), AuditSummary(), ActivityLog (+16 more)

### Community 94 - "event-service.ts"
Cohesion: 0.15
Nodes (24): POST(), runtime, CalendarCreateContext, persistNewCalendarEvent(), eventDto(), iso(), calendarEvent(), listCalendarEvents() (+16 more)

### Community 95 - "notifications.tsx"
Cohesion: 0.25
Nodes (7): Notifications, dateFormat, labels, Notice, notificationDate(), Notifications(), notificationsModule

### Community 96 - "local-election.ts"
Cohesion: 0.11
Nodes (29): ElectionSync(), Action, append(), completed(), db(), digest(), localMeta(), LocalTicket (+21 more)

### Community 97 - "migrate-local-database.mjs"
Cohesion: 0.43
Nodes (6): args, connection(), localEnvFile, main(), restore(), runCapture()

### Community 98 - "src/schedules.ts"
Cohesion: 0.12
Nodes (18): quarterlySundayRows(), quarterlyTableSections(), copyScheduleDraft(), days(), fields, ScheduleCategoryId, ScheduleCopyInput, ScheduleCreate (+10 more)

### Community 99 - "catalog.ts"
Cohesion: 0.31
Nodes (8): DEPARTMENT_DISPLAY_ORDER, DEPARTMENT_TYPE_LABELS, DepartmentCatalogItem, departmentKey(), departmentRanks, DepartmentType, replaceDepartmentCatalog(), sortDepartments()

### Community 100 - "push-subscriptions.ts"
Cohesion: 0.12
Nodes (25): Context, GET, handler(), POST, runtime, GET(), runtime, POST() (+17 more)

### Community 101 - "election-geocoding.ts"
Cohesion: 0.22
Nodes (9): GET(), runtime, cache, electionGeocoding(), load(), pending, Place, ResponseSchema (+1 more)

### Community 102 - "local-database.ts"
Cohesion: 0.28
Nodes (8): cluster, directory, envFile, exists(), log, main(), run(), socket

### Community 103 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, prebuild, predev, typecheck

### Community 104 - "check-responsive-ui.mts"
Cohesion: 0.16
Nodes (16): orgs, Tab, cdp(), check(), click(), clickText(), delay(), departments (+8 more)

### Community 105 - "authenticatedFetch"
Cohesion: 0.13
Nodes (13): download(), download(), downloadElectionFile(), openDocument(), download(), post(), ResultsProps, Run (+5 more)

### Community 107 - "Notification center"
Cohesion: 0.50
Nodes (3): Notification center, Sources and recipients, Storage and rollout

### Community 108 - "use-workspace-route.ts"
Cohesion: 0.24
Nodes (12): App(), currentClientSearch(), useClientSearch(), useWorkspaceRoute(), WorkspaceRoute, matchWorkspaceRoute(), resolveWorkspacePath(), WorkspaceTabs() (+4 more)

### Community 109 - "server/schedules.ts"
Cohesion: 0.16
Nodes (22): editableDuty(), Context, POST(), runtime, POST(), runtime, queueScheduleNotifications(), assignmentDepartments() (+14 more)

### Community 110 - "day-responsibilities.tsx"
Cohesion: 0.36
Nodes (9): churchDay(), DayResponsibilities(), programTitle(), receptionSession(), responsibilityText(), normalizeName(), person(), sessionOrder() (+1 more)

### Community 112 - "index.tsx"
Cohesion: 0.04
Nodes (70): 5.4 UI Package (`packages/ui/src/`), ApplicationSettings(), SettingsDestination, SettingsLink(), settingsPages, BackupImport(), BackupImportProps, post() (+62 more)

### Community 113 - "ElectionCandidate"
Cohesion: 0.13
Nodes (23): BallotPreviewProps, CandidateList(), CandidateListProps, CandidateSelection(), CandidateSelectionProps, TicketEntryForm(), handleKeyDown(), TicketEntryFormProps (+15 more)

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

### Community 120 - "Church calendar, email groups, delivery and Word export"
Cohesion: 0.17
Nodes (12): Built-in event presets, Church calendar, email groups, delivery and Word export, Database and APIs, Delivery states and recovery, Deployment and verification, Email calendar export to Ban Trình chiếu, Email groups, Event entry and parsing (+4 more)

### Community 122 - "header"
Cohesion: 0.24
Nodes (9): GET(), runtime, GET(), runtime, getAssignedSchedule(), getNotifiedSchedule(), header(), hydrate() (+1 more)

### Community 123 - "merge-members.ts"
Cohesion: 0.29
Nodes (10): authorize(), blank(), fields, Ids, labels, MergeInput, mergeMembers(), MergePreviewInput (+2 more)

### Community 124 - "choir-memberships.ts"
Cohesion: 0.39
Nodes (7): POST(), runtime, authorized(), GET(), runtime, currentChurchYear(), reassignChoirMemberships()

### Community 125 - "Local development"
Cohesion: 0.33
Nodes (6): Explicit legacy demo mode, Local development, Option A: create a private local PostgreSQL cluster, Option B: use an existing PostgreSQL database, Prerequisites, Run the separate Vite client

### Community 126 - "calendarApi"
Cohesion: 0.05
Nodes (58): GET(), runtime, DELETE(), runtime, POST(), runtime, POST(), runtime (+50 more)

### Community 128 - "ElectionPageRoundContent.tsx"
Cohesion: 0.10
Nodes (19): ActionsPanel(), ActionsPanelProps, ElectionPageRoundContent(), renderEntryContent(), renderManageContent(), renderResultsContent(), renderTicketsContent(), ElectionPageRoundContentProps (+11 more)

### Community 130 - "Monthly reception team generator"
Cohesion: 0.40
Nodes (5): Department-sourced reception verification — 9 November 2026, Monthly reception team generator, Reception API and files, Reception verification — 8 November 2026, Required positions

### Community 133 - "Schedule & Ministry Assignment Management"
Cohesion: 0.40
Nodes (5): Direct reception table editing, Extra reception dates, Monthly reception assignments, Schedule & Ministry Assignment Management, Temporary reception drafts and official submission

### Community 134 - "Card"
Cohesion: 0.10
Nodes (31): CalendarContribution, CalendarReviewPage(), Data, Permission, Role, RolePermissionCard(), RolePermissionSettings(), SchedulePermissionSummary() (+23 more)

### Community 135 - "database-performance.md"
Cohesion: 0.50
Nodes (3): Consolidation (migration 052), Local database performance review, Retired tables

### Community 139 - "calendar-page.tsx"
Cohesion: 0.07
Nodes (46): eventColor(), eventColors, weekdayLabels, CalendarListView(), CalendarMonthPreview(), CalendarMonthView(), CalendarExport, CalendarPage() (+38 more)

### Community 140 - "grantScheduleLeader"
Cohesion: 0.43
Nodes (7): GET(), PATCH(), runtime, administrators(), grantScheduleLeader(), grantToken(), scheduleLeaders()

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

### Community 148 - "sync-production-to-local.mjs"
Cohesion: 0.38
Nodes (5): args, connection(), localEnvFile, main(), restore()

### Community 149 - "Member-facing features"
Cohesion: 0.40
Nodes (5): Confidential history, Directory and navigation, Filters, Member-facing features, Profile details and editing

### Community 152 - "Authentication and persistent sessions"
Cohesion: 0.50
Nodes (4): Authentication and persistent sessions, Credentials and token lifecycle, Identifier-first login, Security boundaries and tradeoffs

### Community 153 - "schedule-categories/route.ts"
Cohesion: 0.25
Nodes (9): GET(), PATCH(), runtime, GET(), POST(), runtime, configureScheduleCategory(), listSchedules() (+1 more)

### Community 156 - "SKILL.md"
Cohesion: 0.50
Nodes (3): 1. Token-Saving Workflow, 2. Vite Project Conventions, 3. Mobile-First Web Standards

### Community 157 - "directory.ts"
Cohesion: 0.08
Nodes (29): AgeBound, AgeRangeSchema, choirDepartmentForAge(), getAgeByYear(), localDateFormatter, viewerId, all(), CompactMembersPage (+21 more)

### Community 158 - "schedule-members/route.ts"
Cohesion: 0.67
Nodes (3): GET(), runtime, searchScheduleMembers()

### Community 160 - "src/index.ts"
Cohesion: 0.24
Nodes (11): BallotActions(), BallotPreview(), CandidateResults(), commands, EntryInstructions(), EntrySearch(), entryPanel, entryPrimary (+3 more)

### Community 161 - "ElectionDetailView.tsx"
Cohesion: 0.14
Nodes (23): ElectionDetailView(), ElectionDetailViewProps, post(), Run, ElectionTabs(), ElectionTabsProps, CountedBallotsCard(), save() (+15 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5987`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 981 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `HttpError` connect `HttpError` to `worship-information.ts`, `json`, `schedule-export.ts`, `src/quarterly-work.ts`, `grantScheduleLeader`, `HttpError`, `failure`, `actions.ts`, `scheduleApi`, `server/calendar.ts`, `schedule-categories/route.ts`, `worship-contributions.ts`, `credentials/route.ts`, `persistent-session.ts`, `election-team-export-data.ts`, `listMembers`, `server/reception.ts`, `src/index.ts`, `http.ts`, `event-service.ts`, `push-subscriptions.ts`, `election-geocoding.ts`, `server/schedules.ts`, `copySchedule`, `header`, `merge-members.ts`, `choir-memberships.ts`, `calendarApi`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `5.4 UI Package (`packages/ui/src/`)` and `primitiveCases()`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5987` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `worship-information.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07894736842105263 - nodes in this community are weakly interconnected._
- **Why does `Church Member Management` connect `Church Member Management` to `Schedule & Ministry Assignment Management`, `README.md`, `Pages and API reference`, `Deployment and operations`, `Calendar, event email and Word export`, `Administrative features`, `Backup, archival, and handoff`, `Supporting documentation`, `Member-facing features`, `Authentication and persistent sessions`, `Local development`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HttpError` (e.g. with `5.3 Web Admin (`apps/web-admin/`)` and `Backend implementation`) actually correct?**
  _`HttpError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `apiRequest` be split into smaller, more focused modules?**
  _Cohesion score 0.06321334503950835 - nodes in this community are weakly interconnected._