# Celebration Platform --- Full-Stack Product & Engineering Plan

**Document type:** Product Requirements Document (PRD) + Technical
Architecture + Delivery Plan\
**Status:** Planning baseline\
**Version:** 1.0\
**Last updated:** 3 December 2026

------------------------------------------------------------------------

## 1. Executive Summary

Build a full-stack platform that allows anyone to create a personalized,
interactive celebration website and share it through a unique URL.

A creator selects a celebration type, enters details about the
recipient, uploads photos, chooses music and visual effects, optionally
generates messages with AI, previews the result, and publishes it. The
recipient opens the generated URL without needing an account and
experiences a polished, mobile-friendly celebration.

The product is not intended to be only a greeting-card generator. It is
a **configuration-driven digital experience builder** with reusable
templates, an animation system, a media pipeline, and a public
celebration renderer.

### Product vision

> Turn a few details, photos, and a message into a memorable interactive
> celebration that can be shared with anyone.

### Primary outcomes

-   Make creating a celebration simple enough for a first-time user.
-   Give creators meaningful control without overwhelming them.
-   Deliver a polished experience on mobile, tablet, and desktop.
-   Support multiple celebration categories through reusable templates.
-   Keep published pages fast, secure, and reliable.
-   Make the platform extensible so new templates and effects do not
    require rebuilding the application.

------------------------------------------------------------------------

## 2. Goals, Non-Goals, and Success Criteria

### 2.1 Goals

1.  User registration, login, and account management.
2.  Multi-step celebration creation with autosave.
3.  Birthday, New Year, anniversary, wedding, friendship, graduation,
    and custom celebration types.
4.  Recipient, sender, date, relationship, language, and message fields.
5.  AI-assisted wishes, quotes, introductions, and photo captions.
6.  Upload and manage 5, 10, or 15 photos according to the selected
    plan.
7.  Per-image animation and caption configuration.
8.  Music selection, preview, volume, looping, and custom audio upload
    where permitted.
9.  Theme, typography, background, text, cursor, carousel, and
    celebration-effect controls.
10. Live preview before publishing.
11. Unique public URLs and optional privacy controls.
12. Creator dashboard, analytics, and admin management.
13. Responsive and accessible public celebration pages.
14. Freemium monetization capability, with payments introduced after the
    core experience is stable.

### 2.2 Non-goals for the first MVP

-   A general-purpose no-code website builder.
-   Arbitrary user-authored JavaScript or HTML.
-   Real-time multiplayer editing.
-   Native iOS or Android applications.
-   AI-generated video.
-   Custom domains for every free user.
-   Complex social networking or public user feeds.

These can be considered after validating the core product.

### 2.3 Success criteria

The MVP is successful when a user can complete the full journey without
developer assistance:

1.  Sign up.
2.  Create a celebration.
3.  Upload photos.
4.  Customize content and appearance.
5.  Preview the result.
6.  Publish it.
7.  Share the URL.
8.  Have another person open and experience it without logging in.

Suggested initial product metrics:

  -----------------------------------------------------------------------
  Metric                                                   Initial target
  ------------------------------ ----------------------------------------
  Successful creation-to-publish                                     70%+
  rate                           

  Public page initial load            Under 3 seconds on a typical mobile
                                                               connection

  Common cached API response                                 Under 300 ms

  Mobile layout defects                               No critical defects

  Failed media uploads                                           Below 2%

  Published page availability                       99.5%+ initial target

  Lighthouse performance               90+ target on representative pages
  -----------------------------------------------------------------------

These are targets to validate with real devices and production
monitoring, not guarantees.

------------------------------------------------------------------------

## 3. Users and Core User Journeys

### 3.1 User roles

  -----------------------------------------------------------------------
  Role                                Capabilities
  ----------------------------------- -----------------------------------
  Guest visitor                       View public or unlisted celebration
                                      pages; interact with permitted
                                      effects

  Registered creator                  Create, edit, preview, publish,
                                      unpublish, duplicate, and delete
                                      own celebrations

  Premium creator                     Access plan-specific limits,
                                      premium templates, and advanced
                                      options

  Administrator                       Manage users, templates, music
                                      catalog, moderation, subscriptions,
                                      and platform settings
  -----------------------------------------------------------------------

### 3.2 Creator journey

1.  Visit the landing page.
2.  Select **Create a Celebration**.
3.  Sign in or register if required.
4.  Select a celebration category and template.
5.  Enter the recipient and sender details.
6.  Generate or write the celebration message.
7.  Upload and arrange photos.
8.  Choose image animations and captions.
9.  Select music and visual effects.
10. Customize theme and page sections.
11. Preview on desktop and mobile.
12. Save as draft or publish.
13. Copy the URL or share it through available sharing options.

### 3.3 Recipient journey

1.  Open the shared URL.
2.  See a welcome or surprise screen.
3.  Tap **Open Your Surprise** or another clear start action.
4.  Music starts only after an intentional user interaction.
5.  Experience the hero section, wishes, photo memories, and effects.
6.  Interact with permitted carousel, gift, candle, or surprise
    elements.
7.  Reach the closing message.
8.  Optionally leave a wish or reaction if the creator enabled that
    feature.

### 3.4 Admin journey

1.  Sign in to the protected admin area.
2.  Review platform health and usage.
3.  Manage users and reported content.
4.  Create, edit, preview, publish, or retire templates.
5.  Manage approved music and animation presets.
6.  Review AI usage, storage usage, and payment status.
7.  Review analytics and operational errors.

------------------------------------------------------------------------

## 4. Celebration Categories and Template Strategy

The system should support categories through data and templates rather
than category-specific hardcoded pages.

### 4.1 Initial categories

  -----------------------------------------------------------------------
  Category                            Example content and effects
  ----------------------------------- -----------------------------------
  Birthday                            Birthday wishes, cake, candles,
                                      balloons, confetti

  New Year                            Countdown, fireworks, year
                                      transition, celebration message

  Anniversary                         Relationship memories, elegant
                                      transitions, romantic theme

  Wedding                             Couple photos, congratulations,
                                      floral effects

  Friendship                          Shared memories, humorous messages,
                                      friendship quotes

  Graduation                          Achievement message, milestone
                                      timeline, confetti

  Valentine's Day                     Romantic messages, hearts, photo
                                      memories

  Mother's Day                        Appreciation message, family
                                      memories

  Father's Day                        Appreciation message, family
                                      memories

  Congratulations                     Achievement-specific message and
                                      celebratory effects

  Farewell                            Memory timeline and closing wishes

  Welcome Home                        Welcome message and photo slideshow

  Baby Shower                         Soft themes, family messages,
                                      gentle effects

  Festival Wishes                     Festival-specific colors,
                                      decorations, and messages

  Custom                              Creator-defined title, message, and
                                      theme
  -----------------------------------------------------------------------

### 4.2 Template principles

-   A category may have multiple templates.
-   A template defines its sections, layout, supported effects, and
    design tokens.
-   The celebration document stores content and configuration, not
    executable code.
-   The renderer chooses the template and renders its supported
    sections.
-   Unsupported settings must be ignored safely or replaced with
    sensible defaults.
-   Templates must have version numbers so published celebrations do not
    unexpectedly break after a template update.

### 4.3 Suggested MVP templates

1.  Birthday --- Dreamy Pink.
2.  Birthday --- Royal Gold.
3.  Birthday --- Neon Party.
4.  New Year --- Fireworks Night.
5.  Anniversary --- Memories.
6.  Friendship --- Photo Story.

