import { createFileRoute } from "@tanstack/react-router";
import DivisionPage from "@/components/division/DivisionPage";

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [
      { title: "Hafiz Properties — Portfolio holdings & leasing (Phase IV)" },
      {
        name: "description",
        content:
          "Hafiz Properties holds and stewards the group's long-term commercial and mixed-use assets in Honolulu and the Pacific: leasing, building systems and capital planning. Phase IV horizon division.",
      },
    ],
  }),
  component: () => <DivisionPage divisionKey="properties" />,
});