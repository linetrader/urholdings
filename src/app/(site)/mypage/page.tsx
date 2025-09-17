// src/app/mypage/page.tsx
import { redirect } from "next/navigation";

export default function MyPageIndex() {
  redirect("/mypage/myprofile"); // 기본 진입을 프로필로
}
