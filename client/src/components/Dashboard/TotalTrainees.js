import React, {useEffect, useState} from "react";
import { Card } from "react-bootstrap";
import { PeopleFill } from "react-bootstrap-icons";
import axios from "axios";

const TotalTrainees = () => {
    const [count, setCount] = useState(null);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchCount = async () => {
            try {
                const response = await axios.get(`api/trainees/dashboard/total-trainees`);
                setCount(response.data.count);
            } catch (err) {
                console.error('Error fetching total trainees from api:', err);
                setError('Failed to fetch total trainees from api.');
            }
        };
        fetchCount();
    }, []);

    return (
        <div>
            <Card className="shadow-sm h-100">
                <Card.Body>
                    <div className="d-flex align-items-center">
                        <PeopleFill size={32} color="lightblue" className="me-3" />
                        <div>
                            <Card.Title>Total Trainees</Card.Title>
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

export default TotalTrainees;