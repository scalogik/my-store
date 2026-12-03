import config from "@/lib/config";

export default function AnnouncementBar() {
  const items = config.text.announcement;
  // Two identical groups make the CSS marquee loop seamlessly.
  return (
    <div className="announcement" role="region" aria-label="Announcements">
      <div className="marquee">
        {[0, 1].map((g) => (
          <ul className="marquee-group" key={g} aria-hidden={g === 1}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
