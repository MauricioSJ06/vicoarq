---
name: Industrial Precision
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#59413a'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#8d7168'
  outline-variant: '#e1bfb5'
  surface-tint: '#ac3400'
  primary: '#a83300'
  on-primary: '#ffffff'
  primary-container: '#cc4917'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb59d'
  secondary: '#00668a'
  on-secondary: '#ffffff'
  secondary-container: '#54c7ff'
  on-secondary-container: '#00516f'
  tertiary: '#5c5c5c'
  on-tertiary: '#ffffff'
  tertiary-container: '#757474'
  on-tertiary-container: '#fffcfb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd0'
  primary-fixed-dim: '#ffb59d'
  on-primary-fixed: '#390b00'
  on-primary-fixed-variant: '#832600'
  secondary-fixed: '#c4e7ff'
  secondary-fixed-dim: '#7bd0ff'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#004c69'
  tertiary-fixed: '#e4e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#474747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  technical-mono:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style

This design system embodies the intersection of structural engineering and architectural vision. The brand personality is **precise, industrial, and authoritative**, appealing to high-end commercial and residential clients who value technical excellence. 

The visual style is **Corporate / Modern** with a **Minimalist** foundation. It leverages a rigorous grid to reflect blueprints and structural beams. To prevent the interface from feeling cold, "Warm Orange" serves as a tactical accent for calls to action, while "Cyan Blue" highlights technical details. High-resolution imagery of polished concrete, exposed steel, and translucent glass should be used as background textures to ground the digital experience in the physical world of construction.

## Colors

The palette is driven by the contrast between energy and technology. 
- **Primary (Warm Orange):** Used exclusively for high-priority actions and brand-critical identifiers. It represents the energy of construction and heat.
- **Secondary (Cyan Blue):** Used for technical data, links, and secondary accents. It represents digital precision and blueprints.
- **Neutral (Charcoal Gray & Light Gray):** Charcoal is used for primary text and structural borders to provide weight. Light Gray is used for large surface areas to mimic the look of architectural drawings.
- **Surface:** Pure White is the primary canvas, ensuring maximum legibility and a clean, "unbuilt" space feel.

## Typography

The typography system uses a pairing of **Montserrat** for geometric, impactful headings and **Inter** for highly legible, neutral body text. 

Headlines should be set with tight tracking to feel solid and structural. Labels use uppercase styling with increased letter spacing to mimic the annotations found on architectural schematics. Avoid using serif fonts; the aesthetic must remain strictly modern and engineered.

## Layout & Spacing

The design system utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile. 

- **Structural Alignment:** All elements must align to a strict 8px baseline grid.
- **Breathability:** Large vertical gaps (Section Gaps) are used between major content blocks to convey a sense of scale and luxury.
- **Asymmetry:** Occasionally break the grid with large-scale typography or project images that bleed off the edge of the screen, suggesting that the "work" extends beyond the frame.

## Elevation & Depth

To maintain the industrial feel, depth is achieved through **Tonal Layers** and **Bold Borders** rather than soft shadows.

- **Layers:** Use Charcoal Gray backgrounds for "dark mode" sections to create a sense of being inside a studio or workshop.
- **Lines:** Use 1px solid lines in Charcoal or Cyan Blue to separate sections, mimicking the linework of a CAD drawing.
- **Transparency:** Use semi-transparent white overlays (glassmorphism) on top of construction site photography to keep text legible while maintaining visual context.
- **Shadows:** If used, shadows must be extremely sharp and minimal (low blur), used only to lift primary buttons from the surface.

## Shapes

The shape language is **strictly geometric and sharp**. 

Corners should remain at 0px to reflect the hard edges of steel beams, concrete blocks, and glass panes. Avoid rounded corners entirely unless they are part of a specific technical icon. Buttons, input fields, and image containers must be rectangular to reinforce the theme of "Precision."

## Components

### Buttons
- **Primary:** Warm Orange background, White text, 0px radius. Hover state transitions to a darker shade of orange.
- **Secondary:** Transparent background, 2px Charcoal border, Charcoal text.
- **Ghost/Technical:** Transparent background, Cyan Blue text with a thin underline.

### Cards
Cards should have no background or a very light gray background (#F5F5F5) with a 1px Charcoal border. Project cards should use full-width imagery with title overlays in Montserrat Bold.

### Input Fields
Strict rectangular boxes with 1px Charcoal borders. Labels should use the `label-caps` style above the field. Focus state changes border color to Cyan Blue.

### Technical Elements
Use "Blueprints" icons (thin stroke, Cyan Blue) for services and features. Progress bars and data visualizations should use the high-contrast relationship between Orange and Blue to denote active vs. completed phases of construction.

### Lists
Lists should be styled with custom square bullets in Warm Orange or as "Item Numbers" (e.g., 01, 02, 03) in technical-mono styling.