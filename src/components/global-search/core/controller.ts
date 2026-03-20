import type { GlobalSearchState, SectionState, GlobalSearchItem, SubPageEntry } from "../types";

export type SearchAction =
  | { type: "SET_QUERY"; query: string }
  | { type: "SET_OPEN"; open: boolean }
  | { type: "SET_SELECTED"; id: string | null }
  | { type: "SET_SECTIONS"; sections: SectionState[] }
  | { type: "SET_SECTION_STATUS"; sectionId: string; status: SectionState }
  | { type: "DRILL_DOWN"; item: GlobalSearchItem; previousQuery: string }
  | { type: "DRILL_UP" }
  | { type: "RESET" };

export const initialState: GlobalSearchState = {
  query: "",
  isOpen: false,
  selectedId: null,
  sections: [],
  subPageStack: [],
};

export function searchReducer(
  state: GlobalSearchState,
  action: SearchAction
): GlobalSearchState {
  switch (action.type) {
    case "SET_QUERY":
      return { ...state, query: action.query };
    case "SET_OPEN":
      return action.open
        ? { ...state, isOpen: true }
        : { ...initialState, sections: state.sections };
    case "SET_SELECTED":
      return { ...state, selectedId: action.id };
    case "SET_SECTIONS":
      return { ...state, sections: action.sections };
    case "SET_SECTION_STATUS":
      return {
        ...state,
        sections: state.sections.map((s) =>
          s.sectionId === action.sectionId ? action.status : s
        ),
      };
    case "DRILL_DOWN":
      return {
        ...state,
        subPageStack: [
          ...state.subPageStack,
          { item: action.item, previousQuery: action.previousQuery },
        ],
        query: "",
        selectedId: null,
      };
    case "DRILL_UP": {
      if (state.subPageStack.length === 0) return state;
      const stack = [...state.subPageStack];
      const popped = stack.pop()!;
      return {
        ...state,
        subPageStack: stack,
        query: popped.previousQuery,
        selectedId: null,
      };
    }
    case "RESET":
      return initialState;
    default:
      return state;
  }
}
