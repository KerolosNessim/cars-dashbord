import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type UserRow = {
  id: string;
  email: string;
  role: "Admin" | "Moderator" | "User" | "Viewer";
  status: "Active" | "Pending" | "Disabled";
  imageUrl: string;
  createdAt: string;
};

const users: UserRow[] = [
  {
    id: "USR-1001",
    email: "user1001@mail.com",
    role: "Admin",
    status: "Active",
    imageUrl: "/hero.jpg",
    createdAt: "2022-01-01",
  },
  {
    id: "USR-1002",
    email: "user1002@mail.com",
    role: "User",
    status: "Active",
    imageUrl: "/hero.jpg",
    createdAt: "2022-01-01",
  },
  {
    id: "USR-1003",
    email: "user1003@mail.com",
    role: "Viewer",
    status: "Pending",
    imageUrl: "/hero.jpg",
    createdAt: "2022-01-01",
  },
  {
    id: "USR-1004",
    email: "user1004@mail.com",
    role: "Moderator",
    status: "Active",
    imageUrl: "/hero.jpg",
    createdAt: "2022-01-01",
  },
  {
    id: "USR-1005",
    email: "user1005@mail.com",
    role: "User",
    status: "Disabled",
    imageUrl: "/hero.jpg",
    createdAt: "2022-01-01",
  },
  {
    id: "USR-1006",
    email: "user1006@mail.com",
    role: "User",
    status: "Active",
    imageUrl: "/hero.jpg",
    createdAt: "2022-01-01",
  },
  {
    id: "USR-1007",
    email: "user1007@mail.com",
    role: "Viewer",
    status: "Active",
    imageUrl: "/hero.jpg",
    createdAt: "2022-01-01",
  },
  {
    id: "USR-1008",
    email: "user1008@mail.com",
    role: "User",
    status: "Pending",
    imageUrl: "/hero.jpg",
    createdAt: "2022-01-01",
  },
];

function statusBadgeVariant(status: UserRow["status"]) {
  if (status === "Active") return "default";
  if (status === "Pending") return "secondary";
  return "destructive";
}

export default function UsersPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-red-700"> Users</h1>
      </div>
      <div className="rounded-xl border bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[140px]">ID</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="w-[140px]">Role</TableHead>
              <TableHead className="w-[140px]">Status</TableHead>
              <TableHead className="w-[140px]">Created At</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell className="font-medium flex items-center gap-2">
                  {" "}
                  <img
                    src={u.imageUrl}
                    alt={u.id}
                    className="w-10 h-10 rounded-full object-cover"
                  />{" "}
                  {u.id}
                </TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.role}</TableCell>
                <TableCell>
                  <Badge variant={statusBadgeVariant(u.status)}>
                    {u.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs">{u.createdAt}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
