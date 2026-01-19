
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { Claim, Topic } from '../types';

interface DashboardProps {
  claims: Claim[];
}

const Dashboard: React.FC<DashboardProps> = ({ claims }) => {
  const topicData = Object.values(Topic).map(topic => ({
    name: topic,
    value: claims.filter(c => c.topic === topic).length
  })).filter(d => d.value > 0);

  const scoreData = [
    { range: '0-20', label: 'Verified', count: claims.filter(c => c.score <= 20).length },
    { range: '21-50', label: 'Suspicious', count: claims.filter(c => c.score > 20 && c.score <= 50).length },
    { range: '51-80', label: 'Likely Fake', count: claims.filter(c => c.score > 50 && c.score <= 80).length },
    { range: '81-100', label: 'Confirmed Fake', count: claims.filter(c => c.score > 80).length },
  ];

  const COLORS = ['#8FAF9A', '#D8B26E', '#C97C5D', '#B36A5E'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-[#E6DFD3] p-6 rounded-3xl border border-[#D6CFB3] shadow-md">
        <h4 className="text-[#3A352F]/40 text-[10px] font-bold uppercase mb-6 tracking-widest">Topic Distribution</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={topicData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {topicData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#F3EFE7', border: '1px solid #D6CFB3', borderRadius: '12px', fontSize: '10px', color: '#3A352F' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-[#E6DFD3] p-6 rounded-3xl border border-[#D6CFB3] shadow-md">
        <h4 className="text-[#3A352F]/40 text-[10px] font-bold uppercase mb-6 tracking-widest">Information Risk Meter</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={scoreData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#C6BFA3" vertical={false} />
              <XAxis dataKey="range" stroke="#3A352F" fontSize={9} fontWeight="bold" />
              <YAxis stroke="#3A352F" fontSize={9} fontWeight="bold" />
              <Tooltip 
                 cursor={{ fill: '#F3EFE7', opacity: 0.5 }}
                 contentStyle={{ backgroundColor: '#F3EFE7', border: '1px solid #D6CFB3', borderRadius: '12px' }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {scoreData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-[#E6DFD3] p-6 rounded-3xl border border-[#D6CFB3] shadow-md md:col-span-2 lg:col-span-1">
        <h4 className="text-[#3A352F]/40 text-[10px] font-bold uppercase mb-6 tracking-widest">Misinformation Velocity</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={[
              { day: 'Mon', count: 4 }, { day: 'Tue', count: 7 }, { day: 'Wed', count: 5 },
              { day: 'Thu', count: 12 }, { day: 'Fri', count: 9 }, { day: 'Sat', count: 15 }, { day: 'Sun', count: 8 },
            ]}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C97C5D" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#C97C5D" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#3A352F" fontSize={9} fontWeight="bold" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#F3EFE7', border: '1px solid #D6CFB3', borderRadius: '12px' }}
              />
              <Area type="monotone" dataKey="count" stroke="#C97C5D" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
