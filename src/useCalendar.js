import {useEffect,useState} from 'react';
import {AppState} from 'react-native';

export default function useCalendar() {
  const [date,setDate] = useState(() => new Date());
  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      setDate(now);
      const tomorrow = new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
      timer = setTimeout(refresh,tomorrow.getTime()-now.getTime()+80);
    }
    refresh();
    const subscription = AppState.addEventListener('change',state => {
      if (state === 'active') refresh();
    });
    return () => {clearTimeout(timer);subscription.remove();};
  },[]);
  return date;
}
