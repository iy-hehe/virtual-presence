# DESIGN.md

# Monitoring SPPG Design System

## 1. Product Identity

Product: Monitoring SPPG

Design Direction:

**Modern Identity · Digital Trust · Forest Technology**

Monitoring SPPG is a web-based operational monitoring platform for SPPG (Satuan Pelayanan Pemenuhan Gizi). Its first implemented module is staff attendance with facial verification; additional monitoring modules will be introduced progressively.

Its interface must communicate:

- Trust
- Professionalism
- Accuracy
- Security
- Clarity
- Modern technology
- Ease of use

The application should feel like a professional identity and attendance platform.

It should not look like a generic admin dashboard or an experimental AI application.

### Visual Personality

- Clean and structured.
- Professional and approachable.
- Modern but timeless.
- Premium without unnecessary decoration.
- Technology-driven without looking futuristic or overwhelming.

The visual identity should be consistent across all application modules.

---

## 2. Brand Color Palette

### Primary Brand Colors

| Name | Hex | Purpose |
|---|---|---|
| Deep Forest | #092328 | Primary brand identity |
| Forest Green | #12544F | Secondary brand |
| Forest Accent | #2A835F | Brand green for highlights |
| Forest Moss | #1B6B60 | Elevated dark surfaces (derived) |
| Soft Leaf | #8BBB92 | Signature accent |

### Supporting Colors

| Name | Hex | Purpose |
|---|---|---|
| Leaf Mist | #C7DED0 | Muted text on dark, subtle accents |
| Leaf Tint | #D7E9DC | Soft accent surfaces |
| Ivory | #F7FAF7 | Main application background |
| Charcoal | #14231F | Primary text |

### Functional Colors

| Name | Hex | Purpose |
|---|---|---|
| Emerald | #16A36A | Verified / Success |
| Amber | #D69B39 | Pending / Warning |
| Red | #D9534F | Failed / Error |
| Blue | #4386B9 | Camera / Information |

Functional colors must be used consistently.

Do not use functional colors as random decorative accents.

### Neutral Colors

| Name | Hex | Purpose |
|---|---|---|
| White | #FFFFFF | Cards and surfaces |
| Soft Gray | #EDF4EF | Secondary backgrounds |
| Border | #DBE7DF | Borders and dividers |
| Muted Text | #5F7268 | Secondary text |
| Dark Border | #1B4A43 | Dark-mode borders |

---

## 3. Color Application

### Light Theme

Recommended default theme.

- Application background: Ivory.
- Main content surfaces: White.
- Sidebar: Deep Forest.
- Primary buttons: Deep Forest.
- Primary button text: White.
- Secondary actions: Leaf Tint.
- Heading text: Deep Forest.
- Body text: Charcoal.
- Supporting text: Muted Text.
- Borders: Border.

### Dark Theme

- Background: Deep Forest.
- Main surfaces: Forest Green.
- Elevated surfaces: Forest Moss.
- Primary text: Ivory.
- Secondary text: Leaf Mist.
- Accent: Soft Leaf.
- Borders: Dark Border.

### Functional Usage

**Success**
- Verified identity.
- Successful enrollment.
- Successful attendance.
- Completed operations.

**Warning**
- Pending registration.
- Incomplete information.
- Camera permission requirements.
- Attention-required states.

**Error**
- Failed face verification.
- Failed capture.
- Camera errors.
- Invalid requests.

**Information**
- Camera initialization.
- Processing information.
- Helpful instructions.
- General system notifications.

Always pair status colors with readable labels or icons.

---

## 4. Typography

Typography should feel modern, professional, and highly readable.

### Preferred Fonts

- Headings: Manrope.
- Body: Inter.
- Alternative: Geist Sans.

Use existing project fonts when appropriate.

### Typography Scale

| Element | Size | Weight |
|---|---|---|
| Display | 48-56px | 700 |
| H1 | 36-40px | 700 |
| H2 | 28-32px | 600 |
| H3 | 22-24px | 600 |
| H4 | 18-20px | 600 |
| Body Large | 16-18px | 400 |
| Body | 14-16px | 400 |
| Small | 12-13px | 400 |
| Caption | 11-12px | 500 |

Use clear hierarchy and comfortable line heights.

Avoid excessively large headings and decorative typography.

---

## 5. Layout & Application Structure

The interface should have a consistent application shell.

### Desktop Application

Recommended structure:

- Sidebar navigation.
- Top navigation or page header.
- Main content area.
- Consistent page container.
- Optional contextual actions.

The sidebar should use Deep Forest as its primary surface.

Navigation text should use Ivory or Leaf Mist.

