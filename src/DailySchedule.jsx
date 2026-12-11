import {useCallback, useEffect, useState} from 'react';

const DEFAULT_DATE = '2026-12-14';
const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const weekday = WEEKDAYS[date.getDay()];
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${weekday}, ${dd}/${mm}`;
}

export default function DailySchedule({onBookRoom}) {
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedDate, setSelectedDate] = useState(DEFAULT_DATE);
  const [showAllDates, setShowAllDates] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState('all');

  const loadSchedule = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [bookingsResponse, roomsResponse] = await Promise.all([
        fetch('/api/bookings'),
        fetch('/api/rooms'),
      ]);
      if (!bookingsResponse.ok || !roomsResponse.ok) {
        throw new Error('Không tải được dữ liệu lịch đặt phòng');
      }
      const [bookingsData, roomsData] = await Promise.all([
        bookingsResponse.json(),
        roomsResponse.json(),
      ]);
      const sortedBookings = [...bookingsData].sort(
        (a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime),
      );
      setBookings(sortedBookings);
      setRooms(roomsData);
    } catch (err) {
      setError(err.message || 'Không tải được dữ liệu lịch đặt phòng');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSchedule();
  }, [loadSchedule]);

  const filteredBookings = bookings.filter((booking) => {
    const matchesDate = showAllDates || !selectedDate || booking.date === selectedDate;
    const matchesRoom = selectedRoomId === 'all' || String(booking.roomId) === selectedRoomId;
    return matchesDate && matchesRoom;
  });

  if (loading) {
    return <p className="status-text">Đang tải lịch đặt phòng...</p>;
  }

  if (error) {
    return (
      <div className="empty-state">
        <p className="error-text">{error}</p>
        <button type="button" className="btn-primary" onClick={loadSchedule}>
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <section aria-label="Lịch đặt phòng theo ngày">
      <div className="schedule-filters">
        <div className="schedule-filter-date-group">
          <label className="filter-field">
            Ngày
            <input
              type="date"
              value={showAllDates ? '' : selectedDate}
              onChange={(event) => {
                const value = event.target.value;
                if (value) {
                  setSelectedDate(value);
                  setShowAllDates(false);
                } else {
                  setShowAllDates(true);
                }
              }}
            />
          </label>
          <button
            type="button"
            className={showAllDates ? 'btn-primary filter-all-btn' : 'btn-secondary filter-all-btn'}
            aria-pressed={showAllDates}
            onClick={() => setShowAllDates((prev) => !prev)}
          >
            Xem tất cả ngày
          </button>
        </div>
        <label className="filter-field">
          Phòng họp
          <select value={selectedRoomId} onChange={(event) => setSelectedRoomId(event.target.value)}>
            <option value="all">Tất cả phòng</option>
            {rooms.map((room) => (
              <option key={room.id} value={String(room.id)}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filteredBookings.length === 0 ? (
        <div className="empty-state">
          <p>Không có lịch đặt phòng nào phù hợp.</p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => onBookRoom(selectedRoomId !== 'all' ? Number(selectedRoomId) : null)}
          >
            Đặt phòng
          </button>
        </div>
      ) : (
        <div className="booking-list">
          {filteredBookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div className="booking-info">
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-room">{booking.roomName}</p>
                  <p className="booking-owner">Người đặt: {booking.owner}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
