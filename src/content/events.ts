import type { StaticImageData } from "next/image";
import builders from "@/assets/events/builders.jpg";
import meetup from "@/assets/events/meetup.jpg";
import night from "@/assets/events/night.jpg";
import summit from "@/assets/events/summit.jpg";
import workshop from "@/assets/events/workshop.jpg";

/** `date` is YYYY-MM-DD. */
export const events: {
  title: string;
  date: string;
  place: string;
  image: StaticImageData;
}[] = [
  { title: "Community Call: Winter", date: "2027-01-19", place: "Online", image: meetup },
  { title: "Builder Week", date: "2027-02-08", place: "Lisbon", image: builders },
  { title: "First App Workshop", date: "2027-03-04", place: "Singapore", image: workshop },
  { title: "Northlane Summit", date: "2027-04-21", place: "Toronto", image: summit },
  { title: "Demo Night", date: "2027-05-13", place: "Berlin", image: night },
];
