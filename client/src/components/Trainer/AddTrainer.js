import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddTrainer = ({ onAdd }) => {
    const [trainer, setTrainer] = useState({
        first_name: { en: '', am: '' },
        middle_name: { en: '', am: '' },
        last_name: { en: '', am: '' },
        gender: { en: '', am: '' },
        phone: '',
        email: '',
        module_id: []  // Store an array for multiple module selections
    });
    const [modules, setModules] = useState([]);

    useEffect(() => {
        const fetchModules = async () => {
            try {
                const response = await axios.get('/api/modules');
                setModules(response.data);
            } catch (error) {
                console.error('Error fetching modules:', error);
            }
        };

        fetchModules();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const keys = name.split('.');

        if (keys.length > 1) {
            setTrainer((prev) => ({
                ...prev,
                [keys[0]]: {
                    ...prev[keys[0]],
                    [keys[1]]: value,
                },
            }));
        } else {
            setTrainer((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    // Handle module selection via checkboxes
    const handleModuleChange = (e) => {
        const { value, checked } = e.target;

        setTrainer((prev) => {
            const selectedModules = [...prev.module_id];
            if (checked) {
                // Add the module ID if the checkbox is checked
                selectedModules.push(value);
            } else {
                // Remove the module ID if the checkbox is unchecked
                const index = selectedModules.indexOf(value);
                if (index > -1) {
                    selectedModules.splice(index, 1);
                }
            }
            return { ...prev, module_id: selectedModules };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/api/trainers', trainer);
            onAdd(response.data);
            setTrainer({
                first_name: { en: '', am: '' },
                middle_name: { en: '', am: '' },
                last_name: { en: '', am: '' },
                gender: { en: '', am: '' },
                phone: '',
                email: '',
                module_id: []  // Reset after submission
            });
        } catch (error) {
            console.error('Error adding trainer:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '400px', margin: 'auto' }}>
            <h2>Add Trainer</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <input
                    type="text"
                    name="first_name.en"
                    placeholder="First Name "
                    value={trainer.first_name.en}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="first_name.am"
                    placeholder="ስም "
                    value={trainer.first_name.am}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="middle_name.en"
                    placeholder="Middle Name "
                    value={trainer.middle_name.en}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="middle_name.am"
                    placeholder="የአባት ስም "
                    value={trainer.middle_name.am}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="last_name.en"
                    placeholder="Last Name "
                    value={trainer.last_name.en}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="last_name.am"
                    placeholder="የአያት ስም "
                    value={trainer.last_name.am}
                    onChange={handleChange}
                />
                
                {/* Gender Dropdowns */}
                <select
                    name="gender.en"
                    value={trainer.gender.en}
                    onChange={handleChange}
                    required
                    style={{ padding: '8px' }}
                >
                    <option value="" disabled>Select Gender </option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select>
                
                <select
                    name="gender.am"
                    value={trainer.gender.am}
                    onChange={handleChange}
                    required
                    style={{ padding: '8px' }}
                >
                    <option value="" disabled>ፆታ ይምረጡ</option>
                    <option value="ወንድ">ወንድ</option>
                    <option value="ሴት">ሴት</option>
                </select>
                
                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={trainer.phone}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={trainer.email}
                    onChange={handleChange}
                    required
                />
            </div>

            {/* Module checkboxes */}
            <div>
                <h3>Select Modules:</h3>
                {modules.map((module) => (
                    <label key={module._id}>
                        <input
                            type="checkbox"
                            value={module._id}
                            checked={trainer.module_id.includes(module._id)}
                            onChange={handleModuleChange}
                        />
                        {module.module_name}
                    </label>
                ))}
            </div>

            <button type="submit" style={{ padding: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
                Add Trainer
            </button>
        </form>
    );
};

export default AddTrainer;
