# دليل APIs لمشروع الأكاديمية

الدليل مستخرج من routes وcontrollers في نسخة `academy_project - Copy`، ومناسب كمرجع تسليم للـ Frontend. المسارات أدناه كما هي في التطبيق ولا يوجد prefix إضافي مثل `/api`.

## الاتصال والتوثيق

- استخدم `Content-Type: application/json` للطلبات التي لها body.
- كل endpoint يتطلب تسجيل دخول يقبل `Authorization: Bearer <token>`، ما عدا التسجيل والدخول الموضحين كـ Public.
- `academy_admin` مدير الأكاديمية، و`super_admin` المدير العام، و`supervisor` المشرف، و`teacher` المعلم، و`student` الطالب.
- كل الردود تتبع غلاف الاستجابة العام للمشروع: `status` و`data`، والأخطاء تمر عبر middleware الأخطاء.
- عرّف عنوان الخادم من إعدادات البيئة في الواجهة؛ هذا المشروع لا يضيف `/api` إلى المسارات.

## أكاديمية وحسابات

| Method | Endpoint | الصلاحية | الغرض / أهم المدخلات |
|---|---|---|---|
| POST | `/academy/register` | Public | إنشاء أكاديمية. body: `academy_name`, `manager_phone`, `manager_name`, `academy_code`, `password`, اختياري `currency` مثل `EGP` أو `USD`. |
| POST | `/academy/login` | Public | دخول مدير الأكاديمية. |
| POST | `/academy/logout` | academy_admin | تسجيل الخروج. |
| GET | `/academy/me` | academy_admin | بيانات الأكاديمية الحالية، ومنها العملة. |
| PATCH | `/academy/me` | academy_admin, supervisor | تحديث بيانات الأكاديمية. body للمدير: `academy_name`, `manager_name`, `manager_phone`, واختياري `currency`؛ المشرف مسموح له بتحديث `currency` فقط (رمز من 3 أحرف مثل `EGP` أو `USD`). يؤثر تغيير العملة على العمليات الجديدة ولا يعيد تحويل السجلات القديمة. |
| PATCH | `/academy/change-password` | academy_admin | body: `old_password`, `new_password`. |
| POST | `/academy/supervisor` | academy_admin | إنشاء مشرف. |
| GET | `/academy/supervisor` | academy_admin | قائمة مشرفي الأكاديمية. |
| GET | `/academy/supervisor/:supervisor_id` | academy_admin | بيانات مشرف واحد. |
| PATCH | `/academy/supervisor/active/:supervisor_id` | academy_admin | تفعيل مشرف. |
| PATCH | `/academy/supervisor/stop/:supervisor_id` | academy_admin | إيقاف مشرف. |
| POST | `/user/register` | Public | إنشاء مستخدم. |
| POST | `/user/login` | Public | دخول مستخدم. |
| POST | `/user/logout` | مستخدم مسجل | تسجيل الخروج. |
| GET | `/admin/academy/showallacademy` | super_admin | قائمة الأكاديميات. |
| GET | `/admin/academy/singleacademy/:academy_id` | super_admin | تفاصيل أكاديمية. |
| GET | `/admin/academy/student_count/:academy_id` | super_admin | عدد طلاب أكاديمية. |
| PATCH | `/admin/academy/stop/:academy_id` | super_admin | إيقاف أكاديمية. |
| PATCH | `/admin/academy/active/:academy_id` | super_admin | تفعيل أكاديمية. |

## الطلاب والمعلمون والمشرفون

