import React, { useState, useEffect } from 'react';
import AddTrainee from './AddTrainee';
import AddResponsibility from './AddResponsibility';

const TraineeForm = ({ onSubmit, currentTrainee }) => {
    const [step, setStep] = useState(1);
    const [traineeData, setTraineeData] = useState(currentTrainee || {});

    // When currentTrainee changes, update the traineeData state
    useEffect(() => {
        if (currentTrainee) {
            setTraineeData(currentTrainee);
        }
    }, [currentTrainee]);

    const handleNext = (data) => {
        setTraineeData(data); // Save trainee data
        setStep(2); // Move to responsibility step
    };

    const handleSubmit = () => {
        onSubmit(); // Callback to refresh or navigate
    };

    return (
        <div>
            {step === 1 && (
                <AddTrainee
                    onNext={handleNext}
                    trainee={traineeData} // Pass trainee data for editing
                />
            )}
            {step === 2 && (
                <AddResponsibility
                    traineeId={traineeData?._id} // Pass traineeId to AddResponsibility
                    onSubmit={handleSubmit}
                />
            )}
        </div>
    );
};

export default TraineeForm;
