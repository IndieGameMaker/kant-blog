// 클라이언트 컴포넌트 명시
"use client";

import { useActionState } from "react";
import { deletePost } from "@/app/posts/action";

// 상세 페이지에서 삭제할 게시글 id를 props 전달
export default function DeletePostForm({ id }: { id: number }) {}
