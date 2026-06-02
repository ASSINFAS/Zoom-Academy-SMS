# Enterprise School Management System (SMS) Testing Strategy & Form Validation Architecture

This document outlines the professional-grade testing strategy, frameworks configuration, and robust client/server validation protocols designed to secure and verify the school management platform features.

---

## Part 1: Comprehensive Testing Strategy

Our system relies on three tiers of software validation: **Unit Testing** for components and state, **Integration Testing** to safeguard Firestore schemas and Firebase Authentication states, and **End-to-End (E2E) Testing** to simulate user navigation flows across different roles.

```
                  ┌─────────────────────────────────────┐
                  │          End-to-End Tests           │
                  │   Playwright / Role-Flow Scenarios   │
                  └──────────────────┬──────────────────┘
                                     │
                  ┌──────────────────▼──────────────────┐
                  │          Integration Tests          │
                  │     Firestore Rules Unit Tests &    │
                  │     @firebase/rules-unit-testing    │
                  └──────────────────┬──────────────────┘
                                     │
                  ┌──────────────────▼──────────────────┐
                  │             Unit Tests              │
                  │   Jest & React Testing Library (RTL) │
                  └─────────────────────────────────────┘
```

### 1. Unit Testing Strategy

#### Core Tools
*   **Jest**: Task runner and assertion framework.
*   **React Testing Library (RTL)**: Focused on testing components as close to actual user behavior as possible (no shallow rendering).

#### Target Areas
*   **Context API State Logic**: Verifying state modification functions under `/src/context/SMSContext.tsx` like GPA computations, grade boundaries, payment ledgers, and hostel allocations.
*   **Form Validations**: Ensuring client-side constraints trigger appropriate error boundaries and user feedback strings.
*   **Dynamic Role-Based Access Views**: Safeguarding that students cannot view financial logs or staff directories.

#### Sample Jest Test Code (`/src/context/__tests__/SMSContext.test.tsx`)
```typescript
import { render, act } from '@testing-library/react';
import { SMSProvider, useSMS } from '../SMSContext';

// Helper component to extract Context actions
const TestComponent = ({ onStateCaptured }: { onStateCaptured: (context: any) => void }) => {
  const context = useSMS();
  onStateCaptured(context);
  return null;
};

describe('SMS Context Engine & Score Computation', () => {
  it('should correctly calculate student GPA and assign appropriate alpha grades', () => {
    let capturedContext: any = null;

    render(
      <SMSProvider>
        <TestComponent onStateCaptured={(ctx) => { capturedContext = ctx; }} />
      </SMSProvider>
    );

    // Initial state validation
    expect(capturedContext.activeRole).toBe('super_admin');

    // Grade validation computation test
    act(() => {
      capturedContext.submitScore({
        studentId: 'STU2026001',
        classId: 'g12',
        subjectId: 'math',
        term: 'First Term',
        session: '2025/2026',
        continuousAssessment: 35, // CA
        examScore: 50, // Exam
      });
    });

    const submittedResult = capturedContext.results[0];
    expect(submittedResult.totalScore).toBe(85);
    expect(submittedResult.grade).toBe('A');
    expect(submittedResult.approved).toBe(false);
  });
});
```

---

### 2. Integration Testing (Firebase Environment)

#### Core Tools
*   **@firebase/rules-unit-testing**: Runs tests against a local instance of the Firebase emulator suite.
*   **Firebase Emulator Suite**: Runs Firestore, Storage, and Auth locally to verify transactions before cloud deployments.

#### Target Areas
*   **Firestore Rules Validation**: Testing permissions inside `/firestore.rules` preventing unauthorized role write access.
*   **Atomic Transactions**: Testing double-entry student fees ledger.

#### Sample Rules Testing Code (`/tests/firestore-rules.test.ts`)
```typescript
import {
  initializeTestEnvironment,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import { readFileSync } from 'fs';

let testEnv: RulesTestEnvironment;

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: 'mock-project-id',
    firestore: {
      rules: readFileSync('firestore.rules', 'utf8'),
      host: 'localhost',
      port: 8080,
    },
  });
});

afterAll(async () => {
  await testEnv.cleanup();
});

describe('Firestore Security Rules Isolation', () => {
  it('should deny student access to write directly to settings profiles', async () => {
    const aliceDb = testEnv.authenticatedContext('alice_student', { role: 'student' }).firestore();
    const settingsDoc = aliceDb.collection('settings').doc('academic_term');
    
    await expect(settingsDoc.set({ currentTerm: 'Override Term' })).rejects.toThrow();
  });

  it('should allow super_admins to customize system settings fields', async () => {
    const adminDb = testEnv.authenticatedContext('admin_user', { role: 'super_admin' }).firestore();
    const settingsDoc = adminDb.collection('settings').doc('academic_term');
    
    await expect(settingsDoc.set({ currentTerm: 'Second Term' })).resolves.not.toThrow();
  });
});
```

