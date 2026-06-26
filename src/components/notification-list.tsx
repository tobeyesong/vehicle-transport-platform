import { Circle } from "lucide-react";
import type { Notification } from "@/lib/types";

export function NotificationList({
  notifications,
}: {
  notifications: Notification[];
}) {
  return (
    <section className="rounded-lg bg-white p-5 ring-1 ring-zinc-950/10">
      <h3 className="text-lg font-semibold text-zinc-950">Notifications</h3>
      <div className="mt-4 space-y-4">
        {notifications.map((notification) => (
          <article className="flex gap-3" key={notification.id}>
            <Circle
              aria-hidden="true"
              className={`mt-1 size-4 shrink-0 ${
                notification.readAt
                  ? "fill-zinc-300 stroke-zinc-300"
                  : "fill-amber-500 stroke-amber-500"
              }`}
            />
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
