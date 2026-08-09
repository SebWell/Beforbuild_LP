"use client";

import { useState, type JSX } from "react";
import { Icon } from "@/components/icons";

// Accordéon FAQ : un seul élément ouvert par groupe (comportement de l'ancien site).
export function Accordion({
  items,
}: {
  items: { q: string; a: string }[];
}): JSX.Element {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="faq-group">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className={`card accordion${isOpen ? " open" : ""}`} key={i}>
            <button
              className="faq-btn"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="faq-q">{item.q}</span>
              <Icon name="chevron" size={16} className="chevron" />
            </button>
            <div
              className="faq-body"
              dangerouslySetInnerHTML={{ __html: item.a }}
            />
          </div>
        );
      })}
    </div>
  );
}
