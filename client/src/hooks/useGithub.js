import { useEffect, useState } from "react";
import axios from "axios";

export function useInsights(username) {
  const [state, setState] = useState({});
  useEffect(() => {
    let live = true;
    setState({});
    axios.get(`${import.meta.env.VITE_API_URL}/api/insights/${username}`)
      .then((r) => live && setState({ data: r.data }))
      .catch((e) => live && setState({ error: e.response?.data?.error || "Could not load GitHub activity." }));
    return () => { live = false; };
  }, [username]);
  return state;
}
