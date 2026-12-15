"use client";

import { useActionState } from "react";

type PostFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
};

export default function PostForm({ action }: PostFormProps) {
  // state : 서버 응답 메시지, formAction : 폼 제출 함수
  const [state, formAction] = useActionState(action, "");

  return (
    <form action="formAction">
      <label>
        제목 <input name="title" required></input>
      </label>
      <label>
        내용 <textarea name="content" required></textarea>
      </label>
      <button type="submit">저장</button>

      {/* 서버가 반환한 메시지 출력 */}
      <p>{state}</p>
    </form>
  );
}
