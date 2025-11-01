
import React from 'react';

const MusicNoteIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M14.25 2.25a.75.75 0 01.75.75v11.516l3.96-2.28c.45-.26.99.034 1.135.513l1.168 3.79c.144.468-.135.975-.6.975H4.5a.75.75 0 01-.75-.75V3a.75.75 0 01.75-.75h10.5zM15 3.75H4.5v11.332l10.37-5.986V3.75z"
      clipRule="evenodd"
    />
  </svg>
);

export default MusicNoteIcon;