# Design System Specification: Architectural Clarity & Legal Precision

## 1. Overview & Creative North Star: "The Digital Jurist"

This design system moves beyond the utility of standard SaaS to create a high-end, editorial environment for legal process management. The Creative North Star is **"The Digital Jurist"**—a philosophy that mirrors the qualities of a premium law firm: authoritative, meticulously organized, and quietly sophisticated.

Instead of a rigid, boxed-in grid, we utilize **Intentional Asymmetry** and **Tonal Depth**. By breaking the "template" look with generous white space and overlapping "frosted" layers, we signal to the user that this is not just a database, but a curated workspace built for high-stakes productivity.

## 2. Colors & Surface Architecture

We reject the "boxed" UI. The interface should feel like high-grade paper and glass, organized by light and shadow rather than harsh lines.

### The "No-Line" Rule

**1px solid borders are strictly prohibited for sectioning.** To define a new area, use a background shift.

- **Example:** A sidebar using `surface_container_low` (#f2f4f5) sitting against a `background` (#f8fafb) main stage. This creates a "soft edge" that feels integrated, not caged.

### Surface Hierarchy & Nesting

Treat the UI as a series of physical layers. Use the surface tiers to create natural elevation:

1. **Level 0 (Base):** `background` (#f8fafb) - The canvas.
2. **Level 1 (Sections):** `surface_container` (#eceeef) - Broad groupings.
3. **Level 2 (Active Work):** `surface_container_lowest` (#ffffff) - High-focus cards and interaction areas.
4. **Level 3 (Overlays):** `surface_bright` (#f8fafb) with 60% opacity and `backdrop-blur(12px)` for a glassmorphism effect on floating navigation or modals.

### Signature Textures

Main CTAs and high-level headers should use a **Subtle Linear Gradient** (135°) from `primary` (#04656d) to `primary_container` (#2f7e86). This avoids the "flatness" of standard SaaS and adds a tactile, premium sheen.

## 3. Typography: Editorial Authority

We use the **Inter** font family exclusively, relying on dramatic scale shifts rather than font variety to create hierarchy.

- **Display (The Statement):** `display-md` (2.75rem) at Medium weight with -0.02em letter spacing. Reserved for dashboard welcomes or empty state prompts.
- **Headlines (The Anchor):** `headline-sm` (1.5rem) at SemiBold. Used for major case titles.
- **Body (The Content):** `body-md` (0.875rem) at Regular weight. Set with a generous line-height (1.6) to ensure legal documents remain readable during long review sessions.
- **Labels (The Metadata):** `label-sm` (0.6875rem) in All-Caps with +0.05em tracking. Use `on_surface_variant` (#3f484a) for secondary data like timestamps or case IDs.

## 4. Elevation & Depth

Depth is a tool for focus, not just decoration.

- **The Layering Principle:** Place a `surface_container_lowest` (Pure White) card on a `surface_container_low` section to create a soft, natural lift.
- **Ambient Shadows:** For floating elements (modals, dropdowns), use a multi-layered shadow: `0 4px 24px -2px rgba(4, 101, 109, 0.05), 0 12px 48px -4px rgba(0, 0, 0, 0.04)`. Note the teal tint in the shadow to maintain brand harmony.
- **The "Ghost Border" Fallback:** If a divider is essential for accessibility, use `outline_variant` (#bec8c9) at **15% opacity**. It should be felt, not seen.

## 5. Components & Interactions

### Buttons: The Signature Action

- **Primary:** 135° Gradient (`primary` to `primary_container`). `xl` (1.5rem / 24px) border-radius.
- **Secondary:** Ghost style. No background, `outline` color for text, with a `surface_container_high` hover state.
- **Sizing:** Padding 1.2rem (horizontal) x 0.7rem (vertical). Use the **3.5 (1.2rem)** spacing token for consistent inner breathing room.

### Cards & Lists: No-Divider Rule

Forbid the use of divider lines between list items. Instead, use the **1.5 (0.5rem)** spacing scale to separate items, and apply a subtle `surface_container_low` background on hover to define the interactive area.

### Case Status Chips

Use high-saturation background variants:

- **In Progress:** `primary_fixed` (#a4eff8) background with `on_primary_fixed` (#002023) text.
- **Urgent:** `error_container` (#ffdad6) background with `on_error_container` (#93000a) text.

### Interactive Input Fields

- **Base:** `surface_container_lowest` background, `xl` radius.
- **Focus State:** Instead of a thick border, use a 2px "glow" using `primary` at 20% opacity and a subtle shift in the background color to `surface_container`.

### Specialized Legal Components

- **The Document Previewer:** A "glass" container (`surface_bright` + blur) that sits atop the main interface, allowing the user to reference the dashboard while reviewing a brief.
- **Timeline Nodes:** Use the `tertiary` (#844d25) color for milestone markers to provide a sophisticated contrast to the teal-heavy environment.

## 6. Do’s and Don’ts

### Do:

- **Do** use asymmetrical spacing. A wider left margin (e.g., scale **8**) versus a tighter right margin (scale **5**) creates a modern, editorial look.
- **Do** use `xl` (24px) border radius for large containers and `lg` (16px) for inner components like buttons or inputs.
- **Do** utilize Lucide/Heroicons in "Light" or "Thin" weight (1.5px stroke) to maintain the minimal aesthetic.

### Don't:

- **Don't** use pure black (#000000). Use `on_surface` (#191c1d) for text to keep the interface feeling "high-end" and easy on the eyes.
- **Don't** cram information. If a view feels busy, increase the spacing from scale **4** to scale **6**.
- **Don't** use 100% opaque borders. Always use the "Ghost Border" rule if a container must be outlined.
