import { useState, useEffect } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

interface RequestState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export default function useRequest<T = unknown>(
  url: string,
  options?: AxiosRequestConfig
) {
  const [state, setState] = useState<RequestState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const source = axios.CancelToken.source();

    axios
      .get<T>(url, { ...options, cancelToken: source.token })
      .then((res) => setState({ data: res.data, loading: false, error: null }))
      .catch((err) => {
        if (!axios.isCancel(err)) {
          setState({ data: null, loading: false, error: err });
        }
      });

    return () => source.cancel();
  }, [url]);

  return state;
}
