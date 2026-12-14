/** YouTube play-button mark, used where we link to the lesson channel (brand.youtubeUrl). */
export function YouTubeIcon({ className, width = 28 }: { className?: string; width?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 20"
      width={width}
      height={(width * 20) / 28}
      className={className}
    >
      <rect width="28" height="20" rx="5.6" fill="#FF0000" />
      <path d="M11.2 5.7v8.6l7.4-4.3z" fill="#FFFFFF" />
    </svg>
  );
}
