const events2026 = [
  {
    name: "Sports Day",
    displayDate: "March 2026",
    date: "2026-03-01"
  },
  {
    name: "Indian New Year & Easter Celebrations",
    displayDate: "18 April 2026",
    date: "2026-04-18"
  },
  {
    name: "Summer Party",
    displayDate: "14 June 2026",
    date: "2026-06-14"
  },
  {
    name: "Independence Day & Cultural Day",
    displayDate: "August end / September start 2026",
    date: "2026-08-31"
  },
  {
    name: "Food Festival",
    displayDate: "October 2026 (Tentative)",
    date: "2026-10-01"
  },
  {
    name: "Diwali",
    displayDate: "November 2026",
    date: "2026-11-01"
  },
  {
    name: "Christmas & New Year",
    displayDate: "December 2026",
    date: "2026-12-01"
  }
];

const today = new Date();
today.setHours(0, 0, 0, 0);

const nextEvent = events2026.find((event) => {
  const eventDate = new Date(`${event.date}T00:00:00`);
  return eventDate >= today;
});

const message = nextEvent
  ? `Upcoming Event: ${nextEvent.name} - ${nextEvent.displayDate}. More details will be shared in the association member's group.`
  : "All listed 2026 events are complete. New association events will be announced soon.";

document.querySelectorAll("#next-event-marquee, #next-event-marquee-copy").forEach((item) => {
  item.textContent = message;
});
