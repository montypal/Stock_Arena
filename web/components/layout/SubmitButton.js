'use client';
import { useFormStatus } from 'react-dom';
import Glass from '../liquid-glass/Glass';
// Submit button that reacts while its form's server action runs: it shows a
// spinner, swaps to `pendingLabel`, and disables itself so a slow network
// can't double-submit (e.g. two buy orders).
//
// The glass paints a button from its own flat colour, so a `primary`/`blue`
// button hands its fill colour to the glass instead of a CSS gradient.
const TINT = {
  primary: '#2ee06f',
  blue: '#5b9df7',
  danger: '#ff7a6b',
};

export default function SubmitButton({ children, pendingLabel, className = 'btn primary', disabled, ...rest }) {
  const { pending } = useFormStatus();
  const tokens = className.split(/\s+/);
  const fill = tokens.find((t) => t in TINT);
  const tintColor = fill ? TINT[fill] : undefined;
  return (
    <Glass
      as="button"
      type="submit"
      className={className}
      tintColor={tintColor}
      tint={tintColor ? 0.72 : undefined}
      disabled={disabled || pending}
      aria-busy={pending ? 'true' : undefined}
      data-pending={pending ? 'true' : undefined}
      {...rest}
    >
      {pending ? <span className="btn-spinner" aria-hidden="true" /> : null}
      <span className="btn-label">{pending && pendingLabel ? pendingLabel : children}</span>
    </Glass>
  );
}
