import { openDB, type DBSchema } from "idb";

const DB_NAME = 's-c';
const STORE_NAME = 'dataUrlStore';
const DB_VERSION = 2;

type TDataUrl = string;

type TSrcSchema = DBSchema & {
	[STORE_NAME]: {
		[srcUid: string]: TDataUrl;
	};
};

type TSrc = {
	srcUid: string
	dataUrl: string
};

const dbPromise = openDB<TSrcSchema>(DB_NAME, DB_VERSION, {
	upgrade(db) {
		db.createObjectStore(STORE_NAME, {
			// keyPath: 'uid',
		});
	},
});

// export const addDataUrl = async (srcUid: string, dataUrl: TDataUrl) => {
// 	const db = await dbPromise;
// 	await db.add(STORE_NAME, dataUrl, srcUid);
// }

export const updateDataUrl = async (srcUid: string, dataUrl: TDataUrl) => {
	const db = await dbPromise;
	await db.put(STORE_NAME, dataUrl, srcUid);
}

export const deleteDataUrl = async (srcUid: string) => {
	const db = await dbPromise;
	await db.delete(STORE_NAME, srcUid);
}

export const getAllDataUrls = async (): Promise<TSrc[]> => {
	const db = await dbPromise;
	const store = db.transaction(STORE_NAME).store;

	const entries: TSrc[] = [];

	let cursor = await store.openCursor();
	while (cursor) {
		entries.push({
			srcUid: String(cursor.key),
			dataUrl: cursor.value,
		});
		cursor = await cursor.continue();
	}

	return entries;
}
