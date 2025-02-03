import React, {useEffect, useState} from "react";
import { Card } from "react-bootstrap";
import { HouseDoor, HouseDoorFill, CalendarX } from "react-bootstrap-icons";
import axios from "axios";

const Rooms = () => {
    const [activeRoomsCount, setActiveRoomsCount] = useState(null);
    const [idleRoomsCount, setIdleRoomsCount] = useState(null);
    const [inactiveRoomscount, setInactiveRoomsCount] = useState(null);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchCount = async () => {
            try {
                // const response = await axios.get(`api/trainingcenters/dashboard/count-rooms`);
                // setActiveRoomsCount(response.data.availableRooms);
                // setInactiveRoomsCount(response.data.unavailableRooms);
                const totalRooms = await axios.get(`api/trainingcenters/dashboard/count-rooms`);
                const activeRooms = await axios.get(`api/schedules/dashboard/active-rooms`);

                setActiveRoomsCount(activeRooms.data.count);
                setInactiveRoomsCount(totalRooms.data.unavailableRooms);
                setIdleRoomsCount((parseInt(totalRooms.data.unavailableRooms) + parseInt(totalRooms.data.availableRooms)) - parseInt(activeRooms.data.count));

            } catch (err) {
                console.error('Error fetching room count from api:', err);
                setError('Failed to fetch room count from api.');
            }
        };
        fetchCount();
    }, []);

    return (
        <div>
            <Card className="Shadow-sm h-100">
                <Card.Body>
                    <div className="d-flex align-items-center">
                        {/* <Person size={32} color="#4CAF50" className="me-3" /> */}
                        <div>
                            <Card.Title>Training Rooms</Card.Title>
                            <Card.Text>
                                
                                    {error ? ( 
                                        <span style={{color: 'red'}}>{error}</span>
                                    ): activeRoomsCount !== null && inactiveRoomscount !== null ? (
                                        <>
                                            <span>&nbsp;&nbsp;&nbsp;&nbsp;</span>
                                            <HouseDoor color="green" />  
                                            <span>&nbsp;&nbsp;&nbsp;</span>
                                            Active: {activeRoomsCount} <br />      
                                            <span>&nbsp;&nbsp;&nbsp;&nbsp;</span>                      
                                            <CalendarX color="Gray" /> 
                                            <span>&nbsp;&nbsp;&nbsp;</span>
                                            Idle: {idleRoomsCount} <br />
                                            <span>&nbsp;&nbsp;&nbsp;&nbsp;</span>
                                            <HouseDoorFill color="red" /> 
                                            <span>&nbsp;&nbsp;&nbsp;</span>
                                            Inactive: {inactiveRoomscount}
                                        </>
                                    ) : (
                                        'Loading...'
                                        )}
                                
                            </Card.Text>
                        </div>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
};

export default Rooms;