import { signOut } from 'aws-amplify/auth'

export function useSignOut() {
  return async () => {
    await signOut()
    window.location.reload()
  }
}