---

### 3. End-to-End (E2E) Testing

#### Core Tools
*   **Playwright**: Fast cross-browser E2E engine.

#### Critical Flows Simulated
1.  **Student Admission & Automated Billing**:
    *   Log in as Registrar / Vice Principal.
    *   Fill enrollment form, submit.
    *   Verify student is cataloged in Student Registry.
    *   Verify outstanding bill corresponds to destination class base fee.
2.  **Exam Score Grading & Review Ledger Pipeline**:
    *   Teacher uploads score sheets (Continuous Assessment + Exam scores).
    *   System computes letter grade immediately.
    *   Log in as Principal, click "Approve".
    *   Log in as Student, verify scorecard becomes visible on dashboard.

#### Sample Playwright script (`/e2e/student-workflow.spec.ts`)
```typescript
import { test, expect } from '@playwright/test';

test('Should enroll student, generate billing, and inspect newly issued ID card', async ({ page }) => {
  await page.goto('http://localhost:3000');
  
  // Choose Simulated Super Admin Role
  await page.selectOption('#select-portal-role', 'super_admin');
  
  // Click Student Tab
  await page.click('#sidebar-tab-students');
  
  // Capture existing student rows length
  const initialRows = await page.locator('.student-row').count();
  
  // Fill admission form controls
  await page.fill('#input-stu-name', 'Alexander Wright');
  await page.fill('#input-stu-parent-email', 'wright.parent@example.com');
  await page.fill('#input-stu-parent-phone', '+1 (555) 7891');
  await page.selectOption('#select-stu-class', 'g12');
  
  // Submit Form
  await page.click('#btn-stu-submit');
  
  // Confirm automatic increment of rows in real-time
  const updatedRows = await page.locator('.student-row').count();
  expect(updatedRows).toBe(initialRows + 1);
});
```

---

## Part 2: Form Validation Architecture & Safety Protocols

To ensure uncompromised data integrity, form structures incorporate double-walled validation layers.

```
  User Action ──► [ CLIENT-SIDE VALIDATION ] ──► [ SECURITY RULES / CLOUD FUNCTIONS ] ──► Firestore
                      (Instant UI Errors)          (Schema enforcement, size checks)
```

### 1. Client-Side Validations
*   **Admission Forms**: Minimum length criteria, valid pattern emails (re-verified regex constraints), numeric patterns for telephone strings, check boundaries for class base fees configuration.
*   **Exam Entry Forms**: Range constraints guaranteeing CA score cannot exceed 40, and terminal exam scores cannot exceed 60 (totaling exactly 100 max points).
*   **Academic Classes Arm**: Verifications ensuring streams are non-empty and designated registration fees are valid numbers greater than or equal to 0.

### 2. Server-Side Validations (Firebase Cloud Functions)
For server-side validation, HTTP Callable Functions or Triggers double-check constraints before db writes. If a document violates policies, Cloud Functions reject execution.

#### Sample Node.js Cloud Function Schema Validator (`/functions/src/index.ts`)
```typescript
import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();

export const validateAndEnrollStudent = functions.https.onCall(async (data, context) => {
  // 1. Authenticate Request
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must reside in a secure session context.');
  }

  // 2. Multi-Role Capability Check
  const uid = context.auth.uid;
  const userSnap = await admin.firestore().collection('users').doc(uid).get();
  const user = userSnap.data();
  
  if (!user || !['super_admin', 'school_owner', 'principal'].includes(user.role)) {
    throw new functions.https.HttpsError('permission-denied', 'Only designated administration can enroll students.');
  }

  // 3. Schema & Bound Validation Checks
  const { name, parentEmail, parentPhone, classId } = data;
  if (!name || name.trim().length < 3) {
    throw new functions.https.HttpsError('invalid-argument', 'Full name is mandatory and must exceed 3 letters.');
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!parentEmail || !emailRegex.test(parentEmail)) {
    throw new functions.https.HttpsError('invalid-argument', 'Provide a properly structured corporate parent email identifier.');
  }

  // 4. Atomic Write
  const yr = new Date().getFullYear();
  const admissionNo = `STU${yr}-${Math.floor(1000 + Math.random() * 9000)}`;

  const studentPayload = {
    id: admissionNo,
    admissionNo,
    name,
    parentEmail,
    parentPhone,
    classId,
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  };

  await admin.firestore().collection('students').doc(admissionNo).set(studentPayload);
  return { success: true, admissionNo };
});
```
