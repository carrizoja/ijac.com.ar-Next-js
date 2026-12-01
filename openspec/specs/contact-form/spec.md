# contact-form Specification

## Purpose
TBD - created by archiving change contact-form. Update Purpose after archive.

## Requirements

### Requirement: Visitors can send a message from the Contact section
The Contact section MUST render a form with name, email, optional phone and message fields, labeled in the page's locale, that posts the submission as JSON to `https://api.web3forms.com/submit` with the configured access key. The form MUST NOT render while the access key is empty.

#### Scenario: Successful submission
- **WHEN** a visitor fills the required fields and submits
- **THEN** the form sends `access_key`, `name`, `email`, `phone`, `message`, `from_name` and a `subject` naming the locale (`(ES)` or `(EN)`)
- **AND** the submit button is disabled while the request is in flight
- **AND** on a `success: true` response a status message thanks the visitor and the fields are cleared

#### Scenario: Failed submission
- **WHEN** the request fails, returns a non-2xx status or `success: false`
- **THEN** an alert explains the failure and links to WhatsApp and the business email
- **AND** the entered values are kept

#### Scenario: Bot fills the honeypot
- **WHEN** the hidden `botcheck` field has a value on submit
- **THEN** no request is sent and the success message is shown

#### Scenario: English page
- **WHEN** the form renders with `locale="en"`
- **THEN** labels, button, status and alert copy are in English

#### Scenario: Contact pages
- **WHEN** a visitor opens `/contact` or `/en/contact`
- **THEN** the form renders after the business hours, inside a panel that stays dark in both themes

#### Scenario: Access key missing
- **WHEN** `business.web3formsAccessKey` is empty
- **THEN** the home Contact section and the contact pages render without the form

### Requirement: The privacy policy discloses the form processor
The Spanish privacy policy MUST state that contact form submissions are processed by Web3Forms and delivered by email.

#### Scenario: Visitor reads the policy
- **WHEN** a visitor opens `/politica-de-privacidad`
- **THEN** the page names Web3Forms as the processor of contact form submissions
