import {
  collection, doc, addDoc, setDoc, getDoc, getDocs, updateDoc, deleteDoc,
  query, where, orderBy, limit
} from 'firebase/firestore';
import { db } from '../firebase';

// ==================== USER PROFILE ====================

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function updateUserProfile(uid, data) {
  await updateDoc(doc(db, 'users', uid), { ...data, updatedAt: new Date().toISOString() });
}

// ==================== ASSESSMENTS ====================

export async function saveAssessment(uid, answers, sliderValues, results) {
  const docRef = await addDoc(collection(db, 'assessments'), {
    userId: uid,
    createdAt: new Date().toISOString(),
    answers,
    sliderValues,
    results,
  });
  // Update user's dominant dosha
  await updateDoc(doc(db, 'users', uid), {
    dominantDosha: results.dominant,
    lastAssessmentDate: new Date().toISOString(),
  });
  return docRef.id;
}

export async function getUserAssessments(uid, maxResults = 20) {
  const q = query(
    collection(db, 'assessments'),
    where('userId', '==', uid)
  );
  const snap = await getDocs(q);
  const results = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  // Sort client-side (newest first) to avoid needing a composite index
  results.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  return results.slice(0, maxResults);
}

export async function getLatestAssessment(uid) {
  const assessments = await getUserAssessments(uid, 1);
  return assessments.length > 0 ? assessments[0] : null;
}

// ==================== BOOKINGS ====================

export async function saveBooking(uid, bookingData) {
  const docRef = await addDoc(collection(db, 'bookings'), {
    userId: uid,
    ...bookingData,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  });
  return docRef.id;
}

export async function getUserBookings(uid) {
  const q = query(
    collection(db, 'bookings'),
    where('userId', '==', uid)
  );
  const snap = await getDocs(q);
  const results = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  results.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  return results;
}

export async function cancelBooking(bookingId) {
  await updateDoc(doc(db, 'bookings', bookingId), { status: 'cancelled' });
}

// ==================== CHAT HISTORY ====================

export async function saveChatSession(uid, persona, messages) {
  const q = query(
    collection(db, 'chatHistory'),
    where('userId', '==', uid),
    where('persona', '==', persona)
  );
  const snap = await getDocs(q);
  // Find latest by sorting client-side
  const sorted = snap.docs.sort((a, b) => (b.data().updatedAt || '').localeCompare(a.data().updatedAt || ''));

  if (sorted.length > 0) {
    // Update existing session
    await updateDoc(doc(db, 'chatHistory', sorted[0].id), {
      messages,
      updatedAt: new Date().toISOString(),
    });
    return sorted[0].id;
  } else {
    // Create new session
    const docRef = await addDoc(collection(db, 'chatHistory'), {
      userId: uid,
      persona,
      messages,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    return docRef.id;
  }
}

export async function getChatSession(uid, persona) {
  const q = query(
    collection(db, 'chatHistory'),
    where('userId', '==', uid),
    where('persona', '==', persona)
  );
  const snap = await getDocs(q);
  const sorted = snap.docs.sort((a, b) => (b.data().updatedAt || '').localeCompare(a.data().updatedAt || ''));
  if (sorted.length > 0) {
    return { id: sorted[0].id, ...sorted[0].data() };
  }
  return null;
}

export async function getAllChatSessions(uid) {
  const q = query(
    collection(db, 'chatHistory'),
    where('userId', '==', uid)
  );
  const snap = await getDocs(q);
  const results = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  results.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
  return results;
}

export async function deleteChatSession(sessionId) {
  await deleteDoc(doc(db, 'chatHistory', sessionId));
}

// ==================== DAILY ROUTINE ====================

export async function saveRoutineProgress(uid, date, completedTasks) {
  await setDoc(doc(db, 'routineProgress', `${uid}_${date}`), {
    userId: uid,
    date,
    completedTasks,
    updatedAt: new Date().toISOString(),
  });
}

export async function getRoutineProgress(uid, date) {
  const snap = await getDoc(doc(db, 'routineProgress', `${uid}_${date}`));
  return snap.exists() ? snap.data().completedTasks : [];
}

export async function getRoutineHistory(uid, days = 7) {
  const history = [];
  const now = new Date();
  for (let i = 0; i < days; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const snap = await getDoc(doc(db, 'routineProgress', `${uid}_${dateStr}`));
    history.push({
      date: dateStr,
      label: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      completedTasks: snap.exists() ? snap.data().completedTasks : [],
    });
  }
  return history;
}
