import { Container, Table, Group, List, Badge } from "@mantine/core";
import christmas202612days from "../../data/christmas202612days.json";
import { IconCopy } from "@tabler/icons-react";
import { useClipboard } from "@mantine/hooks";

function The12DaysTable() {
  const clipboard = useClipboard({ timeout: 500 });

  function handleCopy(text: string) {
    return () => clipboard.copy(text);
  }
  const data = christmas202612days;
  const rowData = data.days.map((day) => {
    const targetCheck = !!day.targets?.length;
    const itemCheck = !!day.items?.length;
    const talkCheck = !!day.npcs?.length;
    return (
      <Table.Tr>
        <>
          <Table.Td>{day.day}</Table.Td>
          <Table.Td>{day.type}</Table.Td>
          <Table.Td>{day.description}</Table.Td>
          <Table.Td>{day.startNpcName}</Table.Td>
          <Table.Td>
            <Group gap="xs" justify="center">
              {day.startLocation}
              <IconCopy onClick={handleCopy(day.startLocation)} />
            </Group>
          </Table.Td>
          <Table.Td>{day.endNpcName}</Table.Td>
          <Table.Td>
            <Group gap="xs" justify="center">
              {day.endLocation}
              <IconCopy onClick={handleCopy(day.endLocation)} />
            </Group>
          </Table.Td>
          <Table.Td>{day.zone}</Table.Td>
        </>
        <Table.Td>
          <List listStyleType="none">
            {targetCheck &&
              day.targets.map((target) => (
                <List.Item key={`${target.name}-{i}`}>
                  <Badge color="red" size="sm" mr="xs">
                    Kill
                  </Badge>
                  {`${target.name} - ${target.count}`}
                </List.Item>
              ))}
            {itemCheck &&
              day.items.map((item) => (
                <List.Item key={`${item.itemName}-{i}`}>
                  <Badge color="Green" size="sm" mr="xs">
                    Gather
                  </Badge>
                  {item.soldByVendor === true && (
                    <Badge color="navy" size="sm" mr="xs">
                      Buy
                    </Badge>
                  )}
                  {`${item.itemName} - ${item.count}, ${item.monster}`}
                </List.Item>
              ))}
            {talkCheck &&
              day.npcs.map((npc, i) => (
                <List.Item key={`${npc.name}-{i}`}>
                  <Badge color="blue" size="sm" mr="xs">
                    Talk
                  </Badge>
                  {`${npc.name} - ${npc.location}`}
                  <IconCopy onClick={handleCopy(day.endLocation)} />
                </List.Item>
              ))}
          </List>
        </Table.Td>
      </Table.Tr>
    );
  });

  return (
    <Container fluid>
      <Table
        styles={{ td: { textAlign: "center" }, th: { textAlign: "center" } }}
      >
        <Table.Tbody>
          <Table.Tr>
            <Table.Th>Day</Table.Th>
            <Table.Th>Type</Table.Th>
            <Table.Th>Description</Table.Th>
            <Table.Th>Start NPC</Table.Th>
            <Table.Th>Start Location</Table.Th>
            <Table.Th>End NPC</Table.Th>
            <Table.Th>End Location</Table.Th>
            <Table.Th>Zone</Table.Th>
            <Table.Th>Mission</Table.Th>
          </Table.Tr>
        </Table.Tbody>
        <Table.Tbody>{rowData}</Table.Tbody>
      </Table>
    </Container>
  );
}

export default The12DaysTable;
