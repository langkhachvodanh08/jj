export function BrandLogo({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3L6 7.8V16.9C6 24.7 11.1 31.3 18 33.4C24.9 31.3 30 24.7 30 16.9V7.8L18 3Z"
        fill="#DC1F26"
      />
      <path
        d="M18 6.4L9.2 10V16.8C9.2 22.8 12.9 27.9 18 29.8V6.4Z"
        fill="#0F266B"
        fillOpacity="0.28"
      />
      <circle cx="14.5" cy="14.8" r="2.2" fill="#FFFFFF" />
      <circle cx="21.5" cy="14.8" r="2.2" fill="#FFFFFF" />
      <path
        d="M11.6 22.2C12.3 19.8 14.3 18.6 16.4 18.6C17.1 18.6 17.6 18.8 18 19.1C18.4 18.8 18.9 18.6 19.6 18.6C21.7 18.6 23.7 19.8 24.4 22.2"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
