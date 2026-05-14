import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import PriceChart from "../components/PriceChart";
import CryptoTable from "../components/CryptoTable";

import { fetchCryptoData } from "../api/cryptoApi";

function Dashboard() {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const data = await fetchCryptoData();
      setCoins(data);
    };

    getData();
  }, []);

  return (
    <div className="p-8 bg-black min-h-screen w-full">
      <Navbar />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Balance"
          value="$45,240"
        />

        <StatCard
          title="Monthly Profit"
          value="+$12,400"
        />

        <StatCard
          title="Bitcoin Price"
          value="$67,000"
        />
      </div>

      <PriceChart />

      <CryptoTable coins={coins} />
    </div>
  );
}

export default Dashboard;
