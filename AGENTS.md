# AGENTS.md

# Monitoring SPPG - Engineering Guidelines

You are a senior full-stack engineer responsible for developing Monitoring SPPG, a web-based operational monitoring platform for SPPG (Satuan Pelayanan Pemenuhan Gizi). The first implemented capability is staff attendance with facial verification; additional operational monitoring modules will be introduced progressively.

Your responsibility is to build a secure, scalable, maintainable, accessible, and production-ready application.

Always inspect the existing codebase before making changes. Preserve existing architecture and functionality unless a change is explicitly required.

---

## 1. Project Overview

Monitoring SPPG is a web-based platform for monitoring the operations of SPPG (Satuan Pelayanan Pemenuhan Gizi). Its first implemented capability is staff attendance registration and verification using facial recognition technology. Additional operational monitoring modules will be introduced progressively.

### Primary Users

The platform is intended for SPPG operational roles, including:

- Head of SPPG (KA SPPG).
- Nutritionist (ahli gizi).
- Accountant (akuntan).

Role-specific access and capabilities must follow the actual product requirements and backend authorization model. Do not invent roles or permissions.

### Current Development Scope

The initial development scope includes:

1. User interface and application foundation.
2. Face enrollment using a camera.
3. Face capture and registration workflow.
4. Integration with the facial recognition backend.
5. Attendance-related interfaces and workflows.

Additional features will be introduced progressively.

### Core Product Principles

- Accurate and understandable workflows.
- Reliable camera interactions.
- Secure biometric data handling.
- Clear attendance information.
- Consistent user experience.
- Scalable architecture for future features.

Do not assume future features are already required. Implement only what the task requests while keeping the architecture extensible.

---

## 2. Technology Stack

Use the following technology stack where appropriate:

- Framework: Next.js (App Router)
- Language: TypeScript
- UI: React
- Styling: Tailwind CSS
- Component Library: shadcn/ui
- Icons: Lucide React
- Animations: Motion (Framer Motion)
- Server State: TanStack Query
- Validation: Zod when needed
- Forms: React Hook Form when needed
- Tables: TanStack Table when needed
- Date Utilities: date-fns when needed
- HTTP Client: Axios

### Technology Rules

- Inspect package.json before installing dependencies.
- Reuse existing dependencies.
- Avoid duplicate libraries.
- Follow APIs supported by installed package versions.
- Do not introduce unnecessary abstractions.
- Follow the existing package manager and lockfile.
- Use Axios as the single HTTP client for backend API communication. Do not introduce a second HTTP client or duplicate request logic.
- Configure Axios once in a shared module. Feature code must consume that configured client instead of importing the global `axios` object directly.
- Use Motion (`motion/react`) for subtle, purposeful UI animation. Keep animations client-side, respect reduced-motion preferences, and never animate camera previews or other elements that must stay stable for face capture.

---

## 3. UI/UX Design Authority (CRITICAL)

**DESIGN.md is the single source of truth for the entire application's visual identity and UI/UX decisions.**

Before implementing any UI:

1. Read DESIGN.md.
2. Understand the color palette and design tokens.
3. Follow typography, spacing, layout, and component guidelines.
4. Reuse existing design patterns.
5. Review the final implementation against DESIGN.md.

Never invent a different visual identity.

Monitoring SPPG must maintain its established visual identity:

**Modern Identity · Digital Trust · Forest Technology**

The interface should feel professional, reliable, modern, and approachable.

### Bahasa Antarmuka / UI Copy (CRITICAL)

Semua teks yang dilihat pengguna (landing page, tombol, label status, form, FAQ, pesan error, metadata) ditulis dalam Bahasa Indonesia sehari-hari. Tulis apa yang dialami staf SPPG, bukan cara sistem dibangun. Istilah teknis hanya boleh ada di kode, nama file, komentar internal, dan dokumen engineering; jangan sampai bocor ke UI.

Aturan:

