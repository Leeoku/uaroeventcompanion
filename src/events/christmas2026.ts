import StrangeSantaPasswordTable from "@/components/StrangeSantaPasswordTable/StrangeSantaPasswordTable";
import The12DaysTable from "@/components/The12DaysTable/The12DaysTable";

export const christmas2026Config = {
  id: "christmas2026",
  eventName: "Christmas 2026",
  wikiLink: "https://wiki.uaro.net/christmas-event-2026/",
  tabs: [
    {
      value: "Strange Santa",
      label: "Strange Santa Password",
      component: StrangeSantaPasswordTable
    },
        {
      value: "The 12 Days",
      label: "The 12 Days (Daily Quest)",
      component: The12DaysTable
    }
  ],
};
