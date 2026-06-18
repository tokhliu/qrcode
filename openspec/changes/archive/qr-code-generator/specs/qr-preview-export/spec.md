## ADDED Requirements

### Requirement: Real-time preview
The system SHALL render a live preview of the QR code that updates whenever the content or styling changes, without a manual "generate" step.

#### Scenario: Content change updates preview
- **WHEN** the user edits a content field
- **THEN** the preview QR updates to reflect the new payload within a short, perceptibly immediate delay

#### Scenario: Style change updates preview
- **WHEN** the user changes a color, dot style, or error-correction level
- **THEN** the preview re-renders with the new styling

#### Scenario: Empty input placeholder
- **WHEN** no valid content has been entered
- **THEN** the preview area shows a neutral placeholder rather than an invalid QR

### Requirement: PNG export
The system SHALL allow the user to download the current QR code as a PNG file at a user-selected size.

#### Scenario: Download PNG
- **WHEN** the user selects PNG and clicks download
- **THEN** the browser saves a `.png` raster image of the current QR at the selected pixel size

### Requirement: SVG export
The system SHALL allow the user to download the current QR code as a scalable SVG file.

#### Scenario: Download SVG
- **WHEN** the user selects SVG and clicks download
- **THEN** the browser saves a `.svg` vector file that reproduces the styled QR

### Requirement: JPG export
The system SHALL allow the user to download the current QR code as a JPG file at a user-selected size, with a non-transparent background.

#### Scenario: Download JPG
- **WHEN** the user selects JPG and clicks download
- **THEN** the browser saves a `.jpg` image rendering the background as opaque

### Requirement: Size selection
The system SHALL let the user choose an export size/resolution for raster formats from a set of presets or a numeric input.

#### Scenario: Selecting export size
- **WHEN** the user sets the export size to 1024 px and downloads a PNG
- **THEN** the saved PNG is 1024×1024 px (excluding optional quiet-zone margin handling)

### Requirement: Client-side only generation
The system SHALL generate and export QR codes entirely in the browser without transmitting user content to any server.

#### Scenario: Offline generation
- **WHEN** the user generates and downloads a QR while offline after initial load
- **THEN** generation and download succeed with no network request carrying user content