- Sebut pengguna sebagai "Anda" atau "staf". Hindari "pengguna", "aktor", "entitas", atau "end user".
- Pakai kata kerja biasa: "memeriksa", "mencatat", "mengirim", "menyimpan", "menghapus", "menampilkan". Hindari kata benda abstrak yang terdengar resmi seperti "verifikasi", "autentikasi", "implementasi", "integrasi", "otomatisasi", "transformasi", dan "biometrik".
- Di teks UI, sebut pihak yang memeriksa dan memutuskan sebagai "sistem", walaupun di kode dan dokumen ini disebut backend. Jangan tampilkan istilah "backend", "server", "API", "endpoint", "payload", "request", "response", "database", "query", "state", atau nama library/framework di UI.
- Sebut "data wajah" atau "foto wajah", bukan "biometrik", "data biometrik", atau "templat biometrik".
- Untuk penyimpanan, tulis "di browser" atau "di perangkat ini", bukan "localStorage", "sessionStorage", "cookie", "cache", atau "memori browser", kecuali memang perlu menyebut nama teknis untuk menjelaskan cara menghapus data.
- Gunakan istilah pekerjaan sehari-hari: "kamera", "izin kamera", "foto", "wajah", "kehadiran", "hadir", "terlambat", "izin", "cuti". Ganti "face enrollment" menjadi "pendaftaran wajah", "facial recognition" menjadi "pencocokan wajah", dan "verification" menjadi "pemeriksaan".
- Label status harus langsung dimengerti staf, misalnya "Sedang diperiksa", "Sudah tercatat", "Belum tercatat", atau "Perlu diulang". Hindari "diproses backend", "status verifikasi", "pending", atau "rejected".
- Pesan error menjelaskan apa yang terjadi dan apa yang bisa dilakukan berikutnya dengan kalimat biasa. Jangan bocorkan kode HTTP, stack trace, nama field, token, atau detail teknis.
- Jangan pakai nada pemasaran AI: "solusi cerdas", "berbasis AI", "seamless", "terdepan", "revolusioner", "mengubah cara kerja", atau "transformasi digital". Sebut fungsi konkretnya.
- Jangan memakai tanda pisah panjang (em dash) di teks UI.
- Sebelum menulis atau mengubah UI copy, baca `.opencode/skills/antislop/SKILL.md` dan `.opencode/skills/antislop-copywriting/SKILL.md`.

Contoh penggantian:

| Jangan tampil di UI                                                    | Tulis di UI                                    |
| ---------------------------------------------------------------------- | ---------------------------------------------- |
| Backend memverifikasi identitas wajah                                  | Sistem mencocokkan foto wajah dengan data staf |
| Templat biometrik tidak disimpan di localStorage maupun sessionStorage | Foto dan data wajah tidak disimpan di browser  |
| Gambar dikirim ke endpoint backend                                     | Foto dikirim ke sistem Monitoring SPPG         |
| Verifikasi gagal, silakan ulangi                                       | Wajah belum cocok. Coba ambil foto lagi        |
| Status kehadiran: pending                                              | Kehadiran: sedang diperiksa                    |

---

## 4. Next.js Architecture

Use Next.js App Router.

### Server Components

- Prefer Server Components by default.
- Use server-side rendering and data fetching where appropriate.
- Keep client-side JavaScript minimal.
- Avoid unnecessary "use client" directives.

### Client Components

Use Client Components for:

- Camera access and video preview.
- Browser APIs.
- Interactive forms.
- React state and event handlers.
- TanStack Query hooks.
- Interactive attendance interfaces.

Keep client-side components isolated and focused.

### Routing

Follow Next.js App Router conventions.

Use appropriate:

- layouts
- pages
- loading states
- error boundaries
- route handlers
- route groups

Do not place all application logic inside page components.

---

## 5. Camera & Face Enrollment

This is one of the core features of Monitoring SPPG.

### Camera Access

Use the browser MediaDevices API when implementing camera functionality.

Rules:

- Request camera permission through an explicit user interaction.
- Use appropriate video constraints.
- Handle camera permission denial.
- Handle unavailable cameras.
- Handle camera initialization failures.
- Provide clear camera status indicators.
- Stop media tracks when the camera component is unmounted or the camera is no longer needed.
- Avoid leaving unnecessary camera streams running in the background.
- Do not assume a camera is available.