Start with a small set of polished templates rather than many incomplete
templates.

------------------------------------------------------------------------

## 5. Functional Requirements: Celebration Builder

The builder is the primary creator-facing product. It should use a clear
multi-step flow, a persistent save state, and an accessible preview.

### 5.1 Builder shell

The builder should include:

-   Progress indicator.
-   Current step title and short explanation.
-   Back and Continue controls.
-   Save status: Saving, Saved, or Save failed.
-   Preview action.
-   Exit action with unsaved-change protection.
-   Responsive layout.
-   Optional desktop live preview panel.
-   Mobile preview mode.

Recommended steps:

1.  Celebration type.
2.  Recipient and sender details.
3.  AI content and messages.
4.  Photos and captions.
5.  Music.
6.  Theme and layout.
7.  Animations and effects.
8.  Privacy and publishing.

### 5.2 Step 1 --- Celebration type

Requirements:

-   Display category cards with a preview image or illustration.
-   Explain the type briefly.
-   Allow the user to choose a template after selecting a category.
-   Show which templates are free or premium.
-   Save the selected category and template.
-   Allow the user to change the category before publishing, with a
    warning if the new category does not support some selected settings.

### 5.3 Step 2 --- Basic information

Suggested fields:

  -----------------------------------------------------------------------
  Field                   Required                Notes
  ----------------------- ----------------------- -----------------------
  Celebration title       Yes                     Example: Happy Birthday

  Recipient name          Yes                     Name shown in the
                                                  experience

  Sender name             Optional                Example: From Sunny

  Celebration date        Optional                Can support countdown
                                                  or date display

  Relationship            Optional                Friend, partner,
                                                  sibling, parent,
                                                  colleague, etc.

  Language                Yes                     Default to English;
                                                  support additional
                                                  languages progressively

  Personal message        Optional                Creator-authored text

  Pronunciation/display   Optional                Useful when the display
  name                                            name differs from the
                                                  formal name
  -----------------------------------------------------------------------

Validation:

-   Trim whitespace.
-   Apply reasonable length limits.
-   Escape or sanitize content before rendering.
-   Do not allow raw HTML or script input.
-   Validate date handling and timezone behavior.
-   Provide helpful inline errors.

### 5.4 Step 3 --- AI content generation

AI must be optional. Users should always be able to write their own
content.

Content types:

-   Main celebration message.
-   Short headline.
-   Introduction.
-   Closing message.
-   Short quotes.
-   Image captions.
-   Timeline captions.
-   Optional funny or emotional one-liners.

Writing styles:

-   Emotional.
-   Funny.
-   Romantic.
-   Heart-touching.
-   Professional.
-   Creative.
-   Short and sweet.

User controls:

-   Choose tone.
-   Choose language.
-   Choose approximate length.
-   Generate.
-   Regenerate.
-   Edit inline.
-   Copy.
-   Restore previous generated result during the current editing
    session.
-   Save selected content to the celebration.

AI requirements:

-   Send only the details required for generation.
-   Validate output against a strict schema.
-   Treat generated content as untrusted text.
-   Enforce per-user generation limits.
-   Apply request timeouts and retry policies.
-   Show a useful error and manual-writing fallback when AI is
    unavailable.
-   Do not expose provider API keys in the browser.
-   Log usage and cost metadata without unnecessarily storing sensitive
    prompts.

Example prompt:

``` text
Create personalized celebration content.

Celebration: Birthday
Recipient: Rahul
Sender: Sunny
Relationship: Best friend
Tone: Emotional and funny
Language: English

Return:
- A short headline
- A warm introduction
- A message of approximately 100 words
- Three short quotes
- A closing message

Make the writing natural and personal. Do not invent specific shared
memories or events that were not supplied by the creator.
Return valid JSON matching the expected schema.
```

Important: AI must not fabricate a personal event or relationship
detail. It may use supplied context, or write a general message when
context is limited.

### 5.5 Step 4 --- Photo upload and management

Image quantity options:

-   5 images.
-   10 images.
-   15 images.

The selected limit should be enforced by the backend according to the
user's plan and product configuration. Do not rely only on frontend
validation.

Features:

-   Drag-and-drop upload.
-   Multi-file selection.
-   Upload progress.
-   Thumbnail preview.
-   Reorder by drag-and-drop.
-   Delete and replace.
-   Crop and focal-point adjustment.
-   Per-image caption.
-   Optional AI caption suggestion.
-   Per-image animation selection.
-   Per-image transition selection.
-   Alt text for accessibility.
-   Clear file validation errors.

Suggested initial limits (final values should be configurable):

-   Supported formats: JPEG, PNG, WebP.
-   Maximum file size: 10 MB per image.
-   Maximum image count: determined by plan.
-   Convert or deliver optimized derivatives through the media provider.
-   Strip unnecessary EXIF metadata where supported.
-   Reject unsupported, malformed, or suspicious files.

Do not assume a file is safe because its extension looks valid. Validate
content type and use the storage provider's secure upload mechanisms.

#### Per-image configuration

Each media item may have:

``` json
{
  "caption": "One of our favorite memories",
  "altText": "Two friends smiling outdoors",
  "order": 1,
  "animation": {
    "entrance": "zoom-in",
    "transition": "fade",
    "durationMs": 800,
    "delayMs": 100
  }
}
```

Available animation presets:

  Preset        Description
  ------------- -----------------------------------
  Fade In       Gradually appears
  Zoom In       Scales up smoothly
  Zoom Out      Starts enlarged and settles
  Slide Left    Enters from the left
  Slide Right   Enters from the right
  Rotate        Subtle rotation
  Flip          3D flip, when supported
  Blur Reveal   Transitions from blurred to sharp
  Ken Burns     Slow cinematic pan and zoom
  Float         Gentle floating motion
  Parallax      Depth-based movement

Use preset identifiers rather than allowing users to submit arbitrary
CSS or JavaScript.

### 5.6 Step 5 --- Music and audio

Features:

-   Curated music library.
-   Category filters.
-   Preview track.
-   Play/pause.
-   Volume control.
-   Loop setting.
-   Optional fade-in and fade-out.
-   Optional custom audio upload, subject to plan and file restrictions.
-   Remove music.
-   Show selected track in the builder.

Potential music categories:

-   Birthday.
-   Romantic.
-   Emotional piano.
-   Happy instrumental.
-   New Year.
-   Friendship.
-   Celebration.

Critical browser behavior:

-   Do not assume background audio can autoplay.
-   Show an explicit start button, such as **Tap to Start the
    Celebration**.
-   Start audio only after the visitor interacts with the page.
-   Handle missing or blocked audio gracefully.
-   Provide mute and pause controls.
-   Avoid unexpectedly loud playback.

Licensing:

-   Use music owned by the platform, properly licensed music, or
    user-provided audio that the user has the right to use.
-   Store license and attribution metadata for catalog tracks.
-   Do not include commercial songs without appropriate rights.

### 5.7 Step 6 --- Theme and visual customization

Theme options:

-   Dreamy Pink.
-   Royal Gold.
-   Neon Party.
-   Pastel Dreams.
-   Floral.
-   Fireworks.
-   Cinematic.
-   Minimal.
-   Dark.
-   Light.

Customization controls:

-   Primary and secondary colors.
-   Background color or approved background asset.
-   Typography preset.
-   Heading size.
-   Body text size.
-   Button style.
-   Section spacing.
-   Border radius.
-   Card style.
-   Image presentation.
-   Optional custom background upload.

Use design tokens so themes remain consistent and maintainable.

