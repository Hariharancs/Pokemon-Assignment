import { useState } from 'react';
import api from '../services/api';

export const usePokemon = () => {
    const [list, setList] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [nav, setNav] = useState({ hasNext: false, hasPrev: false });

    const fetchPage = async (p) => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.get(`/pokemon?page=${p}`);
            setList(res.data.data);
            setNav({ hasNext: res.data.hasNext, hasPrev: res.data.hasPrev });
            setPage(p);
        } catch (err) { setError(err); }
        finally { setLoading(false); }
    };

    return { list, page, loading, error, nav, fetchPage };
};