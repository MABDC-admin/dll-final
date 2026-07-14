import { getStudentsForKiosk } from "@/app/actions/attendance";
import KioskClient from "./KioskClient";

export default async function KioskPage() {
  const students = await getStudentsForKiosk();
  
  return <KioskClient students={students} />;
}
