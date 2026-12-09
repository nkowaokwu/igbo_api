// Example Firebase configuration.
//
// Copy this file to `firebaseConfigs.local.ts` and fill in the values for your
// own Firebase project (see .github/FIREBASE_CONFIG.md). The local file is
// gitignored, so your project IDs and keys never end up in a commit.
//
// `firebaseConfigs.local.ts` is optional: when it is absent the placeholders
// below are used, which is enough for the emulator-based dev/test workflow.

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

const local: Partial<{
  STAGING_FIREBASE_CONFIG: FirebaseConfig,
  PRODUCTION_FIREBASE_CONFIG: FirebaseConfig,
}> = (() => {
  try {
    return require('./firebaseConfigs.local');
  } catch {
    return {};
  }
})();

export const STAGING_FIREBASE_CONFIG: FirebaseConfig = local.STAGING_FIREBASE_CONFIG ?? {
  apiKey: 'your-staging-api-key',
  authDomain: 'your-staging-project.firebaseapp.com',
  projectId: 'your-staging-project',
  storageBucket: 'your-staging-project.appspot.com',
  messagingSenderId: 'your-staging-sender-id',
  appId: 'your-staging-app-id',
};

export const PRODUCTION_FIREBASE_CONFIG: FirebaseConfig = local.PRODUCTION_FIREBASE_CONFIG ?? {
  apiKey: 'your-production-api-key',
  authDomain: 'your-production-project.firebaseapp.com',
  projectId: 'your-production-project',
  storageBucket: 'your-production-project.appspot.com',
  messagingSenderId: 'your-production-sender-id',
  appId: 'your-production-app-id',
};
