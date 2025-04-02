import { useState, useEffect } from "react";
import { useUserStore } from "@/entities/User/model";

export const useAuthHydration = () => {
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const unsub = useUserStore.persist.onFinishHydration(() => {
            setHydrated(true)
        })

        return () => unsub?.();
    },[])

    return { hydrated };
}