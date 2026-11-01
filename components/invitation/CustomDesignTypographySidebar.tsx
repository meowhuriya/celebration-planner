"use client";

import type {
  CustomDesignBox,
  CustomDesignState,
  FontFamilyOption,
} from "@/lib/custom-design/types";
import type { QrSizeCheckResult } from "@/lib/custom-design/placement";

export const FONT_OPTIONS: { label: string; value: FontFamilyOption }[] = [
  { label: "Classic Serif (Playfair)", value: "Playfair Display, serif" },
  { label: "Cormorant (Elegant)", value: "Cormorant Garamond, serif" },
  { label: "Modern Sans (Inter)", value: "Inter, sans-serif" },
  { label: "Imperial Roman (Cinzel)", value: "Cinzel, serif" },
  { label: "Standard Serif", value: "serif" },
  { label: "Standard Sans", value: "sans-serif" },
];

interface CustomDesignTypographySidebarProps {
  selectedBox: "name" | "qr";
  setSelectedBox: (box: "name" | "qr") => void;
  designState: CustomDesignState;
  persistDesign: (state: CustomDesignState) => void;
  updateBox: (
    boxType: "name" | "qr",
    updater: (prev: CustomDesignBox) => CustomDesignBox,
    options?: { snap?: boolean }
  ) => void;
  qrCheck: QrSizeCheckResult;
}

