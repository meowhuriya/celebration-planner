"use client";

interface HostPhoneFieldProps {
  phoneInput: string;
  phoneError: string;
  onPhoneChange: (val: string) => void;
}

export function HostPhoneField({
  phoneInput,
  phoneError,
  onPhoneChange,
}: HostPhoneFieldProps) {
  return (
    <div className="space-y-1.5 rounded-xl border border-[#E8DCC8] bg-[#FFFDF8] p-3.5">
      <label
        htmlFor="host-phone-input"
        className="block text-xs font-semibold text-[#2B1B14]"
      >
        Host WhatsApp Number (optional)
      </label>
      <div className="flex gap-2">
        <input
          id="host-phone-input"
          type="tel"
          value={phoneInput}
          onChange={(e) => onPhoneChange(e.target.value)}
          placeholder="e.g. 919876543210 (with country code)"
          className="flex-1 rounded-lg border border-[#E8DCC8] bg-[#FBF6EE] px-3 py-1.5 text-xs text-[#2B1B14] focus:border-[#5B1A2B] focus:outline-none focus:ring-1 focus:ring-[#5B1A2B]"
        />
      </div>
      {phoneError && (
        <p className="text-[11px] font-medium text-rose-600">{phoneError}</p>
      )}
      <p className="text-[11px] text-[#6B5848]">
        When set, guests can tap &ldquo;Send my reply&rdquo; to send their RSVP
        directly to your WhatsApp. This number is stored inside the link.
      </p>
    </div>
  );
}
