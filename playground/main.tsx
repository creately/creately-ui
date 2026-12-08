import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ThemeProvider,
  ThemeToggle,
  Toaster,
  toast,
} from "../src"

const Playground = () => (
  <div className="mx-auto max-w-4xl space-y-6 p-8">
    <div className="flex items-center justify-between">
      <div>
        <p className="eyebrow">Creately</p>
        <h1 className="text-2xl font-semibold">@creately/ui</h1>
      </div>
      <ThemeToggle />
    </div>
    <Card>
      <CardHeader>
        <CardTitle>Buttons</CardTitle>
        <CardDescription>Variants from the shared button primitive.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Button onClick={() => toast.success("Saved")}>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
      </CardContent>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>Form</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Jane Doe" />
        </div>
        <div className="flex items-center gap-2">
          <Switch id="n" />
          <Label htmlFor="n">Email notifications</Label>
        </div>
      </CardContent>
    </Card>
    <Alert>
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>Alerts use semantic tokens.</AlertDescription>
    </Alert>
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Ada Lovelace</TableCell>
            <TableCell>Admin</TableCell>
            <TableCell><Badge>Active</Badge></TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Alan Turing</TableCell>
            <TableCell>Member</TableCell>
            <TableCell><Badge variant="secondary">Invited</Badge></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Card>
  </div>
)

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <Playground />
      <Toaster />
    </ThemeProvider>
  </StrictMode>,
)
