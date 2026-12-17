import { useLibrary } from '../context/LibraryContext';

export function Toast() {
  const { toastMessage } = useLibrary();

  if (!toastMessage) return null;

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 bg-light-inverse-surface text-light-inverse-on-surface px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant flex items-center gap-gutter-sm shadow-lg"
    >
      <span
        className="material-symbols-outlined text-title-md text-light-inverse-primary"
        aria-hidden="true"
      >
        check_circle
      </span>
      <span id="toast-message" className="font-label text-label-md">
        {toastMessage}
      </span>
    </div>
  );
}
