import type { BeyondPaperV40 } from "../schemas/bypp.v40.schema";
import type { BeyondPaperV41 } from "../schemas/bypp.v41.schema";
import type { Migrator } from "./types";

type V40Widget = BeyondPaperV40["widgets"][number];
type V41Widget = BeyondPaperV41["widgets"][number];

interface Look {
  color: string;
  icon?: string;
  pipsIcon?: string;
  max?: number;
  maxVariable?: string;
}

/**
 * v40 → v41 (upgrade). **Lossless for what shows in play.**
 *
 * A number's and a formula's `gameDisplay` go. How it looked moves onto
 * every attributes set's widget that shows it, where that widget says
 * nothing of its own: HP's red becomes its bar's `barColor`, its pips'
 * `style.color`; Death saves' `pipsIcon` its pips' `icon`; AC's shield its
 * big number's `icon`; Ki points' `max` / `maxVariable` its widget's. Its
 * own places (`strip`, `token`, `portrait`, `audience`) lived a day beside
 * the sets and are dropped. A widget of no set (a sheet's) is untouched.
 */
export const v40ToV41: Migrator<BeyondPaperV40, BeyondPaperV41> = (v40) => {
  const looks = new Map<string, Look>();
  for (const variable of v40.variables) {
    if (
      (variable.type === "number" || variable.type === "formula") &&
      variable.gameDisplay
    ) {
      const { color, icon, pipsIcon } = variable.gameDisplay;
      const bounds =
        variable.type === "formula"
          ? {
              max: variable.gameDisplay.max,
              maxVariable: variable.gameDisplay.maxVariable,
            }
          : {};
      looks.set(variable.uid, { color, icon, pipsIcon, ...bounds });
    }
  }
  const setWidgetUids = new Set(
    v40.attributesSets.flatMap(({ widgetUids }) => widgetUids),
  );
  return {
    ...v40,
    version: 41,
    variables: v40.variables.map((variable) => {
      if (variable.type !== "number" && variable.type !== "formula") {
        return variable;
      }
      const { gameDisplay: _gameDisplay, ...rest } = variable;
      return rest;
    }),
    widgets: v40.widgets.map((widget) => {
      const look = widget.variableUid
        ? looks.get(widget.variableUid)
        : undefined;
      return look && setWidgetUids.has(widget.uid)
        ? dressed(widget, look)
        : widget;
    }),
  };
};

// What the widget says of its own stays; the rest comes from its number.
function dressed(widget: V40Widget, look: Look): V41Widget {
  // Its own bounds kept; none, its number's (Ki points on 8).
  const boundsOf = (own: { max?: number; maxVariable?: string | null }) =>
    own.max === undefined && !own.maxVariable
      ? { max: look.max, maxVariable: look.maxVariable }
      : {};
  const style = { ...widget.style, color: widget.style?.color ?? look.color };
  switch (widget.type) {
    case "bar":
      return {
        ...widget,
        ...boundsOf(widget),
        barColor: widget.barColor ?? look.color,
      };
    case "pips":
      return {
        ...widget,
        ...boundsOf(widget),
        style,
        icon: widget.icon ?? look.pipsIcon,
      };
    case "bigNumber":
      return {
        ...widget,
        ...boundsOf(widget),
        style,
        icon: look.icon,
      };
    default:
      return widget;
  }
}
