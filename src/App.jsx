import { useState } from 'react'
import { User } from './components/User'

const data = {
  daily: {
    work:     { current: '5hrs',  prev: 'Yesterday - 6hrs' },
    play:     { current: '2hrs',  prev: 'Yesterday - 1hrs' },
    study:    { current: '1hrs',  prev: 'Yesterday - 2hrs' },
    exercise: { current: '1hrs',  prev: 'Yesterday - 1hrs' },
    social:   { current: '1hrs',  prev: 'Yesterday - 2hrs' },
    selfcare: { current: '0hrs',  prev: 'Yesterday - 1hrs' },
  },
  weekly: {
    work:     { current: '32hrs', prev: 'Last Week - 36hrs' },
    play:     { current: '10hrs', prev: 'Last Week - 8hrs'  },
    study:    { current: '4hrs',  prev: 'Last Week - 7hrs'  },
    exercise: { current: '4hrs',  prev: 'Last Week - 5hrs'  },
    social:   { current: '5hrs',  prev: 'Last Week - 10hrs' },
    selfcare: { current: '2hrs',  prev: 'Last Week - 2hrs'  },
  },
  monthly: {
    work:     { current: '67hrs', prev: 'Last Month - 98hrs'  },
    play:     { current: '40hrs',  prev: 'Last Month - 36hrs'  },
    study:    { current: '18hrs',  prev: 'Last Month - 22hrs'  },
    exercise: { current: '15hrs',  prev: 'Last Month - 12hrs'  },
    social:   { current: '20hrs',  prev: 'Last Month - 25hrs'  },
    selfcare: { current: '8hrs',   prev: 'Last Month - 6hrs'   },
  },
}

export const App = () => {
  const [period, setPeriod] = useState('weekly')

  return (
    <>
      <User
        data={data[period]}
        period={period}
        onPeriodChange={setPeriod}
      />
    </>
  )
}