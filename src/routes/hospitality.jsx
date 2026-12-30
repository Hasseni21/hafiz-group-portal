import { createFileRoute } from "@tanstack/react-router";
import DivisionPage from "@/components/division/DivisionPage";

export const Route = createFileRoute("/hospitality")({
  head: () => ({
    meta: [
      { title: "Hafiz Hospitality — Boutique lodging across the Pacific (Phase IV)" },
      {
        name: "description",
        content:
          "Hafiz Hospitality will own and operate boutique lodging across the Pacific, run on the group's operating standard. Phase IV horizon division.",
      },
    ],
  }),
  component: () => <DivisionPage divisionKey="hospitality" />,
});