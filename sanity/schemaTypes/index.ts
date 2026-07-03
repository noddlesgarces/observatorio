import type { SchemaTypeDefinition } from "sanity";

import { aboutPage } from "./aboutPage";
import { homePage } from "./homePage";
import { post } from "./post";
import { resourceItem } from "./resourceItem";
import { sectionsSettings } from "./sectionsSettings";
import { siteSettings } from "./siteSettings";
import { teamMember } from "./teamMember";

export const schemaTypes = [
  post,
  teamMember,
  aboutPage,
  resourceItem,
  homePage,
  siteSettings,
  sectionsSettings,
];

export const schema: { types: SchemaTypeDefinition[] } = {
  types: schemaTypes,
};