Example:

``` json
{
  "themeId": "dreamy-pink",
  "tokens": {
    "primary": "#E879B9",
    "secondary": "#8B5CF6",
    "background": "#17152A",
    "text": "#FFFFFF",
    "mutedText": "#E9C8E2"
  },
  "typography": {
    "heading": "display",
    "body": "sans"
  }
}
```

### 5.8 Step 7 --- Text animations

Supported presets:

-   Typewriter.
-   Word-by-word reveal.
-   Letter-by-letter reveal.
-   Gradient text.
-   Glow.
-   Bounce.
-   Fade and slide.
-   Blur reveal.
-   Wave.

Requirements:

-   Allow a preset to be selected for supported text fields.
-   Allow duration and delay within safe bounds.
-   Avoid animating every text element simultaneously.
-   Ensure text remains readable when animation is disabled.
-   Respect reduced-motion preferences.
-   Avoid layout shifts during text animation.

### 5.9 Step 8 --- Background, cursor, and celebration effects

Background effects:

-   Floating particles.
-   Confetti.
-   Floating hearts.
-   Fireworks.
-   Stars and sparkles.
-   Snowfall.
-   Floating balloons.
-   Animated gradients.
-   Bubbles.
-   Aurora-like gradients.

Cursor effects:

-   Custom cursor on compatible desktop devices.
-   Sparkle trail.
-   Heart trail.
-   Particle trail.
-   Glowing cursor.
-   Cursor-following light.

Cursor effects must be disabled on touch devices where they do not make
sense. Never hide the native cursor in a way that harms usability.

Celebration effects:

-   Confetti burst.
-   Fireworks burst.
-   Balloon release.
-   Floating hearts.
-   Sparkle burst.
-   Cake and candle interaction.
-   Gift opening.
-   Countdown.

Controls:

-   Enable or disable each effect.
-   Select intensity: low, medium, high.
-   Select speed where applicable.
-   Select when it triggers: page start, section entry, button
    interaction, or one-time event.
-   Set safe defaults for mobile performance.

### 5.10 Step 9 --- Carousel and page layout

Carousel options:

-   Standard horizontal slider.
-   Fade slider.
-   Coverflow.
-   3D carousel.
-   Auto-playing slideshow.
-   Vertical memory slider.
-   Parallax slider.

Requirements:

-   Previous and next controls.
-   Keyboard support.
-   Swipe support.
-   Optional autoplay.
-   Pause autoplay when the visitor interacts.
-   Pause or reduce movement when the browser requests reduced motion.
-   Show accessible labels.
-   Avoid forcing the user to wait for an autoplaying carousel.

### 5.11 Step 10 --- Privacy and publishing settings

Options:

-   Public.
-   Unlisted.
-   Password protected (premium or configurable).
-   Optional expiration date.
-   Publish now.
-   Schedule publication.
-   Enable or disable visitor wishes.
-   Enable or disable photo downloads.
-   Enable or disable visitor reactions.
-   Custom URL slug.

Publishing rules:

-   Slugs must be unique.
-   Normalize slugs and reject unsafe characters.
-   Reserve system routes and blocked words.
-   Do not expose internal database IDs unnecessarily.
-   Confirm before publishing.
-   Allow unpublishing.
-   Allow the creator to preview the exact public experience.
-   Scheduled publishing requires a reliable background job and
    timezone-safe date storage.

------------------------------------------------------------------------

## 6. Public Celebration Experience

The public celebration page is the product's most important output. It
should feel like a personalized mini-website or interactive story.

### 6.1 Recommended default flow

1.  Welcome screen.
2.  Celebration hero.
3.  Memory carousel.
4.  Personalized wishes.
5.  Photo story or timeline.
6.  Interactive surprise.
7.  Final celebration effect.
8.  Closing message.

The order and visibility of sections should be configurable by template.
Do not force every category to use exactly the same sequence.

### 6.2 Welcome screen

Requirements:

-   Attractive visual background.
-   Short teaser message.
-   Recipient's name where appropriate.
-   Clear start button.
-   Optional subtle particle effect.
-   Audio activation after the start interaction.
-   Loading state if critical assets are still loading.

Example:

**Something Special Awaits...**\
A little surprise has been created just for you.\
**Open Your Surprise ✨**

### 6.3 Hero section

Requirements:

-   Celebration title.
-   Recipient name.
-   Optional sender name.
-   Background theme.
-   Text animation.
-   Category-appropriate effects.
-   Responsive typography.

Example:

**Happy Birthday, Rahul!**\
Today is all about you. Let the celebration begin!

### 6.4 Memories section

Requirements:

-   Display uploaded images in the configured order.
-   Apply each image's animation preset.
-   Display optional caption.
-   Support swipe and keyboard navigation.
-   Use optimized image sizes.
-   Show placeholders while images load.
-   Provide graceful handling for missing assets.

### 6.5 Wishes section

Requirements:

-   Render the selected message and quotes.
-   Preserve line breaks safely.
-   Use configured text animations.
-   Avoid excessive movement.
-   Ensure readable contrast.

### 6.6 Interactive surprise

Possible components:

-   Gift box that opens on click.
-   Birthday cake with candle interaction.
-   Hidden message reveal.
-   Tap-to-release balloons.
-   Surprise photo reveal.

Each interactive component must have keyboard-accessible controls and a
non-interactive fallback.

### 6.7 Closing section

Requirements:

-   Closing message.
-   Sender attribution.
-   Final effect.
-   Optional replay button.
-   Optional share action.
-   Optional creator branding based on plan.

### 6.8 New Year-specific behavior

-   Countdown only when a relevant future target date is configured.
-   Use the visitor's or configured timezone consistently.
-   After the target time, show a completed celebration state rather
    than a negative countdown.
-   Avoid inaccurate countdowns caused by server/browser timezone
    differences.

------------------------------------------------------------------------

## 7. Creator Dashboard

### 7.1 Navigation

-   Overview.
-   My Celebrations.
-   Create Celebration.
-   Templates.
-   Media Library.
-   AI Content.
-   Analytics.
-   Subscription and Billing.
-   Account Settings.

### 7.2 Overview

Display:

-   Total celebrations.
-   Published celebrations.
-   Draft celebrations.
-   Total page views.
-   Recent activity.
-   Storage usage.
-   AI usage, if relevant to the plan.
-   Quick create action.

### 7.3 My Celebrations

Each item should show:

-   Celebration title.
-   Recipient.
-   Category.
-   Status.
-   Created date.
-   Last updated date.
-   Visit count.
-   Thumbnail.
-   Public URL when published.

Actions:

-   Edit.
-   Preview.
-   Copy URL.
-   Share.
-   Duplicate.
-   Unpublish.
-   Delete.

Destructive actions require confirmation.

### 7.4 Analytics

Initial analytics:

-   Total page views.
-   Approximate unique visitors, using privacy-conscious methods.
-   Device category.
-   Broad geographic region only when justified and disclosed.
-   Average engagement duration.
-   Carousel interaction count.
-   Audio start interaction count.
-   Last visited time.

Avoid invasive fingerprinting. Define data retention and deletion
policies.

------------------------------------------------------------------------

## 8. Admin Panel

Admin modules:

1.  Overview and system health.
2.  User management.
3.  Celebration moderation.
4.  Template management.
5.  Music catalog management.
6.  Animation preset management.
7.  AI usage and cost monitoring.
8.  Subscription management.
9.  Payment and transaction records.
10. Storage usage.
11. Reports and abuse handling.
12. Platform settings.