Active navigation should use a subtle Leaf Tint background or indicator.

### Main Content

- Use generous but controlled whitespace.
- Keep content aligned.
- Maintain consistent page padding.
- Use clear page headings.
- Group related information logically.
- Avoid unnecessary full-width components.

### Spacing

Use a 4px-based spacing system.

4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px.

---

## 6. Dashboard Design

The dashboard should prioritize useful attendance information.

### Recommended Elements

- Total attendance.
- Present employees.
- Late employees.
- Absent employees.
- Recent attendance activity.
- Attendance trends.
- Quick access to important workflows.

### Dashboard Rules

- Use cards with subtle borders.
- Avoid excessive shadows.
- Keep statistics readable.
- Use semantic status colors.
- Avoid unnecessary charts.
- Do not fabricate statistics or placeholder data in production interfaces.

Charts should prioritize clarity over decoration.

---

## 7. Face Enrollment Interface

Face enrollment is one of the primary application workflows.

Its interface must communicate clear instructions and confidence.

### Visual Direction

The enrollment page should feel focused and distraction-free.

Use:
- Ivory background.
- White enrollment card.
- Deep Forest primary actions.
- Soft Leaf supporting accents.
- Blue for camera information.
- Emerald for successful enrollment.
- Red for errors.

### Camera Preview

The camera preview is the primary visual element.

Requirements:

- Display a clear live camera preview.
- Use a consistent aspect ratio.
- Provide a subtle face positioning frame.
- Use an unobtrusive border.
- Keep controls close to the preview.
- Avoid unnecessary decorations around the camera.

### Face Positioning

Use a subtle visual guide to help users position their face.

The guide should:
- Have sufficient contrast.
- Be visually centered.
- Avoid obstructing the face.
- Provide clear positioning instructions.
- Use different visual states when appropriate.

### Enrollment Workflow

The interface should visually communicate:

1. Introduction.
2. Camera permission.
3. Camera initialization.
4. Face positioning.
5. Image capture.
6. Image preview.
7. Registration submission.
8. Processing.
9. Success or failure.

### Enrollment States

| State | Visual Treatment |
|---|---|
| Idle | Neutral |
| Permission Required | Blue |
| Camera Initializing | Blue |
| Camera Ready | Forest |
| Capturing | Blue |
| Preview | Leaf Tint |
| Processing | Blue |
| Success | Emerald |
| Failed | Red |
| Camera Error | Red |

Always display a clear status label.

Do not communicate success solely through a green indicator.

---

## 8. Attendance Verification Interface

Attendance verification is distinct from face enrollment.

The experience should be optimized for quick and understandable interactions.

### Recommended Workflow

1. Open attendance page.
2. Initialize camera.
3. Position face.
4. Capture or submit according to the actual backend workflow.
5. Wait for verification.
6. Display the result.
7. Display attendance confirmation when accepted by the backend.

### Visual Feedback

**Verified**
- Emerald status indicator.
- Clear success message.
- Attendance time when confirmed by the backend.

**Verification Failed**
- Red status indicator.
- Clear explanation.
- Retry action when supported.

**Processing**
- Blue information indicator.
- Subtle loading animation.
- Clear processing message.

Never display an attendance confirmation before receiving the appropriate backend confirmation.

---

## 9. Attendance Tables & History

Attendance data must be easy to scan.

### Table Guidelines

- Clear column labels.
- Consistent row heights.
- Subtle dividers.
- Readable timestamps.
- Properly aligned values.
- Responsive behavior.
- Appropriate pagination.

Use semantic status badges.

Avoid overly colorful tables.

### Filters

Use clean and compact filters.

Possible filters:
- Date range.
- Employee.
- Attendance status.
- Department.

Only display filters relevant to the actual implemented functionality.

---

## 10. Component Design

Use shadcn/ui as the primary UI component library.

### Buttons

Primary:
- Deep Forest background.
- White text.
- Forest Green hover.

Secondary:
- Leaf Tint background.
- Deep Forest text.

Outline:
- Transparent background.
- Deep Forest border and text.

Destructive:
- Semantic red.

### Cards

- White background.
- Subtle border.
- 12px radius.
- Consistent internal padding.

### Inputs

- White background.
- Subtle border.
- Clear labels.
- Forest focus ring.
- Readable error messages.

### Badges

Use restrained semantic backgrounds.

- Success: Soft green.
- Warning: Soft amber.
- Error: Soft red.
- Information: Soft blue.
- Neutral: Soft gray.

### Dialogs

- Clear titles.
- Concise descriptions.
- Consistent spacing.
- Accessible focus management.
- Obvious primary and secondary actions.

