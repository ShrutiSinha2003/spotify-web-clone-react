import React,{useState,useEffect} from 'react';
import './App.css';

export default function App(){

const songs=[
{title:'Blinding Lights',artist:'The Weeknd',mood:'Night Drive'},
{title:'Levitating',artist:'Dua Lipa',mood:'Pop Energy'},
{title:'Stay',artist:'Kid Laroi',mood:'Focus'},
{title:'As It Was',artist:'Harry Styles',mood:'Chill'}
];

const [tab,setTab]=useState('Home');
const [currentSong,setCurrentSong]=useState(0);
const [isPlaying,setIsPlaying]=useState(false);
const [progress,setProgress]=useState(10);
const [query,setQuery]=useState('');

useEffect(()=>{
let timer;

if(isPlaying){
timer=setInterval(()=>{
setProgress(p=>p>=100?0:p+1);
},150);
}

return ()=>clearInterval(timer);

},[isPlaying]);

const visible=songs.filter(
s =>
s.title.toLowerCase().includes(query.toLowerCase()) ||
s.artist.toLowerCase().includes(query.toLowerCase())
);

const Card=({song,i})=>(

<div
className="card"
onClick={()=>setCurrentSong(i)}
>

<img
src={`https://picsum.photos/400?random=${i+30}`}
alt="album"
/>

<div className="play-fab">▶</div>

<h3>{song.title}</h3>

<p>{song.artist}</p>

</div>

);

return(
<div className="app">

<aside className="sidebar">

<h2>Spotify</h2>

<div
className={tab==='Home'?'navitem active':'navitem'}
onClick={()=>setTab('Home')}
>
🏠 Home
</div>

<div
className={tab==='Search'?'navitem active':'navitem'}
onClick={()=>setTab('Search')}
>
🔍 Search
</div>

<div
className={tab==='Library'?'navitem active':'navitem'}
onClick={()=>setTab('Library')}
>
🎵 Library
</div>

<div className="mini-card">
<p>Made For You</p>
<strong>Daily Mix</strong>
</div>

</aside>

<main className="main">

<div className="topbar">

<input
value={query}
onChange={(e)=>setQuery(e.target.value)}
placeholder="Search tracks"
/>

<button className="upgrade">
Upgrade
</button>

</div>

<h1>
{tab==='Home' ? 'Good Evening' : tab}
</h1>

<div className="chips">
<span>Trending</span>
<span>Focus</span>
<span>Chill</span>
</div>

<div className="hero">
Now Playing Vibes • {songs[currentSong].mood}
</div>

<h2>Recently Played</h2>

<div className="playlist">
{visible.map((s,i)=>(
<Card song={s} i={i} key={i}/>
))}
</div>

<h2>Recommended For You</h2>

<div className="playlist">
{songs.map((s,i)=>(
<Card song={s} i={i+10} key={i+10}/>
))}
</div>

</main>

<footer className="player">

<div className="nowplaying">
<strong>{songs[currentSong].title}</strong>
<span>{songs[currentSong].artist}</span>
</div>

<div className="center">

<div className="controls">

<button
onClick={()=>setCurrentSong(
(currentSong-1+songs.length)%songs.length
)}
>
⏮
</button>

<button
className="bigplay"
onClick={()=>setIsPlaying(!isPlaying)}
>
{isPlaying?'⏸':'▶'}
</button>

<button
onClick={()=>setCurrentSong(
(currentSong+1)%songs.length
)}
>
⏭
</button>

</div>

<div className="progress-container">
<div
className="progress-bar"
style={{width:`${progress}%`}}
></div>
</div>

</div>

<div>
Queue • Devices
</div>

</footer>

</div>
)
}