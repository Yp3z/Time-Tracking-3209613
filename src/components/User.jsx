import "../stylesheets/user.css"

export const User = ({ data, period, onPeriodChange }) => {
  return (
    <>
      <div className="dashboard">

        <div className="profile-card">
          <div className="avatar">
            <img src="https://i.pravatar.cc/80?img=12" alt="Jeremy Robson" />
          </div>
          <p className="report-label">Report for</p>
          <h2 className="profile-name">Jeremy Robson</h2>
          <nav className="nav">
            <a href="#" className={period === 'daily'   ? 'active' : ''} onClick={() => onPeriodChange('daily')}>Daily</a>
            <a href="#" className={period === 'weekly'  ? 'active' : ''} onClick={() => onPeriodChange('weekly')}>Weekly</a>
            <a href="#" className={period === 'monthly' ? 'active' : ''} onClick={() => onPeriodChange('monthly')}>Monthly</a>
          </nav>
        </div>

        <div className="stat-card card-work">
          <div className="card-accent"></div>
          <div className="card-body">
            <div className="card-header">
              <span className="card-title">Work</span>
              <span className="card-menu">···</span>
            </div>
            <div className="card-hours">{data.work.current}</div>
            <div className="card-prev">{data.work.prev}</div>
          </div>
        </div>

        <div className="stat-card card-play">
          <div className="card-accent"></div>
          <div className="card-body">
            <div className="card-header">
              <span className="card-title">Play</span>
              <span className="card-menu">···</span>
            </div>
            <div className="card-hours">{data.play.current}</div>
            <div className="card-prev">{data.play.prev}</div>
          </div>
        </div>

        <div className="stat-card card-study">
          <div className="card-accent"></div>
          <div className="card-body">
            <div className="card-header">
              <span className="card-title">Study</span>
              <span className="card-menu">···</span>
            </div>
            <div className="card-hours">{data.study.current}</div>
            <div className="card-prev">{data.study.prev}</div>
          </div>
        </div>

        <div className="stat-card card-exercise">
          <div className="card-accent"></div>
          <div className="card-body">
            <div className="card-header">
              <span className="card-title">Exercise</span>
              <span className="card-menu">···</span>
            </div>
            <div className="card-hours">{data.exercise.current}</div>
            <div className="card-prev">{data.exercise.prev}</div>
          </div>
        </div>

        <div className="stat-card card-social">
          <div className="card-accent"></div>
          <div className="card-body">
            <div className="card-header">
              <span className="card-title">Social</span>
              <span className="card-menu">···</span>
            </div>
            <div className="card-hours">{data.social.current}</div>
            <div className="card-prev">{data.social.prev}</div>
          </div>
        </div>

        <div className="stat-card card-selfcare">
          <div className="card-accent"></div>
          <div className="card-body">
            <div className="card-header">
              <span className="card-title">Self Care</span>
              <span className="card-menu">···</span>
            </div>
            <div className="card-hours">{data.selfcare.current}</div>
            <div className="card-prev">{data.selfcare.prev}</div>
          </div>
        </div>

      </div>
    </>
  )
}