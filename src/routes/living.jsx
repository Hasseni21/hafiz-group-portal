import { createFileRoute } from "@tanstack/react-router";
import DivisionPage from "@/components/division/DivisionPage";

export const Route = createFileRoute("/living")({
  head: () => ({
    meta: [
      { title: "Hafiz Living — Residential communities (Phase III)" },
      {
        name: "description",
        content:
          "Hafiz Living develops, holds and operates residential communities across Hawaiʻi — built to a standard and cared for as long as the group owns them. Phase III.",
      },
    ],
  }),
  component: () => <DivisionPage divisionKey="living" />,
});