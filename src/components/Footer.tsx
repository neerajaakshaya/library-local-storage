import { useLibrary } from '../context/LibraryContext';

export function Footer() {
  const { preferences } = useLibrary();

  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low px-gutter-md sm:px-gutter-lg py-gutter-md">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
        <span className="font-body text-body-sm text-light-on-surface-variant">
          ShelfSpace India • {preferences.campusBranch}
        </span>
        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
          Academic Year 2026-27
        </span>
      </div>
    </footer>
  );
}
