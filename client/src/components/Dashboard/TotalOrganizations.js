import React, {useEffect, useState} from "react";
import { Card } from "react-bootstrap";
import { Building } from "react-bootstrap-icons";
import axios from "axios";

const TotalOrganizations = () => {
    const [count, setCount] = useState(null);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchCount = async () => {
            try {
                const response = await axios.get(  `api/organizations/dashboard/total-organizations`);
                setCount(response.data.count);
            } catch (err) {
                console.error('Error fetching total organizations from api:', err);
                setError('Failed to fetch total organizations from api.');
            }
        };
        fetchCount();
    }, []);

    return (
        <div>
            <Card className="shadow-sm h-100">
                <Card.Body>
                    <div className="d-flex align-items-center">
                        <Building size={32} color="lightblue" className="me-3" />
                        <div>
                            <Card.Title>Registered Organizations</Card.Title>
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

export default TotalOrganizations;