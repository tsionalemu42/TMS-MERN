import React from 'react';
import DeleteTrainee from './DeleteTrainee';

const TraineeList = ({ trainees, onEditClick, onDelete }) => {
    if (trainees.length === 0) {
        return <p>No trainees available</p>;
    }

    return (
        <table>
            <thead>
                <tr>
                    <th>First Name (EN)</th>
                    <th>First Name (AM)</th>
                    <th>Middle Name (EN)</th>
                    <th>Middle Name (AM)</th>
                    <th>Last Name (EN)</th>
                    <th>Last Name (AM)</th>
                    <th>Gender (EN)</th>
                    <th>Gender (AM)</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>National ID</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {trainees.map((trainee) => (
                    <tr key={trainee._id}>
                        <td>{trainee.first_name.en}</td>
                        <td>{trainee.first_name.am}</td>
                        <td>{trainee.middle_name.en}</td>
                        <td>{trainee.middle_name.am}</td>
                        <td>{trainee.last_name.en}</td>
                        <td>{trainee.last_name.am}</td>
                        <td>{trainee.gender.en}</td>
                        <td>{trainee.gender.am}</td>
                        <td>{trainee.phone}</td>
                        <td>{trainee.email}</td>
                        <td>{trainee.national_id}</td>
                        <td>
                            <button onClick={() => onEditClick(trainee)}>Edit</button>
                            <DeleteTrainee traineeId={trainee._id} onDelete={onDelete} />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default TraineeList;
