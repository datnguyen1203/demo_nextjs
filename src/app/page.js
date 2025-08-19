"use client"
import { useFormState } from "react-dom";
import { submitForm } from "./action";
// import Counter from "./counter";
import { SubmitButton } from "./submitButton";

export default function Home() {
  const [state, formAction] = useFormState(submitForm, null)
  return (
    <main>
      {/* <h1>Trang chủ</h1>
      <Counter />
       */}
      <h1>Đăng nhập</h1>
      <form action={formAction}>
        <input type="text" name="name" placeholder="Nhập tên của bạn..." />
        <SubmitButton />
      </form>
      {state && <p>{state.message}</p>}
    </main>
  );
};