### 8.1 Template management

Admins should be able to:

-   Create a template.
-   Choose its category.
-   Configure sections.
-   Configure theme tokens.
-   Define supported effects.
-   Upload preview assets.
-   Set free or premium availability.
-   Preview the template.
-   Publish or retire a version.

Template configuration must be validated before publication.

### 8.2 Moderation

Provide mechanisms to:

-   Report a public celebration.
-   Review reported content.
-   Unpublish harmful or infringing content.
-   Suspend abusive accounts.
-   Record moderation actions.
-   Provide an appeal or support process where appropriate.

------------------------------------------------------------------------

## 9. Recommended Technology Stack

The following stack is a practical recommendation. Exact provider
choices can be changed without altering the core architecture.

  -----------------------------------------------------------------------
  Layer                   Recommended technology  Purpose
  ----------------------- ----------------------- -----------------------
  Frontend                React + Vite +          Creator app and public
                          TypeScript              renderer

  Styling                 Tailwind CSS +          Design system and
                          shadcn/ui               interface

  Animation               Motion for React        UI and section
                                                  transitions

  Advanced animation      GSAP                    Timeline-based effects
                                                  where needed

  Carousel                Embla Carousel          Accessible,
                                                  touch-friendly sliders

  3D effects              Three.js / React Three  Optional 3D effects
                          Fiber                   

  Backend                 Node.js + Fastify +     REST API
                          TypeScript              

  Database                MongoDB                 Users, celebrations,
                                                  templates, metadata

  Cache                   Redis                   Published configuration
                                                  and rate-limit data

  Authentication          Clerk or secure         User identity
                          JWT-based auth          

  Image storage           Cloudinary or           Upload, transformation,
                          compatible object       delivery
                          storage                 

  Audio storage           Cloudinary or object    Approved audio assets
                          storage                 

  AI                      Gemini or Groq through  Message and caption
                          server-side adapter     generation

  Payments                Razorpay                Indian payment flows

  Deployment              Vercel + Google Cloud   Frontend and API
                          Run                     hosting

  Monitoring              Sentry                  Errors and performance
                                                  monitoring

  Email                   Resend or equivalent    Verification and
                                                  transactional email
  -----------------------------------------------------------------------

### 9.1 Architectural boundaries

-   The browser must never receive secret API keys.
-   AI providers must be called through the backend.
-   Media upload should use signed or otherwise securely scoped upload
    flows.
-   The public renderer must not require creator authentication for
    public pages.
-   The backend must enforce plan limits and ownership.
-   The celebration renderer should be independent of the builder UI.

------------------------------------------------------------------------

## 10. High-Level System Architecture

``` mermaid
flowchart TD
    U[Creator] --> WEB[React Web Application]
    WEB --> AUTH[Authentication]
    WEB --> BUILDER[Celebration Builder]
    BUILDER --> API[Fastify API]

    API --> DB[(MongoDB)]
    API --> CACHE[(Redis)]
    API --> AI[AI Provider Adapter]
    API --> MEDIA[Media Upload Service]
    MEDIA --> STORAGE[Cloudinary or Object Storage]

    WEB --> PREVIEW[Preview Renderer]
    PREVIEW --> CONFIG[Celebration Configuration]

    VISITOR[Recipient / Visitor] --> URL[Unique Celebration URL]
    URL --> RENDERER[Public Celebration Renderer]
    RENDERER --> API
    RENDERER --> CACHE
    RENDERER --> STORAGE

    API --> ANALYTICS[Analytics Events]
    ANALYTICS --> DB
    API --> JOBS[Background Jobs]
```

### 10.1 Core architecture decision: configuration-driven rendering

Do not create a separate deployed application for every celebration.

Use one reusable Celebration Rendering Engine.

When a visitor opens:

`https://example.com/c/sunny-birthday-2027`

The system should:

1.  Read and normalize the slug.
2.  Request the published celebration configuration.
3.  Check the Redis cache.
4.  Fetch from MongoDB on a cache miss.
5.  Verify publication and visibility rules.
6.  Resolve the template version.
7.  Load media from the media provider.
8.  Render the configured sections and effects.
9.  Record privacy-conscious analytics events.
10. Return a useful not-found, expired, unpublished, or
    password-required state when appropriate.

The same renderer supports thousands of celebrations through different
validated configurations.

------------------------------------------------------------------------

## 11. Frontend Architecture

Suggested frontend modules:

``` text
frontend/
└── src/
    ├── app/
    │   ├── routes/
    │   ├── providers/
    │   └── layouts/
    ├── components/
    │   ├── ui/
    │   ├── forms/
    │   ├── media/
    │   └── feedback/
    ├── modules/
    │   ├── auth/
    │   ├── dashboard/
    │   ├── builder/
    │   ├── templates/
    │   ├── media-library/
    │   ├── ai-content/
    │   ├── analytics/
    │   ├── billing/
    │   └── admin/
    ├── celebration-engine/
    │   ├── renderer/
    │   ├── registry/
    │   ├── sections/
    │   ├── animations/
    │   ├── effects/
    │   ├── carousel/
    │   ├── audio/
    │   ├── themes/
    │   └── accessibility/
    ├── services/
    ├── hooks/
    ├── store/
    ├── schemas/
    ├── types/
    └── utils/
```

### 11.1 Frontend engineering requirements

-   Use TypeScript strict mode.
-   Use reusable form components.
-   Validate forms with shared schemas where practical.
-   Keep API calls in service modules.
-   Separate server state from local UI state.
-   Avoid putting the entire builder state into one unstructured global
    object.
-   Use autosave with debouncing and clear conflict handling.
-   Lazy-load advanced animation libraries.
-   Split public renderer bundles from admin and builder bundles.
-   Add error boundaries around complex sections.
-   Test critical flows on actual mobile browsers.

### 11.2 Builder state

Keep a normalized client-side draft model. Save partial progress to the
backend.

Suggested state areas:

-   `basics`
-   `content`
-   `media`
-   `music`
-   `theme`
-   `sections`
-   `animations`
-   `effects`
-   `publishing`

Track the server version or update timestamp to detect conflicting
edits.

------------------------------------------------------------------------

## 12. Backend Architecture

Suggested backend structure:

``` text
backend/
└── src/
    ├── app.ts
    ├── server.ts
    ├── config/
    ├── plugins/
    │   ├── database.ts
    │   ├── redis.ts
    │   ├── auth.ts
    │   └── observability.ts
    ├── modules/
    │   ├── auth/
    │   ├── users/
    │   ├── celebrations/
    │   ├── templates/
    │   ├── media/
    │   ├── music/
    │   ├── ai/
    │   ├── analytics/
    │   ├── subscriptions/
    │   ├── payments/
    │   └── admin/
    ├── middleware/
    ├── jobs/
    ├── schemas/
    ├── shared/
    └── tests/
```

### 12.1 Backend module responsibilities

  Module          Responsibilities
  --------------- ---------------------------------------------
  Auth            Identity verification, session handling
  Users           Profile and account settings
  Celebrations    Drafts, updates, publishing, slugs
  Templates       Template catalog and versioning
  Media           Upload authorization, metadata, deletion
  Music           Approved track catalog and license metadata
  AI              Provider adapter, quotas, validation
  Analytics       Event ingestion and reporting
  Subscriptions   Plan and quota management
  Payments        Order creation, verification, webhooks
  Admin           Protected administrative operations

### 12.2 API standards

