import { create } from "zustand";

export const useEntityStore = create((set) => ({
  selectedEntity: null,

  setSelectedEntity: (entity) => set({ selectedEntity: entity }),
}));
