import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, TrendingUp, TrendingDown, Minus, Zap } from 'lucide-react';

const MarketPrices = () => {
  const [district, setDistrict] = useState('All Districts');
  
  const mockPrices = [
    { date: 'Oct 25, 2023', region: 'Colombo', type: 'Retail', price: 'Rs. 95.00', trend: 'up' },
    { date: 'Oct 25, 2023', region: 'Gampaha', type: 'Farmgate', price: 'Rs. 82.00', trend: 'down' },
    { date: 'Oct 24, 2023', region: 'Kurunegala', type: 'Wholesale', price: 'Rs. 88.00', trend: 'up' },
    { date: 'Oct 24, 2023', region: 'Puttalam', type: 'Wholesale', price: 'Rs. 86.00', trend: 'stable' },
    { date: 'Oct 23, 2023', region: 'Kalutara', type: 'Retail', price: 'Rs. 92.00', trend: 'up' },
  ];

  const districts = ['All Districts', 'Colombo', 'Gampaha', 'Kurunegala', 'Puttalam', 'Kalutara', 'Galle', 'Matara'];

  const getTrendIcon = (trend) => {
    switch(trend) {
      case 'up': return <TrendingUp className="text-green-500 h-4 w-4" />;
      case 'down': return <TrendingDown className="text-red-500 h-4 w-4" />;
      default: return <Minus className="text-gray-400 h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="relative pt-32 pb-20 px-4 overflow-hidden border-b border-gray-100 bg-white">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10 opacity-40">
           <div className="absolute -top-[10%] -right-[5%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]"></div>
           <div className="absolute top-[20%] -left-[5%] w-[30%] h-[30%] bg-green-50 rounded-full blur-[80px]"></div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-grow text-center md:text-left"
          >

            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tighter">
              Coconut <span className="text-primary">Market Prices</span>
            </h1>
            <p className="text-xl text-gray-500 font-medium max-w-xl mx-auto md:mx-0">
              Stay ahead with real-time updates and historical trends across all major districts in Sri Lanka.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-green-900/5 min-w-[280px] text-center relative"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">
                Latest Update
            </div>
            <div className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2 mt-2">Active Trading Day</div>
            <div className="text-3xl font-black text-gray-900 flex items-center justify-center gap-3 mb-2">
              <Calendar size={24} className="text-primary" /> Oct 25, 2023
            </div>
            <div className="text-green-600 text-sm font-bold bg-green-50 py-2 rounded-xl"> Markets are currently open</div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-grow pointer-events-none opacity-50">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
              placeholder="Search by area or date..."
              disabled
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative inline-block text-left w-full md:w-48">
              <select 
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="block w-full px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-primary transition-shadow appearance-none"
              >
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-primary">
            <div className="text-gray-500 text-sm font-medium mb-1 uppercase tracking-wider">Average Price</div>
            <div className="text-3xl font-extrabold text-gray-900">Rs. 88.50</div>
            <div className="text-green-600 text-sm font-bold flex items-center mt-2">
              <TrendingUp className="mr-1 h-3 w-3" /> +2.5% from last week
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-amber-500">
            <div className="text-gray-500 text-sm font-medium mb-1 uppercase tracking-wider">Highest (Retail)</div>
            <div className="text-3xl font-extrabold text-gray-900">Rs. 98.00</div>
            <div className="text-gray-400 text-sm mt-2">Recorded in Colombo</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-blue-500">
            <div className="text-gray-500 text-sm font-medium mb-1 uppercase tracking-wider">Lowest (Farmgate)</div>
            <div className="text-3xl font-extrabold text-gray-900">Rs. 78.00</div>
            <div className="text-gray-400 text-sm mt-2">Recorded in Kurunegala</div>
          </div>
        </div>

        {/* Price Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">Recent Updates</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Area / District</th>
                  <th className="px-6 py-4">Buyer Type</th>
                  <th className="px-6 py-4">Price per Nut</th>
                  <th className="px-6 py-4">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                {mockPrices.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium">{row.date}</td>
                    <td className="px-6 py-4 flex items-center gap-2 text-gray-900 font-bold uppercase tracking-tight">
                        <MapPin className="h-4 w-4 text-primary" /> {row.region}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-tight uppercase ${
                        row.type === 'Retail' ? 'bg-purple-100 text-purple-700' : 
                        row.type === 'Farmgate' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {row.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-extrabold text-gray-900">{row.price}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 font-bold">
                        {getTrendIcon(row.trend)} {row.trend}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketPrices;
