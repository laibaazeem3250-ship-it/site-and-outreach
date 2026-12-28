
"use client";

import { useSyncExternalStore } from "react";

// Shows the value of one style variable, or a red "not set" chip.
export default function VarChip({ name }: { name: string }) {
  const value = useSyncExternalStore(
    () => () => {},
    () => getComputedStyle(document.documentElement).getPropertyValue(name).trim(),
    () => null,
  );

  if (value === null) {
    return <code style={{ fontSize: "inherit" }}>{name}</code>;
  }

  if (value === "") {
    return (
      <code style={{ fontSize: "inherit" }}>
        {name}{" "}
        <span
          style={{
            background: "#b00020",
            color: "#ffffff",
            padding: "0 0.25em",
          }}
          data-not-set
        >
          not set
        </span>
      </code>
    );
  }

  return (
    <code style={{ fontSize: "inherit" }}>
      {name}: {value}
    </code>
  );
}
