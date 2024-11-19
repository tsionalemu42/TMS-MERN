import React from 'react';
import DeleteTrainee from './DeleteTrainee';

const TraineeList = ({ trainees, onEditClick, onDelete }) => {
    if (trainees.length === 0) {
        return <p>No trainees available</p>;
    }

    return (
        <table border={1}>
            <thead>
                <tr>
                    <th>First Name</th>
                    <th>Middle Name</th>
                    <th>Last Name</th>
                    <th>Gender</th>
                    <th>ስም</th>
                    <th>የአባት ስም</th>
                    <th>የአያት ስም</th>
                    <th>ፆታ</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>National ID</th>
                    <th>Organization</th>
                    <th>Responsibility</th>
                    <th>Description</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {trainees.map((trainee) => {
                    // Get the most recent job detail entry
                    const latestJobDetail = trainee.job_detail && trainee.job_detail.length > 0
                        ? trainee.job_detail[trainee.job_detail.length - 1]
                        : null;

                    return (
                        <tr key={trainee._id}>
                            <td>{trainee.first_name.en}</td>
                            <td>{trainee.middle_name.en}</td>
                            <td>{trainee.last_name.en}</td>
                            <td>{trainee.gender.en}</td>
                            <td>{trainee.first_name.am}</td>
                            <td>{trainee.middle_name.am}</td>
                            <td>{trainee.last_name.am}</td>
                            <td>{trainee.gender.am}</td>
                            <td>{trainee.phone}</td>
                            <td>{trainee.email}</td>
                            <td>{trainee.national_id}</td>
                            <td>{latestJobDetail ? latestJobDetail.organization_id?.org_name_eng || 'N/A' : 'N/A'}</td>
                            <td>{latestJobDetail ? latestJobDetail.responsibility : 'N/A'}</td>
                            <td>{latestJobDetail ? latestJobDetail.description : 'N/A'}</td>
                            <td>
                                <button onClick={() => onEditClick(trainee)}>Edit</button>
                                <DeleteTrainee traineeId={trainee._id} onDelete={onDelete} />
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
};

export default TraineeList;
