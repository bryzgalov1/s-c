import { useNavigate } from "react-router-dom";
import { useCallback } from "react";

type TGoTo = (page: string) => void;

type TUseGoToPage = () => TGoTo;

const useGoToPage: TUseGoToPage = () => {
    const navigate = useNavigate();

    const goTo: TGoTo = useCallback((page) => {
        navigate(page);
    }, [
        navigate,
    ]);

    return goTo;
};

export default useGoToPage;