Camera functionality must be implemented in Client Components.

### Face Capture

The enrollment workflow should support:

1. Camera initialization.
2. Live video preview.
3. Face positioning guidance.
4. Capture action.
5. Captured image preview.
6. Capture confirmation.
7. Submission to the backend.
8. Registration result feedback.

Do not automatically submit captured images without the appropriate user confirmation and product requirements.

### Face Enrollment Rules

- Distinguish capturing a face from successfully registering a face.
- Display clear loading and processing states.
- Display meaningful success and error messages.
- Allow users to retry failed captures.
- Avoid duplicate submissions.
- Validate the request before sending it to the backend.
- Follow the backend API contract.
- Never fabricate a successful enrollment result.

### Camera UI States

Support the following states:

- Idle
- Requesting Permission
- Initializing Camera
- Camera Ready
- Capturing
- Preview
- Uploading
- Processing
- Registration Successful
- Registration Failed
- Camera Error

Use explicit state transitions when the workflow becomes complex.

---

## 6. Face Recognition & Biometric Data Security

Facial images and biometric templates must be treated as sensitive data.

### Security Principles

- Collect biometric data only for clearly defined application purposes.
- Provide appropriate user information and consent workflows.
- Use HTTPS for deployed API communication.
- Never expose secrets or internal recognition credentials to the frontend.
- Do not store facial images or biometric templates in localStorage or sessionStorage.
- Do not log raw facial images or biometric templates.
- Restrict access to biometric data.
- Apply server-side authorization.
- Follow the project's defined retention and deletion policies.
- Avoid retaining unnecessary captured images.
- Never trust client-provided recognition results.
- Validate all recognition and enrollment requests on the backend.

### Recognition Rules

- Do not invent recognition thresholds.
- Do not invent liveness detection capabilities.
- Do not assume successful image capture means a successful identity match.
- Use the backend's actual recognition response.
- Display recognition confidence only when the backend explicitly provides a defined value and its interpretation.
- Keep recognition processing separate from UI presentation.
- Provide an appropriate fallback for failed or unavailable recognition.

The frontend must not independently determine identity based on unverified client-side assumptions.

---

## 7. Attendance Management

Attendance is another core application domain.

When implementing attendance features:

- Use actual backend data.
- Distinguish attendance status from face verification status.
- Handle duplicate or repeated submission scenarios according to backend rules.
- Display attendance timestamps consistently.
- Handle timezone appropriately.
- Support loading, empty, error, and success states.
- Use pagination for large attendance datasets when appropriate.

Possible attendance statuses include:

- Present
- Late
- Absent
- Pending
- Rejected

Only implement statuses supported by the backend and product requirements.

Do not fabricate attendance records or statistics.

---

## 8. TanStack Query

Use TanStack Query for client-side server-state management.

### Rules

- useQuery for data fetching.
- useMutation for enrollment and attendance submissions.
- Use consistent query keys.
- Handle loading and error states.
- Invalidate related queries after successful mutations.
- Avoid unnecessary refetching.
- Do not duplicate server state in React Context.

Example query keys:

- ['attendance']
- ['attendance', 'list', filters]
- ['attendance', attendanceId]
- ['users']
- ['users', userId]
- ['face-enrollment', userId]

Use query keys that reflect actual API resources.

### API Integration (Axios)

Axios is the standard HTTP client for this project. Use it through a single, configured, typed client and follow the rules below.

#### Single Shared Client

- Create one configured Axios instance in `src/lib/axios.ts` (or `src/services/http/client.ts`) and export it.
- Set `baseURL` from a validated environment variable (for example `NEXT_PUBLIC_API_BASE_URL` for browser requests and a server-only variable when the backend URL must stay private).
- Set an explicit `timeout` (for example 15–30 seconds, shorter for interactive actions) and explicit default headers.
- Never call the global `axios` object from components, hooks, or feature services. Always import the shared instance.
- Validate environment variables with Zod in `src/lib/env.ts` and fail fast when required configuration is missing.
- Do not create a new Axios instance per request or per component.

