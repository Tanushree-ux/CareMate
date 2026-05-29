import clsx from "clsx";

export default function TabNav({ tabs, activeTab, onChange }) {
  return (
    <div className="flex gap-1 bg-neutral-100 p-1 rounded-xl w-fit flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={clsx(
            "px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-150",
            activeTab === tab.value
              ? "bg-white text-primary-700 shadow-sm"
              : "text-neutral-500 hover:text-neutral-700",
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={clsx(
                "ml-1.5 text-xs px-1.5 py-0.5 rounded-full",
                activeTab === tab.value
                  ? "bg-primary-100 text-primary-700"
                  : "bg-neutral-200 text-neutral-500",
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
