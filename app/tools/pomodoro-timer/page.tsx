import type { Metadata } from "next";
import PomodoroClient from "./client";

export const metadata: Metadata = {
  title: "Free Pomodoro Timer | ToolBox",
  description: "Stay focused with 25-minute work sessions and short breaks. Free online Pomodoro timer.",
};

export default function Page() {
  return <PomodoroClient />;
}
