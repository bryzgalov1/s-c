import { useCallback, useEffect, useRef } from "react";

type TUse = () => () => boolean;

const useIsMounted: TUse = () => {
    const isMountedRefObject = useRef(false);

    useEffect(() => {
        isMountedRefObject.current = true;
        return () => {
            isMountedRefObject.current = false;
        };
    }, []);

    return useCallback(() => isMountedRefObject.current, []);
};

export default useIsMounted;
