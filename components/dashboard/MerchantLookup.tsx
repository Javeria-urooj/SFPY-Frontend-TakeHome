"use client";

import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Merchant } from "@/lib/data";
import { needsAttention } from "@/lib/domain";
import { titleCase } from "@/lib/format";
import { useMerchantMap } from "@/hooks/queries";
import { useHydrated } from "@/hooks/useHydrated";
import { useAppStore } from "@/store/useAppStore";
import { Avatar } from "@/components/ui/Avatar";
import { EmptyState } from "@/components/ui/Feedback";
import { Icon } from "@/components/ui/Icon";
import { Panel } from "@/components/ui/Panel";
import { ListSkeleton, LoadingRegion, Skeleton } from "@/components/ui/Skeleton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import ui from "@/components/ui/ui.module.css";
import styles from "./Dashboard.module.css";

const LISTBOX_ID = "merchant-suggestions";

function matchesQuery(merchant: Merchant, needle: string) {
  return (
    merchant.name.toLowerCase().includes(needle) ||
    merchant.id.toLowerCase().includes(needle) ||
    merchant.contact.owner.toLowerCase().includes(needle)
  );
}

export function MerchantLookup() {
  const router = useRouter();
  const hydrated = useHydrated();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastViewedMerchantId = useAppStore((state) => state.lastViewedMerchantId);
  const { data: merchants = [], map, isLoading } = useMerchantMap();

  const recent = hydrated && lastViewedMerchantId ? map.get(lastViewedMerchantId) : undefined;
  const attention = merchants.filter(needsAttention);

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = needle ? merchants.filter((merchant) => matchesQuery(merchant, needle)) : merchants;
    return list.slice(0, 6);
  }, [merchants, query]);

  function go(merchant: Merchant) {
    setOpen(false);
    router.push(`/merchants/${merchant.id}`);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      setOpen(true);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(matches.length - 1, index + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(0, index - 1));
    } else if (event.key === "Enter" && open && matches[activeIndex]) {
      event.preventDefault();
      go(matches[activeIndex]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }

  const showList = open && matches.length > 0;

  return (
    <Panel
      id="merchant-lookup"
      title="Merchant lookup"
      description="Search merchants or jump back to the last profile you opened."
      icon="search"
    >
      <div className={clsx(ui.field, ui.typeahead)}>
        <label htmlFor="merchant-search" className={ui.label}>
          Find a merchant
        </label>
        <div className={ui.inputWithIcon}>
          <Icon name="search" size={16} className={ui.inputIcon} />
          <input
            id="merchant-search"
            className={ui.control}
            placeholder={isLoading ? "Loading merchants…" : "Search by name, ID, or owner"}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => window.setTimeout(() => setOpen(false), 120)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={showList}
            aria-controls={LISTBOX_ID}
            aria-activedescendant={showList ? `merchant-option-${activeIndex}` : undefined}
          />
        </div>

        {showList ? (
          <ul id={LISTBOX_ID} className={ui.suggestions} role="listbox">
            {matches.map((merchant, index) => (
              <li
                key={merchant.id}
                id={`merchant-option-${index}`}
                role="option"
                aria-selected={index === activeIndex}
              >
                <Link
                  href={`/merchants/${merchant.id}`}
                  className={clsx(ui.suggestion, index === activeIndex && ui.suggestionActive)}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setActiveIndex(index)}
                  tabIndex={-1}
                >
                  <Avatar name={merchant.name} seed={merchant.id} size={30} />
                  <span className={ui.suggestionText}>
                    {merchant.name}
                    <span className={ui.suggestionMeta}>
                      {merchant.id} · {titleCase(merchant.status)} · {merchant.contact.owner}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {isLoading || !hydrated ? (
        <LoadingRegion label="Loading merchants">
          <Skeleton height={62} radius={10} />
          <ListSkeleton rows={2} avatar={26} />
        </LoadingRegion>
      ) : recent ? (
        <Link href={`/merchants/${recent.id}`} className={styles.recentCard}>
          <Avatar name={recent.name} seed={recent.id} size={36} />
          <span className={styles.recentText}>
            <span className={styles.recentLabel}>Last viewed</span>
            <span className={styles.recentName}>{recent.name}</span>
          </span>
          <StatusBadge status={recent.status} />
          <Icon name="arrowRight" size={16} className={styles.recentArrow} />
        </Link>
      ) : (
        <EmptyState
          icon="history"
          title="No recent merchant yet"
          description="Open a merchant profile and it will be pinned here."
        />
      )}

      {!isLoading && hydrated && attention.length > 0 ? (
        <div className={ui.stackTight}>
          <span className={ui.label}>Needs attention</span>
          <ul className={styles.attentionList}>
            {attention.map((merchant) => (
              <li key={merchant.id}>
                <Link href={`/merchants/${merchant.id}`} className={styles.attentionLink}>
                  <Avatar name={merchant.name} seed={merchant.id} size={26} />
                  <span>{merchant.name}</span>
                  <StatusBadge status={merchant.status} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Panel>
  );
}
