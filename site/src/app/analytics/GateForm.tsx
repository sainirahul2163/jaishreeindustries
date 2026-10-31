import { unlock } from "./gate";

/** Password form shown until the viewer unlocks the dashboard. */
export function GateForm({ error }: { error?: boolean }) {
  return (
    <div className="mx-auto max-w-sm">
      <p className="eyebrow mb-4">Private</p>
      <h1 className="text-2xl font-semibold tracking-tight text-white">
        Analytics
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-secondary">
        These are business figures, so the page is not public. Enter the
        password to continue.
      </p>

      <form action={unlock} className="mt-7">
        <label htmlFor="pw" className="sr-only">
          Password
        </label>
        <input
          id="pw"
          name="password"
          type="password"
          autoComplete="current-password"
          autoFocus
          className="w-full rounded-md border border-border-strong bg-background px-3.5 py-2.5 text-sm text-white focus:border-brand focus:outline-none"
          placeholder="Password"
        />
        {error && (
          <p className="mt-3 text-xs text-fail" role="alert">
            That password was not recognised.
          </p>
        )}
        <button
          type="submit"
          className="mt-4 w-full rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          View analytics
        </button>
      </form>
    </div>
  );
}