-   Version APIs, for example `/api/v1`.
-   Use consistent success and error response structures.
-   Validate all request parameters and bodies.
-   Apply authentication to creator endpoints.
-   Apply ownership checks on every creator-owned resource.
-   Apply rate limits to public and expensive endpoints.
-   Use pagination for list endpoints.
-   Use idempotency for payment-related operations.
-   Log request IDs, not secrets or unnecessary personal content.

Example error response:

``` json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the highlighted fields.",
    "details": []
  }
}
```

------------------------------------------------------------------------

## 13. API Design

All endpoints below are proposed API contracts and should be finalized
during implementation.

### 13.1 Authentication and user

  Method   Endpoint             Purpose
  -------- -------------------- --------------------------
  GET      `/api/v1/users/me`   Current user profile
  PATCH    `/api/v1/users/me`   Update profile
  DELETE   `/api/v1/users/me`   Request account deletion

Authentication endpoints depend on whether Clerk or a custom
authentication implementation is selected.

### 13.2 Celebrations

  --------------------------------------------------------------------------------------
  Method                  Endpoint                               Purpose
  ----------------------- -------------------------------------- -----------------------
  POST                    `/api/v1/celebrations`                 Create draft

  GET                     `/api/v1/celebrations`                 List creator's
                                                                 celebrations

  GET                     `/api/v1/celebrations/:id`             Get own celebration

  PATCH                   `/api/v1/celebrations/:id`             Update draft

  DELETE                  `/api/v1/celebrations/:id`             Delete own celebration

  POST                    `/api/v1/celebrations/:id/publish`     Publish

  POST                    `/api/v1/celebrations/:id/unpublish`   Unpublish

  POST                    `/api/v1/celebrations/:id/duplicate`   Duplicate

  GET                     `/api/v1/public/celebrations/:slug`    Fetch published public
                                                                 page
  --------------------------------------------------------------------------------------

### 13.3 Media

  ---------------------------------------------------------------------------------
  Method                  Endpoint                        Purpose
  ----------------------- ------------------------------- -------------------------
  POST                    `/api/v1/media/upload-intent`   Create secure upload
                                                          authorization

  POST                    `/api/v1/media/confirm`         Confirm completed upload

  PATCH                   `/api/v1/media/:id`             Update
                                                          caption/order/animation

  DELETE                  `/api/v1/media/:id`             Delete media

  POST                    `/api/v1/media/reorder`         Update image ordering
  ---------------------------------------------------------------------------------

### 13.4 AI

  Method   Endpoint                        Purpose
  -------- ------------------------------- ------------------------
  POST     `/api/v1/ai/generate-message`   Generate message
  POST     `/api/v1/ai/generate-quotes`    Generate quotes
  POST     `/api/v1/ai/generate-caption`   Generate image caption
  GET      `/api/v1/ai/usage`              Get remaining usage

### 13.5 Templates and music

  Method   Endpoint                  Purpose
  -------- ------------------------- --------------------------
  GET      `/api/v1/templates`       List available templates
  GET      `/api/v1/templates/:id`   Get template details
  GET      `/api/v1/music`           List approved tracks
  GET      `/api/v1/music/:id`       Get track metadata

### 13.6 Analytics and billing

  Method   Endpoint                               Purpose
  -------- -------------------------------------- --------------------------
  GET      `/api/v1/celebrations/:id/analytics`   Creator analytics
  POST     `/api/v1/analytics/events`             Record allowed event
  GET      `/api/v1/plans`                        List plans
  POST     `/api/v1/payments/order`               Create payment order
  POST     `/api/v1/payments/verify`              Verify payment
  POST     `/api/v1/payments/webhook`             Payment provider webhook

### 13.7 API security rules

-   Never trust the creator's `userId` from request input.
-   Derive the authenticated user from the verified session.
-   Check ownership before reading or mutating private records.
-   Validate the slug and publication status on public requests.
-   Apply rate limits to AI, upload, login, and public analytics
    endpoints.
-   Verify payment webhooks using the provider's signature mechanism.
-   Do not return internal storage credentials or private metadata.

------------------------------------------------------------------------

## 14. Database Design

Use MongoDB collections with explicit schemas and indexes. Keep
frequently queried fields at the top level and avoid an unbounded
embedded document.

### 14.1 Users

``` json
{
  "_id": "ObjectId",
  "name": "Sunny Kumar",
  "email": "sunny@example.com",
  "avatarUrl": "https://cdn.example.com/avatar.webp",
  "role": "user",
  "planId": "free",
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

Use the authentication provider's stable user identifier as an indexed
external identity field if using Clerk.

### 14.2 Celebrations

``` json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "slug": "sunny-birthday-2027",
  "category": "birthday",
  "templateId": "birthday-dreamy",
  "templateVersion": 1,
  "status": "draft",
  "visibility": "unlisted",
  "recipient": {
    "name": "Rahul",
    "relationship": "friend",
    "date": "ISODate"
  },
  "sender": {
    "name": "Sunny"
  },
  "content": {
    "title": "Happy Birthday",
    "introduction": "A special day for a special person.",
    "message": "Personalized message...",
    "quotes": [],
    "closingMessage": "Wishing you the best."
  },
  "theme": {
    "id": "dreamy-pink",
    "tokens": {}
  },
  "music": {
    "trackId": "track-001",
    "enabled": true,
    "volume": 0.5,
    "loop": true
  },
  "sections": [],
  "effects": {},
  "settings": {
    "passwordProtected": false,
    "allowDownload": false,
    "allowWishes": false
  },
  "publishedAt": null,
  "expiresAt": null,
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

### 14.3 Media

``` json
{
  "_id": "ObjectId",
  "celebrationId": "ObjectId",
  "userId": "ObjectId",
  "provider": "cloudinary",
  "publicId": "celebrations/example/photo-1",
  "url": "https://cdn.example.com/photo.webp",
  "width": 1200,
  "height": 900,
  "format": "webp",
  "sizeBytes": 250000,
  "caption": "Our favorite memory",
  "altText": "Two friends smiling",
  "order": 1,
  "animation": {
    "entrance": "zoom-in",
    "transition": "fade",
    "durationMs": 800
  },
  "createdAt": "ISODate"
}
```

### 14.4 Templates

Fields:

-   Template ID.
-   Name.
-   Category.
-   Version.
-   Preview image.
-   Section definitions.
-   Supported effects.
-   Theme tokens.
-   Availability.
-   Publication status.
-   Created and updated timestamps.

### 14.5 Music library

Fields:

-   Track ID.
-   Title.
-   Category.
-   Duration.
-   Storage asset ID.
-   License type.
-   Attribution text.
-   Availability.
-   Preview asset.
-   Created and updated timestamps.

### 14.6 Additional collections

-   `ai_usage`
-   `analytics_events` or aggregated analytics collections
-   `subscriptions`
-   `transactions`
-   `reports`
-   `admin_audit_logs`

### 14.7 Indexes

Recommended indexes:

-   Users: unique normalized email where applicable; unique external
    auth ID.
-   Celebrations: unique slug; `{ userId, updatedAt }`;
    `{ status, publishedAt }`.
-   Media: `{ celebrationId, order }`; `{ userId, createdAt }`.
-   Templates: `{ category, status }`.
-   Analytics: `{ celebrationId, createdAt }`.
-   AI usage: `{ userId, createdAt }`.

Use TTL indexes only for data that is safe to expire automatically. Do
not use TTL on a celebration until the product's expiration and deletion
policy is explicitly defined.

------------------------------------------------------------------------

## 15. Celebration Configuration Contract

