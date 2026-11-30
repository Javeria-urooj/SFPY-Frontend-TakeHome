"use client";

import clsx from "clsx";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./Icon";
import styles from "./Select.module.css";

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectProps<T extends string> {
  label: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  hideLabel?: boolean;
}

/**
 * Themed single-select (WAI-ARIA "select-only combobox").
 * Replaces native <select>, whose open menu is drawn by the OS and ignores page styling.
 */
export function Select<T extends string>({ label, value, options, onChange, hideLabel }: SelectProps<T>) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));
  const [activeIndex, setActiveIndex] = useState(selectedIndex);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function openMenu() {
    setActiveIndex(selectedIndex);
    setOpen(true);
  }

  function choose(index: number) {
    onChange(options[index].value);
    setOpen(false);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();
        if (!open) return openMenu();
        const step = event.key === "ArrowDown" ? 1 : -1;
        setActiveIndex((index) => (index + step + options.length) % options.length);
        break;
      }
      case "Home":
      case "End":
        if (open) {
          event.preventDefault();
          setActiveIndex(event.key === "Home" ? 0 : options.length - 1);
        }
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (open) choose(activeIndex);
        else openMenu();
        break;
      case "Escape":
      case "Tab":
        setOpen(false);
        break;
    }
  }

  const labelId = `${id}-label`;
  const listId = `${id}-list`;

  return (
    <div className={styles.root} ref={rootRef}>
      <span id={labelId} className={clsx(styles.label, hideLabel && "sr-only")}>
        {label}
      </span>
      <button
        type="button"
        role="combobox"
        className={clsx(styles.trigger, open && styles.triggerOpen)}
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${id}-opt-${activeIndex}` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
      >
        <span className={styles.value}>{options[selectedIndex]?.label}</span>
        <Icon name="chevronDown" size={16} className={styles.chevron} />
      </button>

      {open ? (
        <ul id={listId} role="listbox" aria-labelledby={labelId} className={styles.menu}>
          {options.map((option, index) => {
            const selected = option.value === value;
            return (
              <li
                key={option.value}
                id={`${id}-opt-${index}`}
                role="option"
                aria-selected={selected}
                className={clsx(styles.option, index === activeIndex && styles.optionActive)}
                onPointerEnter={() => setActiveIndex(index)}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => choose(index)}
              >
                <span>{option.label}</span>
                {selected ? <Icon name="check" size={15} className={styles.tick} /> : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
