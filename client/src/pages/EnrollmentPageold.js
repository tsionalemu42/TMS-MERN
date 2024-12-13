import React, { useState } from "react";
import ScheduleDetail from "../components/Schedule/ScheduleDetail";
import EnrollmentManager from "../components/Enrollment/EnrollmentManager";

const EnrollmentPage = () => {
  const [scheduleId, setScheduleId] = useState(null);
  const [enrolledTrainees, setEnrolledTrainees] = useState([]);
  const [eligibleTrainees, setEligibleTrainees] = useState([]);

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title">Assign Trainees</h4>
                </div>
                <div className="card-body">
                  <ScheduleDetail
                    setScheduleId={(id) => {
                      setScheduleId(id);
                      setEnrolledTrainees([]);
                      setEligibleTrainees([]);
                    }}
                  />
                  {scheduleId ? (
                    <EnrollmentManager
                      scheduleId={scheduleId}
                      enrolledTrainees={enrolledTrainees}
                      eligibleTrainees={eligibleTrainees}
                      setEnrolledTrainees={setEnrolledTrainees}
                      setEligibleTrainees={setEligibleTrainees}
                    />
                  ) : (
                    <div className="alert alert-info text-center">
                      Please select a schedule to manage enrollments.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EnrollmentPage;
