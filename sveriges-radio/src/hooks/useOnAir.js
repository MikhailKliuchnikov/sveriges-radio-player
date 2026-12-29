import { useMemo } from "react";
import useApi from "./useApi";

const TWO_MINUTES = 2 * 60 * 1000;

// Returns { [channelId]: "title of what is on right now" } for every channel.
export default function useOnAir() {
  const { data } = useApi("/scheduledepisodes/rightnow?pagination=false", TWO_MINUTES);

  return useMemo(() => {
    const titles = {};
    data?.channels.forEach((channel) => {
      titles[channel.id] = channel.currentscheduledepisode?.title;
    });
    return titles;
  }, [data]);
}
