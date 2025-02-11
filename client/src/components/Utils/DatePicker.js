import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";  // Import styles
import { Card, Form } from "react-bootstrap";

// import { addYears, format, parse, parseISO } from "date-fns";
import { format, parse } from "date-fns";
import { toEthiopian, toGregorian } from "ethiopian-date";

const CustomDatePicker = () => {
    const [gregorianDate, setGregorianDate] = useState(
        format(new Date(), "MM/dd/yyyy")
    );
    const [ethiopianDate, setEthiopianDate] = useState("00/00/0000");

    useEffect(() => {
        updateEthiopianDate(gregorianDate);
    }, [gregorianDate]);

    const updateEthiopianDate = (gregDate) => {
        try {
            const parsedDate = parse(gregDate, "MM/dd/yyyy", new Date());
            const [ethYear, ethMonth, ethDay] = toEthiopian(
                parsedDate.getFullYear(),
                parsedDate.getMonth() + 1,
                parsedDate.getDate()
            );
            setEthiopianDate(`${ethDay}/${ethMonth}/${ethYear}`);
        } catch (error) {
            console.error("Invalid Gregorian date", error);
        }
    };

    const updateGregorianDate = (ethdate) => {
        try {
            const [day, month, year] = ethdate.split("/").map(Number);
            if (!day || !month || !year) return;
            const [gregYear, gregMonth, gregDay] = toGregorian(year, month, day);
            setGregorianDate(format(new Date(gregYear, gregMonth - 1, gregDay), "MM/dd/yyyy"));
        } catch (error) {
            console.error("Invalid Ethiopian date", error);
        }
    };

    return (
        <Card className="w-full max-w-lg mx-auto p-4 shadow-md">
            <Card.Body>
                <div className="grid grid-cols-2 gap-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Form.Label>Gregorian Date</Form.Label>
                            <Form.Control 
                                type="text"
                                value={gregorianDate}
                                onChange={(e) => setGregorianDate(e.target.value)}
                            />
                        </div>
                        <div>
                            <Form.Label>Ethiopian Date</Form.Label>
                            <Form.Control
                                type="text"
                                value={ethiopianDate}
                                onChange={(e) => {
                                    setEthiopianDate(e.target.value);
                                    updateEthiopianDate(e.target.value);
                                }}
                            />
                        </div>
                    </div>
                </div>
            </Card.Body>
        </Card>
    );
};

export default DatePicker;