import React, { useState, useRef, useEffect } from "react";
import { toEthiopian, toGregorian } from "ethiopian-date";
import { format } from "date-fns";
import { FaCalendarAlt } from "react-icons/fa";
import { ethiopianMonths, amharicDays } from "./constants";
import {
  calculateEthiopianDay,
  calculateStartDayOfWeek,
  isEthiopianLeapYear,
} from "./utils";

const EthiopianDatePicker = ({ value, onSelect, inputStyle, calendarStyle }) => {
  const currentDate = new Date();
  const [ethiopianYear, setEthiopianYear] = useState(
    toEthiopian(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate())[0]
  );
  const [ethiopianMonth, setEthiopianMonth] = useState(
    toEthiopian(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate())[1]
  );
  const [selectedDay, setSelectedDay] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const [inputValue, setInputValue] = useState("dd/mm/yyyy");
  const [hoverStyles, setHoverStyles] = useState({});
  const pickerRef = useRef(null);

  const todayEthiopian = toEthiopian(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate());
  const currentEthiopianDay = todayEthiopian[2];
  const currentEthiopianMonth = todayEthiopian[1];
  const currentEthiopianYear = todayEthiopian[0];

  const [inputDay, inputMonth, inputYear] = inputValue.split("/").map(Number);
  const selectedDate = inputDay;
  const selectedMonth = inputMonth;
  const selectedYear = inputYear;

  const daysInMonth = ethiopianMonth === 13 ? 5 : 30;

    // Sync internal state with value prop
    useEffect(() => {
      if (value) {
        setInputValue(value);
        const [day, month, year] = value.split("/").map(Number);
        setEthiopianYear(year);
        setEthiopianMonth(month);
        setSelectedDay(day);
      }
    }, [value]);
  

  const getFirstDayOfMonth = () => {
    const [gYear, gMonth, gDay] = toGregorian(ethiopianYear, ethiopianMonth, 1);
    const firstDayGregorian = new Date(gYear, gMonth - 1, gDay);
    return firstDayGregorian.getDay();
  };

  const handleDateClick = (day) => {
    setSelectedDay(day);
    const [gYear, gMonth, gDay] = toGregorian(ethiopianYear, ethiopianMonth, day);
    const formattedGregorianDate = format(new Date(gYear, gMonth - 1, gDay), "MM/dd/yyyy");
  
    // Check if onSelect is a function before calling it
    if (typeof onSelect === "function") {
      onSelect({
        ethiopian: `${day}/${ethiopianMonth}/${ethiopianYear}`,
        gregorian: formattedGregorianDate,
      });
    }
  
    setShowPicker(false);
    setInputValue(`${String(day).padStart(2, '0')}/${String(ethiopianMonth).padStart(2, '0')}/${ethiopianYear}`);
  };

  const handleClear = () => {
    setSelectedDay(null);
    setShowPicker(false);
    setInputValue("dd/mm/yyyy");

    // Check if onSelect is a function before calling it
    // if (typeof onSelect === "function") {
    //   onSelect({
    //     ethiopian: "dd/mm/yyyy",
    //     gregorian: "mm/dd/yyyy",
    //   });
    // }

  };

  const handleToday = () => {
    const today = new Date();
    const [year, month, day] = toEthiopian(today.getFullYear(), today.getMonth() + 1, today.getDate());
    setEthiopianYear(year);
    setEthiopianMonth(month);
    setSelectedDay(day);
    setShowPicker(false);
    // alert("day " + day + " month " + month + " year " + year);
    // alert("day " + day + " month " + ethiopianMonth + " year " + ethiopianYear)

    // ethiopianMonth = month;
    // ethiopianYear = year; 
    // handleDateClick(day);

    // setSelectedDay(day);
    const [gYear, gMonth, gDay] = toGregorian(year, month, day);
    const formattedGregorianDate = format(new Date(gYear, gMonth - 1, gDay), "MM/dd/yyyy");

    setInputValue(`${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`);

    // Check if onSelect is a function before calling it
    if (typeof onSelect === "function") {
      onSelect({
        ethiopian: `${day}/${month}/${year}`,
        gregorian: formattedGregorianDate,
      });
    }


  };

  const handlePrevMonth = () => {
    if (ethiopianMonth === 1) {
      setEthiopianYear(ethiopianYear - 1);
      setEthiopianMonth(13);
    } else {
      setEthiopianMonth(ethiopianMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (ethiopianMonth === 13) {
      setEthiopianYear(ethiopianYear + 1);
      setEthiopianMonth(1);
    } else {
      setEthiopianMonth(ethiopianMonth + 1);
    }
  };

  const getDayStyle = (day) => {
    let style = {
      textAlign: "center",
      fontSize: "0.85rem",
      padding: "2px",
      borderRadius: "3px",
      backgroundColor: "#f9f9f9",
      color: "black",
      fontWeight: "normal",
      cursor: "pointer",
      transition: "all 0.2s",
      border: "1px solid #f9f9f9",
    };

    if (selectedDay === day && ethiopianMonth === selectedMonth && ethiopianYear === selectedYear) {
      style.backgroundColor = "#00aacc";
      style.color = "white";
      style.fontWeight = "bold";
      style.border = "1px solid rgb(19, 43, 35)";
    }

    if (day === currentEthiopianDay && ethiopianMonth === currentEthiopianMonth && ethiopianYear === currentEthiopianYear) {
      style.border = "1px solid rgb(19, 43, 35)";
    }

    return style;
  };

  const inputBoxStyle = {
    position: "relative",
    // width: "160px",
    padding: "5px 30px 4px 10px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    margin: "5px 0px 0px 0px",
  };

  const calendarIconStyle = {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-35%)",
    fontSize: "18px",
    color: "#aaa",
    cursor: "pointer",
  };

  const pickerStyle = {
    position: "absolute",
    zIndex: 9999,
    width: "250px",
    borderRadius: "6px",
    border: "1px solid rgba(19, 43, 35, 0.5)",
    backgroundColor: "#fff",
    padding: "8px",
    boxShadow: "0 4px 8px rgba(19, 43, 35, 0.2)",
    top: "25%", // Position the picker below the input box
    // left: "-30", // Align the picker with the left edge of the input box
    marginTop: "8px", // Add some spacing between the input box and the picker

  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={pickerRef}>
      <div style={{ position: "relative" }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onClick={() => setShowPicker(true)}
          style={{ ...inputBoxStyle, ...inputStyle }} 
        />
        <FaCalendarAlt style={calendarIconStyle} onClick={() => setShowPicker(!showPicker)} />
      </div>
      {showPicker && (
        // <div style={{ ...pickerStyle, ...calendarStyle }}>
        


                <div
                    ref={pickerRef}  // Attach the ref to the picker container
                    // className="absolute top-full left-0 mt-2 p-2 border border-blue-500 rounded-lg shadow-lg bg-white z-[9999]"
                    style={{ 
                        position: "absolute",
                        zIndex: 9999,
                        width: "250px",
                        borderRadius: "6px",
                        border: "1px solid rgba(19, 43, 35, 0.5)",
                        backgroundColor: "#fff",
                        padding: "8px",
                        boxShadow: "0 4px 8px rgba(19, 43, 35, 0.2)",
                        // top: "25%", // Position the picker below the input box
                        // left: "-30", // Align the picker with the left edge of the input box
                        marginTop: "8px", // Add some spacing between the input box and the picker
                    
                    }}
                    >
                    {/* Month Header */}
                    <div
                        style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 3fr 2fr",
                        alignItems: "center",
                        marginBottom: "8px",
                        fontWeight: "bold"
                        }}
                        >
                        <a
                            href="#"
                            style={{
                                textAlign: "left",
                                fontSize: "0.85rem",
                                fontWeight: "600",
                                color: "#006688",
                                textDecoration: "none",
                            }}
                            onClick={handlePrevMonth}
                            >
                            ❮
                        </a>
                        <h2 style={{ textAlign: "center", fontSize: "0.85rem", fontWeight: "bold" }}>
                            {ethiopianMonths[ethiopianMonth - 1]} {ethiopianYear}
                        </h2>
                        <a
                            href="#"
                            style={{
                                textAlign: "right",
                                fontSize: "0.85rem",
                                fontWeight: "600",
                                color: "#006688",
                                textDecoration: "none",
                            }}
                            onClick={handleNextMonth}
                            >
                            ❯
                        </a>
                    </div>

                    {/* Days Header */}
                    <div
                        style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(7, 1fr)",
                        textAlign: "center",
                        fontSize: "0.85rem",
                        fontWeight: "500",
                        color: "#555",
                        marginBottom: "10px",
                        }}
                        >
                        {amharicDays.map((day, index) => (
                        <div style={{fontWeight: "bold"}} key={index}>{day}</div>
                        ))}
                    </div>

                    {/* Dates Grid */}
                    <div
                        style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(7, 1fr)",
                        gap: "2px",
                        }}
                        >
                        {[...Array(37)].map((_, i) => {

                            // const day = i + 1 - new Date(ethiopianYear, ethiopianMonth - 1, 1).getDay();
                            const startDayOfWeek = calculateStartDayOfWeek(ethiopianYear, ethiopianMonth);
                            const day = i - startDayOfWeek + 0;
                            const ethiopianDay = calculateEthiopianDay(ethiopianYear, ethiopianMonth, day);

                            // if (day <= 0 || day > daysInMonth) return <div key={i}></div>;
                            if (!ethiopianDay) {
                                return <div key={i}></div>;  // Empty grid cell
                            }
                            return (
                                <div
                                    key={i}
                                    style={ getDayStyle(day) }
                                    onClick={() => handleDateClick(day)}
                                    onMouseEnter={(e) => {
                                        // Save original styles in state
                                        setHoverStyles({
                                            backgroundColor: e.target.style.backgroundColor,
                                            border: e.target.style.border,
                                        });

                                        e.target.style.backgroundColor =
                                            selectedDay === day ? "#00aacc" : "#aaddee";
                                        e.target.style.border = "1px solid rgb(19, 43, 35)";
                                    }}
                                    onMouseLeave={(e) => {
                                        // e.target.style.backgroundColor = 
                                        //     selectedDay === day ? "#00aacc" : "#f9f9f9";
                                        // e.target.style.border = 
                                        
                                        // selectedDay === day ||
                                        // (day === currentEthiopianDay && 
                                        // ethiopianMonth === currentEthiopianMonth && 
                                        // ethiopianYear === currentEthiopianYear)

                                        // ? "1px solid rgb(19, 43, 35)" : "1px solid #f9f9f9";

                                        // Restore styles from state
                                        e.target.style.backgroundColor = hoverStyles.backgroundColor || "";
                                        e.target.style.border = hoverStyles.border || "";

                                    }}
                                    >
                                    {day}
                                </div>
                            );
                        })}

                    </div>

                    {/* Clear and Today Links */}
                    <div
                        style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "8px",
                        marginTop: "12px",
                        }}
                        >
                        
                        {/* Clear Button */}
                        <span
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                textAlign: "center",
                                fontSize: "0.85rem",
                                color: "#007bff",
                                cursor: "pointer",
                                padding: "6px 1px",
                                borderRadius: "3px",
                                margin: "0",
                                lineHeight: "1",
                                boxSizing: "border-box",
                                position: "relative",
                                bottom: "0",
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = "#aaddee";
                                e.target.style.border = "1px solid rgb(19, 43, 35)";
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = "transparent";
                                e.target.style.border = "none";
                            }}
                            onClick={handleClear}
                            >
                            Clear
                        </span>

                        {/* Today Button */}
                        <span
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                textAlign: "center",
                                fontSize: "0.85rem",
                                color: "#007bff",
                                cursor: "pointer",
                                padding: "6px 1px",
                                borderRadius: "3px",
                                margin: "0",
                                lineHeight: "1",
                                boxSizing: "border-box",
                                position: "relative",
                                bottom: "0",
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = "#aaddee";
                                e.target.style.border = "1px solid rgb(19, 43, 35)";
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = "transparent";
                                e.target.style.border = "none";
                            }}
                            onClick={handleToday}
                            >
                            Today
                        </span>

                    </div>



                
                </div>
            // </div>
        )}
    </div>
  );
};

export default EthiopianDatePicker;