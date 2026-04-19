import { defineAuth } from '@aws-amplify/backend'

/**
 * Cognito User Pool — email/password auth.
 *
 * Google OAuth (phase 2):
 *   1. Create an OAuth App in Google Cloud Console
 *   2. Add client ID/secret as Amplify secrets:
 *        npx ampx secret set GOOGLE_CLIENT_ID
 *        npx ampx secret set GOOGLE_CLIENT_SECRET
 *   3. Uncomment the `externalProviders` block below
 *   4. Add your Amplify app domain to the Google OAuth allowed redirect URIs
 */
export const auth = defineAuth({
  loginWith: {
    email: true,

    // -- Uncomment when Google OAuth App is ready --
    // externalProviders: {
    //   google: {
    //     clientId: secret('GOOGLE_CLIENT_ID'),
    //     clientSecret: secret('GOOGLE_CLIENT_SECRET'),
    //   },
    //   callbackUrls: [
    //     'http://localhost:5173',
    //     'https://your-app.amplifyapp.com',
    //   ],
    //   logoutUrls: [
    //     'http://localhost:5173',
    //     'https://your-app.amplifyapp.com',
    //   ],
    // },
  },
})
