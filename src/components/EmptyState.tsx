interface EmptyStateProps {
  title: string
  body: string
}

export function EmptyState({ title, body }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <p className="font-serif text-lg text-ink-secondary mb-2">{title}</p>
      <p className="text-sm text-ink-muted max-w-xs leading-relaxed">{body}</p>
    </div>
  )
}
