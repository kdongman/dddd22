"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import Navbar from './Navbar';

export default function ThemeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme } = useSelector((state: RootState) => state.settings);
  const [mounted, setMounted] = useState(false);

  // 하이드레이션 오류 방지: 서버 HTML과 클라이언트 첫 렌더링이 다르면 에러가 발생합니다.
  // useEffect는 브라우저에 화면이 나타난(Mount) 뒤에만 실행되므로, 이때 상태를 동기화합니다.
  useEffect(() => {
    setMounted(true);
  }, []);

  // 마운트 전에는 레이아웃 깨짐을 방지하기 위해 빈 화면(또는 투명 화면)을 보여줍니다.
  if (!mounted) {
    return <div style={{ minHeight: "100vh" }}>{children}</div>;
  }

  return (
    <div
      style={{
        // 💡 [과제 4] theme 값에 따른 조건부 스타일링 (삼항 연산자 적용)
        backgroundColor: theme === "dark" ? "#121212" : "#ffffff",
        color: theme === "dark" ? "#ffffff" : "#000000",
        minHeight: "100vh",
        transition: "all 0.3s", // 테마 변경 시 색상이 부드럽게 변하도록 합니다.
      }}
    >
      <Navbar />
      <main style={{ padding: "2rem" }}>{children}</main>
    </div>
  );
}
