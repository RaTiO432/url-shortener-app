import { useQuery } from "react-query";
import api from "../api/api";

export const useFetchMyShortUrls = (token, onError) => {
  return useQuery(
    ["my-shortenurls", token],
    async () => {
      const response = await api.get("/api/urls/myurls");
      return response.data;
    },
    {
      enabled: Boolean(token),
      select: (urls) => {
        if (!Array.isArray(urls)) return [];
        return [...urls].sort(
          (a, b) => new Date(b.createdDate) - new Date(a.createdDate)
        );
      },
      onError,
      staleTime: 5000,
    }
  );
};

export const useFetchTotalClicks = (token, startDate, endDate, onError) => {
  return useQuery(
    ["url-totalclick", token, startDate, endDate],
    async () => {
      const response = await api.get(
        `/api/urls/totalClicks?startDate=${startDate}&endDate=${endDate}`
      );
      return response.data;
    },
    {
      enabled: Boolean(token && startDate && endDate && startDate <= endDate),
      keepPreviousData: true,
      select: (clicksMap) => {
        if (!clicksMap || typeof clicksMap !== "object") return [];
        return Object.keys(clicksMap)
          .sort()
          .map((dateKey) => ({
            clickDate: dateKey,
            count: clicksMap[dateKey],
          }));
      },
      onError,
      staleTime: 5000,
    }
  );
};