The renderer must consume validated configuration rather than arbitrary
user-supplied code.

Example simplified configuration:

``` json
{
  "schemaVersion": 1,
  "category": "birthday",
  "template": {
    "id": "birthday-dreamy",
    "version": 1
  },
  "recipient": {
    "name": "Rahul"
  },
  "sender": {
    "name": "Sunny"
  },
  "content": {
    "title": "Happy Birthday",
    "introduction": "Something special is waiting for you.",
    "message": "Wishing you a wonderful year ahead.",
    "quotes": [
      "Keep smiling and keep shining."
    ],
    "closingMessage": "With love, Sunny."
  },
  "theme": {
    "id": "dreamy-pink"
  },
  "media": [
    {
      "id": "media-001",
      "url": "https://cdn.example.com/photo.webp",
      "caption": "A beautiful memory",
      "animation": {
        "entrance": "zoom-in",
        "durationMs": 800
      }
    }
  ],
  "music": {
    "enabled": true,
    "trackId": "track-001",
    "loop": true
  },
  "effects": {
    "confetti": {
      "enabled": true,
      "intensity": "medium"
    },
    "particles": {
      "enabled": true,
      "intensity": "low"
    },
    "cursorTrail": {
      "enabled": false
    }
  }
}
```

Implementation rules:

-   Validate every configuration on write and before rendering.
-   Use an allowlist of template, animation, and effect identifiers.
-   Clamp durations, intensity, volume, and other numeric values.
-   Do not execute scripts from stored configurations.
-   Keep schema versions and migration functions.
-   Handle missing optional fields with defaults.
-   Ensure the public renderer can display a safe fallback if a template
    is retired.

------------------------------------------------------------------------

## 16. AI Integration Design

### 16.1 Provider adapter

Create a backend abstraction so the platform can switch between AI
providers.

Responsibilities:

-   Provider selection.
-   Secure API key management.
-   Prompt construction.
-   Output schema validation.
-   Timeout and retry handling.
-   Usage tracking.
-   Quota enforcement.
-   Error normalization.

### 16.2 AI output schema

``` json
{
  "headline": "Happy Birthday, Rahul!",
  "introduction": "Today is a celebration of you.",
  "message": "A personalized message...",
  "quotes": [
    "Quote one",
    "Quote two",
    "Quote three"
  ],
  "closingMessage": "Wishing you happiness always."
}
```

### 16.3 AI failure handling

If the provider is unavailable:

-   Keep all manually entered content.
-   Show a clear error.
-   Offer retry.
-   Do not block saving or publishing.
-   Avoid charging usage for failed generations unless the provider's
    billing model requires it and the platform policy clearly accounts
    for it.

------------------------------------------------------------------------

## 17. Media Pipeline

Recommended upload flow:

1.  User selects an image.
2.  Frontend checks basic size and type for immediate feedback.
3.  Backend checks authentication, ownership, plan limits, and remaining
    media quota.
4.  Backend creates a short-lived signed upload authorization.
5.  Browser uploads directly to the media provider.
6.  Backend confirms the uploaded asset.
7.  Backend stores media metadata.
8.  Image transformations create responsive delivery formats.
9.  Builder displays the optimized preview.
10. On deletion, backend removes or schedules removal of the stored
    asset.

Additional requirements:

-   Prevent one user from attaching another user's media.
-   Prevent orphaned uploads from accumulating.
-   Use cleanup jobs for abandoned uploads.
-   Avoid public exposure of original high-resolution files when not
    needed.
-   Support retries for interrupted uploads.
-   Keep provider credentials server-side.

------------------------------------------------------------------------

## 18. Rendering, Animation, and Performance Strategy

### 18.1 Rendering engine responsibilities

-   Load and validate celebration configuration.
-   Resolve template version.
-   Render enabled sections.
-   Resolve animation presets.
-   Apply theme tokens.
-   Load media and music.
-   Handle visitor interactions.
-   Display expired, private, password-protected, or unavailable states.

### 18.2 Animation performance

-   Prefer CSS transforms and opacity for common motion.
-   Use Motion for React for component-level transitions.
-   Use GSAP only where timeline control is genuinely needed.
-   Lazy-load Three.js and other heavy 3D code.
-   Avoid excessive DOM particle elements.
-   Use canvas or a bounded particle implementation for dense effects.
-   Pause or reduce effects when the page is hidden.
-   Limit concurrent effects on low-end devices.
-   Do not make essential text depend on animation.

### 18.3 Accessibility

-   Respect `prefers-reduced-motion`.
-   Provide keyboard-operable controls.
-   Provide visible focus states.
-   Use semantic headings and landmarks.
-   Ensure sufficient text contrast.
-   Provide image alt text.
-   Provide pause/mute controls for media.
-   Do not flash content at unsafe frequencies.
-   Ensure cursor effects do not replace normal interaction cues.
-   Keep the experience usable when animation or audio is disabled.

### 18.4 Mobile-first behavior

-   Use responsive image sizes.
-   Support touch gestures.
-   Disable desktop-only cursor effects on touch devices.
-   Use conservative particle counts.
-   Keep buttons comfortably tappable.
-   Avoid large fixed-height sections that clip content.
-   Test portrait and landscape orientations.
-   Test on low-memory Android devices and slower networks.

------------------------------------------------------------------------

## 19. Security, Privacy, and Abuse Prevention

### 19.1 Application security

-   HTTPS everywhere.
-   Secure authentication and session validation.
-   Role-based access control for admin functions.
-   Ownership checks for every creator-owned resource.
-   Input validation and output encoding.
-   XSS protection.
-   CSRF protection where applicable to the authentication model.
-   Secure headers.
-   Rate limiting.
-   Dependency scanning.
-   Secret management.
-   Audit logs for sensitive admin actions.

### 19.2 Upload security

-   Allowlisted file formats.
-   Content-type and file-signature validation.
-   Maximum file sizes and image dimensions.
-   Safe image processing.
-   Malware scanning where supported and appropriate.
-   Short-lived upload permissions.
-   No user-provided executable content.
-   Storage isolation and ownership checks.

### 19.3 Public URL privacy

-   Public pages should be accessible without login only when configured
    as public or unlisted.
-   Unlisted URLs should use sufficiently hard-to-guess slugs or tokens
    where privacy requires it.
-   Password-protected pages must verify passwords server-side.
-   Do not expose private drafts through public APIs.
-   Avoid leaking creator email addresses or internal IDs.

### 19.4 Privacy requirements

-   Explain what analytics are collected.
-   Collect only what is necessary.
-   Provide account and content deletion processes.
-   Define retention periods.
-   Avoid invasive visitor fingerprinting.
-   Do not send private celebration content to AI providers without
    clear product disclosure and appropriate user controls.
-   Provide a process for reporting harmful or infringing content.

------------------------------------------------------------------------

## 20. Monetization and Plans

Start with a free tier and validate demand before introducing complex
billing.

Illustrative plan structure:

  -----------------------------------------------------------------------
  Feature           Free              Single            Creator
                                      Celebration       
  ----------------- ----------------- ----------------- -----------------
  Celebrations      Limited           One premium page  Higher or
                                                        unlimited quota
                                                        subject to fair
                                                        use

  Images            5                 15                15 or more by
                                                        configuration

  Templates         Basic             Premium selection Premium catalog

  AI messages       Limited quota     Included quota    Higher monthly
                                                        quota

  Music             Basic approved    Expanded catalog  Expanded catalog
                    catalog                             

  Animation         Basic             Advanced          Advanced

  Custom slug       Yes               Yes               Yes

  Password          Optional plan     Yes               Yes
  protection        decision                            

  Remove platform   No                Optional          Yes
  branding                                              

  Analytics         Basic             Basic             Advanced
  -----------------------------------------------------------------------

