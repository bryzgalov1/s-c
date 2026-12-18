import { atom } from "jotai";

type TToastKind = 'err' | 'info';

type TToastUid = string;

export type TToast = {
    uid: TToastUid;
    kind: TToastKind;
    msg: string;
};

const toastsAtom = atom<TToast[]>([]);

const addToastAtom = atom(null, (get, set, toast: TToast) => {
    set(toastsAtom, [
        ...get(toastsAtom),
        toast,
    ]);
});

const removeToastAtom = atom(null, (get, set, uid: TToastUid) => {
    set(toastsAtom, get(toastsAtom).filter((x) => {
        return x.uid !== uid;
    }));
});

export {
    toastsAtom,
    addToastAtom,
    removeToastAtom,
};
