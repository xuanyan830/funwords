// IndexedDB 数据库工具

export interface Word {
  id: number;
  headword: string;
  meaning: string;
  example?: string;
  audioKey?: string;
}

export interface Progress {
  wordId: number;
  correct: number;
  wrong: number;
}

export interface Meta {
  highScore: number;
}

const DB_NAME = 'FunWordsDB';
const DB_VERSION = 1;

const WORDS_STORE = 'words';
const PROGRESS_STORE = 'progress';
const META_STORE = 'meta';

let db: IDBDatabase | null = null;

export async function initDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      reject(new Error('Failed to open database'));
    };

    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result;

      // 创建 words store
      if (!database.objectStoreNames.contains(WORDS_STORE)) {
        const wordsStore = database.createObjectStore(WORDS_STORE, { keyPath: 'id' });
        wordsStore.createIndex('headword', 'headword', { unique: true });
      }

      // 创建 progress store
      if (!database.objectStoreNames.contains(PROGRESS_STORE)) {
        const progressStore = database.createObjectStore(PROGRESS_STORE, { keyPath: 'wordId' });
        progressStore.createIndex('correct', 'correct', { unique: false });
        progressStore.createIndex('wrong', 'wrong', { unique: false });
      }

      // 创建 meta store
      if (!database.objectStoreNames.contains(META_STORE)) {
        database.createObjectStore(META_STORE, { keyPath: 'key' });
      }
    };
  });
}

export async function getAllWords(): Promise<Word[]> {
  if (!db) await initDB();

  return new Promise((resolve, reject) => {
    const transaction = db!.transaction([WORDS_STORE], 'readonly');
    const store = transaction.objectStore(WORDS_STORE);
    const request = store.getAll();

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(new Error('Failed to get all words'));
    };
  });
}

export async function getRandomWords(count: number): Promise<Word[]> {
  const allWords = await getAllWords();
  const shuffled = allWords.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export async function getWordById(id: number): Promise<Word | undefined> {
  if (!db) await initDB();

  return new Promise((resolve, reject) => {
    const transaction = db!.transaction([WORDS_STORE], 'readonly');
    const store = transaction.objectStore(WORDS_STORE);
    const request = store.get(id);

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(new Error('Failed to get word'));
    };
  });
}

export async function addWords(words: Word[]): Promise<void> {
  if (!db) await initDB();

  return new Promise((resolve) => {
    const transaction = db!.transaction([WORDS_STORE], 'readwrite');
    const store = transaction.objectStore(WORDS_STORE);

    words.forEach((word) => {
      store.put(word);
    });

    transaction.oncomplete = () => {
      resolve();
    };

    transaction.onerror = (event) => {
      console.error('Transaction error:', event);
      // 使用 put 操作不会因为重复而失败，所以这里不应该 reject
      resolve();
    };
  });
}

// 检查数据库是否已有单词数据
export async function hasWords(): Promise<boolean> {
  if (!db) await initDB();

  return new Promise((resolve, reject) => {
    const transaction = db!.transaction([WORDS_STORE], 'readonly');
    const store = transaction.objectStore(WORDS_STORE);
    const request = store.count();

    request.onsuccess = () => {
      resolve(request.result > 0);
    };

    request.onerror = () => {
      reject(new Error('Failed to count words'));
    };
  });
}

export async function updateProgress(wordId: number, isCorrect: boolean): Promise<void> {
  if (!db) await initDB();

  return new Promise((resolve, reject) => {
    const transaction = db!.transaction([PROGRESS_STORE], 'readwrite');
    const store = transaction.objectStore(PROGRESS_STORE);
    const request = store.get(wordId);

    request.onsuccess = () => {
      const progress = request.result || { wordId, correct: 0, wrong: 0 };
      if (isCorrect) {
        progress.correct++;
      } else {
        progress.wrong++;
      }
      store.put(progress);
      resolve();
    };

    request.onerror = () => {
      reject(new Error('Failed to update progress'));
    };
  });
}

export async function getHighScore(): Promise<number> {
  if (!db) await initDB();

  return new Promise((resolve, reject) => {
    const transaction = db!.transaction([META_STORE], 'readonly');
    const store = transaction.objectStore(META_STORE);
    const request = store.get('highScore');

    request.onsuccess = () => {
      resolve(request.result?.value || 0);
    };

    request.onerror = () => {
      reject(new Error('Failed to get high score'));
    };
  });
}

export async function setHighScore(score: number): Promise<void> {
  if (!db) await initDB();

  return new Promise((resolve, reject) => {
    const transaction = db!.transaction([META_STORE], 'readwrite');
    const store = transaction.objectStore(META_STORE);
    const request = store.put({ key: 'highScore', value: score });

    request.onsuccess = () => {
      resolve();
    };

    request.onerror = () => {
      reject(new Error('Failed to set high score'));
    };
  });
}
