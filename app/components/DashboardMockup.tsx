import { motion } from "framer-motion";

export default function DashboardMockup() {
  return (
    <motion.div 
      className="relative w-full max-w-lg mx-auto"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      {/* Main dashboard container */}
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
        {/* Top bar with window controls */}
        <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <div className="flex-1 text-center text-xs text-slate-400 font-medium">
            Paylance Dashboard
          </div>
        </div>
        
        {/* Dashboard content */}
        <div className="p-5">
          {/* Header with user info */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700"></div>
              <div>
                <div className="text-sm font-semibold text-slate-800">Welcome back</div>
                <div className="text-xs text-slate-500">John Doe</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500">Total Balance</div>
              <div className="text-xl font-bold text-slate-800">$54,742.42</div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs text-slate-500 mb-1">Income</div>
              <div className="text-sm font-semibold text-green-600">+$10.8K</div>
              <svg className="w-full h-8 mt-1" viewBox="0 0 60 20">
                <path d="M0,15 Q10,12 20,8 T40,5 T60,2" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs text-slate-500 mb-1">Expenses</div>
              <div className="text-sm font-semibold text-red-500">-$4.2K</div>
              <svg className="w-full h-8 mt-1" viewBox="0 0 60 20">
                <path d="M0,5 Q10,8 20,10 T40,12 T60,15" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs text-slate-500 mb-1">Savings</div>
              <div className="text-sm font-semibold text-blue-600">+$6.6K</div>
              <svg className="w-full h-8 mt-1" viewBox="0 0 60 20">
                <path d="M0,12 Q10,10 20,8 T40,6 T60,4" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          {/* Chart section */}
          <div className="bg-slate-50 rounded-lg p-4 mb-5">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-semibold text-slate-700">Revenue Overview</div>
              <div className="flex gap-1">
                <div className="w-6 h-6 rounded bg-blue-500"></div>
                <div className="w-6 h-6 rounded bg-blue-400"></div>
                <div className="w-6 h-6 rounded bg-blue-300"></div>
              </div>
            </div>
            {/* Bar chart */}
            <div className="flex items-end gap-2 h-20">
              <div className="flex-1 bg-blue-200 rounded-t" style={{height: '40%'}}></div>
              <div className="flex-1 bg-blue-300 rounded-t" style={{height: '60%'}}></div>
              <div className="flex-1 bg-blue-400 rounded-t" style={{height: '45%'}}></div>
              <div className="flex-1 bg-blue-500 rounded-t" style={{height: '80%'}}></div>
              <div className="flex-1 bg-blue-600 rounded-t" style={{height: '65%'}}></div>
              <div className="flex-1 bg-blue-500 rounded-t" style={{height: '90%'}}></div>
              <div className="flex-1 bg-blue-400 rounded-t" style={{height: '70%'}}></div>
            </div>
          </div>

          {/* Cards section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-4 text-white mb-4">
            <div className="flex justify-between items-start mb-6">
              <div className="text-xs opacity-80">All Credit Cards</div>
              <div className="text-xs opacity-80">VISA</div>
            </div>
            <div className="text-lg font-mono tracking-wider mb-4">
              **** **** **** 1234
            </div>
            <div className="flex justify-between items-end">
              <div>
                <div className="text-xs opacity-80">Card Holder</div>
                <div className="text-sm font-medium">John Doe</div>
              </div>
              <div>
                <div className="text-xs opacity-80">Expires</div>
                <div className="text-sm font-medium">12/26</div>
              </div>
            </div>
          </div>

          {/* Activity list */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-slate-700">Recent Activity</div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-sm text-slate-800">Jane Updated account settings</div>
                <div className="text-xs text-slate-500">2 min ago</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-sm text-slate-800">Robert Updated account settings</div>
                <div className="text-xs text-slate-500">15 min ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
