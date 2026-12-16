"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Card,
  CardBody,
  CardHeader,
  DataGrid,
  type DataGridColumn,
  type TableSort,
} from "@loica-ui/react";
import { ACTIVITY_TOTAL, getActivity, type Activity } from "@/lib/activity";

export function ActivityLog(): ReactNode {
  const t = useTranslations("dashboard.activity");
  const locale = useLocale();
  const [sort, setSort] = useState<TableSort | null>(null);
  const [rows, setRows] = useState<Activity[]>([]);
  const [done, setDone] = useState(false);
  const generation = useRef(0);

  useEffect(() => {
    const current = ++generation.current;
    setRows([]);
    setDone(false);
    void getActivity(0, sort).then((page) => {
      if (current !== generation.current) return;
      setRows(page.rows);
      setDone(page.done);
    });
  }, [sort]);

  const loadMore = useCallback(() => {
    const current = generation.current;
    void getActivity(rows.length, sort).then((page) => {
      if (current !== generation.current) return;
      setRows((loaded) => [...loaded, ...page.rows]);
      setDone(page.done);
    });
  }, [rows.length, sort]);

  const columns = useMemo<DataGridColumn<Activity>[]>(() => {
    const date = new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "UTC",
    });
    return [
      { header: t("user"), id: "user", sortable: true },
      {
        cell: (row) => t(`actions.${row.action}`),
        header: t("action"),
        id: "action",
        sortable: true,
      },
      { header: t("project"), id: "project", sortable: true },
      {
        cell: (row) => date.format(new Date(row.date)),
        header: t("date"),
        id: "date",
        sortable: true,
        width: 200,
      },
    ];
  }, [locale, t]);

  return (
    <Card variant="outline">
      <CardHeader>{t("title")}</CardHeader>
      <CardBody>
        <DataGrid
          aria-label={t("label")}
          columns={columns}
          empty={t("loading")}
          height={320}
          manualSort
          onEndReached={done ? undefined : loadMore}
          onSortChange={setSort}
          rows={rows}
          sort={sort}
        />
        <p
          aria-live="polite"
          className="mt-2 mb-0 text-sm text-(--loica-muted)"
        >
          {t("loaded", { loaded: rows.length, total: ACTIVITY_TOTAL })}
        </p>
      </CardBody>
    </Card>
  );
}
