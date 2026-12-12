'use client';

// INT2-010 : confirmation avant action destructive (suspension, revocation).
// Aucun style propre : la classe est fournie par le composant parent.
export function ConfirmSubmitButton({
  message,
  className,
  children,
}: {
  message: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