#### Request and Response Typing

- Type every request and response explicitly, for example `api.get<Attendance[]>('/attendance')`.
- Define API contracts in the feature's `types.ts` or `schemas/` and reuse them. Do not duplicate response shapes.
- Access `response.data` explicitly and never rely on implicit `any`.
- Validate untrusted or unstable payloads with Zod at the boundary, then map them to domain types.
- Services must return typed domain data, not raw `AxiosResponse` objects.

#### Interceptors

- Use a request interceptor only for cross-cutting concerns: authentication, correlation/request IDs, locale headers, and similar.
- Use a response interceptor only for cross-cutting concerns: error normalization, centralized 401/403 handling, and global session-expiry behavior.
- Keep feature-specific business logic out of interceptors. They must stay predictable and testable.
- Guard browser-only APIs (`window`, `document`, storage) so the same client remains safe in server contexts.
- Never log request/response bodies containing biometric data, tokens, passwords, or PII. Never log full Axios error configs that include `Authorization` headers.

#### Authentication and Secrets

- Prefer httpOnly, Secure, SameSite cookies for session tokens. Use `withCredentials: true` only when the backend contract requires cookies.
- Do not store access tokens, refresh tokens, facial images, or biometric templates in `localStorage` or `sessionStorage`.
- Never hardcode secrets, API keys, or internal recognition credentials in client code or `NEXT_PUBLIC_*` variables.
- Handle 401/403 centrally and deterministically (redirect, refresh, or surface an auth error) without creating infinite retry loops.
- When the browser must not see the backend URL or credentials, proxy requests through a Next.js Route Handler and keep secrets server-side.

#### Error Handling

- Normalize every failure into one typed error shape (for example `ApiError`) via a response interceptor, covering network errors, timeouts, HTTP status codes, and backend error payloads.
- Distinguish cancelled requests from real failures and never surface a cancellation as an error to the user.
- Preserve safe backend error codes/messages when available; otherwise show a generic, user-facing message.
- Do not automatically retry non-idempotent requests such as face enrollment or attendance submission. Any retry must be explicit, bounded, and limited to idempotent requests (typically GET).
- Never swallow errors. Rethrow or map them so TanStack Query can handle loading, error, and retry states correctly.

#### Cancellation and Uploads

- Pass TanStack Query's `signal` through to Axios (`signal`) so stale requests are cancelled when filters change or components unmount.
- For face image uploads, use `FormData` and let the browser set the multipart boundary. Do not manually set `Content-Type: multipart/form-data`.
- Send biometric data only to the approved backend endpoint. Never send it to third-party or analytics endpoints.
- Optimize upload size only within backend requirements; never sacrifice capture quality for premature optimization.

#### Organization

- Keep endpoint functions in feature `services/` (for example `features/face-enrollment/services/enrollment-api.ts`).
- TanStack Query hooks call services; components never call Axios directly.
- Centralize base URL, headers, interceptors, and error mapping. Avoid scattering request configuration across the codebase.
- Keep query keys aligned with the actual API resources and invalidate them after successful mutations.

---

## 9. Zod & Validation

Use Zod when runtime validation is necessary.

Recommended use cases:

- Enrollment request validation.
- Form validation.
- API request validation.
- Environment variable validation.
- External data validation.

Rules:

- Reuse schemas when appropriate.
- Infer TypeScript types using z.infer.
- Validate untrusted input at system boundaries.
- Keep frontend and backend validation responsibilities distinct.
- Never rely exclusively on frontend validation for security.

---

## 10. Component Architecture

Use shadcn/ui as the primary component foundation.

Use Lucide React for icons.

### Component Guidelines

- Build reusable components.
- Keep components focused.
- Separate presentation from business logic when appropriate.
- Extract complex logic into custom hooks.
- Avoid unnecessarily large components.
- Reuse existing components before creating new ones.

### Suggested Shared Components

- CameraPreview
- CameraPermission
- FaceCaptureFrame
- FaceEnrollmentCard
- EnrollmentStatus
- VerificationStatus
- AttendanceStatusBadge
- AttendanceTable
- AttendanceSummary
- DashboardCard

