export function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-16">
      <div
        className="w-6 h-6 rounded-full border-2 border-rule border-t-accent animate-spin"
        role="status"
        aria-label="Loading"
      />
    </div>
  )
}

export function LoadingRow() {
  return (
    <div className="flex justify-center py-4">
      <div
        className="w-4 h-4 rounded-full border-2 border-rule border-t-accent animate-spin"
        role="status"
        aria-label="Loading more"
      />
    </div>
  )
}
