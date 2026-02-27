import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./components/ui/table";
import { useUsers } from "./hooks/useUsers";

function App() {
  const { data: users } = useUsers();
  return (
    <>
      <h1>Java Challenge</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead></TableHead>
            <TableHead>Id</TableHead>
            <TableHead>First Name</TableHead>
            <TableHead>Last Name</TableHead>
            <TableHead>Age</TableHead>
            <TableHead>Country</TableHead>
            <TableHead>Created At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users?.map((u) => {
            return (
              <TableRow key={u.id}>
                <img src={u.avatar} />
                <TableCell>{u.id}</TableCell>
                <TableCell>{u.firstname}</TableCell>
                <TableCell>{u.lastname}</TableCell>
                <TableCell>{u.age}</TableCell>
                <TableCell>{u.country}</TableCell>
                <TableCell>{u.created_at}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
}

export default App;
