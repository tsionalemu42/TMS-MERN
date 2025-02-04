import React, {useEffect, useState} from "react";
import { Card } from "react-bootstrap";
import { AppIndicator } from "react-bootstrap-icons";
import axios from "axios";

const TotalRoles = () => {
    const [count, setCount] = useState(null);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchCount = async () => {
            try {
                const response = await axios.get(  `api/roles/dashboard/total-roles`);
                setCount(response.data.count);
            } catch (err) {
                console.error('Error fetching total roles from api:', err);
                setError('Failed to fetch total roles from api.');
            }
        };
        fetchCount();
    }, []);

    return (
        <div>
            <Card className="shadow-sm h-100">
                <Card.Body>
                    <div className="d-flex align-items-center">
                        <AppIndicator size={32} color="green" className="me-3" />
                        <div>
                            <Card.Title>Total Roles</Card.Title>
                            <Card.Text>
                                <h4>
                                    {error ? ( <span style={{color: 'red'}}>{error}</span>):
                                    count !== null ? (`${count}`):
                                    ('Loading...')}
                                </h4>
                            </Card.Text>
                        </div>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
};

export default TotalRoles;