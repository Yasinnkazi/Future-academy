export default function ScrollProgress() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-0.5">
      <div
        className="h-full bg-gradient-to-r from-brand-500 via-accent-500 to-brand-600 origin-left"
        style={{
          scale: 'var(--scroll-progress, 0) 1',
          transformOrigin: 'left center',
        }}
      />
    </div>
  )
}
