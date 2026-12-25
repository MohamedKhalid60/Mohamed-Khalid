import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db, firebaseConfigured } from './firebase.js'
import { fallbackProjects } from '../data/projects.js'

// بيجيب المشاريع من Firestore، ولو Firebase مش متوصّل أو فاضي بيرجع للمشاريع المحلية
export async function loadProjects() {
  if (!firebaseConfigured || !db) return { projects: fallbackProjects, source: 'local' }
  try {
    const snap = await getDocs(query(collection(db, 'projects'), orderBy('order', 'asc')))
    if (snap.empty) return { projects: fallbackProjects, source: 'local' }
    return { projects: snap.docs.map((d) => ({ id: d.id, ...d.data() })), source: 'firebase' }
  } catch {
    return { projects: fallbackProjects, source: 'local' }
  }
}
