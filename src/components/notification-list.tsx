import type { Notification } from "@/lib/types";

export function NotificationList({
  notifications,
}: {
  notifications: Notification[];
}) {
  return (
    <section className="rounded-[24px] bg-white/92 p-5 shadow-[0_18px_60px_rgba(21,24,33,0.08)] ring-1 ring-zinc-950/5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-zinc-950">Activity</h3>
        <span className="rounded-full bg-[#f5f9fc] px-3 py-1 text-sm/6 font-medium text-zinc-500 ring-1 ring-zinc-950/5">
          now
        </span>
      </div>
      <div className="mt-5 space-y-5">
        {notifications.map((notification) => (
          <article className="flex gap-3" key={notification.id}>
            <div className="relative mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-[#eef5ff] text-sm/6 font-semibold text-[#2563eb] ring-1 ring-zinc-950/5">
              {notification.title.slice(0, 1)}
              <span
                className={`absolute right-0 bottom-0 size-2.5 rounded-full ring-2 ring-white ${
                  notification.readAt ? "bg-zinc-300" : "bg-[#b7ff4a]"
                }`}
              />
            </div>
            <div>
              <h4 className="text-base/7 font-semibold text-zinc-950 sm:text-sm/6">
                {notification.title}
              </h4>
              <p className="mt-1 text-base/7 text-zinc-600 sm:text-sm/6">
                {notification.body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