Possible initial India pricing to test:

-   Free: ₹0.
-   Single Celebration: ₹49--₹99.
-   Creator: ₹199--₹299 per month.

These are hypotheses, not validated market prices. Test pricing with
users and account for payment fees, storage, bandwidth, AI costs, and
support.

### 20.1 Quota enforcement

All quotas must be checked on the backend:

-   Number of active celebrations.
-   Number of images per celebration.
-   Total storage.
-   AI generation count.
-   Premium template access.
-   Custom audio access.
-   Analytics retention.

Never rely only on hidden or disabled frontend controls.

------------------------------------------------------------------------

## 21. Background Jobs and Operational Tasks

Use a background job system for tasks that should not block API
requests.

Potential jobs:

-   Scheduled publication.
-   Expiration checks.
-   Abandoned upload cleanup.
-   Media deletion retries.
-   Analytics aggregation.
-   Email notifications.
-   Subscription renewal synchronization.
-   Payment reconciliation.
-   Cache invalidation.
-   Data retention cleanup.

Jobs must be idempotent where possible, retry safely, and record
failures for investigation.

------------------------------------------------------------------------

## 22. Testing Strategy

### 22.1 Unit tests

Test:

-   Celebration schema validation.
-   Slug normalization.
-   Plan quota calculations.
-   Animation configuration validation.
-   Template compatibility.
-   AI response parsing.
-   Access-control helpers.
-   Expiration logic.

### 22.2 API integration tests

Test:

-   Create and update celebration.
-   Ownership enforcement.
-   Publish and unpublish.
-   Duplicate slug rejection.
-   Public access behavior.
-   Private draft protection.
-   Upload authorization.
-   Media deletion.
-   AI quota enforcement.
-   Payment verification.

### 22.3 Frontend tests

Test:

-   Multi-step form navigation.
-   Form validation.
-   Autosave and retry behavior.
-   Image upload and reorder.
-   Per-image animation controls.
-   Music selection.
-   Preview rendering.
-   Mobile navigation.
-   Reduced-motion behavior.

### 22.4 End-to-end tests

Critical user journey:

1.  Register or log in.
2.  Create a birthday celebration.
3.  Enter recipient details.
4.  Generate or manually enter a message.
5.  Upload images.
6.  Configure different animations per image.
7.  Select music.
8.  Preview.
9.  Publish.
10. Open the URL in a logged-out browser.
11. Verify the page and interactions.
12. Edit and republish.
13. Unpublish and verify public access is denied.

### 22.5 Device and browser testing

Test representative versions of:

-   Chrome on Android.
-   Safari on iOS.
-   Chrome on desktop.
-   Firefox.
-   Edge.

Include:

-   Slow network.
-   Small screens.
-   Reduced-motion preference.
-   Audio autoplay blocked.
-   Image load failure.
-   Expired URL.
-   Password-protected URL.
-   Low-memory mobile device.

------------------------------------------------------------------------

## 23. Deployment and Environments

### 23.1 Environments

-   Local development.
-   Staging.
-   Production.

Keep separate:

-   Database instances.
-   Redis instances.
-   Media storage folders or accounts.
-   AI credentials.
-   Payment credentials.
-   Domain configuration.

### 23.2 Suggested deployment

  Component      Deployment
  -------------- ------------------------------------
  Frontend       Vercel
  Backend API    Google Cloud Run
  MongoDB        Managed MongoDB service
  Redis          Managed Redis
  Images/audio   Cloudinary or object storage + CDN
  Monitoring     Sentry
  DNS/CDN        Managed DNS/CDN provider

### 23.3 CI/CD pipeline

1.  Run formatting and lint checks.
2.  Run TypeScript checks.
3.  Run unit tests.
4.  Run API integration tests.
5.  Build frontend and backend.
6.  Run dependency and security checks.
7.  Deploy to staging.
8.  Run smoke tests.
9.  Require approval for production deployment.
10. Deploy production.
11. Verify health checks and error rates.

### 23.4 Operational monitoring

Monitor:

-   API latency and error rate.
-   Database connection health.
-   Redis availability.
-   Upload failure rate.
-   Media delivery latency.
-   AI provider failure rate and cost.
-   Payment webhook failures.
-   Public page load performance.
-   Background job failures.

------------------------------------------------------------------------

## 24. Development Roadmap

The timeline below assumes one experienced full-stack developer using
managed services and existing libraries. It is an estimate and should be
revised after design and technical discovery.

### Phase 0 --- Discovery and design

**Estimated duration: 2--3 days**

Tasks:

-   Finalize MVP scope.
-   Define user journeys.
-   Create wireframes.
-   Define design tokens.
-   Choose authentication and media providers.
-   Finalize database and API contracts.
-   Create initial template specifications.

Deliverables:

-   PRD.
-   Wireframes.
-   Architecture diagram.
-   API contract draft.
-   Initial data model.

### Phase 1 --- Foundation

**Estimated duration: 4--5 days**

Tasks:

-   Repository and workspace setup.
-   Frontend and backend setup.
-   Authentication.
-   User profile.
-   Database connection.
-   Redis connection.
-   Error handling and logging.
-   Base dashboard layout.
-   Shared schemas and types.

Deliverable: Working authenticated application foundation.

### Phase 2 --- Celebration builder

**Estimated duration: 5--7 days**

Tasks:

-   Multi-step builder.
-   Category and template selection.
-   Basic information form.
-   Draft creation and autosave.
-   AI content integration.
-   Image upload and ordering.
-   Per-image configuration.
-   Music catalog and selection.
-   Theme selection.
-   Animation and effect controls.

Deliverable: Users can create and save a complete draft.

### Phase 3 --- Celebration rendering engine

**Estimated duration: 5--7 days**

Tasks:

-   Configuration-driven renderer.
-   Template registry.
-   Welcome and hero sections.
-   Memory carousel.
-   Wishes and closing sections.
-   Image animations.
-   Text animations.
-   Background and cursor effects.
-   Music player.
-   Responsive and accessible behavior.

Deliverable: A draft can be previewed as a complete celebration
experience.

### Phase 4 --- Publishing and platform features

**Estimated duration: 4--6 days**

Tasks:

-   Slug generation and uniqueness.
-   Publish/unpublish workflow.
-   Public route.
-   Visibility and password behavior.
-   Creator dashboard actions.
-   Basic analytics.
-   Admin template management.
-   Expiration and scheduled publishing foundation.

Deliverable: Users can publish and share live celebration URLs.

### Phase 5 --- Hardening and launch

**Estimated duration: 3--5 days**

Tasks:

-   Security review.
-   End-to-end tests.
-   Mobile and browser testing.
-   Performance optimization.
-   CI/CD.
-   Production deployment.
-   Monitoring and alerting.
-   Backup and recovery checks.
-   Launch checklist.

Deliverable: Production-ready MVP.

**Estimated MVP total: approximately 23--33 working days**, depending on
design complexity, integrations, and testing depth.

Payments, collaborative creation, advanced 3D effects, custom domains,
and a large template marketplace should be treated as post-MVP work
unless they are essential to the launch.

------------------------------------------------------------------------

## 25. Recommended Repository Structure

