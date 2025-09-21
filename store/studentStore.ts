"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Student } from "@/lib/types";

type SortKey = "name" | "gpa";

type State = {
  students: Student[];
  sortKey: SortKey;
  sortAsc: boolean;
};

type Actions = {
  addStudent: (s: Student) => void;
  getById: (id: string) => Student | undefined;
  setSort: (key: SortKey) => void;
};

export const useStudentStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      students: [],
      sortKey: "name",
      sortAsc: true,
      addStudent: (s) => set({ students: [...get().students, s] }),
      getById: (id) => get().students.find((x) => x.id === id),
      setSort: (key) => {
        const { sortKey, sortAsc } = get();
        if (key === sortKey) set({ sortAsc: !sortAsc });
        else set({ sortKey: key, sortAsc: true });
      },
    }),
    { name: "tcas-portfolio-store" } // เก็บใน localStorage
  )
);
