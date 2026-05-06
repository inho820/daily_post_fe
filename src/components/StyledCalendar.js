import Calendar from "react-calendar";
import styled from "styled-components";

const StyledCalendar = styled(Calendar)`
  width: 100%;
  border: none;
  font-family: 'Noto Sans KR', sans-serif;

  .react-calendar__navigation {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  .react-calendar__tile {
    height: 48px;
    font-size: 13px;
    padding: 4px 0;
  }

  .react-calendar__tile--now {
    background: #e0e7ff;
    border-radius: 8px;
    font-weight: bold;
  }

  .react-calendar__tile--active {
    background: #4f46e5;
    color: white;
    border-radius: 8px;
  }

  .react-calendar__tile--hasActive {
    background: #c7d2fe;
    border-radius: 8px;
  }

  .react-calendar__month-view__weekdays {
    font-size: 14px;
  }

  .react-calendar__navigation__label__labelText {
    font-size: 15px;
  }

  .react-calendar__navigation__arrow {
    font-size: 22px;
    color: #4f46e5;
  }

  abbr {
    text-decoration: none;
  }
`;

export default StyledCalendar;
