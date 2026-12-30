import { Anchor, Box, Center, Tabs, Text, Title, Flex } from "@mantine/core";
import { useState } from "react";
import { getEventConfig } from "@/events/events";
import {useParams} from "react-router-dom"

export function EventPage() {
  let eventId = useParams().eventId
  if(!eventId) return <>No Event Specified</>
  let config = getEventConfig(eventId)
  if(!config) return <>No Config Found</>
  const [activeTab, setTab] = useState<string | null>(config.tabs[0].value);
  console.log(eventId)
  console.log(config)

  return (
    <Box px="xl" py="lg">
      <Center>
        <Title>{config.eventName}</Title>
      </Center>
      <Flex justify="space-between">
        <Text ta="left" py="md">
        See official event documentation
        <Anchor href={config.wikiLink}> here</Anchor>
        </Text>
        <Text ta="right" py="md">
          Credits: Angel of Asgard, Gorou, Sidaris
        </Text>
      </Flex>
      
      <Tabs
        onChange={setTab}
        value={activeTab}
      >
        <Tabs.List>
          {config.tabs.map(tab=>(
            <Tabs.Tab key={tab.value} value={tab.value}>
              <Text size="xl">{tab.label}</Text>
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {config.tabs.map(tab => (
          <Tabs.Panel key={tab.value} value={tab.value}>
            <tab.component/>
          </Tabs.Panel>
        ))
        }
      </Tabs>
    </Box>
  );
}
