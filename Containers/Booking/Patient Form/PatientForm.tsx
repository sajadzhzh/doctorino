
import "./PatientForm.css";

export default function PatientForm() {
  return (
    <section className="patient-form-section">
      <header className="patient-form-header">
        <h2>اطلاعات مراجعه‌کننده</h2>
        <p>مشخصات فردی که قرار است به پزشک مراجعه کند.</p>
      </header>

      <div className="patient-form-grid">
        <label className="patient-form-field">
          <span>نام و نام خانوادگی</span>
          <input
            type="text"
            name="fullName"
            placeholder="مثلاً سجاد ژیانجو"
            minLength={3}
            maxLength={100}
            required
          />
        </label>

        <label className="patient-form-field">
          <span>شماره موبایل</span>
          <input
            type="tel"
            name="phone"
            placeholder="09123456789"
            pattern="09[0-9]{9}"
            maxLength={11}
            required
            dir="ltr"
          />
        </label>

        <label className="patient-form-field">
          <span>کد ملی</span>
          <input
            type="text"
            name="nationalCode"
            placeholder="کد ملی ۱۰ رقمی"
            pattern="[0-9]{10}"
            maxLength={10}
            inputMode="numeric"
            required
            dir="ltr"
          />
        </label>

        <label className="patient-form-field patient-form-full">
          <span>توضیحات (اختیاری)</span>
          <textarea
            name="description"
            rows={4}
            maxLength={1000}
            placeholder="توضیحات خودت رو وارد کن..."
          />
        </label>
      </div>
    </section>
  );
}
