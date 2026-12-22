import { createFileRoute } from "@tanstack/react-router";
import { RanchApp } from "@/components/game/ranch-app";

export const Route = createFileRoute("/")({ component: RanchApp });
