import {
  collection, doc, addDoc, setDoc, getDoc, getDocs, updateDoc, deleteDoc,
  query, where, orderBy, limit, serverTimestamp, Timestamp
} from 'firebase/firestore';
import { db } from '../firebase';

// ==================== USER PROFILE ====================

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function updateUserProfile(uid, data) {
  await updateDoc(doc(db, 'users', uid), { ...data, updatedAt: serverTimestamp() });
}

// ==================== ASSESSMENTS ====================

export async function saveAssessment(uid, answers, sliderValues, results) {
  const docRef = await addDoc(collection(db, 'assessments'), {
    userId: uid,
    createdAt: serverTimestamp(),
    answers,
    sliderValues,
    results,
  });
  // Update user's dominant dosha
  await updateDoc(doc(db, 'users', uid), {
    dominantDosha: results.dominant,
    lastAssessmentDate: serverTimestamp(),
  });
  return docRef.id;
}

export async function getUserAssessments(uid, maxResults = 20) {
  const q = query(
    collection(db, 'assessments'),
    where('userId', '==', uid),
    orderBy('createdAt', 'desc'),
    limit(maxResults)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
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
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function getUserBookings(uid) {
  const q = query(
    collection(db, 'bookings'),
    where('userId', '==', uid),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function cancelBooking(bookingId) {
  await updateDoc(doc(db, 'bookings', bookingId), { status: 'cancelled' });
}

// ==================== CHAT HISTORY ====================

export async function saveChatSession(uid, persona, messages) {
  const q = query(
    collection(db, 'chatHistory'),
    where('userId', '==', uid),
    where('persona', '==', persona),
    orderBy('updatedAt', 'desc'),
    limit(1)
  );
  const snap = await getDocs(q);

  if (snap.docs.length > 0) {
    // Update existing session
    await updateDoc(doc(db, 'chatHistory', snap.docs[0].id), {
      messages,
      updatedAt: serverTimestamp(),
    });
    return snap.docs[0].id;
  } else {
    // Create new session
    const docRef = await addDoc(collection(db, 'chatHistory'), {
      userId: uid,
      persona,
      messages,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  }
}

export async function getChatSession(uid, persona) {
  const q = query(
    collection(db, 'chatHistory'),
    where('userId', '==', uid),
    where('persona', '==', persona),
    orderBy('updatedAt', 'desc'),
    limit(1)
  );
  const snap = await getDocs(q);
  if (snap.docs.length > 0) {
    return { id: snap.docs[0].id, ...snap.docs[0].data() };
  }
  return null;
}

export async function getAllChatSessions(uid) {
  const q = query(
    collection(db, 'chatHistory'),
    where('userId', '==', uid),
    orderBy('updatedAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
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
    updatedAt: serverTimestamp(),
  });
}

export async function getRoutineProgress(uid, date) {
  const snap = await getDoc(doc(db, 'routineProgress', `${uid}_${date}`));
  return snap.exists() ? snap.data().completedTasks : [];
}
