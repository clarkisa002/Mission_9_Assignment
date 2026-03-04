import './App.css'
import teamsData from './CollegeBasketballTeams.json'

function Heading() {
    return (
        <div className="heading">
            <h1>March Madness 🏀</h1>
            <p>Your guide to all NCAA College Basketball teams. Browse through every school, mascot, and hometown below!</p>
        </div>
    )
}

function TeamCard({ school, name, city, state }: { school: string; name: string; city: string; state: string }) {
    return (
        <div className="team-card">
            <h2>{school}</h2>
            <p className="mascot">🐾 {name}</p>
            <p className="location">📍 {city}, {state}</p>
        </div>
    )
}

function TeamList() {
    return (
        <div className="team-list">
            {teamsData.teams.map((team) => (
                <TeamCard
                    key={team.tid}
                    school={team.school}
                    name={team.name}
                    city={team.city}
                    state={team.state}
                />
            ))}
        </div>
    )
}

function App() {
    return (
        <>
            <Heading />
            <TeamList />
        </>
    )
}

export default App
