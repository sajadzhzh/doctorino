
import {
  FiFilter,
  FiRotateCcw,
} from "react-icons/fi";

import "./DoctorFilters.css";

const specialties = [
  "قلب و عروق",
  "مغز و اعصاب",
  "پوست و مو",
  "چشم پزشکی",
  "ارتوپدی",
  "داخلی",
];

export default function DoctorFilters() {
  return (
    <aside className="doctor-filters">
      <div className="doctor-filters-header">
        <h2>
          <FiFilter />
          فیلتر پزشکان
        </h2>

        <button type="reset" className="doctor-filter-reset">
          <FiRotateCcw />
          حذف فیلترها
        </button>
      </div>

      <form className="doctor-filters-form">

        <fieldset className="doctor-filter-group">
          <legend>تخصص پزشکی</legend>

          {specialties.map((specialty) => (
            <label className="doctor-filter-option" key={specialty}>
              <input type="checkbox" name="specialty" value={specialty} />
              <span>{specialty}</span>
            </label>
          ))}
        </fieldset>

        <fieldset className="doctor-filter-group">
          <legend>محدوده قیمت ویزیت</legend>

          <label className="doctor-price-input">
            <span>حداقل قیمت</span>
            <input
              type="number"
              name="minPrice"
              placeholder="مثلاً ۱۰۰۰۰۰"
              min="0"
            />
          </label>

          <label className="doctor-price-input">
            <span>حداکثر قیمت</span>
            <input
              type="number"
              name="maxPrice"
              placeholder="مثلاً ۱۰۰۰۰۰۰"
              min="0"
            />
          </label>

          <small>مبالغ به تومان هستند.</small>
        </fieldset>

        <fieldset className="doctor-filter-group">
          <legend>حداقل امتیاز</legend>

          {[4.5, 4, 3].map((rating) => (
            <label className="doctor-filter-option" key={rating}>
              <input
                type="radio"
                name="rating"
                value={rating}
              />
              <span>{rating} به بالا</span>
            </label>
          ))}
        </fieldset>

        <fieldset className="doctor-filter-group">
          <legend>جنسیت پزشک</legend>

          <label className="doctor-filter-option">
            <input type="radio" name="gender" value="male" />
            <span>آقا</span>
          </label>

          <label className="doctor-filter-option">
            <input type="radio" name="gender" value="female" />
            <span>خانم</span>
          </label>
        </fieldset>

        <fieldset className="doctor-filter-group">
          <legend>وضعیت پذیرش</legend>

          <label className="doctor-filter-option">
            <input type="checkbox" name="available" />
            <span>فقط پزشکان با پذیرش فعال</span>
          </label>
        </fieldset>

        <button
          type="button"
          className="doctor-filter-submit"
        >
          اعمال فیلترها
        </button>

      </form>
    </aside>
  );
}