``` text
celebration-platform/
├── apps/
│   ├── web/
│   │   ├── src/
│   │   └── package.json
│   └── api/
│       ├── src/
│       └── package.json
├── packages/
│   ├── shared-types/
│   ├── validation/
│   ├── template-contracts/
│   └── config/
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── API.md
│   ├── DATABASE.md
│   └── DEPLOYMENT.md
├── infra/
│   ├── docker/
│   └── deployment/
├── .github/
│   └── workflows/
├── docker-compose.yml
├── package.json
└── README.md
```

A monorepo is recommended because frontend, backend, and shared
validation contracts need to evolve together.

------------------------------------------------------------------------

## 26. MVP Scope vs Future Scope

### Must have for MVP

-   Authentication.
-   Creator dashboard.
-   Birthday, New Year, and anniversary categories.
-   At least three polished templates.
-   Multi-step creation form.
-   Recipient and sender information.
-   Manual message editing.
-   AI message generation.
-   5/10/15 photo limits according to plan.
-   Image reorder and per-image animation.
-   Music selection.
-   Theme selection.
-   Core text and background effects.
-   Live preview.
-   Unique shareable URL.
-   Public rendering without visitor login.
-   Publish, edit, unpublish, and delete.
-   Basic responsive design.
-   Basic admin template management.
-   Security and error monitoring.

### Should have soon after MVP

-   Password-protected pages.
-   Scheduled publication.
-   Expiration controls.
-   Visitor wishes.
-   Advanced analytics.
-   Premium templates.
-   Payment integration.
-   Custom audio uploads.
-   QR code generation.
-   WhatsApp sharing metadata.

### Future enhancements

-   Collaborative celebrations.
-   Voice greetings.
-   AI-generated visual themes.
-   More advanced 3D scenes.
-   Custom domains.
-   Template marketplace.
-   Recipient reactions.
-   More languages.
-   Native mobile application.
-   Gift or surprise reveal builder.

------------------------------------------------------------------------

## 27. Risks and Mitigations

  -----------------------------------------------------------------------
  Risk                    Impact                  Mitigation
  ----------------------- ----------------------- -----------------------
  Too many effects reduce Slow or unusable pages  Effect budgets, lazy
  performance                                     loading, device-aware
                                                  settings

  Audio autoplay is       Music does not start    Explicit start
  blocked                                         interaction and
                                                  fallback

  AI provider unavailable Content generation      Manual editing,
                          fails                   retries, provider
                                                  adapter

  Media costs grow        Increased operating     Compression, quotas,
                          cost                    cleanup, CDN

  Users upload            Legal and moderation    Reporting, moderation,
  inappropriate content   risk                    takedown process

  Music copyright         Legal risk              Approved licensed
  violation                                       catalog and attribution

  Slug collisions         Publishing failure      Unique database index
                                                  and retry

  Template updates break  Broken published pages  Template versioning and
  old pages                                       compatibility

  Public URL leaks        Privacy breach          Visibility checks,
  private content                                 secure tokens, access
                                                  control

  Browser/device          Inconsistent animations Progressive enhancement
  differences                                     and device testing
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 28. Launch Checklist

### Product

-   [ ] Core user journey works end-to-end.
-   [ ] Three or more polished templates are available.
-   [ ] Category-specific sections render correctly.
-   [ ] Builder autosaves drafts.
-   [ ] Preview matches published output.
-   [ ] Public page works without login.
-   [ ] User can edit, duplicate, unpublish, and delete.

### Media and animation

-   [ ] 5/10/15 limits are enforced server-side.
-   [ ] Image validation works.
-   [ ] Per-image animations work.
-   [ ] Captions and alt text are supported.
-   [ ] Music starts only after user interaction.
-   [ ] Mute and pause work.
-   [ ] Reduced-motion behavior works.
-   [ ] Mobile effects remain performant.

### Backend and security

-   [ ] Authentication is verified server-side.
-   [ ] Ownership checks are tested.
-   [ ] Public visibility rules are tested.
-   [ ] Upload permissions are scoped.
-   [ ] AI keys are not exposed.
-   [ ] Rate limits are enabled.
-   [ ] Payment webhook verification is tested if payments are enabled.
-   [ ] Secrets are stored securely.
-   [ ] Backups and recovery are verified.

### Operations

-   [ ] Production domain and HTTPS are configured.
-   [ ] Monitoring is enabled.
-   [ ] Error alerts are configured.
-   [ ] Background jobs are monitored.
-   [ ] Privacy policy and terms are published.
-   [ ] Support and abuse-reporting process exists.
-   [ ] Storage and AI usage budgets are configured.

------------------------------------------------------------------------

## 29. Final Engineering Recommendations

1.  **Build the rendering engine as a separate module.** It is the core
    differentiator and should not be tightly coupled to the builder.
2.  **Use configuration-driven templates.** New categories and visual
    styles should be introduced through validated template definitions.
3.  **Keep the first release focused.** A few excellent templates are
    better than many unfinished options.
4.  **Treat animation as progressive enhancement.** The celebration must
    remain understandable and usable when effects are disabled or
    unsupported.
5.  **Make AI optional.** A user should never be blocked from creating a
    celebration because an AI provider is unavailable.
6.  **Enforce all limits on the backend.** Image count, AI usage,
    storage, template access, and publishing permissions are server
    responsibilities.
7.  **Version templates and configuration schemas.** Published pages
    must remain stable as the platform evolves.
8.  **Optimize for mobile first.** Many recipients will open shared
    links on a phone.
9.  **Plan media and music licensing early.** Storage, bandwidth, and
    content rights affect both cost and launch readiness.
10. **Measure the creation funnel.** Learn where users abandon the
    builder and simplify those steps.

## 30. Definition of Done

A feature is not complete merely because it works in a developer's
browser.

A feature is done when:

-   Its user flow is implemented.
-   Frontend validation and backend validation exist.
-   Authorization and ownership rules are tested.
-   Loading, empty, success, and error states exist.
-   It works on mobile and desktop.
-   Accessibility has been considered.
-   Automated tests cover critical behavior.
-   Logs and monitoring are sufficient to diagnose failures.
-   Documentation is updated.
-   It has been verified in staging.

------------------------------------------------------------------------

## Appendix A --- Initial Environment Variables

Example names only. Never commit real values.

``` env
# Application
NODE_ENV=
WEB_URL=
API_URL=

# Database
MONGODB_URI=

# Cache
REDIS_URL=

# Authentication
CLERK_SECRET_KEY=
CLERK_PUBLISHABLE_KEY=

# Media provider
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# AI providers
GEMINI_API_KEY=
GROQ_API_KEY=

# Payments
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=

# Monitoring
SENTRY_DSN=

# Email
RESEND_API_KEY=
```

Only configure variables for integrations actually selected. Keep
secrets in the hosting provider's secret manager.

## Appendix B --- Suggested Initial Build Order

1.  Create repository and shared TypeScript contracts.
2.  Set up database, Redis, authentication, and API foundation.
3.  Implement celebration draft CRUD and ownership checks.
4.  Implement secure media upload and media metadata.
5.  Build the multi-step creator form.
6.  Build the first template and configuration-driven renderer.
7.  Add preview and public slug routes.
8.  Add music and animation presets.
9.  Add AI generation through a server-side adapter.
10. Add publish/unpublish and creator dashboard.
11. Add basic analytics and admin template management.
12. Complete security, accessibility, performance, and end-to-end
    testing.
13. Deploy staging, validate, then launch production.

**Final product principle:** The creator should feel that they are
designing a personal celebration, while the engineering system should
treat it as a validated configuration rendered by one reusable, secure,
and performant platform.
