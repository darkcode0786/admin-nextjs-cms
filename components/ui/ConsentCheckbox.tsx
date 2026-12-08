import type { ChangeEvent } from "react";
import Link from "next/link";

export default function ConsentCheckbox({
  checked,
  onChange,
}: {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}) {
  const controlled = typeof onChange === "function";
  return (
    <label className="flex items-start gap-2.5 text-[13px] leading-snug text-ink">
      <input
        type="checkbox"
        name="consent"
        required
        {...(controlled
          ? { checked, onChange: (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.checked) }
          : { defaultChecked: true })}
        className="mt-0.5 size-4 shrink-0 cursor-pointer accent-rose"
      />
      <span>
        I Agree to{" "}
        <Link
          href="/terms-of-service"
          className="font-semibold text-blue hover:underline"
          onClick={(event) => event.stopPropagation()}
        >
          Terms and Conditions
        </Link>
        {" & "}
        <Link
          href="/privacy-policy"
          className="font-semibold text-blue hover:underline"
          onClick={(event) => event.stopPropagation()}
        >
          Privacy Policy
        </Link>
      </span>
    </label>
  );
}
