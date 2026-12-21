import { Link as RouterLink } from "react-router";
import type { LinkComponentProps } from "@loica-ui/react";

export function RouterAnchor({ href, ...rest }: LinkComponentProps) {
  return <RouterLink {...rest} to={href} />;
}
