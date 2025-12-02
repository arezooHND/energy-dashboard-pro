import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/config";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) return <div>Unauthorized</div>;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Welcome, {(session.user as { role?: string })?.role || "User"}
      </p>
    </main>
  );
}
