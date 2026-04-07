interface OfflineBannerProps {
  isOnline: boolean;
  dataSaved: boolean;
}

export default function OfflineBanner({ isOnline, dataSaved }: OfflineBannerProps) {
  if (isOnline && !dataSaved) return null;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-3 text-center text-sm ${
        !isOnline ? 'bg-orange-500 text-white' : 'bg-[#076834] text-white'
      }`}
    >
      {!isOnline && (
        <span className="flex items-center justify-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm0 12.5a5.5 5.5 0 110-11 5.5 5.5 0 010 11z" />
            <path d="M7.25 4.75h1.5v4.5h-1.5zM7.25 10.25h1.5v1.5h-1.5z" />
          </svg>
          Mode hors ligne — Vos données sont sauvegardées localement
        </span>
      )}
      {isOnline && dataSaved && (
        <span className="flex items-center justify-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" />
          </svg>
          Données sauvegardées localement
        </span>
      )}
    </div>
  );
}
