import './App.css';

function App() {
  const activities = [
    { name: 'Work', hours: 32, lastWeek: 36, color: 'coral' },
    { name: 'Play', hours: 10, lastWeek: 8, color: 'cyan' },
    { name: 'Study', hours: 4, lastWeek: 7, color: 'pink' },
    { name: 'Exercise', hours: 4, lastWeek: 5, color: 'green' },
    { name: 'Social', hours: 5, lastWeek: 10, color: 'purple' },
    { name: 'Self Care', hours: 2, lastWeek: 2, color: 'yellow' }
  ];

  return (
    <div className="app">
      <div className="container">
        <div className="grid">
          {/* Tarjeta de perfil */}
          <div className="profile-card">
            <div className="profile-header">
              <img 
                src="https://i.pravatar.cc/150?img=12" 
                alt="Profile" 
                className="profile-image"
              />
              <div className="profile-info">
                <p className="report-for">Report for</p>
                <h1 className="profile-name">Jeremy Robson</h1>
              </div>
            </div>
            <div className="time-filters">
              <button className="filter-btn">Daily</button>
              <button className="filter-btn active">Weekly</button>
              <button className="filter-btn">Monthly</button>
            </div>
          </div>

          {/* Tarjetas de actividades */}
          {activities.map((activity) => (
            <div key={activity.name} className={`activity-card ${activity.color}`}>
              <div className="activity-header">
                <h3>{activity.name}</h3>
                <button className="menu-btn">⋯</button>
              </div>
              <div className="activity-content">
                <p className="current-hours">{activity.hours}hrs</p>
                <p className="last-week">Last Week - {activity.lastWeek}hrs</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;