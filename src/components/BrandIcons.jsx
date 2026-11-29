export function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function TechGlyph({ id, className = 'w-6 h-6' }) {
  switch (id) {
    case 'c':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5 20.5 7.25v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M14.8 9.2a4.2 4.2 0 1 0 0 5.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5 20.5 7.25v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11.6 9.3a3.7 3.7 0 1 0 0 5.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M14 12h2.4M15.2 10.8v2.4M17.4 12h2M18.4 11v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7 11h8.5v3.5A4.25 4.25 0 0 1 11.25 18.75 4.25 4.25 0 0 1 7 14.5V11Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M15.5 11.8h1.8a1.7 1.7 0 0 1 0 3.4h-1.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6 20.5h11M10 8c0-1.4 1.5-1.6 1.5-3M13.5 8c0-1.4 1.5-1.6 1.5-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11 10.5v4.8a1.7 1.7 0 0 1-3.1.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.8 11.2a1.7 1.7 0 0 0-2.6.5c-.4.9.3 1.5 1.4 1.8 1.2.3 1.7 1 1.3 2a1.8 1.8 0 0 1-3 .6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 3.5h15l-1.4 14.4L12 20.5l-6.1-2.6L4.5 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M15.5 7.5H8.8l.3 3.5h5.8l-.5 4.2-2.4.8-2.4-.8-.2-1.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 3.5h15l-1.4 14.4L12 20.5l-6.1-2.6L4.5 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.5 7.8h7l-.3 3.1H9.3m5.9 0-.4 4.2-2.8.9-2.8-.9-.1-1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.7" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9.5 15V9l5 6V9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 12h7.5M4 12a4 4 0 1 1 7.2 2.4M14 9l6 6M20 9l-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3c3.6 3.7 5.2 7 5.2 10.2 0 3-2 5.4-5.2 7.2-3.2-1.8-5.2-4.2-5.2-7.2C6.8 10 8.4 6.7 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 8.5v13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7.5 10.5c1-2.7 2.8-3.8 5-3.2 1.8.5 2.4 2.3 3.7 2.7 1.3.4 2.4-.1 3.3-1.4-1 2.7-2.8 3.8-5 3.2-1.8-.5-2.4-2.3-3.7-2.7-1.3-.4-2.4.1-3.3 1.4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4.5 15.5c1-2.7 2.8-3.8 5-3.2 1.8.5 2.4 2.3 3.7 2.7 1.3.4 2.4-.1 3.3-1.4-1 2.7-2.8 3.8-5 3.2-1.8-.5-2.4-2.3-3.7-2.7-1.3-.4-2.4.1-3.3 1.4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5c-3 0-3.5 1.3-3.5 2.8v2h5.2v.9H7.2c-1.8 0-3.2 1.1-3.2 3.3v1c0 2.1 1.2 3.2 3 3.2h1.5v-2.1c0-1.6 1.3-2.9 3-2.9h4c1.5 0 2.5-1 2.5-2.5V6.3c0-1.6-1.3-2.8-3.2-2.8H12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 20.5c3 0 3.5-1.3 3.5-2.8v-2h-5.2v-.9h6.5c1.8 0 3.2-1.1 3.2-3.3v-1c0-2.1-1.2-3.2-3-3.2h-1.5v2.1c0 1.6-1.3 2.9-3 2.9H8.5c-1.5 0-2.5 1-2.5 2.5v2.9c0 1.6 1.3 2.8 3.2 2.8H12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="10.2" cy="6" r="0.8" fill="currentColor" />
          <circle cx="13.8" cy="18" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="5.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.3 14.2V9.8h1.8a1.3 1.3 0 0 1 0 2.6H6.3M10.8 14.2V9.8M10.8 12h2a1.2 1.2 0 0 1 1.2 1.2v1M15.8 14.2V9.8h1.8a1.3 1.3 0 0 1 0 2.6h-1.8" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.2" ry="2.7" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.8 6.2v5.6c0 1.5 3.2 2.7 7.2 2.7s7.2-1.2 7.2-2.7V6.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.8 11.8v5.8c0 1.5 3.2 2.7 7.2 2.7s7.2-1.2 7.2-2.7v-5.8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.8 9.8a1.2 1.2 0 0 0-1.5.5c-.2.6.2 1 1 1.2.8.2 1.2.7.9 1.4a1.3 1.3 0 0 1-2 .4M12.2 9.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.6 3.2 1.2 1.2M16.2 9.5v4h2.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="2.5" transform="rotate(45 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="8.5" r="1.4" fill="currentColor" />
          <circle cx="12" cy="15.5" r="1.4" fill="currentColor" />
          <circle cx="15.3" cy="12" r="1.4" fill="currentColor" />
          <path d="M9.7 6.3 12 8.5v7M12 8.5l3.3 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M16.8 3.5 20.5 5.2v13.6l-3.7 1.7-8.8-8 8.8-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16.8 3.5v17M4 8.2l4 3.8-4 3.8 1.8 1.4L10 12 5.8 6.8 4 8.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 14.8 15.8 7.5M11.6 7.8l4.2-.3-.3 4.2M9.2 11.2l3.6 3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'github':
    default:
      return <GitHubIcon className={className} />;
  }
}
