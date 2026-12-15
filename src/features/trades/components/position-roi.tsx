import clsx from "clsx";
import { calculateRoiPercentage } from "#/features/trades/helpers";
import type { Trade } from "#/features/trades/schema";

type RoiTrade = Pick<Trade, "avgPrice" | "positionAmt" | "leverage" | "netProfit">;

/**
 * ROI shown next to the position PnL, e.g. `(+23.42%)`.
 * Always two decimals, truncated rather than rounded up.
 * Renders nothing when the committed margin is unknown.
 */
export function PositionRoi({ trade }: { trade: RoiTrade }) {
  const roi = calculateRoiPercentage(trade);
  if (roi === null) return null;

  // Round the float noise to 6 places first so 4.9999999… truncates to 5.00,
  // then drop every digit after the second decimal without rounding up.
  const truncated = Math.trunc(Number((roi * 100).toFixed(6))) / 100;
  const sign = truncated > 0 ? "+" : "";
  const label = `(${sign}${truncated.toFixed(2)}%)`;

  return (
    <span
      className={clsx("text-xs font-medium", {
        "text-green-500/80": truncated > 0,
        "text-red-500/80": truncated < 0,
        "text-muted-foreground": truncated === 0,
      })}
    >
      {label}
    </span>
  );
}
