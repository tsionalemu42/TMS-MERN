import React, {useEffect, useState} from "react";
import {Card} from "react-bootstrap";
import {PauseCircle} from 'react-bootstrap-icons';
import axios from "axios";

const PendedTrainees = () => {
    const [count, setCount] = useState(null);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchCount = async () => {
            try {
                const response = await axios.get(`api/requests/dashboard/pended-trainees`);
                setCount(response.data.count);
            } catch (err) {
                console.error('Error fetching pended trainees from api:', err);
                setError('Failed to fetch pended trainees count from api.');
            }
        };
        fetchCount();
    }, []);

    return (
        <div>
            <Card className="shadow-sm h-100">
                <Card.Body>
                    <div className="d-flex align-items-center">
                        <PauseCircle size={32} color="orange" className="me-3" />
                        <div>
                            <Card.Title>Pended Trainees</Card.Title>
                            <Card.Text>
                                <h4>
                                    {error ? ( <span style={{color: 'red'}}>{error}</span>):
                                    count !== null ? (`${count}`):
                                    ('Loading...')}
                                </h4>
                                Total pended trainees
                            </Card.Text>
                        </div>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
};

export default PendedTrainees;