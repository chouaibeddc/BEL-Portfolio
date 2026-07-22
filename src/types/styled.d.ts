/* eslint-disable @typescript-eslint/no-empty-object-type */

import "styled-components";
import type Theme from "../assets/style/theme/theme.interface";

declare module "styled-components" {
  export interface DefaultTheme extends Theme {}
}
