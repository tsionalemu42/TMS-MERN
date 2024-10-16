import React, { useState } from 'react';
import axios from 'axios';

const AddModule = ({ onAdd }) => {
    const [moduleName, setModuleName] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (moduleName) {
            await axios.post('/api/modules', { module_name: moduleName });
            onAdd();
            setModuleName(''); // Reset the input field
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Module Name"
                value={moduleName}
                onChange={(e) => setModuleName(e.target.value)}
                required
            />
            <button type="submit">Add Module</button>
        </form>
    );
};

export default AddModule;