| Method | Endpoint | الصلاحية | الغرض / أهم المدخلات |
|---|---|---|---|
| POST | `/student` | academy_admin, supervisor | إنشاء/تعيين طالب. |
| GET | `/student` | academy_admin | قائمة طلاب الأكاديمية. |
| GET | `/student/my-academies` | student | أكاديميات الطالب. |
| GET | `/student/:student_id` | academy_admin | تفاصيل طالب/تعيينه. ملاحظة: يوجد تعريف GET مكرر لهذا المسار في router؛ راجع الملاحظة أسفل الدليل. |
| PATCH | `/student/:student_id` | academy_admin | تحديث تعيين الطالب. |
| POST | `/teacher` | academy_admin, supervisor | إضافة معلم. |
| GET | `/teacher/my-teachers` | supervisor | معلمو المشرف. |
| GET | `/teacher/my-teachers/:teacher_id` | supervisor | معلم تابع للمشرف. |
| GET | `/teacher/academy-teachers` | academy_admin | معلمو الأكاديمية. |
| GET | `/teacher/academy-teachers/:teacher_id` | academy_admin | تفاصيل معلم في الأكاديمية. |
| PATCH | `/teacher/:teacher_id` | academy_admin | تحديث تعيين معلم. |
| GET | `/supervisor/my-academies` | supervisor | أكاديميات المشرف، ويتضمن كل عنصر `currency` كعملة افتراضية للأكاديمية. |
| GET | `/supervisor/my-students` | supervisor | طلاب المشرف. |
| GET | `/supervisor/student/:student_id` | supervisor | تفاصيل طالب للمشرف. |
| POST | `/family` | academy_admin, supervisor | إنشاء أسرة. |
| GET | `/family/academy-families` | academy_admin | أسر الأكاديمية. |

## مواد ودروس وربط المواد بالطلاب

| Method | Endpoint | الصلاحية | الغرض / أهم المدخلات |
|---|---|---|---|
| POST | `/subject` | academy_admin | إنشاء مادة. |
| GET | `/subject` | academy_admin, supervisor, teacher | قائمة المواد. |
| GET | `/subject/:subject_id` | academy_admin, supervisor, teacher | تفاصيل مادة. |
| PATCH | `/subject/:subject_id` | academy_admin | تحديث مادة. |
| POST | `/subject/:subject_id/teacher/:teacher_id` | academy_admin | إضافة معلم للمادة. |
| DELETE | `/subject/:subject_id/teacher/:teacher_id` | academy_admin | إزالة معلم من المادة. |
| POST | `/student-subject/student/:student_assignment_id` | academy_admin, supervisor | إضافة مادة للطالب. |
| GET | `/student-subject/student/:student_assignment_id` | academy_admin, supervisor | مواد الطالب. |
| PATCH | `/student-subject/:student_subject_id/teacher` | academy_admin, supervisor | تغيير معلم المادة للطالب. |
| PATCH | `/student-subject/:student_subject_id/price` | academy_admin, supervisor | تغيير سعر الطالب. |
| PATCH | `/student-subject/:student_subject_id/monthly-lessons` | academy_admin, supervisor | تغيير عدد الدروس الشهري. |
| DELETE | `/student-subject/:student_subject_id` | academy_admin, supervisor | إزالة مادة من الطالب. |
| POST | `/lesson` | academy_admin, supervisor | إنشاء درس. |
| GET | `/lesson` | academy_admin, supervisor | الدروس المتاحة حسب نطاق المستخدم، ويضيف `data.monthly_summary` لساعات الحصص المكتملة. query اختياري: `month` (`YYYY-MM`، افتراضي الشهر الحالي)، `teacher_assignment_id`, `student_assignment_id`, `student_subject_id`, `status`, `from`, `to`. |
| GET | `/lesson/student/:student_assignment_id` | academy_admin, supervisor | دروس تعيين طالب. |
| PATCH | `/lesson/:lesson_id/status` | academy_admin, supervisor | تغيير الحالة؛ الحالات المستخدمة `completed`, `scheduled`, `cancelled`. |

## الفواتير والخصومات والمدفوعات والمصروفات

