import { useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import LinkRow from "./LinkRow";

const LinksList = ({ links = [], startDate, endDate, refetch }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const filteredLinks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matches = query
      ? links.filter(
          (item) =>
            item.shortUrl.toLowerCase().includes(query) ||
            item.originalUrl.toLowerCase().includes(query)
        )
      : [...links];

    if (sortBy === "oldest") {
      matches.sort((a, b) => new Date(a.createdDate) - new Date(b.createdDate));
    } else if (sortBy === "clicks") {
      matches.sort((a, b) => b.clickCount - a.clickCount);
    } else {
      matches.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
    }

    return matches;
  }, [links, searchQuery, sortBy]);

  return (
    <div className="bg-surface border border-borderSubtle rounded-xl overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-borderSubtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-ink">All links</h3>
          <p className="text-xs text-inkMuted mt-0.5">
            Showing {filteredLinks.length} of {links.length}{" "}
            {links.length === 1 ? "link" : "links"}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-inkSubtle text-sm" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search code or URL..."
              className="w-full sm:w-64 pl-9 pr-3 py-1.5 text-xs rounded-lg border border-borderInput bg-canvas text-ink placeholder:text-inkSubtle outline-none focus:bg-surface focus:border-brand focus:ring-2 focus:ring-brand/15"
            />
          </div>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="px-3 py-1.5 text-xs rounded-lg border border-borderInput bg-surface text-inkMuted outline-none focus:border-brand"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="clicks">Most clicked</option>
          </select>
        </div>
      </div>

      {filteredLinks.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-sm font-medium text-ink">No matching links found</p>
          <p className="text-xs text-inkMuted mt-1">
            Try clearing or changing your search filter.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-borderSubtle">
          {filteredLinks.map((item) => (
            <LinkRow
              key={item.id}
              {...item}
              startDate={startDate}
              endDate={endDate}
              refetch={refetch}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default LinksList;