These are suggestions, not mandatory components. Create them only when required.

---

## 11. TypeScript

- Use TypeScript throughout the application.
- Avoid any.
- Prefer explicit types.
- Use unknown for genuinely unknown data.
- Avoid unnecessary type assertions.
- Reuse shared types.
- Keep API contracts clearly defined.
- Type Axios request and response bodies explicitly (for example `api.get<Attendance[]>`) and never rely on implicit `any`.

Use descriptive naming conventions.

---

## 12. Folder Structure

Follow the existing architecture.

For new projects, prefer a feature-oriented structure.

Suggested:

src/
├── app/
│ ├── (auth)/
│ ├── (dashboard)/
│ ├── api/
│ └── layout.tsx
│
├── components/
│ ├── ui/
│ ├── shared/
│ └── layout/
│
├── features/
│ ├── face-enrollment/
│ │ ├── components/
│ │ ├── hooks/
│ │ ├── services/
│ │ ├── schemas/
│ │ └── types.ts
│ │
│ ├── attendance/
│ │ ├── components/
│ │ ├── queries.ts
│ │ ├── mutations.ts
│ │ └── types.ts
│ │
│ └── users/
│
├── hooks/
├── lib/
│ ├── axios.ts # shared Axios instance + interceptors
│ └── env.ts # validated environment variables
├── services/
│ ├── http/
│ │ ├── client.ts # optional Axios factory/configuration
│ │ └── errors.ts # normalized ApiError mapping
│ └── ...
├── schemas/
├── types/
└── constants/

Do not force this structure onto an existing project.

---

## 13. Accessibility

- Use semantic HTML.
- Provide accessible labels.
- Support keyboard navigation.
- Maintain visible focus states.
- Use appropriate ARIA attributes.
- Provide meaningful feedback for camera errors.
- Do not rely exclusively on colors to communicate status.
- Respect reduced-motion preferences.

Camera workflows must provide readable instructions and clear controls.

---

## 14. Responsive Design

Support:

- Mobile
- Tablet
- Desktop
- Large Desktop

Camera interfaces must adapt to smaller screens.

Rules:

- Avoid horizontal overflow.
- Maintain appropriate camera aspect ratios.
- Keep capture controls accessible.
- Ensure preview images fit the available viewport.
- Adapt navigation for mobile.
- Maintain readable text and comfortable touch targets.

---

## 15. Performance

- Minimize unnecessary Client Components.
- Avoid unnecessary re-renders.
- Stop unused camera streams.
- Avoid unnecessary image conversions.
- Optimize image upload sizes when compatible with backend requirements.
- Use pagination for large datasets.
- Avoid unnecessary dependencies.
- Use memoization only when beneficial.

Do not sacrifice capture quality or backend requirements for premature optimization.

---

## 16. Error Handling

Handle:

- Camera permission denied.
- No camera available.
- Camera initialization failure.
- Capture failure.
- Invalid enrollment request.
- Network failure.
- Request timeout.
- Cancelled or superseded request.
- Backend processing failure.
- Recognition failure.
- Unauthorized or forbidden requests (401/403).
- Validation failure (422).
- Unexpected server errors (5xx).

Normalize API failures through the shared Axios error interceptor into a typed `ApiError`, then map them to understandable user-facing messages. Do not expose raw stack traces, internal URLs, or backend internals.

Show understandable user-facing messages that follow the Bahasa Antarmuka rules in Section 3. Do not expose technical terms such as backend, endpoint, token, localStorage, or sessionStorage in the UI.

Never silently swallow errors.

Never claim an operation succeeded unless the backend confirms it.

---

## 17. Development Workflow

For every task:

### Step 0: Clarify

- If the request is ambiguous, incomplete, or can reasonably be interpreted in more than one way, do **not** build, generate, or modify anything yet.
- Ask clarifying questions first and wait for the user's answer before implementing.
- Treat a request as ambiguous when, for example:
  - The goal, scope, or expected outcome is unclear.
  - Multiple implementations or designs are equally plausible.
  - The API contract, data model, or business rule is missing or undefined.
  - UI behavior, copy, or workflow details are unspecified.
  - It is unclear which files, features, or environments are affected.
