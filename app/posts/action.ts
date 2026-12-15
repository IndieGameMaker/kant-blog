"use server";

/**
 * useActionState에 연결하는 서버 전용 함수
 * _prev : 이전 결과 메시지, _ 데이터가 없음을 표시하는 관례
 * formData : 넘어온 폼 데이터
 */

export async function createPost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const title = String(formData.get("title")).trim();
  const content = String(formData.get("content") || "").trim();

  console.log(title, content);
  return "서버전송 완료";
}
