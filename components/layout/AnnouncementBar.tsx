import { announcementText } from "@/lib/site-config";

export function AnnouncementBar() {
  return (
    <div className="bg-butter text-ink">
      <p className="site-container label-caps flex min-h-9 items-center justify-center py-2 text-center">
        {announcementText()}
      </p>
    </div>
  );
}
