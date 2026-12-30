import { createFileRoute } from "@tanstack/react-router";
import DivisionPage from "@/components/division/DivisionPage";

export const Route = createFileRoute("/dining")({
  head: () => ({
    meta: [
      { title: "Hafiz Dining — Restaurants & food service (Phase III)" },
      {
        name: "description",
        content:
          "Hafiz Dining operates a small number of restaurants and food-service concepts in Honolulu — full-service rooms, fast-casual formats and catering. Phase III.",
      },
    ],
  }),
  component: () => <DivisionPage divisionKey="dining" />,
});