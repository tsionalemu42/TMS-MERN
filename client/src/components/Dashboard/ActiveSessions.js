import React, {useEffect, useState} from "react";
import { Card } from "react-bootstrap";
import { PlayCircle } from "react-bootstrap-icons";
import axios from "axios";
import { Circle } from "react-bootstrap-icons";

const ActiveSessions = () => {
    const [count, setCount] = useState(null);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchCount = async () => {
            try {
                const response = await axios.get(`api/schedules/dashboard/active-sessions`);
                setCount(response.data.count);
            } catch (err) {
                console.error('Error fetching active sessions from api:', err);
                setError('Failed to fetch active sessions from api.');
            }
        };
        fetchCount();
    }, []);

    return (
        <div>
            <Card className="shadow-sm h-100">
                <Card.Body>
                    <div className="d-flex align-items-center">
                        <PlayCircle size={32} color="green" className="me-3" />
                        <div>
                            <Card.Title>Active Sessions</Card.Title>
                            <Card.Text>
                                <h4>
                                    {error ? ( <span style={{color: 'red'}}>{error}</span>):
                                    count !== null ? (`${count}`):
                                    ('Loading...')}
                                </h4>
                                Total active sessions
                            </Card.Text>
                        </div>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
};

export default ActiveSessions;