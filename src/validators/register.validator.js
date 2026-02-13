import { z } from "zod"

export const registerValidator = z.object({
  username: z.string().min(4, "กรุณากรอกตัวอักษรให้มากกว่า 4 ตัว"),
  password: z.string().min(6, "กรุณากรอกรหัสผ่านมากกว่า 6 ตัว"),
  confirmpassword: z.string().min(6, "กรุณากรอกพาสเวิร์ดอีกรอบ"),
})