| Method | Endpoint | الصلاحية | الغرض / أهم المدخلات |
|---|---|---|---|
| POST | `/invoice` | academy_admin, supervisor | إنشاء فاتورة. body: `family`, `billing_month` بصيغة `YYYY-MM`, اختياري `notes`. العملة تُحدد من عملة الأكاديمية؛ لا ترسل `currency` هنا. |
| GET | `/invoice` | academy_admin, supervisor | قائمة الفواتير. query: اختياري `family`, `billing_month` (`YYYY-MM`), `status`. |
| GET | `/invoice/monthly-summary?family=<id>&billing_month=YYYY-MM` | academy_admin, supervisor | ملخص فواتير الأسرة للشهر؛ كلا query مطلوبان. `data.totals_by_currency` يجمع الإجماليات وعدد الفواتير منفصلة حسب العملة. |
| GET | `/invoice/:invoice_id` | academy_admin, supervisor | تفاصيل فاتورة. |
| DELETE | `/invoice/:invoice_id` | academy_admin | إلغاء فاتورة. |
| POST | `/payment` | academy_admin, supervisor | تسجيل دفعة. body يدعم `family`, `invoice` عند الدفع المباشر، `amount`, اختياري `currency`, `type` (`invoice_payment` أو `advance`), `method`, `payment_date`, `reference`, `notes`. العملة الافتراضية عملة الأكاديمية؛ تحفظ الدفعة ومقابلها بعملة الأكاديمية. |
| GET | `/payment` | academy_admin, supervisor | قائمة الدفعات. query يدعم `family`, `invoice`, `type`, `status`؛ الرد يضيف `total_paid_by_currency` كإجمالي حسب العملة، و`total_paid_base` مع `total_paid_base_currency` بعملة الأكاديمية. الحقل القديم `total_paid` مؤقت للتوافق ومهمل لأنه قد يجمع عملات مختلفة. |
| GET | `/payment/monthly` | middleware في المسار | دفعات شهرية. `data.invoice_summary_by_currency` و`data.payments.total_paid_by_currency` يفصلان الإجماليات حسب العملة. المسار موجود، لكن استدعاء `allowed_tool` فيه لا يمرر أدوارًا صراحةً؛ تأكدوا من سلوكه قبل ربط الواجهة به. |
| GET | `/payment/:payment_id` | academy_admin, supervisor | تفاصيل دفعة. |
| GET | `/payment/invoice/:invoice_id` | academy_admin, supervisor | دفعات فاتورة. |
| POST | `/payment/:payment_id/allocate` | academy_admin, supervisor | توزيع دفعة مقدمة على فاتورة. `amount` بعملة الدفعة المقدمة؛ `allocation.amount` بعملة الفاتورة، ويحتوي `allocation_history` تفاصيل كل تخصيص: مبلغ وعملة المصدر والهدف وسعر التحويل. |
| DELETE | `/payment/:payment_id` | academy_admin | إلغاء دفعة. |
| POST | `/expense` | academy_admin | إنشاء مصروف. body: `category`, `title`, `amount`, اختياري `currency`, `expense_date`, `payment_method`, `reference`, `notes`. |
| GET | `/expense` | academy_admin, supervisor | قائمة المصروفات. query: `category`, `status`, `from`, `to`. |
| GET | `/expense/:expense_id` | academy_admin, supervisor | تفاصيل مصروف. |
| PATCH | `/expense/:expense_id` | academy_admin | تعديل مصروف؛ الحقول القابلة للتعديل يحددها controller. |
| DELETE | `/expense/:expense_id` | academy_admin | إلغاء مصروف. |
| POST | `/family-discount` | academy_admin | إنشاء خصم أسرة. |
| GET | `/family-discount` | academy_admin, supervisor | قائمة الخصومات. |
| GET | `/family-discount/:discount_id` | academy_admin, supervisor | تفاصيل خصم. |
| PATCH | `/family-discount/:discount_id` | academy_admin | تعديل خصم. |
| DELETE | `/family-discount/:discount_id` | academy_admin | إلغاء خصم. |

## الرواتب والتقارير المالية

