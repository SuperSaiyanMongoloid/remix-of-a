import type { GlobalSearchItem, GlobalSearchSection, SectionState } from "../types";
import { isStaticResolver, isFunctionResolver } from "../utils/guards";
import { normalizeItems } from "./normalization";

/**
 * Hydrate a single section: resolve its data and normalize items.
 */
export async function hydrateSection<T>(
  section: GlobalSearchSection<T>
): Promise<SectionState> {
  try {
    let rawItems: T[];

    if (isStaticResolver(section.resolver)) {
      rawItems = section.resolver;
    } else if (isFunctionResolver(section.resolver)) {
      const result = section.resolver();
      rawItems = result instanceof Promise ? await result : result;
    } else {
      rawItems = [];
    }

    const items = normalizeItems(rawItems, section);

    return {
      sectionId: section.id,
      status: "success",
      items,
    };
  } catch (error) {
    return {
      sectionId: section.id,
      status: "error",
      items: [],
      error: error instanceof Error ? error : new Error(String(error)),
    };
  }
}

/**
 * Hydrate all sections in parallel.
 */
export async function hydrateAllSections(
  sections: GlobalSearchSection<any>[]
): Promise<SectionState[]> {
  return Promise.all(sections.map(hydrateSection));
}
