//src/app/(site)/newsfeeds/[id]/page.tsx

import { notFound } from "next/navigation";
//import { NEWS } from "../page"; // 공통 데이터 import (또는 API 호출)

type Props = { params: { id: string } };

export default function DetailPage({ params }: Props) {
  //const item = NEWS.find((n) => n.id === params.id);
  //if (!item) return notFound();

  return (
    // <div className="mx-auto max-w-3xl px-6 py-10">
    //   <h1 className="text-2xl font-bold">{item.title}</h1>
    //   <p className="mt-2 text-gray-500">{item.createdAt}</p>
    //   <p className="mt-6 text-lg">{item.summary}</p>
    //   <p className="mt-4 text-sm text-gray-600">출처: {item.source}</p>
    // </div>
    <p>디테일 화면예정</p>
  );
}
