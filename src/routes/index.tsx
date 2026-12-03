import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RoadReady — Roadside Help Prototype" },
      {
        name: "description",
        content:
          "Explore a calm, mobile-first roadside assistance request flow with clearly labeled sample providers and quotes.",
      },
      { property: "og:title", content: "RoadReady — Roadside Help Prototype" },
      {
        property: "og:description",
        content:
          "A downloadable, offline-ready demonstration of a clear roadside support request flow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      className="prototype-frame"
      src="/roadready-prototype.html"
      title="RoadReady roadside assistance prototype"
      allow=""
      referrerPolicy="no-referrer"
    />
  );
}
