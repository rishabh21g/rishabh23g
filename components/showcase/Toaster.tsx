"use client";

import { Toaster as Sonner, toast, type ToasterProps } from "sonner";
import { CheckIcon, InfoIcon, SpinnerGapIcon, WarningCircleIcon } from "@phosphor-icons/react";

/**
 * Sonner's <Toaster>, restyled in the Exa language: an inverted ink chip
 * (ink background, paper text, both from the theme tokens, so it flips with
 * dark mode), 2px radius, no shadow (a shadow in the ink colour would glow in dark mode).
 *
 * Mount once, near the root of the minimal page. Then anywhere on the client:
 *   import { toast } from "@/components/showcase/Toaster";
 *   toast.success("Email copied");
 */
export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="bottom-center"
      offset={24}
      mobileOffset={16}
      gap={8}
      duration={2400}
      visibleToasts={3}
      containerAriaLabel="Notifications"
      icons={{
        success: <CheckIcon weight="bold" className="size-3.5" aria-hidden />,
        error: <WarningCircleIcon weight="regular" className="size-3.5 text-exa-fire" aria-hidden />,
        info: <InfoIcon weight="regular" className="size-3.5" aria-hidden />,
        warning: <WarningCircleIcon weight="regular" className="size-3.5 text-exa-fire" aria-hidden />,
        loading: <SpinnerGapIcon weight="regular" className="size-3.5 motion-safe:animate-spin" aria-hidden />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: [
            "inset-x-0 mx-auto flex w-max max-w-[calc(100vw-32px)] items-center gap-2.5 rounded-[2px] px-3 py-2",
            "border border-exa-ink bg-exa-ink text-exa-paper",
            "font-body text-[13px] leading-snug",
          ].join(" "),
          title: "font-medium",
          description: "text-[12px] opacity-70",
          icon: "flex shrink-0 items-center",
          actionButton:
            "ml-2 rounded-[2px] border border-current/30 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em]",
          cancelButton: "ml-1 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] opacity-70",
        },
      }}
      {...props}
    />
  );
}

/** Copies text and confirms with a toast; falls back to an error toast if the clipboard is blocked. */
export async function copyWithToast(text: string, message = "Copied") {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(message);
    return true;
  } catch {
    toast.error("Couldn't copy. Select the text and copy it by hand.");
    return false;
  }
}

export { toast };
