// utils/renderIcon.ts
import React from "react";
import iconsMap from "../config/icons"; // central icons map
import type { IconType } from "react-icons";

const DEFAULT_SIZE = 28;

export default function renderIcon(
  iconName: string,
  size: number = DEFAULT_SIZE,
): React.ReactNode {
  try {
    const IconComponent: IconType | undefined = iconsMap[iconName];
    if (!IconComponent) {
      return React.createElement("span", { style: { fontSize: size } }, "?");
    }
    return React.createElement(IconComponent, { size });
  } catch {
    return React.createElement("span", { style: { fontSize: size } }, "!");
  }
}
