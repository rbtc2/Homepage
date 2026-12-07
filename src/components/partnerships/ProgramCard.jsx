'use client';

export default function ProgramCard({ children }) {
  return (
    <a className="pp-prog" href="#" onClick={(event) => event.preventDefault()}>
      {children}
    </a>
  );
}
