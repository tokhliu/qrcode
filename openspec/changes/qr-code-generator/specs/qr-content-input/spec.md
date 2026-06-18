## ADDED Requirements

### Requirement: Content type selection
The system SHALL let the user choose a QR content type from at least: URL, Text, Email, Phone, SMS, WiFi, and vCard. The selected type SHALL determine which input fields are displayed.

#### Scenario: Switching content type
- **WHEN** the user selects a different content type
- **THEN** the system displays the input fields appropriate to that type and clears or preserves prior input for the new type's payload

#### Scenario: Default content type
- **WHEN** the app first loads
- **THEN** the URL content type is selected by default with an empty URL field

### Requirement: URL payload encoding
The system SHALL encode a URL input into a QR payload that opens the URL when scanned, prepending `https://` when the user omits a scheme.

#### Scenario: URL without scheme
- **WHEN** the user enters `example.com`
- **THEN** the encoded payload is `https://example.com`

#### Scenario: URL with scheme
- **WHEN** the user enters `http://example.com/path`
- **THEN** the encoded payload is `http://example.com/path` unchanged

### Requirement: Text payload encoding
The system SHALL encode arbitrary plain text exactly as entered.

#### Scenario: Plain text
- **WHEN** the user enters `Hello World`
- **THEN** the encoded payload is `Hello World`

### Requirement: Email payload encoding
The system SHALL encode email content as a `mailto:` payload including optional subject and body.

#### Scenario: Email with subject and body
- **WHEN** the user enters recipient `a@b.com`, subject `Hi`, and body `Test`
- **THEN** the encoded payload is `mailto:a@b.com?subject=Hi&body=Test` with subject and body URL-encoded

### Requirement: Phone and SMS payload encoding
The system SHALL encode phone input as a `tel:` payload and SMS input as an `sms:` payload including optional message body.

#### Scenario: Phone number
- **WHEN** the user enters phone `+886912345678` for the Phone type
- **THEN** the encoded payload is `tel:+886912345678`

#### Scenario: SMS with message
- **WHEN** the user enters number `+886912345678` and message `Hello`
- **THEN** the encoded payload is `sms:+886912345678?body=Hello` (or `SMSTO:` equivalent) with the body URL-encoded

### Requirement: WiFi payload encoding
The system SHALL encode WiFi input (SSID, password, encryption type, hidden flag) into the standard WiFi QR payload format.

#### Scenario: WPA WiFi network
- **WHEN** the user enters SSID `MyNet`, password `secret`, encryption `WPA`, hidden `false`
- **THEN** the encoded payload is `WIFI:T:WPA;S:MyNet;P:secret;H:false;;` with special characters escaped

#### Scenario: Open network without password
- **WHEN** the user enters SSID `Guest`, encryption `nopass`
- **THEN** the encoded payload is `WIFI:T:nopass;S:Guest;;` with no password field

### Requirement: vCard payload encoding
The system SHALL encode contact input (name, phone, email, organization, URL) into a valid vCard payload.

#### Scenario: Contact card
- **WHEN** the user enters name `Jane Doe`, phone `+1234`, email `jane@x.com`
- **THEN** the encoded payload is a valid vCard containing `FN:Jane Doe`, `TEL:+1234`, and `EMAIL:jane@x.com`

### Requirement: Input validation
The system SHALL validate type-specific fields and indicate when input is empty or malformed, without crashing.

#### Scenario: Empty required field
- **WHEN** a required field for the selected type is empty
- **THEN** the system shows a non-blocking hint and renders no QR (or a placeholder) instead of an invalid code

#### Scenario: Malformed email
- **WHEN** the user enters an email recipient missing `@`
- **THEN** the system flags the field as invalid
