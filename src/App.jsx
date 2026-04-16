import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import BuddyRoomScreen from './components/layout/BuddyRoomScreen'
import HomeScreen from './components/layout/HomeScreen'
import PatternZooActivityOne from './components/layout/PatternZooActivityOne'
import TeacherCornerScreen from './components/layout/TeacherCornerScreen'
import WorldEntryScreen from './components/layout/WorldEntryScreen'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/worlds/pattern-zoo" element={<WorldEntryScreen />} />
        <Route path="/worlds/pattern-zoo/activity-1" element={<PatternZooActivityOne />} />
        <Route path="/buddy-room" element={<BuddyRoomScreen />} />
        <Route path="/teacher" element={<TeacherCornerScreen />} />
      </Route>
    </Routes>
  )
}

export default App
