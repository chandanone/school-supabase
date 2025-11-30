import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

interface User {
  id: string;
  name: string;
}

export default async function Page() {
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set() {},     // ⛔ Server Components cannot set cookies
        remove() {},  // ⛔ Server Components cannot remove cookies
      },
    }
  );

  const { data: users } = await supabase.from("users").select("*");

  return (
    <ul>
      {users?.map((user: User) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