| Method | Endpoint | الصلاحية | الغرض / أهم المدخلات |
|---|---|---|---|
| POST | `/teacher-payroll` | academy_admin, supervisor | إنشاء كشف راتب. body: `teacher_assignment_id`, `billing_month` بصيغة `YYYY-MM`, اختياري `notes`. العملة من الأكاديمية. |
| GET | `/teacher-payroll` | academy_admin, supervisor | قائمة الرواتب. query: `billing_month`, `status`, `teacher_assignment_id`. |
| GET | `/teacher-payroll/:payroll_id` | academy_admin, supervisor | تفاصيل كشف راتب. |
| POST | `/teacher-payroll/:payroll_id/discount` | academy_admin, supervisor | إضافة خصم. body: `amount`, `note`. |
| POST | `/teacher-payroll/:payroll_id/bonus` | academy_admin, supervisor | إضافة مكافأة. body: `amount`, `note`. |
| POST | `/teacher-payroll/:payroll_id/pay` | academy_admin, supervisor | سداد راتب. body يدعم `reference`, `notes`؛ العملة من الكشف. |
| POST | `/teacher-payroll/:payroll_id/cancel` | academy_admin, supervisor | إلغاء كشف راتب. |
| POST | `/supervisor-payroll` | academy_admin, super_admin | إنشاء/حساب راتب مشرف. body: `supervisor_id`, `billing_month`, اختياري `bonuses[]`, `deductions[]`, `notes`. |
| GET | `/supervisor-payroll` | academy_admin, super_admin | قائمة الرواتب. query: `supervisor_id`, `billing_month`, `status`. |
| POST | `/supervisor-payroll/:payroll_id/bonus` | academy_admin, super_admin | مكافأة؛ body: `amount`, `reason`. |
| POST | `/supervisor-payroll/:payroll_id/deduction` | academy_admin, super_admin | خصم؛ body: `amount`, `reason`. |
| PATCH | `/supervisor-payroll/:payroll_id/pay` | academy_admin, super_admin | تسجيل سداد راتب. |
| POST | `/supervisor-payroll/:payroll_id/salary` | academy_admin, super_admin | تعديل الراتب الأساسي؛ body: `base_salary`. |
| GET | `/financial/report` | academy_admin | التقرير المالي؛ query موضحة أدناه. |

### تفصيل العملات والتقرير المالي

**التقرير المالي**

`GET /financial/report?startDate=2026-01-01&endDate=2026-01-31&currency=USD`

- `startDate` و`endDate` اختياريان معًا؛ إذا غابا يستخدم التقرير الشهر الحالي. يجب أن يكونا تاريخين صالحين.
- `currency` اختياري، من 3 أحرف مثل `EGP`, `USD`, `SAR`. الافتراضي عملة الأكاديمية.
- الرد يحتوي `data.currency`, `period`, `previous_period`, و`current` و`previous` و`growth`.
- `current` يعرض الإيرادات والمصروفات وصافي الربح، عدد الدفعات والمصروفات والفواتير، `invoiced_amount`, `invoiced_paid_amount`, `invoiced_remaining_amount`, `teacher_payroll`, ومصروفات حسب التصنيف.
- رواتب المعلمين وإجمالي الفواتير يطابقان أشهر `billing_month` الواقعة بين شهر بداية الفترة وشهر نهايتها، وليس وقت إنشاء السجل. لذلك الفترة التي تمس شهرًا تُدخل الشهر كله في إجمالي الفواتير/الرواتب.
- الفواتير الملغاة لا تدخل في الإجمالي. كشوف رواتب المعلمين الملغاة لا تدخل في إجمالي `total`, `paid`, أو `remaining`، لكن تظل ضمن عدادات الحالات.
- الإيرادات والمصروفات ما زالت حسب تاريخ الحركة (`payment_date` و`expense_date`) ثم تُحوّل إلى عملة العرض.
- قيم الرواتب والفواتير محفوظة بعملة الأكاديمية/السجل، وتُحوّل إلى `currency` المطلوبة قبل الجمع؛ لا تجمع مبالغ بعملات مختلفة في الواجهة.

