import DoctorsContent from "@/Containers/Doctors/Content/DoctorsContent";
import DoctorsHeader from "@/Containers/Doctors/Header/DoctorsHeader";
import DoctorSearch from "@/Containers/Doctors/Search/DoctorSearch";

export default function DoctorsPage(){
    return(
        <div>
            <DoctorsHeader />
            <DoctorSearch />
            <DoctorsContent />
        </div>
    )
}