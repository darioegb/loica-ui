import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Card,
  CardBody,
  CardHeader,
  DataGrid,
  type DataGridColumn,
  type TableSort,
} from "@loica-ui/react";
import { ACTIVITY_TOTAL, getActivity, type Activity } from "../lib/activity";

export function ActivityLog(): ReactNode {
  const { i18n, t } = useTranslation();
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
    const date = new Intl.DateTimeFormat(i18n.language, {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "UTC",
    });
    return [
      { header: t("dashboard.activity.user"), id: "user", sortable: true },
      {
        cell: (row) => t(`dashboard.activity.actions.${row.action}`),
        header: t("dashboard.activity.action"),
        id: "action",
        sortable: true,
      },
      { header: t("dashboard.activity.project"), id: "project", sortable: true },
      {
        cell: (row) => date.format(new Date(row.date)),
        header: t("dashboard.activity.date"),
        id: "date",
        sortable: true,
        width: 200,
      },
    ];
  }, [i18n.language, t]);

  return (
    <Card variant="outline">
      <CardHeader>{t("dashboard.activity.title")}</CardHeader>
      <CardBody>
        <DataGrid
          aria-label={t("dashboard.activity.label")}
          columns={columns}
          empty={t("dashboard.activity.loading")}
          height={320}
          manualSort
          onEndReached={done ? undefined : loadMore}
          onSortChange={setSort}
          rows={rows}
          sort={sort}
        />
        <p aria-live="polite" className="small text-body-secondary mt-2 mb-0">
          {t("dashboard.activity.loaded", {
            loaded: rows.length,
            total: ACTIVITY_TOTAL,
          })}
        </p>
      </CardBody>
    </Card>
  );
}