**حقول العملة التي تهم الواجهة**

- تسجيل الأكاديمية: `currency` يحدد العملة الأساسية للأكاديمية.
- إنشاء فاتورة أو كشف راتب: العملة تُؤخذ من الأكاديمية تلقائيًا؛ لا يرسل الـ Frontend عملة مستقلة.
- تسجيل دفعة أو مصروف: أرسل `currency` مع `amount` عند الإدخال بعملة أخرى. يعيد النظام قيمة أصلية مع `base_amount`, `base_currency`, و`exchange_rate` للحسابات الأساسية.
- التقرير المالي: أرسل `currency` لطلب عرض موحد بعملة معينة.
- رموز العملات من 3 أحرف كبيرة؛ الرمز غير الصالح يعطي خطأ `400`، وتعذر مزود سعر الصرف قد يعطي `503`.

### ملخص ساعات الدروس من endpoint الدروس الحالي

`GET /lesson?month=2026-12&teacher_assignment_id=<id>`

- `month` اختياري بصيغة `YYYY-MM`، ويُستخدم الشهر الحالي حسب timezone السيرفر عند عدم إرساله.
- `data.lessons` تبقى قائمة الدروس حسب الفلاتر الحالية.
- `data.monthly_summary` يجمع فقط الدروس ذات `status: "completed"` داخل الشهر المحدد، ويحترم فلاتر المعلم/الطالب/مادة الطالب.
- الحقول: `month`, `lesson_count`, `total_minutes`, `total_hours`؛ `total_hours` مقرب إلى منزلتين عشريتين.
- فلاتر `status`, `from`, و`to` تؤثر على قائمة `lessons`، لكن ملخص الشهر يظل خاصًا بالدروس المكتملة في `month`.

مثال من response:

```json
{
  "data": {
    "lessons": [],
    "monthly_summary": {
      "month": "2026-12",
      "lesson_count": 8,
      "total_minutes": 600,
      "total_hours": 10
    }
  }
}
```

مثال إنشاء دفعة:

```json
{
  "family": "<family_id>",
  "invoice": "<invoice_id>",
  "amount": 100,
  "currency": "USD",
  "type": "invoice_payment",
  "method": "cash",
  "payment_date": "2026-12-09"
}
```

مثال استجابة مختصرة للتقرير (الأرقام توضيحية، وتختلف تفاصيل العناصر حسب البيانات):

```json
{
  "status": "success",
  "data": {
    "currency": "USD",
    "period": { "from": "2026-01-01T00:00:00.000Z", "to": "2026-01-31T23:59:59.999Z" },
    "current": {
      "revenue": 0,
      "expenses": 0,
      "net_profit": 0,
      "invoice_count": 0,
      "invoiced_amount": 0,
      "invoiced_paid_amount": 0,
      "invoiced_remaining_amount": 0,
      "teacher_payroll": { "total": 0, "paid": 0, "remaining": 0, "pending": 0, "partially_paid": 0, "paid_payrolls": 0, "cancelled": 0, "count": 0 },
      "expenses_by_category": []
    },
    "previous": {},
    "growth": {}
  }
}
```

## ملاحظات قبل ربط الواجهة

- `GET /student/:student_id` معرف مرتين في `routes/Student.js` لوظيفتين مختلفتين؛ راجعوا ترتيب/نية المسار قبل الاعتماد على استجابة واحدة.
- `GET /payment/monthly` مربوط بـ `allowed_tool` من دون قائمة أدوار في route؛ يحتاج مراجعة إعداد الصلاحيات قبل استخدامه.
- الملف يوثق المسارات والحقول المقروءة من المصدر الحالي؛ حيث لم يُذكر body كامل، راجع وصف endpoint في controller قبل بناء نموذج إدخال نهائي.

