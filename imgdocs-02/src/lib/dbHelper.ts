/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { collection, addDoc, query, where, orderBy, getDocs, limit } from 'firebase/firestore';
import { db } from './firebase';

export interface ConversionRecord {
  id?: string;
  userId: string;
  tool: string;
  fileName: string;
  fileSize: string;
  pageCount: number;
  timestamp: any;
}

/**
 * Persists a conversion event log for logged-in users.
 */
export async function saveConversionRecord(record: Omit<ConversionRecord, 'timestamp'>) {
  const localRecord = {
    ...record,
    id: `rec_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    timestamp: new Date().toISOString()
  };

  // Always save to localStorage as a super robust local mirror/fallback
  try {
    const existing = localStorage.getItem('imgdocs_local_conversions') || '[]';
    const parsed = JSON.parse(existing);
    parsed.unshift(localRecord);
    // Keep last 50 entries
    if (parsed.length > 50) parsed.pop();
    localStorage.setItem('imgdocs_local_conversions', JSON.stringify(parsed));
  } catch (err) {
    console.error('Error saving to localStorage fallback:', err);
  }

  // Attempt saving to Firebase Firestore if authenticated and not a local demo user
  if (record.userId && !record.userId.startsWith('demo-')) {
    try {
      const colRef = collection(db, 'conversions');
      await addDoc(colRef, {
        ...record,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error saving conversion history to Firestore:', error);
    }
  }
}

/**
 * Retrieves the last 15 conversion records for a specific authenticated user.
 */
export async function getUserConversionHistory(userId: string): Promise<ConversionRecord[]> {
  // If demo user, read from localStorage
  if (!userId || userId.startsWith('demo-')) {
    try {
      const existing = localStorage.getItem('imgdocs_local_conversions') || '[]';
      const parsed: any[] = JSON.parse(existing);
      return parsed
        .filter((r) => r.userId === userId)
        .map((r) => ({
          ...r,
          timestamp: new Date(r.timestamp)
        }))
        .slice(0, 15);
    } catch (err) {
      console.error('Error fetching from localStorage fallback:', err);
      return [];
    }
  }

  try {
    const colRef = collection(db, 'conversions');
    const q = query(
      colRef,
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      limit(15)
    );
    
    const querySnapshot = await getDocs(q);
    const records: ConversionRecord[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      records.push({
        id: doc.id,
        userId: data.userId,
        tool: data.tool,
        fileName: data.fileName,
        fileSize: data.fileSize,
        pageCount: data.pageCount,
        timestamp: data.timestamp?.toDate() || new Date()
      });
    });
    return records;
  } catch (error) {
    console.warn('Error fetching user conversion history from Firestore, falling back to localStorage:', error);
    // Fallback to local storage records for this user
    try {
      const existing = localStorage.getItem('imgdocs_local_conversions') || '[]';
      const parsed: any[] = JSON.parse(existing);
      return parsed
        .filter((r) => r.userId === userId)
        .map((r) => ({
          ...r,
          timestamp: new Date(r.timestamp)
        }))
        .slice(0, 15);
    } catch (err) {
      return [];
    }
  }
}