---

## 11. Iconography

Use Lucide React.

Preferred sizes:

- 16px for compact controls.
- 18px for navigation.
- 20px for standard actions.
- 24px for prominent actions.

Use consistent stroke widths.

Avoid mixing icon libraries.

Avoid emoji as replacements for functional icons.

Use camera, scan, shield-check, users, calendar-check, clock, and chart-related icons where semantically appropriate.

---

## 12. Imagery & Camera Elements

Photography should be minimal and functional.

The camera preview itself is a core interface element, not a decorative image.

Rules:

- Keep camera previews clear.
- Maintain appropriate aspect ratios.
- Avoid unnecessary overlays.
- Avoid visual effects that interfere with face visibility.
- Keep capture controls accessible.
- Do not apply decorative filters to captured faces.
- Preserve the actual image quality required by the backend.

---

## 13. Motion & Micro-interactions

Use subtle and purposeful animations.

Suggested durations:

- Micro interactions: 120-180ms.
- Standard transitions: 180-250ms.
- Larger transitions: 250-350ms.

Suitable interactions:

- Button hover.
- Camera initialization indicator.
- Capture feedback.
- Processing indicator.
- Status transitions.
- Dialog transitions.

Avoid unnecessary bouncing, excessive motion, and distracting animations.

Respect reduced-motion preferences.

---

## 14. Responsive Design

Support:

- Mobile: 320px-639px.
- Tablet: 640px-1023px.
- Desktop: 1024px-1439px.
- Large Desktop: 1440px+.

### Responsive Rules

- Mobile-first approach.
- Avoid horizontal overflow.
- Adapt navigation for mobile.
- Stack cards when appropriate.
- Maintain readable typography.
- Keep important actions accessible.
- Make camera preview fit the available viewport.
- Ensure capture controls are comfortable to use on touch screens.

Do not simply shrink desktop interfaces.

Design each breakpoint intentionally.

---

## 15. Accessibility

- Use semantic HTML.
- Maintain sufficient color contrast.
- Provide accessible labels.
- Support keyboard navigation.
- Keep visible focus states.
- Use accessible dialogs.
- Do not rely exclusively on color.
- Respect reduced-motion settings.
- Provide clear camera permission instructions.
- Ensure camera-related errors are understandable.

---

## 16. CSS Design Tokens

Use CSS variables as the foundation of the design system.

```css
:root {
  /* Brand greens */
  --forest: #092328;
  --forest-secondary: #12544F;
  --forest-accent: #2A835F;
  --forest-moss: #1B6B60;

  /* Accent */
  --leaf: #8BBB92;
  --leaf-mist: #C7DED0;
  --leaf-tint: #D7E9DC;

  /* Surfaces */
  --ivory: #F7FAF7;
  --white: #FFFFFF;
  --soft-gray: #EDF4EF;

  /* Typography */
  --charcoal: #14231F;
  --muted-text: #5F7268;

  /* Borders */
  --border: #DBE7DF;
  --dark-border: #1B4A43;

  /* Functional */
  --success: #16A36A;
  --warning: #D69B39;
  --destructive: #D9534F;
  --info: #4386B9;
}
```

Map these tokens into the installed Tailwind CSS and shadcn/ui theme architecture.

Preserve existing project conventions.

---

## 17. Design Anti-Patterns

Avoid:

- Excessive gradients.
- Excessive glassmorphism.
- Random colors outside the design system.
- Excessive shadows.
- Excessively rounded cards.
- Unnecessary decorative illustrations.
- Generic AI-generated dashboard patterns.
- Low-contrast text.
- Overly futuristic biometric effects.
- Unnecessary neon green.
- Distracting camera overlays.
- Excessive animations.
- Inconsistent spacing.
- Unnecessary visual complexity.

The application should look trustworthy and professional rather than experimental.

---

## 18. Design Consistency Rules

These rules are mandatory for AI coding agents.

1. Read this document before implementing UI.
2. Deep Forest and Soft Leaf are the primary brand identity.
3. Use functional colors according to their defined purposes.
4. Maintain consistent visual patterns across all pages.
5. Use shadcn/ui as the primary component foundation.
6. Follow the established typography and spacing system.
7. Prioritize readability and accessibility.
8. Keep camera workflows visually focused.
9. Distinguish face enrollment from attendance verification.
10. Never sacrifice usability for decorative aesthetics.

**Final Design Principle:**

Monitoring SPPG should feel like a reliable operational monitoring platform for SPPG.

Every interface must communicate clarity, trust, and professionalism through its forest-inspired identity, soft leaf accents, functional status colors, and carefully structured interactions.