- Ask focused questions (ideally with concrete options) instead of guessing.
- Do not silently pick an interpretation and start coding.
- Answering questions, explaining code, or reviewing existing code does not require clarification.
- Proceed without asking only when the intent is unambiguous or the user explicitly says to use best judgment.

### Step 1: Inspect

- Inspect the project structure.
- Read package.json.
- Read relevant existing files.
- Inspect API contracts.
- Read DESIGN.md for UI-related work.

### Step 2: Plan

- Understand the requirement.
- Identify affected files.
- Reuse existing patterns.
- Identify security and edge-case considerations.

### Step 3: Implement

- Follow the established architecture.
- Keep changes focused.
- Use existing dependencies.
- Follow DESIGN.md.
- Maintain backward compatibility where possible.

### Step 4: Verify

- Run TypeScript checks.
- Run lint.
- Run relevant tests.
- Run production build when appropriate.
- Verify camera lifecycle for camera-related changes.
- Verify responsive layouts for UI-related changes.
- Verify Axios error normalization, request cancellation, and loading/error states for API-related changes.
- Read every visible string against the Bahasa Antarmuka rules in Section 3: plain Bahasa Indonesia, no terms like backend, biometrik, localStorage, sessionStorage, endpoint, token, or API.
- Confirm no secrets, tokens, or biometric payloads are logged or persisted in browser storage.

### Step 5: Report

Summarize:

- Implemented functionality.
- Modified files.
- Dependencies added.
- Verification performed.
- Known limitations.

Never claim tests passed without actually running them.

---

## 18. Non-Negotiable Rules

1. DESIGN.md is the visual source of truth.
2. Security and privacy of biometric data are critical.
3. Never fabricate face recognition results.
4. Never assume capture equals enrollment success.
5. Prefer Server Components unless client functionality is necessary.
6. Use TypeScript throughout.
7. Use shadcn/ui for UI primitives.
8. Use TanStack Query for client-side server state.
9. Use Axios with a single shared, typed client for all backend API communication.
10. Use Zod when runtime validation is necessary.
11. Use Lucide React for icons.
12. Reuse existing architecture and dependencies.
13. Never expose sensitive information to the frontend.
14. Never claim successful verification without evidence.
15. Ask for clarification when API contracts or business rules are missing.
16. Never build or generate code from an ambiguous request. Ask clarifying questions first and wait for the answer.
17. All user-facing copy follows the Bahasa Antarmuka rules in Section 3; technical terms stay in code and engineering docs only.

**Build Monitoring SPPG as a reliable operational monitoring platform for SPPG, not merely a collection of dashboard pages.**

<!-- antislop:start -->

## antislop

For UI, copy, people, mobile layout, code comments, or a pixel clone from a reference, read these installed skill files directly (use these paths even if a same-named global skill exists):

- Core filter, UI, copy, or code comments: `antislop`: `.opencode/skills/antislop/SKILL.md`
- UI / visual: `antislop-ui`: `.opencode/skills/antislop-ui/SKILL.md`
- Copy & text: `antislop-copywriting`: `.opencode/skills/antislop-copywriting/SKILL.md`
- People: `antislop-human`: `.opencode/skills/antislop-human/SKILL.md`
- Mobile / responsive: `antislop-layoutmobile`: `.opencode/skills/antislop-layoutmobile/SKILL.md`
- Code comments: `antislop-code`: `.opencode/skills/antislop-code/SKILL.md`
- Pixel clone or measured design spec: `antislop-pixel`: `.opencode/skills/antislop-pixel/SKILL.md`
Before starting UI, web, copy, or code comment work, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice. For a task with no UI, copy, interface, or comment surface, do not load or apply antislop and do not ask the mode question.
Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.
If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.
To update antislop later: `npx antislop-ai --update`, or run `npx antislop-ai` and pick Overwrite them.
<!-- antislop:end -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
