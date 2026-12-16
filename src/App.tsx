import React, { useState, useEffect, useRef } from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
  setDoc,
  onSnapshot,
} from 'firebase/firestore';
import { db } from './firebase';

const CATEGORIES = ['Nova', 'Viva', 'Alta', 'Magna', 'General'];
const DEFAULT_TEAMS = ['Qasi Alba', 'Thwari Legado', 'Fathi Destino'];

// --- FULL THEME NOTE SECTIONS (ESSENCE OF CESSATION) ---
const FULL_THEME_SECTIONS = [
  {
    text: 'Everything in this universe has an end of its own. But an end does not always mean that something has simply come to a close. Sometimes, it marks the completion of something; at other times, it makes room for something else to exist. Some endings reveal the true nature of a life, while others open the way for a new chapter in history. An ending, therefore, is not just about what has passed. It can also carry meanings that go far beyond the moment of its conclusion.',
  },
  {
    lead: 'The Prophet Muhammad ﷺ said:',
    arabic: '«وَإِنَّمَا الأَعْمَالُ بِالخَوَاتِيمِ»',
    translation:
      '“Indeed, deeds are judged by their final outcomes.” (Sahih al-Bukhari: 6493)',
    text: "It is often at the end of a person's life that the true picture of their deeds and journey becomes clear. What a person does and stands for throughout life gains its ultimate significance through the way it all concludes. The final moments of a person's life can even lead us to look back and reconsider what we once thought about them. In this sense, the end of a life is not merely its final stage; it is the point at which its deeper meaning becomes clear.",
  },
  {
    text: 'Endings also have a special place in language and literature. Just as the final word or punctuation mark can change the meaning of a sentence, the last chapter of a book brings its ideas together and gives them a sense of completion. It is often in the closing pages of a literary work that the connection between its story and its underlying ideas becomes clear. An ending, in this context, is not simply where writing stops; it is where ideas find their fulfilment.',
  },
  {
    text: 'The natural world offers many examples of how one ending can make way for another beginning. The death of a deer becomes a source of nourishment for a lion. A bud reaches its full beauty when it blossoms into a flower. A river begins as a small stream, travels through different landscapes and eventually flows into the sea. While this brings its journey to an end, the water cycle allows water to return and sustain another natural process. In this way, many endings in nature are closely connected to the survival, growth and continuity of other forms of life.',
  },
  {
    text: 'In the Islamic worldview, the idea of an end carries a much deeper meaning. The Hereafter is the ultimate place where justice is fulfilled, especially for matters that remain unresolved in this world. The end of earthly life does not mean the end of human existence. Rather, it marks the beginning of another stage, one of accountability, judgement and recompense. Likewise, with Prophet Muhammad ﷺ being sent as the final Messenger, the long chain of prophethood reached its conclusion, and the completion of the religion was declared. Here, the end of a great divine mission marks not a loss, but its perfection.',
  },
  {
    text: 'The idea of an ending also finds its place in philosophy and Islamic theology (Aqidah). In Ilm al-Kalam, the principle “التسلسل باطل” (the impossibility of infinite regress) explains why an endless chain of dependent causes cannot exist. The existence of the universe ultimately points towards a Necessary Existent, one who exists by Himself and depends on nothing else. Thus, when human reason follows the chain of creation and causality to its ultimate point, it arrives at the existence of Allah, the True Creator. In this sense, the end of an intellectual search is the discovery of the fundamental truth behind existence itself.',
  },
  {
    lead: "Imam Ibn Ata'illah al-Iskandari (رحمه الله), in his renowned work Al-Hikam al-Ata'iyyah, writes:",
    arabic:
      '«ادْفِنْ وُجُودَكَ فِي أَرْضِ الخُمُولِ، فَمَا نَبَتَ مِمَّا لَمْ يُدْفَنْ لَا يَتِمُّ نَتَاجُهُ»',
    translation:
      '“Bury your existence in the soil of obscurity, for that which grows without being buried never reaches the perfection of its yield.”',
    text: 'The word Al-Khumul (الخمول) refers to a state of remaining away from fame and public attention, allowing oneself to grow quietly without seeking recognition. A seed stays hidden beneath the soil, developing its roots before growing into a tree and bearing fruit. In much the same way, a person must move beyond the desire for fame and the urge to show off, focusing instead on self-development through sincerity (Ikhlas) and spiritual purification (Tazkiyah). Being unseen or unrecognised is not the end of growth. It can, in fact, be the very condition that allows genuine growth to take place. Sometimes, remaining hidden at one stage is what makes greater growth and fulfilment possible at the next.',
  },
  {
    text: "Nothing comes to an end without carrying some meaning. Some endings bring things to completion; some make room for other forms of existence; and some reveal meanings that were hidden all along. GULZAR '27, organised under the aegis of the Students' Union, is an exploration of the essence of such endings and the philosophical, intellectual and spiritual meanings that lie beyond them.",
  },
];

const FEST_STATS = [
  { target: 3, suffix: '', label: 'Teams' },
  { target: 4, suffix: '', label: 'Categories' },
  { target: 180, suffix: '+', label: 'Students' },
  { target: 130, suffix: '+', label: 'Programs' },
  { target: 3, suffix: '+', label: 'Venues' },
];

const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/gulzar_ics?gwpx=dndhaDJ0dW1zdGl0',
  youtube: 'https://youtube.com/@zainstudentsassembly?si=Z5y6Il3hd2fepSwp',
};

const STARS = [
  { top: '12%', left: '18%', size: 2, delay: '0s', dur: '7.5s' },
  { top: '20%', left: '78%', size: 2.5, delay: '2.2s', dur: '8.2s' },
  { top: '15%', left: '48%', size: 1.8, delay: '1.4s', dur: '6.8s' },
  { top: '28%', left: '25%', size: 2, delay: '3.1s', dur: '8.5s' },
  { top: '24%', left: '62%', size: 1.5, delay: '2.5s', dur: '7.2s' },
  { top: '35%', left: '84%', size: 2, delay: '0.8s', dur: '9.0s' },
  { top: '38%', left: '12%', size: 2.2, delay: '4.0s', dur: '7.9s' },
  { top: '45%', left: '72%', size: 1.8, delay: '2.8s', dur: '8.1s' },
  { top: '10%', left: '88%', size: 2, delay: '1.9s', dur: '6.6s' },
  { top: '30%', left: '40%', size: 1.5, delay: '4.5s', dur: '8.4s' },
];

// Split text into 2-word chunks so scroll illumination sweeps smoothly left-to-right & line-by-line
function splitIntoChunks(text) {
  const words = text.split(' ');
  const chunks = [];
  for (let i = 0; i < words.length; i += 2) {
    chunks.push(
      words.slice(i, i + 2).join(' ') + (i + 2 < words.length ? ' ' : '')
    );
  }
  return chunks;
}

