import { Storage } from '@ionic/storage';

type StorageLike = {
	get(key: string): Promise<any>;
	set(key: string, value: any): Promise<any>;
	remove(key: string): Promise<any>;
};

// The upstream `@ionic/storage` package may not expose complete TS types
// in this project, so create a small typed wrapper around the instance
// to give the rest of the app a safe shape to use.
const _raw: any = new Storage();
_raw.create();

const storage: StorageLike = {
	get: (k: string) => _raw.get(k),
	set: (k: string, v: any) => _raw.set(k, v),
	remove: (k: string) => _raw.remove(k),
};

export default storage;
