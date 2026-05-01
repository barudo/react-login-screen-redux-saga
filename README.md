# Build me a login screen on React

## Job Description

This is a simple, straightforward, very small project.

Create a login screen according to the attached prototype.

The screen must be in Portuguese, matching the attached reference. Code comments should also be in Portuguese when comments are necessary.

## Screen Characteristics

- E-mail and password (`senha`) are obligatory fields.
- The password (`senha`) field must contain a button that shows and hides the user's password when clicked.
- By clicking the ENTER (`entrar`) button, the screen must call a Redux/Saga flow.
- Use `console.log` inside the Saga to present the data filled by the user in the login form.
- Consider validations for possible errors and obligatory fields.
- The screen must be responsive and adapt to mobile devices.

## Technical Requirements

1. The project must be developed in React using Hooks.
2. Use Redux for login.
3. No APIs are necessary for this test.
4. The frontend must use Material UI. The reference projects still use Material UI v4, but the latest version may be used if preferred.
5. The prototype must be completely considered for development. If changes are necessary, describe them as comments in the code itself so they can be considered.
6. React Hook Form may be used for the forms, but it is not obligatory.
7. At least 3 components must be created.

## Acceptance Criteria

| ID | Type | Description |
| --- | --- | --- |
| 1 | Critical | Login screen matches the attached prototype layout and uses the provided Portuguese text labels. |
| 2 | Critical | Form includes required email and password fields with a functional show/hide password toggle. |
| 3 | Critical | Submitting the form dispatches a Redux action that triggers a Saga which logs the entered credentials to the console. |
| 4 | Critical | Form implements validation for required fields and displays error messages before submission. |
| 5 | Critical | Interface is fully responsive and works correctly on mobile devices. |
| 6 | Critical | Code is structured into at least 3 separate React components. |

## Solution

The solution is implemented in the project root using React, Hooks, Material UI, Redux, and Redux-Saga.

### Main Commands

```bash
npm install
npm run dev
npm run build
npm run lint
```

The development server runs with Vite. After `npm run dev`, open the local URL printed in the terminal.
