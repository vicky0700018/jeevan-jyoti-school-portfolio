import { useEffect, useState } from "react";

import { todayIso } from "./links";

/** Today's date as YYYY-MM-DD, or "" until the page is running in the browser. */
export function useToday(): string {
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(todayIso());
  }, []);
  return today;
}
