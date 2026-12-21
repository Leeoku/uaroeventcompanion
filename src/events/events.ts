import React from "react";
import { halloween2026Config } from "./halloween2026";
import { christmas2026Config } from "./christmas2026";

type TabConfig = {
    value: string
    label: string
    component: React.ComponentType
}

type EventConfig = {
    id: string
    eventName: string
    wikiLink: string
    tabs: TabConfig[]
    
}


const eventConfig:Record<string, EventConfig> = {
    [halloween2026Config.id]: halloween2026Config,
    [christmas2026Config.id]: christmas2026Config
}

function getEventConfig(id:string): EventConfig | undefined {
    return eventConfig[id]
}

function getAllEvents():EventConfig[] {
    return Object.values(eventConfig)
}

export {getEventConfig, getAllEvents}