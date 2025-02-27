import React, { useState, useRef, useEffect } from "react";
import { toEthiopian, toGregorian } from "ethiopian-date";
import { format } from "date-fns";
import { FaCalendarAlt } from "react-icons/fa";

const ethiopianMonths = [
  "መስከረም", "ጥቅምት", "ኅዳር", "ታህሣሥ", "ጥር", "የካቲት",
  "መጋቢት", "ሚያዚያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጕሜ"
];

const amharicFullDays = ["እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "አርብ", "ቅዳሜ"];
const amharicDays = ["እ", "ሰ", "ማ", "ረ", "ሐ", "አ", "ቅ"];

const EthiopianDatePicker = ({ onSelect }) => {
  const currentDate = new Date();
  const [ethiopianYear, setEthiopianYear] = useState(
    toEthiopian(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate())[0]
  );
  const [ethiopianMonth, setEthiopianMonth] = useState(
    toEthiopian(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate())[1]
  );
  const [selectedDay, setSelectedDay] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef(null);

    
    // Close the picker when clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Check if the click is outside the picker
            if (pickerRef.current && !pickerRef.current.contains(event.target)) {
                setShowPicker(false); // Close the picker
            }
        };

        // Attach event listener to detect clicks outside
        document.addEventListener("mousedown", handleClickOutside);

        // Cleanup the event listener on component unmount
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []); // Empty dependency array, so it only runs once when the component mounts



  // Store the value of the input box
  const [inputValue, setInputValue] = useState("dd/mm/yyyy");

  const todayEthiopian = toEthiopian(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate());
  const currentEthiopianDay = todayEthiopian[2]; // Today's day in Ethiopian Calendar
  const currentEthiopianMonth = todayEthiopian[1];
  const currentEthiopianYear = todayEthiopian[0];

  const daysInMonth = ethiopianMonth === 13 ? 5 : 30;

  const getFirstDayOfMonth = () => {
    const [gYear, gMonth, gDay] = toGregorian(ethiopianYear, ethiopianMonth, 1);
    const firstDayGregorian = new Date(gYear, gMonth - 1, gDay);
    const firstDayEthiopianIndex = firstDayGregorian.getDay(); // 0 (Sunday) - 6 (Saturday)
    return firstDayEthiopianIndex;
  };


  const handleDateClick = (day) => {
    setSelectedDay(day);
    const [gYear, gMonth, gDay] = toGregorian(ethiopianYear, ethiopianMonth, day);
    const newGregorianDate = new Date(gYear, gMonth - 1, gDay);
    // setGregorianDate(newGregorianDate);
    const formattedGregorianDate = format(newGregorianDate, "dd/MM/yyyy");
    onSelect?.({
        ethiopian: `${day}/${ethiopianMonth}/${ethiopianYear}`,
        gregorian: formattedGregorianDate,
      });
    setShowPicker(false);
    setInputValue(`${String(day).padStart(2, '0')}/${String(ethiopianMonth).padStart(2, '0')}/${ethiopianYear}`);

  };

  const handleClear = () => {
    setSelectedDay(null);
    setShowPicker(false);
    setInputValue("dd/mm/yyyy"); // Reset to default

  };

  const handleToday = () => {
    const today = new Date();
    const [year, month, day] = toEthiopian(today.getFullYear(), today.getMonth() + 1, today.getDate());
    setEthiopianYear(year);
    setEthiopianMonth(month);
    setSelectedDay(day);
    setShowPicker(false);
    setInputValue(`${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`);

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

    const firstDayOfMonth = new Date(ethiopianYear, ethiopianMonth - 0, 1).getDay(); // Get the first day of the month
    const isFirstDayStartsOnSat = amharicDays[firstDayOfMonth] === "ቅ"; // Check if it's "ቅ"

    const [hoverStyles, setHoverStyles] = React.useState({});

    const [inputDay, inputMonth, inputYear] = inputValue.split("/").map(Number);

  const selectedDate = inputDay;
  const selectedMonth = inputMonth;
  const selectedYear = inputYear;

  function calculateEthiopianDay(year, month, day) {
      
    // Check if Ethiopian year is a leap year
    function isEthiopianLeapYear(year) {
      return year % 4 === 3; // Ethiopian leap year condition
    }
  
    // Days in Ethiopian months
    const daysInEthiopianMonth = month === 13 
      ? (isEthiopianLeapYear(year) ? 6 : 5) // Pagumen
      : 30; // All other months have 30 days
  
    // Validate input
    if (day < 1 || day > daysInEthiopianMonth) {
      return null; // Invalid day
    }
  
    // Return Ethiopian date info
    return {
      year,
      month: ethiopianMonths[month - 1], // Month name
      day,
    };
  };

  function getReferenceEthiopianYear() {
    const today = new Date(); // Get current system date
    const gregorianYear = today.getFullYear();
    const gregorianMonth = today.getMonth() + 1; // JavaScript months are 0-based
    const gregorianDay = today.getDate();
  
    // Determine the Ethiopian year
    if (
      gregorianMonth < 9 || 
      (gregorianMonth === 9 && gregorianDay < 11) || 
      (gregorianMonth === 9 && gregorianDay === 11 && isGregorianLeapYear(gregorianYear))
    ) {
      return gregorianYear - 8;
    }
    return gregorianYear - 7;
  }
  
  function isGregorianLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  }
  
  // Example Usage
  console.log(`Reference Ethiopian Year: ${getReferenceEthiopianYear()}`);
  

  function calculateStartDayOfWeek(year, month) {
    // Gregorian calendar offset for Meskerem 1 (Ethiopian new year) of a reference year
    const referenceYear = getReferenceEthiopianYear(); // Replace with a known Ethiopian year
    const referenceStartDay = 2; // Day of the week for Meskerem 1, 2015 (Monday = 2)
  
    // Calculate the difference in years
    const yearDifference = year - referenceYear;
  
    // Total days since the reference year, including leap years
    let totalDays = 0;
    for (let i = 0; i < Math.abs(yearDifference); i++) {
      const currentYear = yearDifference > 0 
        ? referenceYear + i 
        : referenceYear - i - 1;
      totalDays += isEthiopianLeapYear(currentYear) ? 366 : 365;
    }
  
    // Adjust the total days based on the year direction
    totalDays *= yearDifference < 0 ? -1 : 1;
  
    // Calculate the start day for Meskerem 1 of the given year
    const meskerem1StartDay = (referenceStartDay + totalDays) % 7;
    const correctedMeskerem1StartDay =
      meskerem1StartDay < 0 ? meskerem1StartDay + 7 : meskerem1StartDay;
  
    // Calculate the day of the week for the given month
    const daysSinceMeskerem1 =
      (month - 1) * 30 + (month > 13 ? (isEthiopianLeapYear(year) ? 6 : 5) : 0);
  
    const startDay = (correctedMeskerem1StartDay + daysSinceMeskerem1) % 7;
  
    return startDay; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  }
  
  function isEthiopianLeapYear(year) {
    return year % 4 === 3; // Ethiopian leap year condition
  }
  
  


  const getDayStyle = (day) => {
    let style = {};


    // Check if this is the selected date
    if (selectedDay === day && ethiopianMonth === selectedMonth && ethiopianYear === selectedYear) {
        style = {            
            textAlign: "center",
            fontSize: "0.85rem",
            padding: "2px",
            paddingLeft: "1px",
            paddingRight: "1px",
            borderRadius: "3px",
            backgroundColor: "#00aacc", // Selected date background color
            color: "white", // White text for selected day
            fontWeight: "bold", // Bold font for selected date
            cursor: "pointer",
            transition: "all 0.2s",
            border: "1px solid rgb(19, 43, 35)", // Border for selected date
        };
    } else {
        style = {          
            textAlign: "center",
            fontSize: "0.85rem",
            padding: "2px",
            paddingLeft: "1px",
            paddingRight: "1px",
            borderRadius: "3px",
            backgroundColor: "#f9f9f9", // Default background color
            color: "black", // Default text color
            fontWeight: "normal", // Normal font weight
            cursor: "pointer",
            transition: "all 0.2s",
            border: "1px solid #f9f9f9", // Default border color
        };
    }

    // Check if this is today's date
    if (day === currentEthiopianDay && ethiopianMonth === currentEthiopianMonth && ethiopianYear === currentEthiopianYear) {
        style = {            
            textAlign: "center",
            fontSize: "0.85rem",
            padding: "2px",
            paddingLeft: "1px",
            paddingRight: "1px",
            borderRadius: "3px",
            backgroundColor: "#f9f9f9",
            color: "black",
            fontWeight: "normal",
            cursor: "pointer",
            transition: "all 0.2s",
            border: "1px solid rgb(19, 43, 35)", // Border for today's date
        };
        
    }

    if (
        day === currentEthiopianDay && 
        ethiopianMonth === currentEthiopianMonth && 
        ethiopianYear === currentEthiopianYear &&

        selectedDay === day && 
        ethiopianMonth === selectedMonth && 
        ethiopianYear === selectedYear
    ) {
        style = {            
            textAlign: "center",
            fontSize: "0.85rem",
            padding: "2px",
            paddingLeft: "1px",
            paddingRight: "1px",
            borderRadius: "3px",
            backgroundColor: "#00aacc", // Selected date background color
            color: "white", // White text for selected day
            fontWeight: "bold", // Bold font for selected date
            cursor: "pointer",
            transition: "all 0.2s",
            border: "1px solid rgb(19, 43, 35)", // Border for selected date
        };
    }
    

    return style;

};


  // The style for the input box with the calendar icon
  const inputBoxStyle = {
    position: "relative",
    width: "170px",
    padding: "4px 30px 4px 10px", // Ensure there's space for the icon inside the input
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  };

  // Style for the calendar icon inside the input
  const calendarIconStyle = {
    position: "relative",
    top: "8px",
    right: "30px", // Position it near the right side
    transform: "translateY(-50%)", // Center it vertically
    // transform: "translateX(-2690%)",
    fontSize: "18px", // Adjust the size as needed
    color: "#aaa", // You can change the color
    cursor: "pointer",
  };

  return (
    <div ref={pickerRef}>

      <div style={{ position: "relative" }}>
        {/* Input box with calendar icon */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onClick={() => setShowPicker(true)}
          style={inputBoxStyle}
        />
        <FaCalendarAlt style={calendarIconStyle} onClick={() => setShowPicker(!showPicker)} />
      </div>

      {showPicker && (
        <div
            ref={pickerRef}  // Attach the ref to the picker container
            className="absolute top-full left-0 mt-2 p-2 border border-blue-500 rounded-lg shadow-lg bg-white z-[9999]"
            style={{ 
                position: "absolute",
                zIndex: 9999,
                width: "250px", 
                // height: isFirstDayStartsOnSat ? "285px": "260px", 
                borderRadius: "6px",
                border: "1px solid rgb(19, 43, 35)",


                
                // top: "100%",
                // left: "0",
                // marginTop: "0.5rem",
                // padding: "0.5rem"
                // border: "2px solid #333",

                // boxShadow: "5 4px 8px rgba(0, 0, 0, 0.1)",

            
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
      )}


    </div>
  );
};

export default EthiopianDatePicker;
