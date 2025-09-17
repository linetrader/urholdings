// src/app/admin/components/Users/page.tsx
import UserList from "./UserList";

export default function Page() {
  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold mb-4">회원 목록</h1>
      <UserList />
    </section>
  );
}
