import { RecentReport } from '../types';

const DB_NAME = 'SDA-Report-Generator-DB';
const TEMPLATES_STORE_NAME = 'templates';
const RECENT_REPORTS_STORE_NAME = 'recent-reports';
const SETTINGS_STORE_NAME = 'settings';
const DB_VERSION = 3; // Bump version to add new object store
const MAX_RECENT_REPORTS = 3;

let db: IDBDatabase;

function getDb(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        if (db) {
            return resolve(db);
        }

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => {
            console.error("IndexedDB error:", request.error);
            reject(request.error);
        };

        request.onsuccess = (event) => {
            db = (event.target as IDBOpenDBRequest).result;
            resolve(db);
        };

        request.onupgradeneeded = (event) => {
            const db = (event.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains(TEMPLATES_STORE_NAME)) {
                db.createObjectStore(TEMPLATES_STORE_NAME, { keyPath: 'id' });
            }
            if (!db.objectStoreNames.contains(RECENT_REPORTS_STORE_NAME)) {
                const store = db.createObjectStore(RECENT_REPORTS_STORE_NAME, { keyPath: 'id' });
                store.createIndex('timestamp', 'timestamp', { unique: false });
            }
            if (!db.objectStoreNames.contains(SETTINGS_STORE_NAME)) {
                db.createObjectStore(SETTINGS_STORE_NAME, { keyPath: 'key' });
            }
        };
    });
}

export async function setItem<T>(id: string, value: T): Promise<void> {
    const db = await getDb();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(TEMPLATES_STORE_NAME, 'readwrite');
        const store = transaction.objectStore(TEMPLATES_STORE_NAME);
        const request = store.put({ id, value });

        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

export async function getItem<T>(id: string): Promise<T | null> {
    const db = await getDb();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(TEMPLATES_STORE_NAME, 'readonly');
        const store = transaction.objectStore(TEMPLATES_STORE_NAME);
        const request = store.get(id);

        request.onsuccess = () => {
            resolve(request.result ? request.result.value : null);
        };
        request.onerror = () => reject(request.error);
    });
}

// --- Settings Functions ---
export async function setSetting(key: string, value: any): Promise<void> {
    const db = await getDb();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(SETTINGS_STORE_NAME, 'readwrite');
        const store = transaction.objectStore(SETTINGS_STORE_NAME);
        const request = store.put({ key, value });

        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

export async function getSetting<T>(key: string): Promise<T | null> {
    const db = await getDb();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(SETTINGS_STORE_NAME, 'readonly');
        const store = transaction.objectStore(SETTINGS_STORE_NAME);
        const request = store.get(key);

        request.onsuccess = () => {
            resolve(request.result ? request.result.value : null);
        };
        request.onerror = () => reject(request.error);
    });
}

// --- Recent Reports Functions ---

interface RecentReportRecord extends RecentReport {
    blob: Blob;
}

export async function addRecentReport(report: RecentReportRecord): Promise<void> {
    const db = await getDb();
    const transaction = db.transaction(RECENT_REPORTS_STORE_NAME, 'readwrite');
    const store = transaction.objectStore(RECENT_REPORTS_STORE_NAME);
    
    // Add the new report
    store.put(report);

    // Prune old reports to keep the list clean
    const index = store.index('timestamp');
    const cursorReq = index.openCursor(null, 'prev'); // Start from the newest
    let count = 0;
    cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor) {
            count++;
            if (count > MAX_RECENT_REPORTS) {
                store.delete(cursor.primaryKey);
            }
            cursor.continue();
        }
    };

    return new Promise((resolve, reject) => {
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
    });
}

export async function getRecentReports(): Promise<RecentReport[]> {
    const db = await getDb();
    const transaction = db.transaction(RECENT_REPORTS_STORE_NAME, 'readonly');
    const store = transaction.objectStore(RECENT_REPORTS_STORE_NAME);
    const index = store.index('timestamp');
    const request = index.getAll();

    return new Promise((resolve, reject) => {
        request.onsuccess = () => {
            // Map to exclude the blob for lighter state management, and sort descending
            const reports: RecentReport[] = request.result
                .map(({ id, name, timestamp }: RecentReportRecord) => ({ id, name, timestamp }))
                .sort((a, b) => b.timestamp - a.timestamp);
            resolve(reports);
        };
        request.onerror = () => reject(request.error);
    });
}

export async function getRecentReport(id: string): Promise<RecentReportRecord | null> {
     const db = await getDb();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(RECENT_REPORTS_STORE_NAME, 'readonly');
        const store = transaction.objectStore(RECENT_REPORTS_STORE_NAME);
        const request = store.get(id);

        request.onsuccess = () => {
            resolve(request.result || null);
        };
        request.onerror = () => reject(request.error);
    });
}