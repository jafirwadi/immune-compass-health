import type { FileRouteTypes } from "@/routeTree.gen";

/** Every internal path the site can link to. Content files use this so a broken link fails the typecheck. */
export type To = FileRouteTypes["to"];
