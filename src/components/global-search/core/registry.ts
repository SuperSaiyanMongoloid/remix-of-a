import type { GlobalSearchSection } from "../types";

/**
 * A registry of search sections. Allows dynamic registration at runtime.
 */
export class SectionRegistry {
  private sections: Map<string, GlobalSearchSection<any>> = new Map();

  register<T>(section: GlobalSearchSection<T>): void {
    this.sections.set(section.id, section);
  }

  unregister(sectionId: string): void {
    this.sections.delete(sectionId);
  }

  getAll(): GlobalSearchSection<any>[] {
    return Array.from(this.sections.values()).sort(
      (a, b) => (a.priority ?? 0) - (b.priority ?? 0)
    );
  }

  get(sectionId: string): GlobalSearchSection<any> | undefined {
    return this.sections.get(sectionId);
  }

  clear(): void {
    this.sections.clear();
  }
}
