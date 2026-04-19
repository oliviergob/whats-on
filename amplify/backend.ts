import { defineBackend } from '@aws-amplify/backend'
import { auth } from './auth/resource'

/**
 * Amplify Gen2 backend definition.
 *
 * Deploy to sandbox (local dev):
 *   npx ampx sandbox
 *
 * This generates amplify_outputs.json which the frontend reads automatically.
 * Do not commit amplify_outputs.json — it is git-ignored.
 */
defineBackend({ auth })
