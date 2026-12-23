"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from "recharts";

/* ------------------------------- Shared UI ------------------------------- */

const AXIS_TICK = {
    fill: "#8D8295",
    fontSize: 11,
    fontWeight: 600 as const,
};

const TOOLTIP_STYLE = {
    contentStyle: {
        background: "#FFFFFF",
        border: "1px solid #E8CFF0",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(64, 16, 71, 0.12)",
        fontSize: 12,
        color: "#401047",
    },
    labelStyle: { color: "#59349A", fontWeight: 700 as const },
    cursor: { fill: "rgba(143, 81, 234, 0.06)" },
};

/** Palette taken from the PixelMart design tokens. */
export const CHART_COLORS = [
    "#59349A",
    "#8F51EA",
    "#BE3984",
    "#D9A94A",
    "#27866A",
    "#287A9E",
    "#8155B5",
    "#C58A32",
];

function ChartCard({
    title,
    description,
    icon: Icon,
    delay = 0,
    emptyLabel,
    hasData,
    children,
}: {
    title: string;
    description?: string;
    icon?: LucideIcon;
    delay?: number;
    emptyLabel: string;
    hasData: boolean;
    children: React.ReactNode;
}) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.6, ease: "easeOut" }}
            className="relative isolate overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white p-5 shadow-sm sm:p-6"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#401047] sm:text-lg">
                        {title}
                    </h3>

                    {description && (
                        <p className="mt-1 text-xs text-[#77718B] sm:text-sm">
                            {description}
                        </p>
                    )}
                </div>

                {Icon && (
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EAFB] text-[#59349A]">
                        <Icon size={19} />
                    </span>
                )}
            </div>

            <div className="mt-5">
                {hasData ? (
                    <div className="h-64 w-full sm:h-72">{children}</div>
                ) : (
                    <div className="flex h-40 items-center justify-center rounded-2xl border border-dashed border-[#E8CFF0] bg-[#FDFBFD] px-4 text-center text-sm text-[#A093A8]">
                        {emptyLabel}
                    </div>
                )}
            </div>
        </motion.section>
    );
}

/* ------------------------------ Line chart ------------------------------- */

export interface SeriesPoint {
    label: string;
    [key: string]: string | number;
}

export function LineChartCard({
    title,
    description,
    icon,
    data,
    series,
    emptyLabel = "No data recorded yet.",
    valueFormatter,
    delay = 0,
}: {
    title: string;
    description?: string;
    icon?: LucideIcon;
    data: SeriesPoint[];
    series: { key: string; name: string; color: string }[];
    emptyLabel?: string;
    valueFormatter?: (value: number) => string;
    delay?: number;
}) {
    return (
        <ChartCard
            title={title}
            description={description}
            icon={icon}
            emptyLabel={emptyLabel}
            hasData={data.length > 0}
            delay={delay}
        >
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
                    <CartesianGrid strokeDasharray="4 4" stroke="#F0E7F2" />
                    <XAxis dataKey="label" tick={AXIS_TICK} tickLine={false} axisLine={{ stroke: "#E8CFF0" }} />
                    <YAxis tick={AXIS_TICK} tickLine={false} axisLine={false} />
                    <Tooltip
                        {...TOOLTIP_STYLE}
                        formatter={(value, name) => [
                            typeof value === "number" && valueFormatter
                                ? valueFormatter(value)
                                : value,
                            name,
                        ]}
                    />
                    <Legend
                        wrapperStyle={{ fontSize: 12, color: "#77718B" }}
                    />
                    {series.map((entry) => (
                        <Line
                            key={entry.key}
                            type="monotone"
                            dataKey={entry.key}
                            name={entry.name}
                            stroke={entry.color}
                            strokeWidth={2.5}
                            dot={{ r: 3, fill: entry.color, strokeWidth: 0 }}
                            activeDot={{ r: 5 }}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}

/* ------------------------------- Bar chart ------------------------------- */

export function BarChartCard({
    title,
    description,
    icon,
    data,
    dataKey,
    name,
    color = "#59349A",
    emptyLabel = "No data recorded yet.",
    valueFormatter,
    delay = 0,
}: {
    title: string;
    description?: string;
    icon?: LucideIcon;
    data: SeriesPoint[];
    dataKey: string;
    name: string;
    color?: string;
    emptyLabel?: string;
    valueFormatter?: (value: number) => string;
    delay?: number;
}) {
    return (
        <ChartCard
            title={title}
            description={description}
            icon={icon}
            emptyLabel={emptyLabel}
            hasData={data.length > 0}
            delay={delay}
        >
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
                    <CartesianGrid strokeDasharray="4 4" stroke="#F0E7F2" vertical={false} />
                    <XAxis dataKey="label" tick={AXIS_TICK} tickLine={false} axisLine={{ stroke: "#E8CFF0" }} />
                    <YAxis tick={AXIS_TICK} tickLine={false} axisLine={false} />
                    <Tooltip
                        {...TOOLTIP_STYLE}
                        formatter={(value) => [
                            typeof value === "number" && valueFormatter
                                ? valueFormatter(value)
                                : value,
                            name,
                        ]}
                    />
                    <Bar dataKey={dataKey} name={name} fill={color} radius={[6, 6, 0, 0]} maxBarSize={36} />
                </BarChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}

/* ------------------------------- Pie chart ------------------------------- */

export interface PieEntry {
    name: string;
    value: number;
}

export function PieChartCard({
    title,
    description,
    icon,
    data,
    emptyLabel = "No data recorded yet.",
    valueFormatter,
    delay = 0,
}: {
    title: string;
    description?: string;
    icon?: LucideIcon;
    data: PieEntry[];
    emptyLabel?: string;
    valueFormatter?: (value: number) => string;
    delay?: number;
}) {
    return (
        <ChartCard
            title={title}
            description={description}
            icon={icon}
            emptyLabel={emptyLabel}
            hasData={data.length > 0}
            delay={delay}
        >
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius="45%"
                        outerRadius="75%"
                        paddingAngle={3}
                        strokeWidth={0}
                    >
                        {data.map((_, index) => (
                            <Cell
                                key={index}
                                fill={
                                    CHART_COLORS[index % CHART_COLORS.length]
                                }
                            />
                        ))}
                    </Pie>
                    <Tooltip
                        {...TOOLTIP_STYLE}
                        formatter={(value, entryName) => [
                            typeof value === "number" && valueFormatter
                                ? valueFormatter(value)
                                : value,
                            entryName,
                        ]}
                    />
                    <Legend
                        wrapperStyle={{ fontSize: 12, color: "#77718B" }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}
