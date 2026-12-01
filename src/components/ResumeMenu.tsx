import { useEffect, useId, useRef, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import { TbNotes } from "react-icons/tb";
import { resumes } from "../data/resume";
import HoverLinks from "./HoverLinks";

const ResumeMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionsId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Restore focus only from inside the menu; never pull it from elsewhere.
      if (menuRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      setIsOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  // Ignore a null relatedTarget: Safari blurs on mousedown, and hiding the link would cancel its click.
  const closeOnFocusLeave = (event: React.FocusEvent<HTMLDivElement>) => {
    const nextFocus = event.relatedTarget;
    if (nextFocus && !menuRef.current?.contains(nextFocus)) {
      setIsOpen(false);
    }
  };

  // Move focus to the button first; hiding the focused link would drop it to <body>.
  const closeOnLinkClick = () => {
    buttonRef.current?.focus();
    setIsOpen(false);
  };

  return (
    <div className="resume-menu" ref={menuRef} onBlur={closeOnFocusLeave}>
      <button
        ref={buttonRef}
        type="button"
        className="resume-button"
        aria-expanded={isOpen}
        aria-controls={optionsId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <HoverLinks text="Résumé" />
        <TbNotes aria-hidden="true" />
      </button>
      {/* After the button so Tab reaches the PDFs next; CSS still places them above the pill. */}
      <div id={optionsId} className="resume-options" hidden={!isOpen}>
        {resumes.map((resume) => (
          <a
            key={resume.href}
            href={resume.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="disable"
            onClick={closeOnLinkClick}
          >
            {resume.label}
            <MdArrowOutward aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
};

export default ResumeMenu;
