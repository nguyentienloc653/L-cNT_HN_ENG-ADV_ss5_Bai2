import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import DailySchedule from './DailySchedule.jsx';
import MyBookings from './MyBookings.jsx';
import Rooms from './Rooms.jsx';
import './styles.css';

const TITLES = {
  rooms: 'Phòng họp',
  book: 'Đặt phòng họp',
  my: 'Lịch của tôi',
  daily: 'Lịch theo ngày',
};

function App() {
  const [screen, setScreen] = useState('rooms');
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  const handleBookRoom = (roomId) => {
    setSelectedRoomId(roomId ?? null);
    setScreen('book');
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>{TITLES[screen]}</h1>
        <nav className="app-nav" aria-label="Điều hướng chính">
          <button
            type="button"
            className={screen === 'rooms' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('rooms')}
          >
            Phòng họp
          </button>
          <button
            type="button"
            className={screen === 'book' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('book')}
          >
            Đặt phòng
          </button>
          <button
            type="button"
            className={screen === 'my' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('my')}
          >
            Lịch của tôi
          </button>
          <button
            type="button"
            className={screen === 'daily' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('daily')}
          >
            Lịch theo ngày
          </button>
        </nav>
      </header>
      {screen === 'rooms' && <Rooms onBookRoom={handleBookRoom} />}
      {screen === 'book' && <BookingForm initialRoomId={selectedRoomId} />}
      {screen === 'my' && <MyBookings onBookRoom={() => handleBookRoom()} />}
      {screen === 'daily' && <DailySchedule onBookRoom={handleBookRoom} />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
