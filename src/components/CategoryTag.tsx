interface CategoryTagProps {
  label: string
}

export function CategoryTag({ label }: CategoryTagProps) {
  return (
    <span className="inline-block px-2 py-0.5 text-2xs font-medium tracking-widest uppercase text-tag-text bg-tag rounded-sm">
      {label}
    </span>
  )
}
