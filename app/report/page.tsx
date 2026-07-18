import { Suspense } from "react";
import ReportForm from "./ReportForm";


export default function ReportPage(){

  return (

    <Suspense fallback={
      <div className="p-6">
        กำลังโหลด...
      </div>
    }>

      <ReportForm />

    </Suspense>

  );

}