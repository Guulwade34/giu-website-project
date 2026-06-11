import axios from "axios";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export const fetchDashboardStats = async () => {
  const res = await axios.get(`${API}/dashboard/stats.php`);
  return res.data.data;
};
useEffect(() => {
  loadStats();
}, []);

const loadStats = async () => {
  try {
    const data = await fetchDashboardStats();
    setStats(data);
  } catch (error) {
    console.log(error);
  }
};