import { Component } from 'react';

class Clock extends Component {
  constructor(props) {
    super(props);
    this.state = {
      time: new Date(),
    };
  }

  componentDidMount() {
    this.timerID = setInterval(() => this.tick(), 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timerID);
  }

  tick() {
    this.setState({ time: new Date() });
  }

  getTimeInTimezone(date, timezoneOffsetStr) {
    if (!timezoneOffsetStr) {
      return date;
    }

    const match = timezoneOffsetStr.match(/([+-])(\d+):(\d+)/);
    if (!match) return date;

    const sign = match[1] === '+' ? 1 : -1;
    const hours = parseInt(match[2], 10);
    const minutes = parseInt(match[3], 10);
    const totalOffsetMinutes = sign * (hours * 60 + minutes);

    // Получаем UTC-время в миллисекундах и прибавляем нужное смещение
    const utc = date.getTime() + date.getTimezoneOffset() * 60000;
    const targetTime = new Date(utc + totalOffsetMinutes * 60000);
    return targetTime;
  }

  formatTime(date, format) {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    if (format === '12') {
      const period = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${period}`;
    } else {
      // 24-часовой формат
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
  }

  render() {
    const { format = '24', timezone = null } = this.props;
    const currentDate = this.state.time;
    const timeInZone = timezone ? this.getTimeInTimezone(currentDate, timezone) : currentDate;
    const timeString = this.formatTime(timeInZone, format);

    return (
      <div className="clock-container">
        <div className="clock-icon">🕒</div>
        <div className="clock-time">{timeString}</div>
        <div className="clock-meta">
          {format === '24' ? '24h' : '12h'} | {timezone ? `UTC${timezone}` : 'Local'}
        </div>
      </div>
    );
  }
}

export default Clock;