// --- ANIMATED COUNT-UP NUMBER COMPONENT ---
function StatCounter({ target, suffix, label, started }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const duration = 1600;
    const stepTime = 24;
    const steps = Math.max(1, Math.floor(duration / stepTime));
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <div
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        backdropFilter: 'blur(8px)',
        borderRadius: '18px',
        padding: '20px 14px',
        textAlign: 'center',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
      }}
    >
      <div
        style={{
          fontFamily: "'Quantico', sans-serif",
          fontSize: 'clamp(30px, 8vw, 40px)',
          fontWeight: '700',
          color: '#fb923c',
          lineHeight: 1.1,
          textShadow: '0 0 16px rgba(234, 88, 12, 0.35)',
        }}
      >
        {count}
        {suffix}
      </div>
      <div
        style={{
          fontSize: '12px',
          color: 'rgba(255, 255, 255, 0.78)',
          marginTop: '6px',
          letterSpacing: '1.4px',
          textTransform: 'uppercase',
          fontWeight: '600',
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function App() {
  // Navigation & Menu States
  const [activePage, setActivePage] = useState('home'); // 'home' | 'leaderboard' | 'results' | 'points'
  const [adminTab, setAdminTab] = useState('leaderboard'); // 'leaderboard' | 'results' | 'registration' | 'print'
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll Reveal & Theme Song States
  const [statsVisible, setStatsVisible] = useState(false);
  const [datesVisible, setDatesVisible] = useState(false);
  const [isPlayingSong, setIsPlayingSong] = useState(false);
  const [showSongButton, setShowSongButton] = useState(false);

  const aboutRef = useRef(null);
  const statsRef = useRef(null);
  const datesRef = useRef(null);
  const audioRef = useRef(null);
  const phraseRefs = useRef([]);
  const quoteBoxRefs = useRef([]);

  const [category, setCategory] = useState('');
  const [eventName, setEventName] = useState('');
  const [chestNumber, setChestNumber] = useState('');
  const [displayResult, setDisplayResult] = useState(null);
  const [displayPoint, setDisplayPoint] = useState(null);
  const [showScanner, setShowScanner] = useState(false);

  const [isDarkMode, setIsDarkMode] = useState(false);

  const [leaderboard, setLeaderboard] = useState([]);
  const [publicLeaderboard, setPublicLeaderboard] = useState([]);
  const [leaderboardTitle, setLeaderboardTitle] = useState('');
  const [adminTitleInput, setAdminTitleInput] = useState('');

  const [showAdmin, setShowAdmin] = useState(false);
  const [isLeaderboardVisible, setIsLeaderboardVisible] = useState(true);

  const [allStudents, setAllStudents] = useState([]);
  const [allParticipants, setAllParticipants] = useState([]);
  const [allResults, setAllResults] = useState([]);

  const [categorizedEvents, setCategorizedEvents] = useState({
    Nova: [],
    Viva: [],
    Alta: [],
    Magna: [],
    General: [],
  });

  const [bulkData, setBulkData] = useState('');
  const [bulkEventCat, setBulkEventCat] = useState('Nova');
  const [bulkEventsData, setBulkEventsData] = useState('');

  // Add / Edit Result States
  const [resCat, setResCat] = useState('Nova');
  const [resEvent, setResEvent] = useState('');
  const [resNumber, setResNumber] = useState('');
  const [eventType, setEventType] = useState('Stage');
  const [isGroupEvent, setIsGroupEvent] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editingResultId, setEditingResultId] = useState(null);
  const [originalEditEvent, setOriginalEditEvent] = useState('');
  const [resultSearchTerm, setResultSearchTerm] = useState('');

  const [printCategory, setPrintCategory] = useState('Nova');

  const [firstWinners, setFirstWinners] = useState([
    { chest: '', points: 5, grade: 'A' },
  ]);
  const [secondWinners, setSecondWinners] = useState([
    { chest: '', points: 3, grade: 'A' },
  ]);
  const [thirdWinners, setThirdWinners] = useState([
    { chest: '', points: 1, grade: 'B' },
  ]);
  const [otherParticipants, setOtherParticipants] = useState([]);

  // Kala Prathibha & Sarga Prathibha States
  const [topStudentsCat, setTopStudentsCat] = useState('All');
  const [championTab, setChampionTab] = useState('kala');
  const [expandedTopStudent, setExpandedTopStudent] = useState(null);

  // Custom Team Points States
  const [customTeam, setCustomTeam] = useState('');
  const [customPoints, setCustomPoints] = useState('');
  const [customReason, setCustomReason] = useState('');

  const isHomeView = !showAdmin && activePage === 'home';

  // Scroll-Linked Line-by-Line Illumination + Section Observers
  useEffect(() => {
    if (!isHomeView) {
      setShowSongButton(false);
      return;
    }

    let ticking = false;

    const updateScrollEffects = () => {
      const vh = window.innerHeight;

      if (aboutRef.current) {
        const rect = aboutRef.current.getBoundingClientRect();
        setShowSongButton(rect.top <= vh * 0.78);
      }

      // Smoothly illuminate each phrase from dim (0.24) to bright white (1.0) as it scrolls into view
      const startY = vh * 0.88;
      const endY = vh * 0.5;
      const range = Math.max(1, startY - endY);

      phraseRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (startY - rect.top) / range));
        const alpha = 0.24 + progress * 0.76;
        el.style.color = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      });

      quoteBoxRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (startY - rect.top) / range));
        el.style.opacity = (0.28 + progress * 0.72).toFixed(3);
      });

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateScrollEffects();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === statsRef.current) setStatsVisible(true);
            if (entry.target === datesRef.current) setDatesVisible(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (statsRef.current) observer.observe(statsRef.current);
    if (datesRef.current) observer.observe(datesRef.current);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      observer.disconnect();
    };
  }, [isHomeView]);

  const toggleThemeSong = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/theme-song.mp3');
      audioRef.current.loop = true;
      audioRef.current.onended = () => setIsPlayingSong(false);
    }
    if (isPlayingSong) {
      audioRef.current.pause();
      setIsPlayingSong(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlayingSong(true))
        .catch(() => {
          setIsPlayingSong(false);
          alert(
            '🎵 Theme Song ഉടൻ വരുന്നു! (public ഫോൾഡറിൽ theme-song.mp3 അപ്‌ലോഡ് ചെയ്യുക)'
          );
        });
    }
  };

  const navigateTo = (page) => {
    setActivePage(page);
    setShowAdmin(false);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchAdminTab = (tab) => {
    setAdminTab(tab);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fetchData = async () => {
    try {
      const evtSnap = await getDocs(collection(db, 'events'));
      const eventsObj = {
        Nova: [],
        Viva: [],
        Alta: [],
        Magna: [],
        General: [],
      };
      evtSnap.forEach((d) => {
        const data = d.data();
        if (eventsObj[data.category])
          eventsObj[data.category].push(data.eventName);
      });
      setCategorizedEvents(eventsObj);

      const stuSnap = await getDocs(collection(db, 'students'));
      const studentsData = [];
      stuSnap.forEach((d) => studentsData.push(d.data()));
      setAllStudents(studentsData);

      const querySnapshot = await getDocs(collection(db, 'participants'));
      const teams = {};
      const pData = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        pData.push(data);
        teams[data.team] = (teams[data.team] || 0) + Number(data.points);
      });
      setAllParticipants(pData);

      const sorted = Object.keys(teams)
        .map((t) => ({ team: t, score: teams[t] }))
        .sort((a, b) => b.score - a.score);
      setLeaderboard(sorted);

      const resSnap = await getDocs(collection(db, 'results'));
      const resultsData = [];
      resSnap.forEach((d) => resultsData.push({ id: d.id, ...d.data() }));

      resultsData.sort((a, b) => {
        const numA = parseInt(a.resultNumber) || 999999;
        const numB = parseInt(b.resultNumber) || 999999;
        if (numA !== numB) return numA - numB;
        return a.event.localeCompare(b.event);
      });
      setAllResults(resultsData);
    } catch (e) {
      console.log('Error fetching data:', e);
    }
  };

  useEffect(() => {
    fetchData();
    const unsub = onSnapshot(doc(db, 'settings', 'config'), (docSnapshot) => {
      if (docSnapshot.exists()) {
        const data = docSnapshot.data();
        setIsLeaderboardVisible(data.showLeaderboard);
        setPublicLeaderboard(data.publishedScores || []);
        setLeaderboardTitle(data.leaderboardTitle || '');
        setAdminTitleInput((prev) => prev || data.leaderboardTitle || '');
      } else {
        setDoc(doc(db, 'settings', 'config'), {
          showLeaderboard: true,
          publishedScores: [],
          leaderboardTitle: '',
        });
      }
    });
    return () => unsub();
  }, []);

  const filteredResults = allResults.filter(
    (r) =>
      r.event.toLowerCase().includes(resultSearchTerm.toLowerCase()) ||
      r.category.toLowerCase().includes(resultSearchTerm.toLowerCase()) ||
      (r.resultNumber && r.resultNumber.toString().includes(resultSearchTerm))
  );

  const printResultsList = allResults.filter(
    (r) => r.category === printCategory
  );

  const formatPrintWinner = (winnersArray) => {
    if (!winnersArray || winnersArray.length === 0) return '-';
    const validWinners = winnersArray.filter(
      (w) => w.chest && w.chest.trim() !== ''
    );
    if (validWinners.length === 0) return '-';
    return validWinners
      .map((w) => {
        const s = allStudents.find((st) => st.chestNumber === w.chest);
        const gradeStr = w.grade ? ` [Grade: ${w.grade}]` : '';
        return s
          ? `${s.name} (Chest: ${w.chest})${gradeStr} - ${w.points} Pts`
          : `Chest: ${w.chest}${gradeStr} - ${w.points} Pts`;
      })
      .join(' | ');
  };

  const uniqueStudents = Array.from(
    new Map(allStudents.map((s) => [s.chestNumber, s])).values()
  );
  const uniqueTeams = Array.from(
    new Set([
      ...DEFAULT_TEAMS,
      ...allStudents.map((s) => s.team).filter(Boolean),
    ])
  );

  const filteredChampionStudents =
    topStudentsCat === 'All'
      ? uniqueStudents
      : uniqueStudents.filter((s) => s.category === topStudentsCat);

  // --- KALA PRATHIBHA ---
  const kalaPrathibhaList = filteredChampionStudents
    .map((s) => {
      let totalPoints = 0;
      let hasStageAGrade = false;
      let details = [];
      allParticipants.forEach((p) => {
        if (p.chestNumber === s.chestNumber && !p.isGroup) {
          totalPoints += Number(p.points);
          if (
            p.eventType === 'Stage' &&
            (p.grade === 'A+' || p.grade === 'A')
          ) {
            hasStageAGrade = true;
          }
          details.push({
            event: p.event || 'Individual Event',
            points: p.points,
            grade: p.grade || '',
            eventType: p.eventType || 'Stage',
            eventCat: p.category || '',
          });
        }
      });
      return { ...s, totalPoints, hasStageAGrade, details };
    })
    .filter((s) => s.totalPoints > 0 && s.hasStageAGrade)
    .sort((a, b) => b.totalPoints - a.totalPoints)
    .slice(0, 3);

  // --- SARGA PRATHIBHA ---
  const sargaPrathibhaList = filteredChampionStudents
    .map((s) => {
      let totalPoints = 0;
      let details = [];
      allParticipants.forEach((p) => {
        if (
          p.chestNumber === s.chestNumber &&
          !p.isGroup &&
          p.eventType === 'Off-Stage'
        ) {
          totalPoints += Number(p.points);
          details.push({
            event: p.event || 'Off-Stage Event',
            points: p.points,
            grade: p.grade || '',
            eventType: 'Off-Stage',
            eventCat: p.category || '',
          });
        }
      });
      return { ...s, totalPoints, details };
    })
    .filter((s) => s.totalPoints > 0)
    .sort((a, b) => b.totalPoints - a.totalPoints)
    .slice(0, 3);

  const activeChampionList =
    championTab === 'kala' ? kalaPrathibhaList : sargaPrathibhaList;

  const handleAdminLogin = () => {
    setMenuOpen(false);
    if (showAdmin) {
      setShowAdmin(false);
      return;
    }
    const password = window.prompt('Enter Admin Password:');
    if (password === 'jan2027') {
      setShowAdmin(true);
      setAdminTab('leaderboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (password !== null) {
      alert('Incorrect Password! ❌');
    }
  };

  const handlePublishLeaderboard = async () => {
    const pass = window.prompt('Enter Admin Password to confirm publishing:');
    if (pass !== 'jan2027') return alert('Incorrect Password! ❌');
    try {
      await setDoc(
        doc(db, 'settings', 'config'),
        {
          showLeaderboard: isLeaderboardVisible,
          publishedScores: leaderboard,
          leaderboardTitle: adminTitleInput,
        },
        { merge: true }
      );
      alert('Public Leaderboard Updated Successfully! ✅');
    } catch (e) {
      alert('Error: ' + e.message);
    }
  };

  const handleClearPointsOnly = async () => {
    if (
      !window.confirm(
        '⚠️ Warning! Delete ONLY results and points? (Students & events remain safe)'
      )
    )
      return;
    const pass = window.prompt('Enter Admin Password to confirm deletion:');
    if (pass !== 'jan2027') return alert('Incorrect Password! ❌');
    try {
      for (const col of ['results', 'participants']) {
        const snap = await getDocs(collection(db, col));
        await Promise.all(snap.docs.map((d) => deleteDoc(doc(db, col, d.id))));
      }
      await setDoc(
        doc(db, 'settings', 'config'),
        {
          showLeaderboard: isLeaderboardVisible,
          publishedScores: [],
          leaderboardTitle: '',
        },
        { merge: true }
      );
      alert('Results and points deleted!');
      setLeaderboard([]);
      setPublicLeaderboard([]);
      setAllParticipants([]);
      setAllResults([]);
      setDisplayResult(null);
      setDisplayPoint(null);
      fetchData();
    } catch (e) {
      alert('Error: ' + e.message);
    }
  };

  const handleResetDatabase = async () => {
    if (
      !window.confirm(
        '⚠️ Warning! Delete ALL data including students and events?'
      )
    )
      return;
    const pass = window.prompt(
      'Enter Admin Password to confirm complete deletion:'
    );
    if (pass !== 'jan2027') return alert('Incorrect Password! ❌');
    try {
      for (const col of ['students', 'results', 'participants', 'events']) {
        const snap = await getDocs(collection(db, col));
        await Promise.all(snap.docs.map((d) => deleteDoc(doc(db, col, d.id))));
      }
      await setDoc(
        doc(db, 'settings', 'config'),
        {
          showLeaderboard: isLeaderboardVisible,
          publishedScores: [],
          leaderboardTitle: '',
        },
        { merge: true }
      );
      alert('All data deleted!');
      setAllStudents([]);
      setLeaderboard([]);
      setPublicLeaderboard([]);
      setAllParticipants([]);
      setAllResults([]);
      setDisplayResult(null);
      setDisplayPoint(null);
      fetchData();
    } catch (e) {
      alert('Error: ' + e.message);
    }
  };

  const handleClearEvents = async () => {
    if (!window.confirm('⚠️ Delete all previously added events?')) return;
    const pass = window.prompt('Enter Admin Password to confirm deletion:');
    if (pass !== 'jan2027') return alert('Incorrect Password! ❌');
    try {
      const snap = await getDocs(collection(db, 'events'));
      await Promise.all(
        snap.docs.map((d) => deleteDoc(doc(db, 'events', d.id)))
      );
      alert('All events deleted!');
      fetchData();
    } catch (e) {
      alert('Error: ' + e.message);
    }
  };

  const handleBulkAddEvents = async () => {
    if (!bulkEventsData.trim()) return alert('Please enter event names!');
    try {
      const lines = bulkEventsData.split(/[\n,]+/);
      const addPromises = [];
      let count = 0;
      for (let line of lines) {
        const eName = line.trim();
        if (eName === '') continue;
        addPromises.push(
          addDoc(collection(db, 'events'), {
            category: bulkEventCat,
            eventName: eName,
          })
        );
        count++;
      }
      await Promise.all(addPromises);
      alert(`${count} events added successfully!`);
      setBulkEventsData('');
      fetchData();
    } catch (e) {
      alert('Error: ' + e.message);
    }
  };

  const handleBulkRegister = async () => {
    if (!bulkData.trim()) return alert('Please enter student details!');
    try {
      const lines = bulkData.split('\n');
      const addPromises = [];
      for (let line of lines) {
        const parts = line.split(',');
        if (parts.length >= 4) {
          addPromises.push(
            addDoc(collection(db, 'students'), {
              chestNumber: parts[0].trim(),
              name: parts[1].trim(),
              category: parts[2].trim(),
              team: parts[3].trim(),
            })
          );
        }
      }
      await Promise.all(addPromises);
      alert(`Students successfully registered!`);
      setBulkData('');
      fetchData();
    } catch (e) {
      alert('Error: ' + e.message);
    }
  };

  const handleResultSearch = async () => {
    try {
      const q = query(
        collection(db, 'results'),
        where('category', '==', category),
        where('event', '==', eventName)
      );
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) setDisplayResult(querySnapshot.docs[0].data());
      else setDisplayResult('Not Found');
    } catch (e) {
      alert('Error: ' + e.message);
    }
  };

  const handlePointSearch = async (searchNumber = chestNumber) => {
    try {
      const q = query(
        collection(db, 'participants'),
        where('chestNumber', '==', searchNumber)
      );
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        let totalPoints = 0;
        let studentName = '';
        let studentTeam = '';
        let details = [];

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          studentName = data.name;
          studentTeam = data.team;
          if (data.isGroup) {
            details.push({
              event: data.event || 'Group Event',
              points: data.points,
              grade: data.grade || '',
              eventType: data.eventType || '',
              isGroup: true,
            });
          } else {
            totalPoints += Number(data.points);
            details.push({
              event: data.event || 'Individual Event',
              points: data.points,
              grade: data.grade || '',
              eventType: data.eventType || '',
              isGroup: false,
            });
          }
        });

        const stuInfo = uniqueStudents.find(
          (s) => s.chestNumber === searchNumber
        );
        const stuCat = stuInfo ? stuInfo.category : '';
        setDisplayPoint({
          name: studentName,
          team: studentTeam,
          category: stuCat,
          points: totalPoints,
          details,
        });
      } else setDisplayPoint('Not Found');
    } catch (e) {
      alert('Error: ' + e.message);
    }
  };

  const handleAddCustomPoints = async () => {
    if (!customTeam || !customPoints)
      return alert('Please select a team and enter points.');
    const pass = window.prompt('Enter Admin Password to confirm:');
    if (pass !== 'jan2027') return alert('Incorrect Password! ❌');
    try {
      await addDoc(collection(db, 'participants'), {
        chestNumber: '',
        name: 'Custom / Team Points',
        team: customTeam,
        category: 'Custom',
        points: Number(customPoints),
        event: customReason || 'Custom Bonus',
        isGroup: true,
      });
      alert(`Successfully added ${customPoints} points to ${customTeam}!`);
      setCustomTeam('');
      setCustomPoints('');
      setCustomReason('');
      fetchData();
    } catch (e) {
      alert('Error: ' + e.message);
    }
  };

  const resetAddForm = () => {
    setIsEditing(false);
    setEditingResultId(null);
    setOriginalEditEvent('');
    setResEvent('');
    setResNumber('');
    setEventType('Stage');
    setIsGroupEvent(false);
    setFirstWinners([{ chest: '', points: 5, grade: 'A' }]);
    setSecondWinners([{ chest: '', points: 3, grade: 'A' }]);
    setThirdWinners([{ chest: '', points: 1, grade: 'B' }]);
    setOtherParticipants([]);
  };

  const handleEditClick = async (res) => {
    setIsEditing(true);
    setEditingResultId(res.id);
    setOriginalEditEvent(res.event);
    setResCat(res.category);
    setResEvent(res.event);
    setResNumber(res.resultNumber || '');
    setEventType(res.eventType || 'Stage');
    setIsGroupEvent(res.isGroupEvent || false);

    if (res.rawWinners) {
      setFirstWinners(
        res.rawWinners.first?.length > 0
          ? res.rawWinners.first
          : [{ chest: '', points: 5, grade: 'A' }]
      );
      setSecondWinners(
        res.rawWinners.second?.length > 0
          ? res.rawWinners.second
          : [{ chest: '', points: 3, grade: 'A' }]
      );
      setThirdWinners(
        res.rawWinners.third?.length > 0
          ? res.rawWinners.third
          : [{ chest: '', points: 1, grade: 'B' }]
      );
      setOtherParticipants(res.rawWinners.others || []);
    } else {
      setFirstWinners([{ chest: '', points: 5, grade: 'A' }]);
      setSecondWinners([{ chest: '', points: 3, grade: 'A' }]);
      setThirdWinners([{ chest: '', points: 1, grade: 'B' }]);
      setOtherParticipants([]);
    }

    const el = document.getElementById('add-result-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteResult = async () => {
    const pass = window.prompt('Enter Admin Password to delete this result:');
    if (pass !== 'jan2027') return alert('Incorrect Password! ❌');
    try {
      await deleteDoc(doc(db, 'results', editingResultId));
      const pQuery = query(
        collection(db, 'participants'),
        where('event', '==', originalEditEvent)
      );
      const pSnap = await getDocs(pQuery);
      const deletePromises = [];
      pSnap.forEach((d) => {
        const data = d.data();
        const studentInfo = allStudents.find(
          (st) => st.chestNumber === data.chestNumber
        );
        if (
          data.category === resCat ||
          (resCat !== 'General' &&
            studentInfo &&
            studentInfo.category === resCat)
        ) {
          deletePromises.push(deleteDoc(doc(db, 'participants', d.id)));
        }
      });
      await Promise.all(deletePromises);
      alert('Result and points deleted successfully! 🗑️');
      resetAddForm();
      fetchData();
    } catch (e) {
      alert('Error: ' + e.message);
    }
  };

  const updateWinner = (place, index, field, value) => {
    let newW;
    if (place === 1) {
      newW = [...firstWinners];
      newW[index][field] = value;
      setFirstWinners(newW);
    }
    if (place === 2) {
      newW = [...secondWinners];
      newW[index][field] = value;
      setSecondWinners(newW);
    }
    if (place === 3) {
      newW = [...thirdWinners];
      newW[index][field] = value;
      setThirdWinners(newW);
    }
    if (place === 4) {
      newW = [...otherParticipants];
      newW[index][field] = value;
      setOtherParticipants(newW);
    }
  };

  const addWinnerRow = (place) => {
    if (place === 1)
      setFirstWinners([...firstWinners, { chest: '', points: 5, grade: 'A' }]);
    if (place === 2)
      setSecondWinners([
        ...secondWinners,
        { chest: '', points: 3, grade: 'A' },
      ]);
    if (place === 3)
      setThirdWinners([...thirdWinners, { chest: '', points: 1, grade: 'B' }]);
    if (place === 4)
      setOtherParticipants([
        ...otherParticipants,
        { chest: '', points: 1, grade: 'C' },
      ]);
  };

  const removeWinnerRow = (place, index) => {
    if (place === 1) {
      const newW = [...firstWinners];
      newW.splice(index, 1);
      setFirstWinners(newW);
    }
    if (place === 2) {
      const newW = [...secondWinners];
      newW.splice(index, 1);
      setSecondWinners(newW);
    }
    if (place === 3) {
      const newW = [...thirdWinners];
      newW.splice(index, 1);
      setThirdWinners(newW);
    }
    if (place === 4) {
      const newW = [...otherParticipants];
      newW.splice(index, 1);
      setOtherParticipants(newW);
    }
  };

  const formatResultString = (winnersArray) => {
    return winnersArray
      .filter((w) => w.chest.trim() !== '')
      .map((w) => {
        const student = allStudents.find((s) => s.chestNumber === w.chest);
        const gradeBadge = w.grade ? ` [Grade: ${w.grade}]` : '';
        return student
          ? `${w.chest} - ${student.name} (${student.team})${gradeBadge}`
          : `${w.chest}${gradeBadge}`;
      })
      .join(', ');
  };

  const handleAddResult = async () => {
    if (isSaving) return;

    const cleanEvent = resEvent.trim();
    const firstStr = formatResultString(firstWinners);
    const secondStr = formatResultString(secondWinners);
    const thirdStr = formatResultString(thirdWinners);

    if (!cleanEvent || !firstStr)
      return alert('Please provide complete details! 1st place is mandatory.');

    const allEntries = [
      ...firstWinners,
      ...secondWinners,
      ...thirdWinners,
      ...otherParticipants,
    ].filter((w) => w.chest.trim() !== '');
    const invalidEntries = allEntries.filter(
      (w) => !allStudents.find((s) => s.chestNumber === w.chest)
    );
    if (invalidEntries.length > 0) {
      return alert(
        `Invalid Chest Numbers (Not registered): ${invalidEntries
          .map((w) => w.chest)
          .join(', ')}`
      );
    }

    setIsSaving(true);
    try {
      if (!isEditing) {
        const dupLocal = allResults.some(
          (r) =>
            r.category === resCat &&
            r.event.trim().toLowerCase() === cleanEvent.toLowerCase()
        );
        const dupQuery = query(
          collection(db, 'results'),
          where('category', '==', resCat),
          where('event', '==', cleanEvent)
        );
        const dupSnap = await getDocs(dupQuery);

        if (dupLocal || !dupSnap.empty) {
          alert(
            `⚠️ "${cleanEvent}" (${resCat}) എന്ന പരിപാടിയുടെ റിസൾട്ട് ഇതിനകം ചേർത്തിട്ടുണ്ട്!\nമാറ്റങ്ങൾ വരുത്താൻ മുകളിലെ ലിസ്റ്റിൽ നിന്ന് 'Edit' ചെയ്യുക.`
          );
          setIsSaving(false);
          return;
        }
      }

      if (isEditing && editingResultId) {
        await deleteDoc(doc(db, 'results', editingResultId));
        const pQuery = query(
          collection(db, 'participants'),
          where('event', '==', originalEditEvent)
        );
        const pSnap = await getDocs(pQuery);
        const deletePromises = [];
        pSnap.forEach((d) => {
          const data = d.data();
          const studentInfo = allStudents.find(
            (st) => st.chestNumber === data.chestNumber
          );
          if (
            data.category === resCat ||
            (resCat !== 'General' &&
              studentInfo &&
              studentInfo.category === resCat)
          ) {
            deletePromises.push(deleteDoc(doc(db, 'participants', d.id)));
          }
        });
        await Promise.all(deletePromises);
      }

      await addDoc(collection(db, 'results'), {
        category: resCat,
        event: cleanEvent,
        resultNumber: resNumber,
        eventType: eventType,
        first: firstStr,
        second: secondStr,
        third: thirdStr,
        isGroupEvent: isGroupEvent,
        rawWinners: {
          first: firstWinners.filter((w) => w.chest.trim() !== ''),
          second: secondWinners.filter((w) => w.chest.trim() !== ''),
          third: thirdWinners.filter((w) => w.chest.trim() !== ''),
          others: otherParticipants.filter((w) => w.chest.trim() !== ''),
        },
      });

      const pointPromises = allEntries.map((w) => {
        const student = allStudents.find((s) => s.chestNumber === w.chest);
        return addDoc(collection(db, 'participants'), {
          chestNumber: w.chest,
          name: student.name,
          team: student.team,
          category: resCat,
          points: Number(w.points),
          grade: w.grade || '',
          eventType: eventType,
          event: cleanEvent,
          isGroup: isGroupEvent,
        });
      });
      await Promise.all(pointPromises);

      alert(
        isEditing
          ? 'Result and points UPDATED successfully! ✅'
          : "Result and points SAVED successfully! ✅\n(Note: Public leaderboard updates when you click 'Publish Live Scores')"
      );
      resetAddForm();
      await fetchData();
    } catch (e) {
      alert('Error: ' + e.message);
    } finally {
      setIsSaving(false);
    }
  };

  // --- GULZAR PREMIUM THEME ---
  const theme = {
    bg: isDarkMode ? '#0b1120' : '#f8fafc',
    text: isDarkMode ? '#f1f5f9' : '#1e293b',
    subtext: isDarkMode ? '#94a3b8' : '#64748b',
    cardBg: isDarkMode ? '#1e293b' : '#ffffff',
    cardBorder: isDarkMode ? '#334155' : '#e2e8f0',
    inputBg: isDarkMode ? '#0f172a' : '#f8fafc',
    inputBorder: isDarkMode ? '#475569' : '#cbd5e1',
    primary: '#ea580c',
    secondary: '#1d4ed8',
    accentBg: isDarkMode ? '#172554' : '#eff6ff',
    accentBorder: isDarkMode ? '#1e40af' : '#bfdbfe',
    goldBg: isDarkMode ? '#431407' : '#fff7ed',
    listBg: isDarkMode ? '#0f172a' : '#ffffff',
    listBorder: isDarkMode ? '#334155' : '#e2e8f0',
  };

  const cardStyle = {
    backgroundColor: theme.cardBg,
    padding: '24px',
    margin: '20px auto',
    maxWidth: '480px',
    borderRadius: '18px',
    boxShadow: isDarkMode
      ? '0 10px 30px rgba(0,0,0,0.4)'
      : '0 10px 30px rgba(15, 23, 42, 0.06)',
    border: `1px solid ${theme.cardBorder}`,
    color: theme.text,
    transition: 'all 0.3s ease',
  };

  const inputStyle = {
    padding: '11px 12px',
    width: '100%',
    boxSizing: 'border-box',
    borderRadius: '10px',
    border: `1px solid ${theme.inputBorder}`,
    fontSize: '14px',
    backgroundColor: theme.inputBg,
    color: theme.text,
    outline: 'none',
  };

  const btnStyle = {
    padding: '12px 20px',
    width: '100%',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '700',
    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
    transition: 'opacity 0.2s ease',
  };

  const renderWinnerInputs = (
    winnersList,
    place,
    title,
    accentColor,
    bgTint
  ) => (
    <div
      style={{
        backgroundColor: bgTint,
        padding: '14px',
        borderRadius: '12px',
        marginBottom: '12px',
        border: `1px solid ${theme.cardBorder}`,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '10px',
        }}
      >
        <h4 style={{ margin: 0, color: accentColor, fontSize: '14px' }}>
          {title}
        </h4>
        <button
          onClick={() => addWinnerRow(place)}
          style={{
            padding: '5px 10px',
            backgroundColor: accentColor,
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '11px',
            fontWeight: 'bold',
          }}
        >
          + Add Row
        </button>
      </div>
      {winnersList.map((w, idx) => {
        const s = allStudents.find((st) => st.chestNumber === w.chest);
        const isGeneralOrMatch =
          s && (resCat === 'General' || s.category === resCat);
        return (
          <div
            key={idx}
            style={{
              marginBottom: '10px',
              paddingBottom: idx < winnersList.length - 1 ? '10px' : '0',
              borderBottom:
                idx < winnersList.length - 1
                  ? `1px dashed ${theme.inputBorder}`
                  : 'none',
            }}
          >
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <input
                type="text"
                placeholder="Chest"
                value={w.chest}
                onChange={(e) =>
                  updateWinner(place, idx, 'chest', e.target.value)
                }
                style={{ ...inputStyle, width: '38%' }}
              />
              <input
                type="number"
                placeholder="Pts"
                value={w.points}
                onChange={(e) =>
                  updateWinner(place, idx, 'points', e.target.value)
                }
                style={{ ...inputStyle, width: '22%' }}
              />
              <select
                value={w.grade || ''}
                onChange={(e) =>
                  updateWinner(place, idx, 'grade', e.target.value)
                }
                style={{ ...inputStyle, width: '28%', padding: '11px 6px' }}
              >
                <option value="">No Grade</option>
                <option value="A+">A+</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
              </select>
              {(winnersList.length > 1 || place === 4) && (
                <button
                  onClick={() => removeWinnerRow(place, idx)}
                  style={{
                    width: '12%',
                    padding: '10px 0',
                    backgroundColor: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                  }}
                >
                  X
                </button>
              )}
            </div>
            {w.chest.trim() !== '' && !s && (
              <p
                style={{
                  margin: '4px 0 0 0',
                  color: '#ef4444',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}
              >
                ❌ Chest not registered
              </p>
            )}
            {w.chest.trim() !== '' && s && !isGeneralOrMatch && (
              <p
                style={{
                  margin: '4px 0 0 0',
                  color: '#f59e0b',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}
              >
                ⚠️ Category mismatch ({s.category})
              </p>
            )}
            {w.chest.trim() !== '' && isGeneralOrMatch && (
              <p
                style={{
                  margin: '4px 0 0 0',
                  color: '#10b981',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}
              >
                ✅ {s.name} ({s.team}
                {resCat === 'General' ? ` • ${s.category}` : ''})
              </p>
            )}
          </div>
        );
      })}
    </div>
  );

  const publicMenuItems = [
    { id: 'home', label: '🏠 Home' },
    { id: 'leaderboard', label: '📊 Leaderboard' },
    { id: 'results', label: '🏅 Results' },
    { id: 'points', label: '👤 Individual Points' },
  ];

  const adminMenuItems = [
    { id: 'leaderboard', label: '📊 Leaderboard Control' },
    { id: 'results', label: '📝 Add & Edit Results' },
    { id: 'registration', label: '👥 Registration' },
    { id: 'print', label: '🖨️ Print & Download' },
  ];

  let phraseCounter = 0;

  return (
    <div
      style={{
        backgroundColor: isHomeView ? '#080d1a' : theme.bg,
        minHeight: '100vh',
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        color: isHomeView ? '#ffffff' : theme.text,
        colorScheme: isDarkMode || isHomeView ? 'dark' : 'light',
        transition: 'all 0.3s ease',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cormorant+Garamond:ital,wght@0,600;1,600&family=Quantico:wght@700&display=swap');

        @keyframes titleSettle {
          0% { opacity: 0; letter-spacing: 14px; filter: blur(8px); transform: scale(1.06); }
          100% { opacity: 1; letter-spacing: 5px; filter: blur(0px); transform: scale(1); }
        }
        @keyframes lineExpand {
          0% { width: 0; opacity: 0; }
          100% { width: 130px; opacity: 0.9; }
        }
        @keyframes taglineEmerge {
          0% { opacity: 0; transform: translateY(14px); filter: blur(3px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes taglineColorFlow {
          0%, 100% { opacity: 1; color: #ffffff; text-shadow: 0 2px 18px rgba(255, 255, 255, 0.45); }
          45% { opacity: 0.42; color: #fed7aa; text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5); }
          75% { opacity: 1; color: #fdba74; text-shadow: 0 2px 22px rgba(234, 88, 12, 0.65); }
        }
        @keyframes softFadeIn {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes bgBreathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.025); }
        }
        @keyframes horizonRing {
          0% { transform: translate(-50%, -50%) scale(0.18); opacity: 0; }
          22% { opacity: 0.32; }
          100% { transform: translate(-50%, -50%) scale(3.1); opacity: 0; }
        }
        @keyframes sunBreathe {
          0%, 100% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.28; }
          50% { transform: translate(-50%, -50%) scale(1.12); opacity: 0.52; }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 0.12; transform: scale(0.85); }
          50% { opacity: 0.68; transform: scale(1.15); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bounceScroll {
          0%, 100% { transform: translateY(0); opacity: 0.55; }
          50% { transform: translateY(6px); opacity: 1; }
        }

        .cessation-title { animation: titleSettle 1.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .cessation-line {
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent);
          margin: 10px auto 12px auto;
          animation: lineExpand 1.4s ease-out 0.7s forwards;
          width: 0;
          opacity: 0;
        }
        .cessation-tagline {
          opacity: 0;
          animation: taglineEmerge 1.6s ease-out 1.1s forwards, taglineColorFlow 8s ease-in-out 2.8s infinite;
        }
        .cessation-actions { opacity: 0; animation: softFadeIn 1.3s ease-out 1.5s forwards; }
        .hero-bg-layer { animation: bgBreathe 36s ease-in-out infinite; }
        .round-fest-logo { animation: spinSlow 24s linear infinite; }
        .scroll-indicator { animation: bounceScroll 2.4s ease-in-out infinite; }
        .horizon-ring {
          position: absolute;
          left: 50%;
          top: 77%;
          width: 240px;
          height: 240px;
          border-radius: 50%;
          border: 1.2px solid rgba(255, 224, 178, 0.45);
          box-shadow: 0 0 14px rgba(251, 146, 60, 0.15);
          pointer-events: none;
          opacity: 0;
          animation: horizonRing 16s cubic-bezier(0.2, 0.5, 0.3, 1) infinite;
        }
        .horizon-glow {
          position: absolute;
          left: 50%;
          top: 77%;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 215, 150, 0.38) 0%, rgba(234, 88, 12, 0.12) 45%, transparent 72%);
          pointer-events: none;
          animation: sunBreathe 14s ease-in-out infinite;
        }
        .star-dot {
          position: absolute;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 0 5px rgba(255, 255, 255, 0.65);
          pointer-events: none;
          animation: starTwinkle ease-in-out infinite;
        }
        .social-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.18);
          color: #ffffff;
          text-decoration: none;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .social-btn:hover {
          transform: translateY(-2px);
          background: rgba(234, 88, 12, 0.85);
        }

        @media print {
          body * { visibility: hidden; }
          #print-section, #print-section * { visibility: visible; }
          #print-section { position: absolute; left: 0; top: 0; width: 100%; color: black !important; background: white !important; border: none !important; }
        }
      `}</style>

      <datalist id="search-event-list">
        {category &&
          categorizedEvents[category]?.map((evt, idx) => (
            <option key={idx} value={evt} />
          ))}
      </datalist>
      <datalist id="admin-event-list">
        {resCat &&
          categorizedEvents[resCat]?.map((evt, idx) => (
            <option key={idx} value={evt} />
          ))}
      </datalist>

      {/* TOP NAVIGATION BAR */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 16px',
          background: isHomeView
            ? 'rgba(8, 13, 26, 0.45)'
            : 'linear-gradient(135deg, #ea580c 0%, #c2410c 50%, #1d4ed8 100%)',
          backdropFilter: 'blur(10px)',
          color: '#fff',
          boxShadow: isHomeView ? 'none' : '0 4px 16px rgba(0,0,0,0.15)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {!isHomeView && (
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
              style={{
                background: 'rgba(255,255,255,0.18)',
                border: '1px solid rgba(255,255,255,0.28)',
                borderRadius: '50%',
                width: '26px',
                height: '26px',
                fontSize: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                padding: 0,
              }}
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          )}
          <span
            onClick={() => !showAdmin && navigateTo('home')}
            style={{
              fontFamily: "'Quantico', sans-serif",
              fontSize: '20px',
              fontWeight: '700',
              letterSpacing: '2px',
              color: '#ffffff',
              cursor: showAdmin ? 'default' : 'pointer',
            }}
          >
            {showAdmin ? 'GULZAR ADMIN' : 'GULZAR'}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginRight: '4px',
            }}
          >
            <img
              src="/fest-logo.png"
              alt="Gulzar"
              onError={(e) => (e.target.style.display = 'none')}
              style={{
                height: '32px',
                width: '32px',
                objectFit: 'contain',
                backgroundColor: '#fff',
                borderRadius: '8px',
                padding: '2px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
              }}
            />
            <img
              src="/academy-logo.png"
              alt="ICS Academy"
              onError={(e) => (e.target.style.display = 'none')}
              style={{
                height: '32px',
                width: '32px',
                objectFit: 'contain',
                backgroundColor: '#fff',
                borderRadius: '8px',
                padding: '2px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
              }}
            />
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '10px',
              width: '36px',
              height: '34px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              padding: '0',
            }}
          >
            <span
              style={{
                width: '16px',
                height: '2px',
                backgroundColor: '#fff',
                borderRadius: '2px',
              }}
            />
            <span
              style={{
                width: '16px',
                height: '2px',
                backgroundColor: '#fff',
                borderRadius: '2px',
              }}
            />
            <span
              style={{
                width: '16px',
                height: '2px',
                backgroundColor: '#fff',
                borderRadius: '2px',
              }}
            />
          </button>

          {menuOpen && (
            <div
              style={{
                position: 'absolute',
                top: '44px',
                right: 0,
                width: '220px',
                backgroundColor: theme.cardBg,
                color: theme.text,
                borderRadius: '14px',
                boxShadow: '0 14px 35px rgba(0,0,0,0.28)',
                border: `1px solid ${theme.cardBorder}`,
                overflow: 'hidden',
                zIndex: 200,
              }}
            >
              {showAdmin
                ? adminMenuItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => switchAdminTab(item.id)}
                      style={{
                        padding: '13px 16px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: adminTab === item.id ? '700' : '500',
                        backgroundColor:
                          adminTab === item.id ? theme.goldBg : 'transparent',
                        color:
                          adminTab === item.id ? theme.primary : theme.text,
                        borderBottom: `1px solid ${theme.cardBorder}`,
                      }}
                    >
                      {item.label}
                    </div>
                  ))
                : publicMenuItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      style={{
                        padding: '13px 16px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: activePage === item.id ? '700' : '500',
                        backgroundColor:
                          activePage === item.id ? theme.goldBg : 'transparent',
                        color:
                          activePage === item.id ? theme.primary : theme.text,
                        borderBottom: `1px solid ${theme.cardBorder}`,
                      }}
                    >
                      {item.label}
                    </div>
                  ))}
            </div>
          )}
        </div>
      </div>

      {/* VERTICAL STORYTELLING HOME PAGE */}
      {isHomeView && (
        <div onClick={() => menuOpen && setMenuOpen(false)}>
          {/* SECTION 1: FULL-SCREEN HERO */}
          <div
            style={{
              position: 'relative',
              minHeight: '100vh',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
              padding: '84px 18px 28px 18px',
              boxSizing: 'border-box',
              color: '#ffffff',
            }}
          >
            <div
              className="hero-bg-layer"
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `linear-gradient(180deg, rgba(8, 13, 26, 0.62) 0%, rgba(154, 52, 18, 0.45) 55%, rgba(8, 13, 26, 0.94) 100%), url('/hero-bg.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: 0,
              }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 1,
                pointerEvents: 'none',
                overflow: 'hidden',
              }}
            >
              {STARS.map((star, idx) => (
                <span
                  key={idx}
                  className="star-dot"
                  style={{
                    top: star.top,
                    left: star.left,
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    animationDelay: star.delay,
                    animationDuration: star.dur,
                  }}
                />
              ))}
              <div className="horizon-glow" />
              <div className="horizon-ring" style={{ animationDelay: '0s' }} />
              <div
                className="horizon-ring"
                style={{ animationDelay: '5.3s' }}
              />
              <div
                className="horizon-ring"
                style={{ animationDelay: '10.6s' }}
              />
            </div>

            {/* CENTER BRANDING */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                maxWidth: '460px',
                width: '100%',
                marginTop: '9vh',
              }}
            >
              <h1
                className="cessation-title"
                style={{
                  position: 'relative',
                  zIndex: 2,
                  fontFamily: "'Quantico', sans-serif",
                  fontSize: 'clamp(52px, 14vw, 84px)',
                  margin: '0',
                  fontWeight: '700',
                  color: '#ffffff',
                  textShadow:
                    '0 4px 28px rgba(0, 0, 0, 0.65), 0 0 18px rgba(255, 255, 255, 0.25)',
                  lineHeight: '0.95',
                }}
              >
                GULZAR
              </h1>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  marginTop: '-10px',
                  marginBottom: '2px',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <img
                  src="/round-logo.png"
                  alt="Gulzar Emblem"
                  className="round-fest-logo"
                  onError={(e) => (e.target.style.display = 'none')}
                  style={{
                    width: '68px',
                    height: '68px',
                    objectFit: 'contain',
                    filter:
                      'drop-shadow(0 0 14px rgba(234, 88, 12, 0.45)) drop-shadow(0 4px 10px rgba(0,0,0,0.45))',
                  }}
                />
              </div>

              <div className="cessation-line" />

              <p
                className="cessation-tagline"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: 'italic',
                  fontSize: 'clamp(24px, 6vw, 32px)',
                  margin: '4px 0 8px 0',
                  fontWeight: '600',
                  letterSpacing: '1.5px',
                }}
              >
                Essence Of Cessation
              </p>

              <p
                className="cessation-actions"
                style={{
                  fontSize: '11px',
                  margin: '0',
                  color: 'rgba(255, 255, 255, 0.85)',
                  letterSpacing: '1.8px',
                  textTransform: 'uppercase',
                }}
              >
                Results Portal • ICS Academy, MANHAPPATTA
              </p>
            </div>

            {/* NAVIGATION BUTTONS AROUND THE SUN + SCROLL HINT */}
            <div
              className="cessation-actions"
              style={{
                position: 'relative',
                zIndex: 2,
                maxWidth: '420px',
                width: '100%',
                marginTop: 'auto',
                paddingTop: '24px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%',
                  gap: '16px',
                }}
              >
                <button
                  onClick={() => navigateTo('results')}
                  style={{
                    padding: '11px 16px',
                    borderRadius: '12px',
                    border: 'none',
                    backgroundColor: 'rgba(29, 78, 216, 0.9)',
                    backdropFilter: 'blur(6px)',
                    color: '#fff',
                    fontWeight: '700',
                    fontSize: '13px',
                    cursor: 'pointer',
                    boxShadow: '0 6px 18px rgba(29,78,216,0.4)',
                  }}
                >
                  🏅 Results
                </button>

                <button
                  onClick={() => navigateTo('points')}
                  style={{
                    padding: '11px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.45)',
                    backgroundColor: 'rgba(255,255,255,0.16)',
                    backdropFilter: 'blur(6px)',
                    color: '#fff',
                    fontWeight: '700',
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                >
                  👤 Individual Points
                </button>
              </div>

              <div
                style={{
                  marginTop: '42px',
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <button
                  onClick={() => navigateTo('leaderboard')}
                  style={{
                    padding: '12px 26px',
                    borderRadius: '12px',
                    border: 'none',
                    backgroundColor: 'rgba(234, 88, 12, 0.95)',
                    color: '#fff',
                    fontWeight: '700',
                    fontSize: '14px',
                    cursor: 'pointer',
                    boxShadow: '0 6px 20px rgba(234,88,12,0.45)',
                  }}
                >
                  📊 Leaderboard
                </button>
              </div>

              <div
                className="scroll-indicator"
                style={{
                  marginTop: '24px',
                  fontSize: '11px',
                  letterSpacing: '2px',
                  color: 'rgba(255,255,255,0.65)',
                  textTransform: 'uppercase',
                }}
              >
                Scroll ↓
              </div>
            </div>
          </div>

          {/* SECTION 2: ABOUT / ESSENCE OF CESSATION (SCROLL-ILLUMINATED CENTERED EDITORIAL FLOW) */}
          <section
            ref={aboutRef}
            style={{
              position: 'relative',
              padding: '86px 22px 92px 22px',
              backgroundColor: '#0b1324',
              backgroundImage: `linear-gradient(180deg, rgba(8, 13, 26, 0.85) 0%, rgba(8, 13, 26, 0.38) 12%, rgba(8, 13, 26, 0.42) 88%, rgba(15, 23, 42, 0.95) 100%), url('/about-bg.jpg'), url('/about-bg.png'), url('/about-bg.jpeg'), url('/about-bg.webp')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                maxWidth: '560px',
                margin: '0 auto',
                position: 'relative',
                zIndex: 1,
              }}
            >
              <p
                style={{
                  fontSize: '11px',
                  letterSpacing: '3px',
                  color: '#fb923c',
                  textTransform: 'uppercase',
                  fontWeight: '700',
                  margin: '0 0 6px 0',
                }}
              >
                GULZAR '27 • Concept Note
              </p>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: 'italic',
                  fontSize: 'clamp(28px, 7vw, 38px)',
                  margin: '0 0 32px 0',
                  color: '#ffffff',
                  letterSpacing: '1px',
                  textShadow: '0 2px 14px rgba(0, 0, 0, 0.6)',
                }}
              >
                Essence Of Cessation
              </h2>

              {/* CENTERED CONTINUOUS FLOW WITH SCROLL-SCRUBBED LINE-BY-LINE ILLUMINATION */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '24px',
                  textAlign: 'center',
                }}
              >
                {FULL_THEME_SECTIONS.map((sec, sIdx) => {
                  const chunks = splitIntoChunks(sec.text);
                  return (
                    <div key={sIdx} style={{ width: '100%' }}>
                      {sec.lead && (
                        <p
                          style={{
                            margin: '0 0 10px 0',
                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                            fontSize: 'clamp(18px, 4.5vw, 21px)',
                            color: '#fed7aa',
                            fontWeight: '600',
                            letterSpacing: '0.4px',
                            textShadow: '0 2px 10px rgba(0,0,0,0.65)',
                          }}
                        >
                          {sec.lead}
                        </p>
                      )}

                      {sec.arabic && (
                        <div
                          ref={(el) => {
                            quoteBoxRefs.current[sIdx] = el;
                          }}
                          style={{
                            padding: '16px 18px',
                            margin: '6px auto 18px auto',
                            maxWidth: '500px',
                            borderRadius: '14px',
                            background: 'rgba(8, 13, 26, 0.55)',
                            borderTop: '1px solid rgba(251, 146, 60, 0.45)',
                            borderBottom: '1px solid rgba(251, 146, 60, 0.45)',
                            backdropFilter: 'blur(6px)',
                            textAlign: 'center',
                            opacity: 0.28,
                            transition: 'opacity 0.15s linear',
                          }}
                        >
                          <p
                            dir="rtl"
                            style={{
                              margin: '0 0 8px 0',
                              fontFamily: "'Amiri', serif",
                              fontSize: 'clamp(21px, 5.5vw, 25px)',
                              lineHeight: '1.85',
                              color: '#ffffff',
                            }}
                          >
                            {sec.arabic}
                          </p>
                          <p
                            style={{
                              margin: 0,
                              fontFamily:
                                "'Cormorant Garamond', Georgia, serif",
                              fontSize: 'clamp(16px, 4.2vw, 18px)',
                              fontStyle: 'italic',
                              color: '#fed7aa',
                              lineHeight: '1.5',
                            }}
                          >
                            {sec.translation}
                          </p>
                        </div>
                      )}

                      <p
                        style={{
                          margin: 0,
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: 'clamp(19px, 4.8vw, 23px)',
                          lineHeight: '1.65',
                          fontWeight: '600',
                          textAlign: 'center',
                          textShadow: '0 2px 12px rgba(0, 0, 0, 0.75)',
                        }}
                      >
                        {chunks.map((chunk, cIdx) => {
                          const idx = phraseCounter++;
                          return (
                            <span
                              key={cIdx}
                              ref={(el) => {
                                phraseRefs.current[idx] = el;
                              }}
                              style={{
                                color: 'rgba(255, 255, 255, 0.24)',
                                transition: 'color 0.12s linear',
                              }}
                            >
                              {chunk}
                            </span>
                          );
                        })}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 3: ANIMATED COUNT-UP STATS */}
          <section
            ref={statsRef}
            style={{
              padding: '56px 20px',
              background: '#0f172a',
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div style={{ maxWidth: '560px', margin: '0 auto' }}>
              <p
                style={{
                  textAlign: 'center',
                  fontSize: '11px',
                  letterSpacing: '3px',
                  color: '#93c5fd',
                  textTransform: 'uppercase',
                  fontWeight: '700',
                  margin: '0 0 24px 0',
                }}
              >
                Gulzar In Numbers
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
                  gap: '12px',
                }}
              >
                {FEST_STATS.map((stat, idx) => (
                  <StatCounter
                    key={idx}
                    target={stat.target}
                    suffix={stat.suffix}
                    label={stat.label}
                    started={statsVisible}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 4: FEST DATES (JANUARY 1, 2, 3) */}
          <section
            ref={datesRef}
            style={{
              padding: '64px 20px',
              background: 'linear-gradient(180deg, #0f172a 0%, #0b1120 100%)',
              textAlign: 'center',
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div style={{ maxWidth: '480px', margin: '0 auto' }}>
              <p
                style={{
                  fontSize: '11px',
                  letterSpacing: '3px',
                  color: '#fb923c',
                  textTransform: 'uppercase',
                  fontWeight: '700',
                  margin: '0 0 8px 0',
                }}
              >
                Save The Dates
              </p>
              <h2
                style={{
                  fontFamily: "'Quantico', sans-serif",
                  fontSize: '24px',
                  letterSpacing: '3px',
                  margin: '0 0 26px 0',
                  color: '#ffffff',
                }}
              >
                JANUARY 2027
              </h2>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '14px',
                  flexWrap: 'wrap',
                }}
              >
                {[
                  { day: '01', label: 'DAY 1' },
                  { day: '02', label: 'DAY 2' },
                  { day: '03', label: 'DAY 3' },
                ].map((d, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '50%',
                      background:
                        'radial-gradient(circle at 30% 30%, rgba(234, 88, 12, 0.35), rgba(29, 78, 216, 0.22))',
                      border: '1.5px solid rgba(255, 255, 255, 0.25)',
                      backdropFilter: 'blur(8px)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 10px 26px rgba(0, 0, 0, 0.35)',
                      opacity: datesVisible ? 1 : 0,
                      transform: datesVisible ? 'scale(1)' : 'scale(0.82)',
                      transition: `all 0.7s ease ${idx * 0.18}s`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Quantico', sans-serif",
                        fontSize: '28px',
                        fontWeight: '700',
                        color: '#ffffff',
                        lineHeight: 1,
                      }}
                    >
                      {d.day}
                    </span>
                    <span
                      style={{
                        fontSize: '10px',
                        letterSpacing: '1.5px',
                        color: '#fed7aa',
                        marginTop: '4px',
                        fontWeight: '700',
                      }}
                    >
                      {d.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 5: PROFESSIONAL FOOTER (LOGOS, ADDRESS, INSTAGRAM & YOUTUBE) */}
          <footer
            style={{
              padding: '52px 20px 26px 20px',
              background: '#060a14',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              textAlign: 'center',
            }}
          >
            <div style={{ maxWidth: '460px', margin: '0 auto' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '14px',
                  marginBottom: '16px',
                }}
              >
                <img
                  src="/fest-logo.png"
                  alt="Gulzar"
                  onError={(e) => (e.target.style.display = 'none')}
                  style={{
                    height: '48px',
                    width: '48px',
                    objectFit: 'contain',
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    padding: '4px',
                  }}
                />
                <img
                  src="/academy-logo.png"
                  alt="ICS Academy"
                  onError={(e) => (e.target.style.display = 'none')}
                  style={{
                    height: '48px',
                    width: '48px',
                    objectFit: 'contain',
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    padding: '4px',
                  }}
                />
              </div>

              <h3
                style={{
                  fontFamily: "'Quantico', sans-serif",
                  fontSize: '22px',
                  letterSpacing: '3px',
                  margin: '0 0 6px 0',
                  color: '#ffffff',
                }}
              >
                GULZAR
              </h3>
              <p
                style={{
                  fontSize: '13px',
                  color: 'rgba(255, 255, 255, 0.78)',
                  margin: '0 0 22px 0',
                  lineHeight: '1.6',
                }}
              >
                ICS Academy, Manhappatta,
                <br />
                Manjeri, Malappuram Dist, Kerala
              </p>

              {/* SOCIAL MEDIA ICONS (INSTAGRAM & YOUTUBE ONLY) */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '16px',
                  marginBottom: '28px',
                }}
              >
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="social-btn"
                >
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="social-btn"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                  </svg>
                </a>
              </div>
            </div>
          </footer>

          {/* FLOATING THEME SONG BUTTON (SHOWS FROM THEME NOTE ONWARDS) */}
          <button
            onClick={toggleThemeSong}
            style={{
              position: 'fixed',
              bottom: '18px',
              left: '16px',
              zIndex: 90,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '9px 14px',
              borderRadius: '999px',
              background: isPlayingSong
                ? 'rgba(234, 88, 12, 0.92)'
                : 'rgba(15, 23, 42, 0.78)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              backdropFilter: 'blur(8px)',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: '600',
              cursor: showSongButton ? 'pointer' : 'default',
              boxShadow: '0 6px 20px rgba(0,0,0,0.35)',
              opacity: showSongButton ? 1 : 0,
              transform: showSongButton ? 'translateY(0)' : 'translateY(16px)',
              pointerEvents: showSongButton ? 'auto' : 'none',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
            }}
          >
            <span>{isPlayingSong ? '⏸' : '▶'}</span>
            <span>{isPlayingSong ? 'Playing Theme' : 'Theme Song'}</span>
          </button>
        </div>
      )}

      {/* SUB-PAGES & ADMIN CONTAINER */}
      {!isHomeView && (
        <div
          onClick={() => menuOpen && setMenuOpen(false)}
          style={{ padding: '76px 12px 20px 12px' }}
        >
          {/* LEADERBOARD PAGE */}
          {!showAdmin && activePage === 'leaderboard' && (
            <div
              style={{ ...cardStyle, borderTop: `4px solid ${theme.primary}` }}
            >
              <h2
                style={{
                  textAlign: 'center',
                  color: theme.text,
                  marginTop: 0,
                  fontSize: '20px',
                }}
              >
                Team Leaderboard 🏆
              </h2>

              {leaderboardTitle && isLeaderboardVisible && (
                <p
                  style={{
                    textAlign: 'center',
                    color: theme.primary,
                    fontWeight: 'bold',
                    fontSize: '13px',
                    margin: '8px 0 14px 0',
                    backgroundColor: theme.goldBg,
                    padding: '8px',
                    borderRadius: '8px',
                  }}
                >
                  {leaderboardTitle}
                </p>
              )}

              {isLeaderboardVisible ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    marginTop: '12px',
                  }}
                >
                  {publicLeaderboard.length === 0 ? (
                    <p
                      style={{
                        textAlign: 'center',
                        color: theme.subtext,
                        fontWeight: '600',
                      }}
                    >
                      Result Coming Soon
                    </p>
                  ) : (
                    publicLeaderboard.map((team, index) => (
                      <div
                        key={index}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '14px 16px',
                          backgroundColor:
                            index === 0 ? theme.goldBg : theme.listBg,
                          border:
                            index === 0
                              ? `2px solid ${theme.primary}`
                              : `1px solid ${theme.listBorder}`,
                          borderRadius: '12px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '16px',
                            fontWeight: index === 0 ? '800' : '600',
                            color: index === 0 ? theme.primary : theme.text,
                          }}
                        >
                          {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}{' '}
                          {team.team}
                        </span>
                        <span
                          style={{
                            fontSize: '18px',
                            fontWeight: '800',
                            color: '#fff',
                            backgroundColor:
                              index === 0 ? theme.primary : theme.secondary,
                            padding: '4px 14px',
                            borderRadius: '20px',
                          }}
                        >
                          {team.score}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div
                  style={{
                    marginTop: '16px',
                    padding: '20px',
                    backgroundColor: isDarkMode ? '#2a0a0a' : '#fef2f2',
                    border: '2px dashed #ef4444',
                    borderRadius: '12px',
                    color: '#ef4444',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  <span
                    style={{
                      fontSize: '28px',
                      display: 'block',
                      marginBottom: '8px',
                    }}
                  >
                    🔒
                  </span>
                  Result Coming Soon
                </div>
              )}
            </div>
          )}

          {/* RESULTS PAGE */}
          {!showAdmin && activePage === 'results' && (
            <div style={cardStyle}>
              <h2
                style={{
                  textAlign: 'center',
                  color: theme.text,
                  marginTop: 0,
                  fontSize: '20px',
                }}
              >
                Check Results 🏅
              </h2>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setEventName('');
                }}
                style={{ ...inputStyle, marginBottom: '12px' }}
              >
                <option value="">-- Select Category --</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                list="search-event-list"
                type="text"
                placeholder="Search & Select Event"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                disabled={!category}
                style={{ ...inputStyle, marginBottom: '12px' }}
              />
              <button
                onClick={handleResultSearch}
                style={{
                  ...btnStyle,
                  backgroundColor: theme.secondary,
                  marginBottom: '12px',
                }}
              >
                🔍 Search Result
              </button>

              {displayResult === 'Not Found' && (
                <p
                  style={{
                    color: '#ef4444',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    backgroundColor: isDarkMode ? '#3d1010' : '#fef2f2',
                    padding: '10px',
                    borderRadius: '8px',
                  }}
                >
                  Result Coming Soon
                </p>
              )}
              {displayResult !== null && displayResult !== 'Not Found' && (
                <div
                  style={{
                    textAlign: 'left',
                    backgroundColor: theme.accentBg,
                    padding: '18px',
                    borderRadius: '12px',
                    marginTop: '12px',
                    border: `1px solid ${theme.accentBorder}`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px',
                      marginBottom: '8px',
                    }}
                  >
                    {displayResult.resultNumber && (
                      <span
                        style={{
                          backgroundColor: theme.primary,
                          color: 'white',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontSize: '11px',
                          fontWeight: 'bold',
                        }}
                      >
                        RESULT NO: {displayResult.resultNumber}
                      </span>
                    )}
                    {displayResult.eventType && (
                      <span
                        style={{
                          backgroundColor: theme.secondary,
                          color: 'white',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontSize: '11px',
                          fontWeight: 'bold',
                        }}
                      >
                        {displayResult.eventType}
                      </span>
                    )}
                    {displayResult.isGroupEvent && (
                      <span
                        style={{
                          backgroundColor: '#7c3aed',
                          color: 'white',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontSize: '11px',
                          fontWeight: 'bold',
                        }}
                      >
                        Group Event
                      </span>
                    )}
                  </div>
                  <h3
                    style={{
                      margin: '0 0 12px 0',
                      color: isDarkMode ? '#93c5fd' : '#1e3a8a',
                      fontSize: '18px',
                      borderBottom: `1px solid ${theme.accentBorder}`,
                      paddingBottom: '8px',
                    }}
                  >
                    {displayResult.event}
                  </h3>
                  <p
                    style={{
                      fontSize: '14px',
                      margin: '10px 0',
                      lineHeight: '1.6',
                    }}
                  >
                    🥇 <b>1st:</b>
                    <br />
                    <span style={{ color: theme.primary, fontWeight: '700' }}>
                      {displayResult.first}
                    </span>
                  </p>
                  {displayResult.second && (
                    <p
                      style={{
                        fontSize: '14px',
                        margin: '10px 0',
                        lineHeight: '1.6',
                      }}
                    >
                      🥈 <b>2nd:</b>
                      <br />
                      <span style={{ fontWeight: '600' }}>
                        {displayResult.second}
                      </span>
                    </p>
                  )}
                  {displayResult.third && (
                    <p
                      style={{
                        fontSize: '14px',
                        margin: '10px 0',
                        lineHeight: '1.6',
                      }}
                    >
                      🥉 <b>3rd:</b>
                      <br />
                      <span style={{ color: theme.subtext, fontWeight: '600' }}>
                        {displayResult.third}
                      </span>
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* INDIVIDUAL POINTS PAGE */}
          {!showAdmin && activePage === 'points' && (
            <div style={cardStyle}>
              <h2
                style={{
                  textAlign: 'center',
                  color: theme.text,
                  marginTop: 0,
                  fontSize: '20px',
                }}
              >
                Student Point Search 👤
              </h2>
              <button
                onClick={() => setShowScanner(!showScanner)}
                style={{
                  ...btnStyle,
                  backgroundColor: '#7c3aed',
                  marginBottom: '12px',
                }}
              >
                {showScanner ? 'Close Scanner ❌' : 'Scan QR Code 📷'}
              </button>
              {showScanner && (
                <div
                  style={{
                    marginBottom: '12px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: '2px solid #7c3aed',
                  }}
                >
                  <Scanner
                    onResult={(text) => {
                      setChestNumber(text);
                      setShowScanner(false);
                      handlePointSearch(text);
                    }}
                    onError={(error) => console.log(error?.message)}
                  />
                </div>
              )}
              <input
                type="text"
                placeholder="Enter Chest Number (eg: 101)"
                value={chestNumber}
                onChange={(e) => setChestNumber(e.target.value)}
                style={{ ...inputStyle, marginBottom: '12px' }}
              />
              <button
                onClick={() => handlePointSearch(chestNumber)}
                style={{
                  ...btnStyle,
                  backgroundColor: theme.primary,
                  marginBottom: '12px',
                }}
              >
                View Points
              </button>

              {displayPoint === 'Not Found' && (
                <p
                  style={{
                    color: '#ef4444',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    backgroundColor: isDarkMode ? '#3d1010' : '#fef2f2',
                    padding: '10px',
                    borderRadius: '8px',
                  }}
                >
                  Chest number not found
                </p>
              )}
              {displayPoint !== null && displayPoint !== 'Not Found' && (
                <div
                  style={{
                    textAlign: 'center',
                    backgroundColor: theme.accentBg,
                    padding: '18px',
                    borderRadius: '12px',
                    marginTop: '12px',
                    border: `1px solid ${theme.accentBorder}`,
                  }}
                >
                  <p
                    style={{
                      fontSize: '18px',
                      margin: '4px 0',
                      fontWeight: '800',
                    }}
                  >
                    {displayPoint.name}
                  </p>
                  <p
                    style={{
                      fontSize: '14px',
                      margin: '4px 0',
                      color: theme.subtext,
                    }}
                  >
                    {displayPoint.team}
                  </p>
                  {displayPoint.category && (
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '12px',
                        margin: '4px 0',
                        color: '#fff',
                        backgroundColor: theme.primary,
                        padding: '2px 10px',
                        borderRadius: '12px',
                        fontWeight: 'bold',
                      }}
                    >
                      {displayPoint.category}
                    </span>
                  )}

                  <div
                    style={{
                      marginTop: '14px',
                      textAlign: 'left',
                      backgroundColor: theme.cardBg,
                      padding: '14px',
                      borderRadius: '10px',
                      border: `1px solid ${theme.cardBorder}`,
                    }}
                  >
                    <h4 style={{ margin: '0 0 8px 0', fontSize: '14px' }}>
                      Point Details:
                    </h4>
                    {displayPoint.details.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '13px',
                          padding: '6px 0',
                          borderBottom: `1px solid ${theme.cardBorder}`,
                        }}
                      >
                        <span>
                          {item.event}{' '}
                          {item.grade && (
                            <b style={{ color: theme.secondary }}>
                              ({item.grade})
                            </b>
                          )}
                          {item.isGroup && (
                            <span
                              style={{ fontSize: '11px', color: theme.primary }}
                            >
                              {' '}
                              (Group)
                            </span>
                          )}
                        </span>
                        <span
                          style={{
                            fontWeight: 'bold',
                            color: item.isGroup ? theme.subtext : '#10b981',
                          }}
                        >
                          {item.isGroup ? 'Team Only' : `+${item.points}`}
                        </span>
                      </div>
                    ))}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '16px',
                        paddingTop: '10px',
                        marginTop: '6px',
                        borderTop: `2px solid ${theme.primary}`,
                        fontWeight: '800',
                      }}
                    >
                      <span>Total Individual Points:</span>
                      <span style={{ color: theme.primary }}>
                        {displayPoint.points}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ADMIN PANEL */}
          {showAdmin && (
            <div style={{ ...cardStyle, border: `2px solid ${theme.primary}` }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '16px',
                  paddingBottom: '14px',
                  borderBottom: `1px solid ${theme.cardBorder}`,
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                <h2
                  style={{ color: theme.primary, margin: 0, fontSize: '18px' }}
                >
                  {adminTab === 'leaderboard' && '📊 Leaderboard Control'}
                  {adminTab === 'results' && '📝 Add & Edit Results'}
                  {adminTab === 'registration' && '👥 Registration'}
                  {adminTab === 'print' && '🖨️ Print & Download'}
                </h2>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <button
                    onClick={handleClearPointsOnly}
                    style={{
                      backgroundColor: '#f59e0b',
                      color: 'white',
                      border: 'none',
                      padding: '6px 9px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '11px',
                      fontWeight: 'bold',
                    }}
                  >
                    Reset Pts
                  </button>
                  <button
                    onClick={handleResetDatabase}
                    style={{
                      backgroundColor: '#ef4444',
                      color: 'white',
                      border: 'none',
                      padding: '6px 9px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '11px',
                      fontWeight: 'bold',
                    }}
                  >
                    Clear ALL
                  </button>
                  <button
                    onClick={() => setShowAdmin(false)}
                    style={{
                      backgroundColor: '#64748b',
                      color: 'white',
                      border: 'none',
                      padding: '6px 10px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '11px',
                      fontWeight: 'bold',
                    }}
                  >
                    Close ❌
                  </button>
                </div>
              </div>

              {/* TAB 1: LEADERBOARD CONTROL + CUSTOM POINTS + CHAMPIONS */}
              {adminTab === 'leaderboard' && (
                <>
                  <div
                    style={{
                      marginBottom: '20px',
                      paddingBottom: '20px',
                      borderBottom: `1px solid ${theme.cardBorder}`,
                    }}
                  >
                    <h3 style={{ marginTop: 0, fontSize: '16px' }}>
                      🔒 Publish & Visibility
                    </h3>
                    <div
                      style={{
                        marginBottom: '12px',
                        backgroundColor: theme.accentBg,
                        padding: '14px',
                        borderRadius: '12px',
                        border: `1px solid ${theme.accentBorder}`,
                      }}
                    >
                      <input
                        type="text"
                        placeholder="Title (eg: After 10 Results...)"
                        value={adminTitleInput}
                        onChange={(e) => setAdminTitleInput(e.target.value)}
                        style={{ ...inputStyle, marginBottom: '10px' }}
                      />
                      <button
                        onClick={handlePublishLeaderboard}
                        style={{
                          ...btnStyle,
                          backgroundColor: '#10b981',
                          marginBottom: '8px',
                        }}
                      >
                        🚀 Publish Live Scores to Public
                      </button>
                      <button
                        onClick={async () =>
                          await setDoc(
                            doc(db, 'settings', 'config'),
                            { showLeaderboard: !isLeaderboardVisible },
                            { merge: true }
                          )
                        }
                        style={{
                          ...btnStyle,
                          backgroundColor: isLeaderboardVisible
                            ? '#f59e0b'
                            : theme.secondary,
                        }}
                      >
                        {isLeaderboardVisible
                          ? 'Hide Leaderboard 🙈'
                          : 'Show Leaderboard 👁️'}
                      </button>
                    </div>
                    <div
                      style={{
                        backgroundColor: theme.inputBg,
                        padding: '12px',
                        borderRadius: '10px',
                        border: `1px dashed ${theme.primary}`,
                      }}
                    >
                      <p
                        style={{
                          margin: '0 0 8px 0',
                          fontWeight: 'bold',
                          color: theme.primary,
                          fontSize: '13px',
                        }}
                      >
                        Live Admin Scores (Hidden):
                      </p>
                      {leaderboard.length === 0 ? (
                        <p
                          style={{
                            fontSize: '12px',
                            color: theme.subtext,
                            margin: 0,
                          }}
                        >
                          No points yet.
                        </p>
                      ) : (
                        leaderboard.map((team, index) => (
                          <div
                            key={index}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              fontSize: '14px',
                              padding: '6px 0',
                              borderBottom: `1px solid ${theme.cardBorder}`,
                            }}
                          >
                            <span>
                              {index + 1}. {team.team}
                            </span>
                            <span
                              style={{
                                fontWeight: 'bold',
                                color: theme.primary,
                              }}
                            >
                              {team.score} Pts
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div
                    style={{
                      marginBottom: '20px',
                      paddingBottom: '20px',
                      borderBottom: `1px solid ${theme.cardBorder}`,
                    }}
                  >
                    <h3 style={{ marginTop: 0, fontSize: '16px' }}>
                      🌟 Add Custom Team Points
                    </h3>
                    <select
                      value={customTeam}
                      onChange={(e) => setCustomTeam(e.target.value)}
                      style={{ ...inputStyle, marginBottom: '8px' }}
                    >
                      <option value="">-- Select Team --</option>
                      {uniqueTeams.map((t, i) => (
                        <option key={i} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <div
                      style={{
                        display: 'flex',
                        gap: '8px',
                        marginBottom: '8px',
                      }}
                    >
                      <input
                        type="number"
                        placeholder="Points"
                        value={customPoints}
                        onChange={(e) => setCustomPoints(e.target.value)}
                        style={{ ...inputStyle, width: '45%' }}
                      />
                      <input
                        type="text"
                        placeholder="Reason (Optional)"
                        value={customReason}
                        onChange={(e) => setCustomReason(e.target.value)}
                        style={{ ...inputStyle, width: '55%' }}
                      />
                    </div>
                    <button
                      onClick={handleAddCustomPoints}
                      style={{ ...btnStyle, backgroundColor: '#7c3aed' }}
                    >
                      Add Custom Points
                    </button>
                  </div>

                  <div>
                    <h3 style={{ marginTop: 0, fontSize: '16px' }}>
                      👑 Champions (Kala & Sarga Prathibha)
                    </h3>
                    <div
                      style={{
                        display: 'flex',
                        gap: '8px',
                        marginBottom: '12px',
                      }}
                    >
                      <button
                        onClick={() => {
                          setChampionTab('kala');
                          setExpandedTopStudent(null);
                        }}
                        style={{
                          ...btnStyle,
                          backgroundColor:
                            championTab === 'kala' ? theme.primary : '#64748b',
                          padding: '10px',
                          fontSize: '13px',
                        }}
                      >
                        🏆 കലാപ്രതിഭ
                      </button>
                      <button
                        onClick={() => {
                          setChampionTab('sarga');
                          setExpandedTopStudent(null);
                        }}
                        style={{
                          ...btnStyle,
                          backgroundColor:
                            championTab === 'sarga'
                              ? theme.secondary
                              : '#64748b',
                          padding: '10px',
                          fontSize: '13px',
                        }}
                      >
                        ✍️ സർഗപ്രതിഭ
                      </button>
                    </div>
                    <p
                      style={{
                        fontSize: '11px',
                        color: theme.subtext,
                        marginTop: 0,
                        marginBottom: '10px',
                      }}
                    >
                      {championTab === 'kala'
                        ? 'Stage + Off-Stage (General ഉൾപ്പെടെ) വ്യക്തിഗത ഇനങ്ങൾ; ഏതെങ്കിലും ഒരു സ്റ്റേജ് ഇനത്തിൽ A അല്ലെങ്കിൽ A+ നിർബന്ധം. (ഗ്രൂപ്പ് ഇനങ്ങൾ ഒഴിവാക്കി).'
                        : 'Off-Stage (General ഉൾപ്പെടെ) വ്യക്തിഗത ഇനങ്ങളിൽ ഏറ്റവും കൂടുതൽ പോയിന്റ്. (ഗ്രൂപ്പ് ഇനങ്ങൾ ഒഴിവാക്കി).'}
                    </p>
                    <select
                      value={topStudentsCat}
                      onChange={(e) => {
                        setTopStudentsCat(e.target.value);
                        setExpandedTopStudent(null);
                      }}
                      style={{ ...inputStyle, marginBottom: '12px' }}
                    >
                      <option value="All">All Categories (Overall)</option>
                      {CATEGORIES.filter((c) => c !== 'General').map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>

                    <div
                      style={{
                        backgroundColor: theme.inputBg,
                        padding: '14px',
                        borderRadius: '10px',
                        border: `1px solid ${theme.inputBorder}`,
                      }}
                    >
                      {activeChampionList.length === 0 ? (
                        <p
                          style={{
                            textAlign: 'center',
                            color: theme.subtext,
                            margin: 0,
                            fontSize: '13px',
                          }}
                        >
                          അർഹരായ വിദ്യാർത്ഥികൾ ഇല്ല.
                        </p>
                      ) : (
                        activeChampionList.map((student, index) => (
                          <div
                            key={index}
                            style={{
                              borderBottom:
                                index < activeChampionList.length - 1
                                  ? `1px dashed ${theme.inputBorder}`
                                  : 'none',
                              marginBottom: '10px',
                              paddingBottom: '10px',
                            }}
                          >
                            <div
                              onClick={() =>
                                setExpandedTopStudent(
                                  expandedTopStudent === student.chestNumber
                                    ? null
                                    : student.chestNumber
                                )
                              }
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                cursor: 'pointer',
                                alignItems: 'center',
                              }}
                            >
                              <span
                                style={{
                                  fontWeight: index === 0 ? '800' : '600',
                                  fontSize: '14px',
                                }}
                              >
                                {index === 0
                                  ? championTab === 'kala'
                                    ? '🥇 കലാപ്രതിഭ'
                                    : '🥇 സർഗപ്രതിഭ'
                                  : index === 1
                                  ? '🥈 2nd'
                                  : '🥉 3rd'}{' '}
                                - {student.name}
                                <span
                                  style={{
                                    fontSize: '11px',
                                    color: theme.subtext,
                                    display: 'block',
                                  }}
                                >
                                  Chest: {student.chestNumber} •{' '}
                                  {student.category} • {student.team}
                                </span>
                              </span>
                              <span
                                style={{
                                  fontWeight: 'bold',
                                  color: '#fff',
                                  backgroundColor:
                                    index === 0
                                      ? theme.primary
                                      : theme.secondary,
                                  padding: '4px 10px',
                                  borderRadius: '12px',
                                  fontSize: '13px',
                                }}
                              >
                                {student.totalPoints} Pts{' '}
                                {expandedTopStudent === student.chestNumber
                                  ? '▼'
                                  : '▶'}
                              </span>
                            </div>
                            {expandedTopStudent === student.chestNumber && (
                              <div
                                style={{
                                  marginTop: '10px',
                                  backgroundColor: theme.cardBg,
                                  padding: '10px',
                                  borderRadius: '8px',
                                  border: `1px solid ${theme.cardBorder}`,
                                }}
                              >
                                {student.details.map((item, idx) => (
                                  <div
                                    key={idx}
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      fontSize: '12px',
                                      padding: '4px 0',
                                      borderBottom: `1px solid ${theme.cardBorder}`,
                                    }}
                                  >
                                    <span>
                                      {item.event} ({item.eventType}
                                      {item.eventCat === 'General'
                                        ? ' • General'
                                        : ''}
                                      ) {item.grade && <b>[{item.grade}]</b>}
                                    </span>
                                    <span
                                      style={{
                                        fontWeight: 'bold',
                                        color: '#10b981',
                                      }}
                                    >
                                      +{item.points}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* TAB 2: ADD & EDIT RESULTS */}
              {adminTab === 'results' && (
                <>
                  <div
                    style={{
                      marginBottom: '20px',
                      paddingBottom: '20px',
                      borderBottom: `1px solid ${theme.cardBorder}`,
                    }}
                  >
                    <h3 style={{ marginTop: 0, fontSize: '16px' }}>
                      📋 Published Results (Search / Edit)
                    </h3>
                    <input
                      type="text"
                      placeholder="🔍 Search events or result no..."
                      value={resultSearchTerm}
                      onChange={(e) => setResultSearchTerm(e.target.value)}
                      style={{ ...inputStyle, marginBottom: '10px' }}
                    />
                    <div
                      style={{
                        maxHeight: '220px',
                        overflowY: 'auto',
                        backgroundColor: theme.inputBg,
                        padding: '8px',
                        borderRadius: '10px',
                        border: `1px solid ${theme.inputBorder}`,
                      }}
                    >
                      {filteredResults.length === 0 ? (
                        <p
                          style={{
                            fontSize: '13px',
                            color: theme.subtext,
                            textAlign: 'center',
                          }}
                        >
                          No results found.
                        </p>
                      ) : (
                        filteredResults.map((r, i) => (
                          <div
                            key={i}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              padding: '8px',
                              borderBottom:
                                i < filteredResults.length - 1
                                  ? `1px solid ${theme.cardBorder}`
                                  : 'none',
                            }}
                          >
                            <div>
                              <span
                                style={{ fontWeight: 'bold', fontSize: '13px' }}
                              >
                                {r.event}
                              </span>
                              <span
                                style={{
                                  fontSize: '11px',
                                  color: theme.subtext,
                                  marginLeft: '6px',
                                }}
                              >
                                ({r.category})
                              </span>
                              {r.resultNumber && (
                                <span
                                  style={{
                                    fontSize: '10px',
                                    color: theme.primary,
                                    display: 'block',
                                  }}
                                >
                                  Result No: {r.resultNumber} •{' '}
                                  {r.eventType || 'Stage'}
                                </span>
                              )}
                            </div>
                            <button
                              onClick={() => handleEditClick(r)}
                              style={{
                                backgroundColor: theme.secondary,
                                color: 'white',
                                border: 'none',
                                padding: '6px 10px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '11px',
                                fontWeight: 'bold',
                              }}
                            >
                              Edit ✏️
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div id="add-result-form">
                    <h3 style={{ marginTop: 0, fontSize: '16px' }}>
                      ➕ Add / Edit Result & Points
                    </h3>
                    {isEditing && (
                      <div
                        style={{
                          backgroundColor: '#fef3c7',
                          padding: '10px',
                          borderRadius: '10px',
                          marginBottom: '12px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span
                          style={{
                            color: '#92400e',
                            fontSize: '12px',
                            fontWeight: 'bold',
                          }}
                        >
                          ✏️ Editing Result
                        </span>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            onClick={resetAddForm}
                            style={{
                              backgroundColor: '#64748b',
                              color: '#fff',
                              border: 'none',
                              padding: '5px 10px',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              fontSize: '11px',
                            }}
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleDeleteResult}
                            style={{
                              backgroundColor: '#ef4444',
                              color: '#fff',
                              border: 'none',
                              padding: '5px 10px',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              fontSize: '11px',
                            }}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    )}

                    <select
                      value={resCat}
                      onChange={(e) => {
                        setResCat(e.target.value);
                        if (!isEditing) setResEvent('');
                      }}
                      disabled={isEditing}
                      style={{ ...inputStyle, marginBottom: '10px' }}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <input
                      list="admin-event-list"
                      type="text"
                      placeholder="Search & Select Event"
                      value={resEvent}
                      onChange={(e) => setResEvent(e.target.value)}
                      disabled={isEditing || !resCat}
                      style={{ ...inputStyle, marginBottom: '10px' }}
                    />

                    <div
                      style={{
                        display: 'flex',
                        gap: '8px',
                        marginBottom: '12px',
                      }}
                    >
                      <input
                        type="number"
                        placeholder="Result No (eg: 10)"
                        value={resNumber}
                        onChange={(e) => setResNumber(e.target.value)}
                        style={{ ...inputStyle, width: '50%' }}
                      />
                      <select
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        style={{ ...inputStyle, width: '50%' }}
                      >
                        <option value="Stage">🎤 Stage Event</option>
                        <option value="Off-Stage">✍️ Off-Stage Event</option>
                      </select>
                    </div>

                    <div
                      style={{
                        backgroundColor: theme.goldBg,
                        padding: '10px',
                        borderRadius: '10px',
                        marginBottom: '14px',
                        border: `1px solid ${theme.primary}`,
                      }}
                    >
                      <label
                        style={{
                          fontWeight: 'bold',
                          color: theme.primary,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          cursor: 'pointer',
                          fontSize: '13px',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isGroupEvent}
                          onChange={(e) => setIsGroupEvent(e.target.checked)}
                          style={{ transform: 'scale(1.2)' }}
                        />
                        This is a Group Event (Team score only)
                      </label>
                    </div>

                    {renderWinnerInputs(
                      firstWinners,
                      1,
                      '🥇 1st Place',
                      '#ea580c',
                      isDarkMode ? '#2a1610' : '#fff7ed'
                    )}
                    {renderWinnerInputs(
                      secondWinners,
                      2,
                      '🥈 2nd Place',
                      '#1d4ed8',
                      isDarkMode ? '#172554' : '#eff6ff'
                    )}
                    {renderWinnerInputs(
                      thirdWinners,
                      3,
                      '🥉 3rd Place',
                      '#10b981',
                      isDarkMode ? '#064e3b' : '#ecfdf5'
                    )}
                    {renderWinnerInputs(
                      otherParticipants,
                      4,
                      '🌟 Other Grade Points (Hidden)',
                      '#64748b',
                      theme.inputBg
                    )}

                    <button
                      onClick={handleAddResult}
                      disabled={isSaving}
                      style={{
                        ...btnStyle,
                        backgroundColor: isSaving
                          ? '#94a3b8'
                          : isEditing
                          ? '#10b981'
                          : theme.primary,
                        cursor: isSaving ? 'not-allowed' : 'pointer',
                      }}
                    >
                      {isSaving
                        ? 'Saving... ⏳'
                        : isEditing
                        ? 'Update Result & Points ✅'
                        : 'Save Result & All Points 💾'}
                    </button>
                  </div>
                </>
              )}

              {/* TAB 3: REGISTRATION */}
              {adminTab === 'registration' && (
                <>
                  <div
                    style={{
                      marginBottom: '22px',
                      paddingBottom: '20px',
                      borderBottom: `1px solid ${theme.cardBorder}`,
                    }}
                  >
                    <h3 style={{ marginTop: 0, fontSize: '16px' }}>
                      👤 Student Registration (Bulk)
                    </h3>
                    <p
                      style={{
                        fontSize: '12px',
                        color: theme.subtext,
                        marginTop: 0,
                      }}
                    >
                      Format: ChestNo, Name, Category, Team
                    </p>
                    <textarea
                      rows="4"
                      placeholder="101, Ali, Nova, Qasi Alba"
                      value={bulkData}
                      onChange={(e) => setBulkData(e.target.value)}
                      style={{ ...inputStyle, marginBottom: '10px' }}
                    />
                    <button
                      onClick={handleBulkRegister}
                      style={{ ...btnStyle, backgroundColor: '#0d9488' }}
                    >
                      Save Students 💾
                    </button>
                  </div>

                  <div>
                    <h3 style={{ marginTop: 0, fontSize: '16px' }}>
                      🎯 Event Registration (Bulk)
                    </h3>
                    <div
                      style={{
                        display: 'flex',
                        gap: '8px',
                        marginBottom: '10px',
                      }}
                    >
                      <select
                        value={bulkEventCat}
                        onChange={(e) => setBulkEventCat(e.target.value)}
                        style={{ ...inputStyle, width: '55%' }}
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={handleClearEvents}
                        style={{
                          backgroundColor: '#f59e0b',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          width: '45%',
                        }}
                      >
                        Clear Events 🧹
                      </button>
                    </div>
                    <textarea
                      rows="4"
                      placeholder="Events: Qiraat, Speech, Essay..."
                      value={bulkEventsData}
                      onChange={(e) => setBulkEventsData(e.target.value)}
                      style={{ ...inputStyle, marginBottom: '10px' }}
                    />
                    <button
                      onClick={handleBulkAddEvents}
                      style={{ ...btnStyle, backgroundColor: theme.secondary }}
                    >
                      Save Events 💾
                    </button>
                  </div>
                </>
              )}

              {/* TAB 4: PRINT & DOWNLOAD */}
              {adminTab === 'print' && (
                <div>
                  <h3 style={{ marginTop: 0, fontSize: '16px' }}>
                    🖨️ Print Category Results
                  </h3>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <select
                      value={printCategory}
                      onChange={(e) => setPrintCategory(e.target.value)}
                      style={{ ...inputStyle, width: '68%' }}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => window.print()}
                      style={{
                        ...btnStyle,
                        backgroundColor: theme.secondary,
                        width: '32%',
                        padding: '10px',
                      }}
                    >
                      Print 🖨️
                    </button>
                  </div>
                  <div
                    id="print-section"
                    style={{
                      backgroundColor: theme.inputBg,
                      padding: '16px',
                      borderRadius: '10px',
                      border: `1px solid ${theme.inputBorder}`,
                      marginTop: '14px',
                    }}
                  >
                    <h2
                      style={{
                        textAlign: 'center',
                        textDecoration: 'underline',
                        marginTop: 0,
                        fontSize: '18px',
                      }}
                    >
                      Gulzar Results • {printCategory}
                    </h2>
                    {printResultsList.length === 0 ? (
                      <p
                        style={{
                          textAlign: 'center',
                          color: theme.subtext,
                          fontSize: '13px',
                        }}
                      >
                        No results found.
                      </p>
                    ) : (
                      printResultsList.map((r, i) => (
                        <div
                          key={i}
                          style={{
                            marginBottom: '12px',
                            paddingBottom: '10px',
                            borderBottom: '1px dashed #94a3b8',
                          }}
                        >
                          <h4 style={{ margin: '0 0 6px 0' }}>
                            {i + 1}. {r.event}{' '}
                            {r.resultNumber ? `(No: ${r.resultNumber})` : ''}{' '}
                            {r.eventType ? `[${r.eventType}]` : ''}
                          </h4>
                          <p style={{ margin: '3px 0', fontSize: '13px' }}>
                            <b>🥇 1st:</b>{' '}
                            {r.rawWinners
                              ? formatPrintWinner(r.rawWinners.first)
                              : r.first || '-'}
                          </p>
                          {(r.rawWinners?.second?.some(
                            (w) => w.chest.trim() !== ''
                          ) ||
                            (!r.rawWinners && r.second)) && (
                            <p style={{ margin: '3px 0', fontSize: '13px' }}>
                              <b>🥈 2nd:</b>{' '}
                              {r.rawWinners
                                ? formatPrintWinner(r.rawWinners.second)
                                : r.second}
                            </p>
                          )}
                          {(r.rawWinners?.third?.some(
                            (w) => w.chest.trim() !== ''
                          ) ||
                            (!r.rawWinners && r.third)) && (
                            <p style={{ margin: '3px 0', fontSize: '13px' }}>
                              <b>🥉 3rd:</b>{' '}
                              {r.rawWinners
                                ? formatPrintWinner(r.rawWinners.third)
                                : r.third}
                            </p>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* VERY BOTTOM ADMIN ACCESS FOOTER */}
      <div
        onClick={handleAdminLogin}
        style={{
          textAlign: 'center',
          padding: '18px 16px 26px 16px',
          color: isHomeView ? 'rgba(255,255,255,0.55)' : theme.subtext,
          backgroundColor: isHomeView ? '#060a14' : 'transparent',
          borderTop: isHomeView ? '1px solid rgba(255,255,255,0.06)' : 'none',
          fontSize: '12px',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        © 2027 Gulzar Committee • ICS Academy 🔒
      </div>
    </div>
  );
}
