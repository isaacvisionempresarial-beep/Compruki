import type { ReactNode } from "react";
import type { IconName } from "@/components/icons-types";
import { NAV_PATHS } from "@/components/icons-paths-nav";
import { UI_PATHS } from "@/components/icons-paths-ui";

export const paths: Record<IconName, ReactNode> = {
  ...NAV_PATHS,
  ...UI_PATHS,
};
