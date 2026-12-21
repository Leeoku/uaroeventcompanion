import HuntTable from "@/components/HuntTable/HuntTable";
import SkelionTable from "@/components/SkelionTable/SkelionTable";

export const halloween2026Config = {
  id: "halloween2026",
  eventName: "Halloween 2026",
  wikiLink: "https://wiki.uaro.net/halloween-event-2026/",
  tabs: [
    {
      value: "Daily Hunt",
      label: "Noisy Neighbours (Coin Daily)",
      component: HuntTable
    },
    { value: "Skelion Daily", label: "Spooky Memories (Skelion Daily)", component: SkelionTable }
  ],
};
