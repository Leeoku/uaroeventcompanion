import { Container, Table, Text } from "@mantine/core";
import christmas2026password from "../../data/christmas2026password.json"

function StrangeSantaPasswordTable() {
    const data = christmas2026password;
    const passwordRows = data.entries.map((entry, i)=>
        entry.passwords.map((password, i) =>(
        <Table.Tr key={`${entry.id}-i${i}`}>
            {i ==0 && (
                <Table.Td rowSpan={entry.passwords.length}>{entry.id}</Table.Td>
            )}
            { i === 0 && (
            <Table.Td rowSpan={entry.passwords.length}>{entry.rewards}</Table.Td>
)}
            <Table.Td>{password}</Table.Td>
        </Table.Tr>
    )))

  return (
    <Container size="xl">
    <Table ta="center" horizontalSpacing="md" >
      <Table.Tbody>
        <Table.Tr>
          <Table.Td>
            <Text size="xl">Password List</Text>
          </Table.Td>
        </Table.Tr>
      </Table.Tbody>
      <Table.Tbody ta="center">
        <Table.Tr>
          <Table.Th ta="center">Round</Table.Th>
          <Table.Th ta="center">Reward</Table.Th>
          <Table.Th ta="center">Password</Table.Th>
        </Table.Tr>
      </Table.Tbody>
      <Table.Tbody>{passwordRows}</Table.Tbody>
    </Table>
    </Container>
  );
}

export default StrangeSantaPasswordTable;