export function CustomDesignTypographySidebar({
  selectedBox,
  setSelectedBox,
  designState,
  persistDesign,
  updateBox,
  qrCheck,
}: CustomDesignTypographySidebarProps) {
  return (
    <div className="space-y-6 lg:col-span-5">
      {/* Box Switcher for Tabbed Editing */}
      <div
        role="tablist"
        aria-label="Select box to customize"
        className="grid grid-cols-2 gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedBox === "name"}
          onClick={() => setSelectedBox("name")}
          className={`flex items-center justify-center gap-1.5 rounded-xl border p-2 text-xs font-semibold transition-all ${
            selectedBox === "name"
              ? "shadow-xs border-sky-500 bg-sky-50 text-sky-900"
              : "border-[#E8DCC8] bg-white text-[#6B5848] hover:bg-stone-50"
          }`}
        >
          <span>✏️ Guest Name Box</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={selectedBox === "qr"}
          onClick={() => setSelectedBox("qr")}
          className={`flex items-center justify-center gap-1.5 rounded-xl border p-2 text-xs font-semibold transition-all ${
            selectedBox === "qr"
              ? "shadow-xs border-amber-500 bg-amber-50 text-amber-900"
              : "border-[#E8DCC8] bg-white text-[#6B5848] hover:bg-stone-50"
          }`}
        >
          <span>📱 QR Code Box</span>
        </button>
      </div>

      {/* 1. Guest Name Controls */}
      {selectedBox === "name" && (
        <div className="space-y-4 rounded-2xl border border-[#E8DCC8] bg-[#FBF6EE]/60 p-4">
          <h3 className="font-serif text-sm font-semibold text-[#2B1B14]">
            Typography & Appearance
          </h3>

          {/* Template Text */}
          <div>
            <label
              htmlFor="customNameTemplate"
              className="block text-[11px] font-semibold text-[#6B5848]"
            >
              Greeting Template (Use &#123;name&#125;)
            </label>
            <input
              id="customNameTemplate"
              type="text"
              value={designState.nameTemplate}
              onChange={(e) =>
                persistDesign({
                  ...designState,
                  nameTemplate: e.target.value,
                })
              }
              className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#2B1B14] focus:border-[#5B1A2B] focus:outline-none"
            />
          </div>

          {/* Font Family Selector */}
          <div>
            <label
              htmlFor="customNameFont"
              className="block text-[11px] font-semibold text-[#6B5848]"
            >
              Font Family
            </label>
            <select
              id="customNameFont"
              value={designState.nameFontFamily}
              onChange={(e) =>
                persistDesign({
                  ...designState,
                  nameFontFamily: e.target.value as FontFamilyOption,
                })
              }
              className="mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#2B1B14] focus:border-[#5B1A2B] focus:outline-none"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          {/* Font Size & Color */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="customNameFontSize"
                className="block text-[11px] font-semibold text-[#6B5848]"
              >
                Base Size ({designState.nameFontSize}px)
              </label>
              <input
                id="customNameFontSize"
                type="range"
                min="16"
                max="72"
                value={designState.nameFontSize}
                onChange={(e) =>
                  persistDesign({
                    ...designState,
                    nameFontSize: Number(e.target.value),
                  })
                }
                className="mt-2 w-full accent-[#5B1A2B]"
              />
            </div>

            <div>
              <label
                htmlFor="customNameColor"
                className="block text-[11px] font-semibold text-[#6B5848]"
              >
                Text Color
              </label>
              <div className="mt-1 flex items-center gap-2">
                <input
                  id="customNameColor"
                  type="color"
                  value={designState.nameColor}
                  onChange={(e) =>
                    persistDesign({
                      ...designState,
                      nameColor: e.target.value,
                    })
                  }
                  className="h-8 w-8 cursor-pointer rounded border border-[#E8DCC8]"
                />
                <span className="font-mono text-xs text-[#6B5848]">
                  {designState.nameColor}
                </span>
              </div>
            </div>
          </div>

          {/* Alignment */}
          <div>
            <span className="block text-[11px] font-semibold text-[#6B5848]">
              Alignment
            </span>
            <div
              role="radiogroup"
              aria-label="Text alignment"
              className="mt-1 flex gap-1.5"
            >
              {(["left", "center", "right"] as const).map((align) => (
                <button
                  key={align}
                  type="button"
                  role="radio"
                  aria-checked={designState.nameAlign === align}
                  onClick={() =>
                    persistDesign({
                      ...designState,
                      nameAlign: align,
                    })
                  }
                  className={`flex-1 rounded-lg border py-1.5 text-xs font-medium capitalize ${
                    designState.nameAlign === align
                      ? "border-[#5B1A2B] bg-[#5B1A2B] text-white"
                      : "border-[#E8DCC8] bg-white text-[#2B1B14] hover:bg-stone-50"
                  }`}
                >
                  {align}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Pill Background Toggle */}
          <div className="flex items-center justify-between border-t border-[#E8DCC8] pt-3">
            <div>
              <span className="text-xs font-semibold text-[#2B1B14]">
                Pill Background
              </span>
              <p className="text-[10px] text-[#6B5848]">
                Adds a rounded backdrop to enhance contrast
              </p>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                checked={designState.namePill}
                onChange={(e) =>
                  persistDesign({
                    ...designState,
                    namePill: e.target.checked,
                  })
                }
                className="peer sr-only"
                aria-label="Toggle pill background"
              />
              <div className="peer h-5 w-9 rounded-full bg-stone-300 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all peer-checked:bg-[#5B1A2B] peer-checked:after:translate-x-full peer-checked:after:border-white" />
            </label>
          </div>
        </div>
      )}

      {/* 2. QR Code Controls */}
      {selectedBox === "qr" && (
        <div className="space-y-4 rounded-2xl border border-[#E8DCC8] bg-[#FBF6EE]/60 p-4">
          <h3 className="font-serif text-sm font-semibold text-[#2B1B14]">
            QR Code Options
          </h3>

          {/* Quiet Zone Toggle */}
          <div className="flex items-center justify-between rounded-xl border border-[#E8DCC8] bg-white p-3">
            <div>
              <span className="text-xs font-semibold text-[#2B1B14]">
                White Quiet Zone (Padding)
              </span>
              <p className="text-[10px] text-[#6B5848]">
                Crucial for reliable scanning against artwork
              </p>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                checked={designState.qrHasQuietZone}
                onChange={(e) =>
                  persistDesign({
                    ...designState,
                    qrHasQuietZone: e.target.checked,
                  })
                }
                className="peer sr-only"
                aria-label="Toggle QR code white quiet zone padding"
              />
              <div className="peer h-5 w-9 rounded-full bg-stone-300 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all peer-checked:bg-[#5B1A2B] peer-checked:after:translate-x-full peer-checked:after:border-white" />
            </label>
          </div>

          {/* QR Scan Size Warning */}
          {qrCheck.isTooSmall && (
            <div
              role="alert"
              className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800"
            >
              <span className="font-bold">⚠️ Scan Warning: </span>
              {qrCheck.warning}
            </div>
          )}

          {/* Contrast Warning if Quiet Zone Disabled */}
          {!designState.qrHasQuietZone && (
            <div
              role="alert"
              className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800"
            >
              <span className="font-bold">⚠️ Scanning Notice: </span>
              Without the white quiet zone padding, QR code cameras may struggle
              if placed on patterned or dark card backgrounds.
            </div>
          )}
        </div>
      )}

      {/* Numeric Position & Dimension Inputs (Accessible alternative to dragging) */}
      <div className="rounded-2xl border border-[#E8DCC8] bg-white p-4">
        <h3 className="font-serif text-xs font-semibold uppercase tracking-wider text-[#6B5848]">
          Precise Coordinates (
          {selectedBox === "name" ? "Guest Name" : "QR Code"})
        </h3>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {(["x", "y", "width", "height"] as const).map((prop) => {
            const currentBox =
              selectedBox === "name"
                ? designState.nameBox
                : designState.qrBox;
            return (
              <div key={prop}>
                <label
                  htmlFor={`num-input-${prop}`}
                  className="block text-[10px] font-semibold uppercase text-stone-500"
                >
                  {prop}
                </label>
                <input
                  id={`num-input-${prop}`}
                  type="number"
                  value={Math.round(currentBox[prop])}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    updateBox(
                      selectedBox,
                      (b) => ({ ...b, [prop]: val }),
                      { snap: false }
                    );
                  }}
                  className="mt-1 w-full rounded border border-[#E8DCC8] px-2 py-1 text-xs text-[#2B1B14] focus:border-[#5B1A2B] focus:outline-none"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
