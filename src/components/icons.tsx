import type { SVGProps } from "react";

export function JoystickIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 16.4c-2.4-1-4.8-1-7.2 0" />
      <path d="M12 13V8" />
      <circle cx="12" cy="5.5" r="2.5" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

export function RagdollIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="7" r="2" />
        <path d="M10 12v-3h4v3" />
        <path d="m14.5 10.5 3 3" />
        <path d="m9.5 10.5-3 3" />
        <path d="M10 18-2 20" />
        <path d="m14 18 8 2" />
    </svg>
  );
}

export function WeaponIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 7.5V4.2c0-1.2-1-2.2-2.2-2.2h-3.6c-1.2 0-2.2 1-2.2 2.2V7.5" />
      <path d="M8 8.5v3.3c0 .7.6 1.2 1.2 1.2h5.6c.7 0 1.2-.6 1.2-1.2V8.5" />
      <path d="M10.5 13H12l1.5 5h-3l1.5-5z" />
      <path d="M5 8.5h14" />
    </svg>
  );
}

export function ArenaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="16" width="18" height="4" rx="2" />
      <rect x="7" y="10" width="10" height="3" rx="1.5" />
      <rect x="10" y="4" width="4" height="3" rx="1" />
    </svg>
  );
}
