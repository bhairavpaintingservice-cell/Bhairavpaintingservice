type ConsentCheckboxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  tone?: "dark" | "light"
}

export default function ConsentCheckbox({ checked, onChange, tone = "dark" }: ConsentCheckboxProps) {
  const textClass = tone === "light" ? "text-gray-700" : "text-white"
  return (
    <>
      <label className={`mt-5 flex cursor-pointer items-start gap-2 text-xs ${textClass}`}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#1B2B8A]"
        />
        <span>
          I agree to the{" "}
          <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            Privacy Policy
          </a>{" "}
          and{" "}
          <a href="/terms-and-conditions" target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            Terms and Conditions
          </a>
        </span>
      </label>
      <p className={`mt-2 text-xs font-bold ${textClass}`}>No payment needed on this website. Never send money online.</p>
    </>
  )
}
