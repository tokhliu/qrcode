## ADDED Requirements

### Requirement: Color customization
The system SHALL allow the user to set the QR foreground (dot) color and background color, and SHALL apply them to the live preview.

#### Scenario: Changing foreground color
- **WHEN** the user picks a foreground color
- **THEN** the QR dots render in that color in the preview

#### Scenario: Changing background color
- **WHEN** the user picks a background color
- **THEN** the QR background renders in that color, including a transparent background option

### Requirement: Dot and eye styling
The system SHALL offer selectable dot styles (e.g., square, rounded, dots) and corner/eye styles, applied to the rendered QR.

#### Scenario: Rounded dots
- **WHEN** the user selects a rounded dot style
- **THEN** the preview renders the QR modules with rounded shapes

#### Scenario: Eye style
- **WHEN** the user selects a corner-square (eye) style
- **THEN** the three finder patterns render in the chosen style

### Requirement: Error correction level
The system SHALL let the user choose an error-correction level (L, M, Q, H) and SHALL default to a level (M or higher) sufficient for typical scanning, automatically using a higher level when a logo is added.

#### Scenario: Selecting error correction
- **WHEN** the user selects level `H`
- **THEN** the QR is regenerated using high error correction

#### Scenario: Logo raises error correction
- **WHEN** the user adds a center logo while error correction is below `H`
- **THEN** the system uses at least level `H` to preserve scannability

### Requirement: Center logo overlay
The system SHALL allow the user to upload an image to overlay at the QR center and SHALL size it so the code remains scannable.

#### Scenario: Adding a logo
- **WHEN** the user uploads a PNG logo
- **THEN** the logo appears centered over the QR at a size that does not exceed the safe coverage area

#### Scenario: Removing a logo
- **WHEN** the user removes the uploaded logo
- **THEN** the QR re-renders without the overlay

### Requirement: Scannability safeguards
The system SHALL warn the user when chosen styling (e.g., low contrast colors or oversized logo) is likely to make the code unscannable.

#### Scenario: Low contrast warning
- **WHEN** the user selects foreground and background colors with insufficient contrast
- **THEN** the system displays a warning that the code may not scan reliably
