import React, { useEffect, useState } from 'react';
import './Leaderboard.css';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

// Optional: if later you want to fetch from backend, you can import https
// import https from '../https';

const mockLeaders = [
  { id: 1, name: 'Alex Johnson', points: 12450, avatar: '', country: 'US' },
  { id: 2, name: 'Mariam Adel', points: 11870, avatar: '', country: 'EG' },
  { id: 3, name: 'Lucas Silva', points: 11200, avatar: '', country: 'BR' },
  { id: 4, name: 'Sophie Martin', points: 10640, avatar: '', country: 'FR' },
  { id: 5, name: 'Yuki Tanaka', points: 10235, avatar: '', country: 'JP' },
  { id: 6, name: 'Aisha Khan', points: 9980, avatar: '', country: 'PK' },
  { id: 7, name: 'Peter Schmidt', points: 9725, avatar: '', country: 'DE' },
  { id: 8, name: 'Diego Torres', points: 9480, avatar: '', country: 'MX' },
  { id: 9, name: 'Chen Wei', points: 9320, avatar: '', country: 'CN' },
  { id: 10, name: 'Sarah Brown', points: 9010, avatar: '', country: 'GB' },
];

function RankBadge({ rank }) {
  let cls = 'rank-badge';
  if (rank === 1) cls += ' gold';
  else if (rank === 2) cls += ' silver';
  else if (rank === 3) cls += ' bronze';
  return <span className={cls}>{rank}</span>;
}

function Avatar({ name, avatar }) {
  if (avatar) {
    return <img src={avatar} alt={name} className="lb-avatar" />;
  }
  const letter = (name || 'U').charAt(0).toUpperCase();
  return <div className="lb-avatar fallback">{letter}</div>;
}

export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);
  const [period, setPeriod] = useState('monthly'); // 'daily' | 'weekly' | 'monthly'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    // If you have an API, you can replace this with a real call.
    // Example:
    // (async () => {
    //   try {
    //     const res = await https.get('/Leaderboard/top', { params: { period } });
    //     if (!active) return;
    //     setLeaders(res.data?.data ?? []);
    //   } catch {
    //     if (!active) return;
    //     setLeaders(mockLeaders);
    //   } finally {
    //     if (active) setLoading(false);
    //   }
    // })();

    setTimeout(() => {
      if (!active) return;
      setLeaders(mockLeaders);
      setLoading(false);
    }, 800);

    return () => {
      active = false;
    };
  }, [period]);

  return (
    <div className="leaderboard-page">
      <NavBar />
      <div className="container">
        <div className="lb-hero">
          <div className="lb-hero-text">
            <h2>Leaderboard</h2>
            <p>Top earners on DumBucks — compete, climb, and claim your rewards.</p>
          </div>
          <div className="lb-filters">
            <button className={`lb-chip ${period === 'daily' ? 'active' : ''}`} onClick={() => setPeriod('daily')}>Daily</button>
            <button className={`lb-chip ${period === 'weekly' ? 'active' : ''}`} onClick={() => setPeriod('weekly')}>Weekly</button>
            <button className={`lb-chip ${period === 'monthly' ? 'active' : ''}`} onClick={() => setPeriod('monthly')}>Monthly</button>
          </div>
        </div>

        <div className="lb-card">
          <div className="lb-card-head">
            <div className="col-rank">Rank</div>
            <div className="col-user">User</div>
            <div className="col-points">Points</div>
          </div>

          <div className="lb-card-body">
            {loading ? (
              Array(8).fill(0).map((_, i) => (
                <div key={i} className="lb-row skeleton">
                  <div className="col-rank"><Skeleton width={28} height={28} borderRadius={8} baseColor="#252539" highlightColor="#141524" /></div>
                  <div className="col-user user-cell">
                    <Skeleton circle width={36} height={36} baseColor="#252539" highlightColor="#141524" />
                    <div className="user-meta">
                      <Skeleton width={140} height={14} baseColor="#252539" highlightColor="#141524" />
                      <Skeleton width={80} height={12} style={{ marginTop: 6 }} baseColor="#252539" highlightColor="#141524" />
                    </div>
                  </div>
                  <div className="col-points"><Skeleton width={80} height={16} baseColor="#252539" highlightColor="#141524" /></div>
                </div>
              ))
            ) : (
              leaders.map((u, idx) => (
                <div key={u.id} className={`lb-row ${idx < 3 ? 'top' : ''}`}>
                  <div className="col-rank"><RankBadge rank={idx + 1} /></div>
                  <div className="col-user user-cell">
                    <Avatar name={u.name} avatar={u.avatar} />
                    <div className="user-meta">
                      <div className="user-name">{u.name}</div>
                      <div className="user-sub">{u.country}</div>
                    </div>
                  </div>
                  <div className="col-points">
                    <span className="points">{u.points.toLocaleString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lb-note">
          Rankings reset based on selected period. Keep earning to climb the board.
        </div>
      </div>
      <Footer />
    </div>
  );
}