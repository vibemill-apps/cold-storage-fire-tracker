"use client";

import { fireData } from '@/lib/data';
import { StatCard } from '@/lib/components/StatCard';
import { TimelineTable } from '@/lib/components/TimelineTable';
import { useState } from 'react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline'>('overview');

  return (
    <main className="min-h-screen bg-slate-850 text-slate-100 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            LA Cold Storage Warehouse Fire
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Firefighters still battling blaze at massive frozen-food storage facility near downtown Los Angeles
          </p>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Active Incident
          </span>
          <span>Updated Jun 23, 2026</span>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="flex gap-1 mb-6 border-b border-slate-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 text-sm font-medium rounded-t transition-colors ${
            activeTab === 'overview'
              ? 'bg-slate-800 text-white border-b-2 border-emerald-500'
              : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2 text-sm font-medium rounded-t transition-colors ${
            activeTab === 'timeline'
              ? 'bg-slate-800 text-white border-b-2 border-emerald-500'
              : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          Timeline &amp; Details
        </button>
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Stat Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              label="Days Active"
              value="6"
              sublabel="Since Jun 17, 2026"
              trend="up"
              color="red"
            />
            <StatCard
              label="Estimated Firefighters"
              value="250+"
              sublabel="Multiple agencies deployed"
              trend="neutral"
              color="amber"
            />
            <StatCard
              label="Facility Size"
              value="190,000 sq ft"
              sublabel="Cold storage warehouse"
              trend="neutral"
              color="blue"
            />
            <StatCard
              label="Containment"
              value="~40%"
              sublabel="Partial containment achieved"
              trend="up"
              color="emerald"
            />
          </div>

          {/* Secondary Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-5">
              <h2 className="text-lg font-semibold text-white mb-3">Key Impacts</h2>
              <ul className="space-y-3">
                {fireData.impacts.map((impact, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    <span className="text-slate-300">{impact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-lg p-5">
              <h2 className="text-lg font-semibold text-white mb-3">Air Quality Advisory</h2>
              <div className="space-y-2 text-sm text-slate-400">
                <p className="text-slate-300">
                  Smoke from the fire has prompted air quality warnings for areas downwind of the warehouse.
                </p>
                <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                  <span>AQI near facility</span>
                  <span className="text-amber-400 font-semibold">Unhealthy (151-200)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Evacuation zones</span>
                  <span className="text-slate-300">0.5-mile radius</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'timeline' && (
        <TimelineTable />
      )}

      {/* Source Attribution */}
      <footer className="mt-10 pt-4 border-t border-slate-800 text-xs text-slate-600">
        <p>Source: NPR (npr.org) — &quot;What to know about a cold storage warehouse fire in Los Angeles,&quot; Jun 23, 2026.</p>
      </footer>
    </main>
  );
}
