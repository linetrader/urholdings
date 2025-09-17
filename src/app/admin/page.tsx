// src/app/admin/page.tsx
// App Router 서버 컴포넌트
import { revalidatePath } from "next/cache";

// ---------------------------------------------
// 👇 여기는 지금은 더미데이터. DB 붙일 땐 Prisma 등으로 교체
// import { prisma } from "@/lib/db";
const mock = {
  users: [
    {
      id: "u1",
      email: "a@example.com",
      name: "홍길동",
      role: "user",
      phone: "010-1111-2222",
    },
    {
      id: "u2",
      email: "b@example.com",
      name: "임꺽정",
      role: "admin",
      phone: "010-3333-4444",
    },
  ],
  inquiries: [
    {
      id: "q1",
      name: "김고객",
      email: "c@example.com",
      message: "배송 문의 있어요",
      status: "open" as const,
    },
  ],
  events: [
    {
      id: "e1",
      title: "여름 프로모션",
      content: "전품목 10%",
      startsAt: new Date().toISOString(),
    },
  ],
  products: [
    { id: "p1", name: "테스트상품", price: 10000 },
    { id: "p2", name: "비타민C", price: 19000 },
  ],
  mainVideoUrl: "https://example.com/video.mp4",
};

// ---------------------------------------------
// 섹션 렌더 유틸 (간단 스타일)
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      <div className="bg-white border rounded p-4">{children}</div>
    </section>
  );
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[]>;
}) {
  const editEventId = String(searchParams?.editEvent ?? "");
  const editProductId = String(searchParams?.editProduct ?? "");

  // -------------------- 서버액션들 (DB 붙일 때 내부 구현만 교체) --------------------
  async function replaceMainVideo(formData: FormData) {
    "use server";
    const _file = formData.get("file") as File | null;
    // TODO: _file 업로드 → S3/R2에 저장 → URL만 DB에 저장
    // await prisma.media.upsert({ where:{type:"mainVideo"}, update:{url}, create:{type:"mainVideo",url} });
    revalidatePath("/admin");
  }

  async function createEvent(formData: FormData) {
    "use server";
    const title = String(formData.get("title") || "");
    const content = String(formData.get("content") || "");
    const startsAt = new Date(String(formData.get("startsAt") || new Date()));
    // await prisma.event.create({ data: { title, content, startsAt } });
    revalidatePath("/admin#events-list");
  }
  async function updateEvent(formData: FormData) {
    "use server";
    const id = String(formData.get("id") || "");
    const title = String(formData.get("title") || "");
    const content = String(formData.get("content") || "");
    // await prisma.event.update({ where:{ id }, data:{ title, content }});
    revalidatePath("/admin#events-list");
  }
  async function deleteEvent(formData: FormData) {
    "use server";
    const id = String(formData.get("id") || "");
    // await prisma.event.delete({ where:{ id }});
    revalidatePath("/admin#events-list");
  }

  async function createProduct(formData: FormData) {
    "use server";
    const name = String(formData.get("name") || "");
    const price = Number(formData.get("price") || 0);
    // await prisma.product.create({ data: { name, price } });
    revalidatePath("/admin#products-list");
  }
  async function updateProduct(formData: FormData) {
    "use server";
    const id = String(formData.get("id") || "");
    const name = String(formData.get("name") || "");
    const price = Number(formData.get("price") || 0);
    // await prisma.product.update({ where:{ id }, data:{ name, price }});
    revalidatePath("/admin#products-list");
  }
  async function deleteProduct(formData: FormData) {
    "use server";
    const id = String(formData.get("id") || "");
    // await prisma.product.delete({ where:{ id }});
    revalidatePath("/admin#products-list");
  }

  async function updateUser(formData: FormData) {
    "use server";
    const id = String(formData.get("id") || "");
    const name = String(formData.get("name") || "");
    const phone = String(formData.get("phone") || "");
    const role = String(formData.get("role") || "");
    // await prisma.user.update({ where:{ id }, data:{ name, phone, role }});
    revalidatePath("/admin#users-list");
  }

  async function updateInquiryStatus(formData: FormData) {
    "use server";
    const id = String(formData.get("id") || "");
    const status = String(formData.get("status") || "open");
    // await prisma.inquiry.update({ where:{ id }, data:{ status }});
    revalidatePath("/admin#inquiries");
  }

  // ------------------------------ 렌더 ------------------------------
  return (
    <div className="space-y-16">
      {/* ===== 회원관리 ===== */}
      <Section id="users-list" title="회원관리 · 회원목록">
        <div className="overflow-x-auto">
          <table className="min-w-[720px] w-full border">
            <thead className="bg-gray-50 text-sm">
              <tr className="[&>th]:border [&>th]:px-3 [&>th]:py-2 text-left">
                <th>이메일</th>
                <th>이름</th>
                <th>권한</th>
                <th>전화</th>
                <th>액션</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {mock.users.map((u) => (
                <tr
                  key={u.id}
                  className="[&>td]:border [&>td]:px-3 [&>td]:py-2"
                >
                  <td>{u.email}</td>
                  <td>{u.name}</td>
                  <td>{u.role}</td>
                  <td>{u.phone}</td>
                  <td>
                    <form
                      action={updateUser}
                      className="flex gap-2 items-center"
                    >
                      <input type="hidden" name="id" value={u.id} />
                      <input
                        name="name"
                        defaultValue={u.name}
                        className="border px-2 py-1 rounded"
                      />
                      <input
                        name="phone"
                        defaultValue={u.phone}
                        className="border px-2 py-1 rounded"
                      />
                      <select
                        name="role"
                        defaultValue={u.role}
                        className="border px-2 py-1 rounded"
                      >
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                      </select>
                      <button className="border px-3 py-1 rounded">저장</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="inquiries" title="회원관리 · 고객 문의">
        <div className="space-y-3">
          {mock.inquiries.map((q) => (
            <div key={q.id} className="border rounded p-3">
              <div className="text-sm text-gray-500">
                {q.email} / {q.name}
              </div>
              <div className="mt-1">{q.message}</div>
              <form action={updateInquiryStatus} className="mt-2 flex gap-2">
                <input type="hidden" name="id" value={q.id} />
                <select
                  name="status"
                  defaultValue={q.status}
                  className="border px-2 py-1 rounded"
                >
                  <option value="open">open</option>
                  <option value="in_progress">in_progress</option>
                  <option value="done">done</option>
                </select>
                <button className="border px-3 py-1 rounded">상태변경</button>
              </form>
            </div>
          ))}
        </div>
      </Section>

      {/* ===== 홈페이지 설정 ===== */}
      <Section id="media" title="홈페이지 설정 · 홈페이지 동영상 교체">
        <div className="flex items-center gap-6">
          <video
            src={mock.mainVideoUrl}
            controls
            className="w-64 rounded border"
          />
          <form action={replaceMainVideo} className="flex items-center gap-3">
            <input type="file" name="file" accept="video/*" required />
            <button className="border px-3 py-1 rounded">교체</button>
          </form>
        </div>
      </Section>

      <Section id="events-list" title="홈페이지 설정 · 이벤트 목록">
        <div className="space-y-3">
          {mock.events.map((e) => (
            <div
              key={e.id}
              className="border rounded p-3 flex items-center justify-between"
            >
              <div>
                <div className="font-medium">{e.title}</div>
                <div className="text-sm text-gray-500">{e.content}</div>
              </div>
              <div className="flex gap-2">
                <a
                  href={`/admin?editEvent=${e.id}#events-edit`}
                  className="border px-3 py-1 rounded"
                >
                  수정
                </a>
                <form action={deleteEvent}>
                  <input type="hidden" name="id" value={e.id} />
                  <button className="border px-3 py-1 rounded">삭제</button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="events-new" title="홈페이지 설정 · 이벤트 등록">
        <form action={createEvent} className="grid gap-2 max-w-lg">
          <input
            name="title"
            placeholder="제목"
            required
            className="border px-3 py-2 rounded"
          />
          <textarea
            name="content"
            placeholder="내용"
            className="border px-3 py-2 rounded"
          />
          <input
            type="datetime-local"
            name="startsAt"
            className="border px-3 py-2 rounded"
          />
          <button className="border px-3 py-2 rounded">등록</button>
        </form>
      </Section>

      <Section id="events-edit" title="홈페이지 설정 · 이벤트 수정">
        {editEventId ? (
          <form action={updateEvent} className="grid gap-2 max-w-lg">
            <input type="hidden" name="id" value={editEventId} />
            <input
              name="title"
              placeholder="제목"
              className="border px-3 py-2 rounded"
            />
            <textarea
              name="content"
              placeholder="내용"
              className="border px-3 py-2 rounded"
            />
            <button className="border px-3 py-2 rounded">수정 저장</button>
          </form>
        ) : (
          <div className="text-sm text-gray-500">
            수정할 항목을 선택해 주세요. (이벤트 목록에서 “수정” 클릭)
          </div>
        )}
      </Section>

      {/* ===== 상품 설정 ===== */}
      <Section id="products-list" title="상품 설정 · 상품 목록">
        <div className="overflow-x-auto">
          <table className="min-w-[720px] w-full border">
            <thead className="bg-gray-50 text-sm">
              <tr className="[&>th]:border [&>th]:px-3 [&>th]:py-2 text-left">
                <th>상품명</th>
                <th>가격</th>
                <th>액션</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {mock.products.map((p) => (
                <tr
                  key={p.id}
                  className="[&>td]:border [&>td]:px-3 [&>td]:py-2"
                >
                  <td>{p.name}</td>
                  <td>{p.price.toLocaleString()}</td>
                  <td className="space-x-2">
                    <a
                      className="border px-3 py-1 rounded"
                      href={`/admin?editProduct=${p.id}#products-edit`}
                    >
                      수정
                    </a>
                    <form action={deleteProduct} className="inline">
                      <input type="hidden" name="id" value={p.id} />
                      <button className="border px-3 py-1 rounded">삭제</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="products-new" title="상품 설정 · 상품 등록">
        <form action={createProduct} className="grid gap-2 max-w-md">
          <input
            name="name"
            placeholder="상품명"
            required
            className="border px-3 py-2 rounded"
          />
          <input
            name="price"
            type="number"
            placeholder="가격"
            className="border px-3 py-2 rounded"
          />
          <button className="border px-3 py-2 rounded">등록</button>
        </form>
      </Section>

      <Section id="products-edit" title="상품 설정 · 상품 수정">
        {editProductId ? (
          <form action={updateProduct} className="grid gap-2 max-w-md">
            <input type="hidden" name="id" value={editProductId} />
            <input
              name="name"
              placeholder="상품명"
              className="border px-3 py-2 rounded"
            />
            <input
              name="price"
              type="number"
              placeholder="가격"
              className="border px-3 py-2 rounded"
            />
            <button className="border px-3 py-2 rounded">수정 저장</button>
          </form>
        ) : (
          <div className="text-sm text-gray-500">
            수정할 상품을 선택해 주세요. (상품 목록에서 “수정” 클릭)
          </div>
        )}
      </Section>
    </div>
  );
}
