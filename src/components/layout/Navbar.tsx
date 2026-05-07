"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setLanguage, toggleTheme } from "@/store/settingsSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  
  // 💡 [과제 5] useSelector를 통해 스토어의 전체 상태 중 settings 부분만 가져옵니다.
  const { theme, lang } = useSelector((state: RootState) => state.settings);

  return (
    <nav
      style={{
        padding: "1rem",
        borderBottom: "1px solid #ccc",
        display: "flex",
        gap: "10px",
      }}
    >
      {/* dispatch(액션함수())를 호출하여 상태를 변경합니다. */}
      <button onClick={() => dispatch(toggleTheme())}>모드: {theme}</button>
      <button onClick={() => dispatch(setLanguage("ko"))}>KO</button>
      <button onClick={() => dispatch(setLanguage("en"))}>EN</button>
      <div style={{ marginLeft: "auto", display: "flex", gap: "15px" }}>
        <Link href="/">홈</Link>
        <Link href="/about">소개</Link>
      </div>
    </nav>
  );
}
