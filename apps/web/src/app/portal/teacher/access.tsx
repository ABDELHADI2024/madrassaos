export function TeacherAccessDenied({ message }: { message: string }) {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        Accès refusé : {message}
      </div>
    </main>
  );
}
