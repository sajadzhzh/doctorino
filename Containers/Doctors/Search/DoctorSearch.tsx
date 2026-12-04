
import { FiSearch, FiMapPin, FiUser } from "react-icons/fi";
import Button from "@/Components/Button/Button";

import "./DoctorSearch.css";

export default function DoctorSearch() {
  return (
    <section className="doctor-search-section">
      <div className="doctor-search-container">
        <form className="doctor-search-form">

          <div className="doctor-search-field">
            <FiUser className="doctor-search-field-icon" />

            <label htmlFor="doctor-name">
              <span>نام پزشک یا تخصص</span>
              <input
                id="doctor-name"
                type="search"
                placeholder="مثلاً دکتر محمدی یا متخصص قلب"
              />
            </label>
          </div>

          <div className="doctor-search-field">
            <FiMapPin className="doctor-search-field-icon" />

            <label htmlFor="doctor-city">
              <span>شهر یا منطقه</span>
              <input
                id="doctor-city"
                type="text"
                placeholder="مثلاً تهران"
              />
            </label>
          </div>

          <div className="doctor-search-submit">
            <Button theme="primary" type="button" className="flex items-center gap-1 justify-center">
              جستجوی پزشک
              <FiSearch size={18} />
            </Button>
          </div>

        </form>
      </div>
    </section>
  );
}
