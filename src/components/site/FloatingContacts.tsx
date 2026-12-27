import { useState } from "react";

import { callLink, externalLink, whatsappLink } from "@/lib/school/links";
import { useSite } from "@/lib/school/store";

import { Icon } from "./Icon";
import type { IconName } from "./Icon";

type Item = {
  key: string;
  icon: IconName;
  label: string;
  href: string | null;
  setup: string;
  color: string;
  newTab: boolean;
};

export function FloatingContacts() {
  const { data } = useSite();
  const { settings } = data;
  const [openSetup, setOpenSetup] = useState<string | null>(null);

  const items: Item[] = [
    {
      key: "instagram",
      icon: "instagram",
      label: "Instagram",
      href: externalLink(settings.instagram),
      setup: "The school's Instagram page has not been added yet. It can be set in Admin → School details.",
      color: "bg-instagram text-card",
      newTab: true,
    },
    {
      key: "whatsapp",
      icon: "whatsapp",
      label: "WhatsApp enquiry",
      href: whatsappLink(settings.whatsapp, settings.whatsappMessage),
      setup: "The school's WhatsApp number has not been added yet. It can be set in Admin → School details.",
      color: "bg-whatsapp text-card",
      newTab: true,
    },
    {
      key: "call",
      icon: "phone",
      label: "Call the school",
      href: callLink(settings.phone),
      setup: "The school's phone number has not been added yet. It can be set in Admin → School details.",
      color: "bg-primary text-primary-foreground",
      newTab: false,
    },
  ];

  const circle =
    "flex h-12 w-12 items-center justify-center rounded-full shadow-lift ring-2 ring-card hover:-translate-y-0.5 hover:scale-105";

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6" aria-label="Quick contact">
      {items.map((item) => (
        <div key={item.key} className="group relative flex items-center">
          {openSetup === item.key ? (
            <div
              role="status"
              className="pop-in absolute right-full mr-3 w-60 rounded-2xl border bg-card p-3 text-xs leading-relaxed text-primary shadow-lift"
            >
              <p className="font-bold">Not set up yet</p>
              <p className="mt-1 text-muted-foreground">{item.setup}</p>
              <button
                type="button"
                onClick={() => setOpenSetup(null)}
                className="mt-2 font-bold text-secondary-deep hover:underline"
              >
                Close
              </button>
            </div>
          ) : (
            <span
              role="tooltip"
              className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground opacity-0 shadow-soft transition group-focus-within:opacity-100 group-hover:opacity-100"
            >
              {item.label}
            </span>
          )}
          {item.href ? (
            <a
              href={item.href}
              aria-label={item.label}
              className={`${circle} ${item.color}`}
              {...(item.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon name={item.icon} className="h-5.5 w-5.5" />
            </a>
          ) : (
            <button
              type="button"
              aria-label={`${item.label} (not set up yet)`}
              aria-expanded={openSetup === item.key}
              onClick={() => setOpenSetup((current) => (current === item.key ? null : item.key))}
              className={`${circle} ${item.color}`}
            >
              <Icon name={item.icon} className="h-5.5 w-5.5" />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
