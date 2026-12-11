
import "./DoctorApplication.css";
import Button from "@/Components/Button/Button";

export default function DoctorApplication() {
  return (
    <section className="doctor-application">
      <header className="doctor-application-header">
        <div>
          <h3>درخواست فعالیت به‌عنوان پزشک</h3>
          <p>
            اگر پزشک هستید، اطلاعات حرفه‌ای خود را وارد کنید
            تا درخواست شما توسط مدیریت بررسی شود.
          </p>
        </div>

        <span className="doctor-application-icon">
          ✚
        </span>
      </header>

      <form className="doctor-application-form">
        <div className="doctor-form-grid">
          <label className="doctor-form-field">
            <span>شماره نظام پزشکی</span>
            <input
              type="text"
              placeholder="مثلاً ۱۲۳۴۵۶"
            />
          </label>

          <label className="doctor-form-field">
            <span>تخصص پزشکی</span>
            <select defaultValue="">
              <option value="" disabled>انتخاب تخصص</option>
              <option value="general">پزشک عمومی</option>
              <option value="cardiology">قلب و عروق</option>
              <option value="dermatology">پوست و مو</option>
              <option value="neurology">مغز و اعصاب</option>
              <option value="orthopedic">ارتوپدی</option>
              <option value="other">سایر تخصص‌ها</option>
            </select>
          </label>

          <label className="doctor-form-field">
            <span>مدرک تحصیلی</span>
            <select defaultValue="">
              <option value="" disabled>انتخاب مدرک</option>
              <option value="general">دکترای پزشکی عمومی</option>
              <option value="specialist">تخصص</option>
              <option value="subspecialist">فوق تخصص</option>
              <option value="phd">PhD</option>
            </select>
          </label>

          <label className="doctor-form-field">
            <span>نام مطب یا مرکز درمانی</span>
            <input
              type="text"
              placeholder="نام مطب یا کلینیک"
            />
          </label>

          <label className="doctor-form-field">
            <span>شماره تماس مطب</span>
            <input
              type="tel"
              placeholder="۰۲۱۱۲۳۴۵۶۷۸"
              dir="ltr"
            />
          </label>

          <label className="doctor-form-field doctor-form-full">
            <span>آدرس مطب یا مرکز درمانی</span>
            <textarea
              rows={3}
              placeholder="آدرس کامل محل فعالیت خود را وارد کنید..."
            />
          </label>
        </div>

        <div className="doctor-application-footer">
          <p>
            پس از ثبت درخواست، اطلاعات شما توسط مدیریت بررسی خواهد شد.
          </p>

          <Button theme="primary" type="submit">
            ثبت درخواست
          </Button>
        </div>
      </form>
    </section>
  );
}
