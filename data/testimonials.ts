// ⭐ آراء العملاء
// المصفوفة فارغة عمداً — أضف الآراء الحقيقية فقط.
// مثال على الشكل المطلوب (انسخه وعدّله):
// {
//   id: "1",
//   name: "اسم العميل",
//   rating: 5, // من 1 إلى 5
//   text: "نص رأي العميل هنا.",
//   role: "مؤسس تطبيق ...", // اختياري
// }

export type Testimonial = {
  id: string;
  name: string;
  rating: number;
  text: string;
  role?: string;
};

export const testimonials: Testimonial[] = [];
