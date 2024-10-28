import React, { useEffect, useState } from 'react';
import DeleteTrainer from './DeleteTrainer';
import axios from 'axios';

const TrainerList = ({ trainers, onEditClick, onDelete }) => {
    const [modules, setModules] = useState([]);

    useEffect(() => {
        const fetchModules = async () => {
            try {
                const response = await axios.get('/api/modules'); // Replace with your actual endpoint
                setModules(response.data);
            } catch (error) {
                console.error('Error fetching modules:', error);
            }
        };

        fetchModules();
    }, []);

    const getModuleNames = (moduleIds) => {
        if (!moduleIds || moduleIds.length === 0) return 'No Modules';
        const moduleNames = moduleIds.map((id) => {
            const module = modules.find((mod) => mod._id === id);
            return module ? module.module_name : 'Unknown Module';
        });
        return moduleNames.join(', ');
    };

    if (trainers.length === 0) {
        return <p>No trainers available</p>;
    }

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Trainer List</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>First Name (EN)</th>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Middle Name (EN)</th>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Last Name (EN)</th>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>First Name (AM)</th> 
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Middle Name (AM)</th>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Last Name (AM)</th>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Gender (EN)</th>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Gender (AM)</th>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Phone</th>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Email</th>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Modules</th>
                        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {trainers.map((trainer, index) => (
                        <tr key={trainer._id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#fff' }}>
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{trainer.first_name.en}</td>
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{trainer.middle_name.en}</td>
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{trainer.last_name.en}</td>
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{trainer.first_name.am}</td>                          
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{trainer.middle_name.am}</td>                         
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{trainer.last_name.am}</td>
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{trainer.gender.en}</td>
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{trainer.gender.am}</td>
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{trainer.phone}</td>
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{trainer.email}</td>
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>{getModuleNames(trainer.module_id)}</td>
                            <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                                <button
                                    style={{
                                        backgroundColor: '#4CAF50',
                                        color: 'white',
                                        padding: '5px 10px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        borderRadius: '4px',
                                        marginRight: '5px'
                                    }}
                                    onClick={() => onEditClick(trainer)}
                                >
                                    Edit
                                </button>
                                <DeleteTrainer trainerId={trainer._id} onDelete={onDelete} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TrainerList;
