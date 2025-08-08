import React, { useState } from 'react';
import { Play, Pause, FileText, Monitor, Search, Settings, ChevronDown, ChevronRight } from 'lucide-react';
import { Code } from 'lucide-react';

interface StreamData {
  id: number;
  offset: string;
  type: string;
  length: number;
  timestamp?: string;
  interval: number;
  properties?: PropertyData[];
}

interface PropertyData {
  name: string;
  length: number;
  value: number | string;
}

const sampleProperties: PropertyData[] = [
  { name: 'HeaderLength', length: 16, value: 18 },
  { name: 'MarkerBit1', length: 1, value: 1 },
  { name: 'RateBound', length: 22, value: 317850 },
  { name: 'MarkerBit2', length: 1, value: 1 },
  { name: 'AudioBound', length: 6, value: 1 },
  { name: 'FixedFlag', length: 1, value: 0 },
  { name: 'CSPSFlag', length: 1, value: 0 },
  { name: 'SystemAudioLockFlag', length: 1, value: 1 },
  { name: 'SystemVideoLockFlag', length: 1, value: 1 },
  { name: 'MarkerBit3', length: 1, value: 1 },
  { name: 'VideoBound', length: 5, value: 1 },
];

const sampleStreamData: StreamData[] = [
  { id: 481, offset: '0023F0F4', type: 'H.265', length: 2872, timestamp: '--:--:---', interval: 0, properties: sampleProperties },
  { id: 482, offset: '0023FB64', type: 'G.711U', length: 336, timestamp: '24:20:36.828', interval: 40 },
  { id: 483, offset: '0023FCB4', type: 'PsHdr', length: 20, timestamp: '--:--:---', interval: 0 },
  { id: 484, offset: '0023FCC8', type: 'H.265', length: 2296, timestamp: '24:20:51.535', interval: 40, properties: sampleProperties },
  { id: 485, offset: '002405C0', type: 'H.265', length: 2288, timestamp: '--:--:---', interval: 0 },
  { id: 486, offset: '00240EB0', type: 'G.711U', length: 336, timestamp: '24:20:36.869', interval: 40 },
  { id: 487, offset: '00241000', type: 'PsHdr', length: 20, timestamp: '--:--:---', interval: 0 },
  { id: 488, offset: '00241014', type: 'H.265', length: 2796, timestamp: '24:20:51.576', interval: 40, properties: sampleProperties },
  { id: 489, offset: '00241B00', type: 'H.265', length: 2260, timestamp: '--:--:---', interval: 0 },
  { id: 490, offset: '002423D4', type: 'G.711U', length: 336, timestamp: '24:20:36.908', interval: 40 },
  { id: 491, offset: '00242524', type: 'PsHdr', length: 20, timestamp: '--:--:---', interval: 0 },
  { id: 492, offset: '00242538', type: 'H.265', length: 2168, timestamp: '24:20:51.615', interval: 40, properties: sampleProperties },
  { id: 493, offset: '00242DB0', type: 'H.265', length: 2136, timestamp: '--:--:---', interval: 0 },
  { id: 494, offset: '00243608', type: 'G.711U', length: 336, timestamp: '24:20:36.948', interval: 40 },
  { id: 495, offset: '00243758', type: 'PsHdr', length: 20, timestamp: '--:--:---', interval: 0 },
];

const hexData = `00 23 F0 F4 48 32 36 35 0B 38 00 00 24 20 36 82
8C AF 12 34 56 78 9A BC DE F0 12 34 56 78 9A BC
DE F0 23 45 67 89 AB CD EF 01 23 45 67 89 AB CD
EF 12 34 56 78 9A BC DE F0 12 34 56 78 9A BC DE
EF 12 34 56 78 9A BC DE F0 12 34 56 78 9A BC DE
EF 12 34 56 78 9A BC DE F0 12 34 56 78 9A BC DE
EF 12 34 56 78 9A BC DE F0 12 34 56 78 9A BC DE
EF 12 34 56 78 9A BC DE F0 12 34 56 78 9A BC DE
F0 23 45 67 89 AB CD EF 01 23 45 67 89 AB CD EF`;

function App() {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleRowClick = (item: StreamData) => {
    setSelectedRow(item.id);
    if (item.properties) {
      setExpandedRow(expandedRow === item.id ? null : item.id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-white">StreamDBG</h1>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center space-x-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                <span className="text-sm">{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
                <Search size={16} />
              </button>
              <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
                <Settings size={16} />
              </button>
            </div>
          </div>
          <div className="text-sm text-gray-400">
            Frame: 495 | Size: 2.1 MB | Duration: 24:20:51
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Main Data Table */}
        <div className="flex-1 flex flex-col">
          <div className="bg-gray-800 px-6 py-3 border-b border-gray-700">
            <div className="grid grid-cols-7 gap-4 text-sm font-medium text-gray-300">
              <div>序号</div>
              <div>偏移</div>
              <div>类型</div>
              <div>长度</div>
              <div>时间</div>
              <div>帧间隔(MS)</div>
              <div>字段</div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {sampleStreamData.map((item) => (
              <React.Fragment
                key={item.id}
              >
                <div
                  className={`grid grid-cols-7 gap-4 px-6 py-2 text-sm border-b border-gray-800 hover:bg-gray-800 cursor-pointer transition-colors ${
                    selectedRow === item.id ? 'bg-blue-900/50 border-blue-600' : ''
                  }`}
                  onClick={() => handleRowClick(item)}
                >
                  <div className="flex items-center text-gray-300">
                    {item.properties && (
                      <span className="mr-2">
                        {expandedRow === item.id ? (
                          <ChevronDown size={14} className="text-gray-400" />
                        ) : (
                          <ChevronRight size={14} className="text-gray-400" />
                        )}
                      </span>
                    )}
                    {item.id}
                  </div>
                  <div className="font-mono text-blue-400">{item.offset}</div>
                  <div className={`font-medium ${
                    item.type === 'H.265' ? 'text-green-400' :
                    item.type === 'G.711U' ? 'text-yellow-400' :
                    'text-purple-400'
                  }`}>
                    {item.type}
                  </div>
                  <div className="text-gray-300">{item.length}</div>
                  <div className="font-mono text-gray-400">{item.timestamp}</div>
                  <div className="text-gray-300">{item.interval}</div>
                  <div className="text-gray-400">-</div>
                </div>

                {/* Expanded Properties */}
                {expandedRow === item.id && item.properties && (
                  <div className="bg-gray-850 border-b border-gray-700">
                    <div className="px-6 py-3 flex">
                      {/* Properties Panel */}
                      <div className="w-1/2 pr-4">
                        <div className="flex items-center space-x-2 mb-3">
                          <FileText size={16} className="text-gray-400" />
                          <h4 className="font-medium text-white">Properties</h4>
                        </div>
                        <div className="bg-gray-800 rounded-lg overflow-hidden">
                          <div className="bg-gray-750 px-4 py-2 border-b border-gray-700">
                            <div className="grid grid-cols-3 gap-4 text-xs font-medium text-gray-400 uppercase tracking-wide">
                              <div>字段名</div>
                              <div className="text-center">长度</div>
                              <div className="text-right">值</div>
                            </div>
                          </div>
                          <div className="p-4 space-y-1 max-h-64 overflow-y-auto">
                            {item.properties.map((prop, index) => (
                              <div key={index} className="grid grid-cols-3 gap-4 py-1 text-sm">
                                <div className="text-gray-300 truncate">{prop.name}</div>
                                <div className="text-center text-gray-400">{prop.length}</div>
                                <div className="text-right text-blue-400 font-mono">{prop.value}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Hex View Panel */}
                      <div className="w-1/2 pl-4">
                        <div className="flex items-center space-x-2 mb-3">
                          <FileText size={16} className="text-gray-400" />
                          <h4 className="font-medium text-white">Hex View</h4>
                        </div>
                        <div className="bg-gray-800 rounded-lg overflow-hidden font-mono text-xs p-4">
                          {hexData.split('\n').map((line, index) => {
                            const offset = (index * 16).toString(16).toUpperCase().padStart(8, '0');
                            return (
                              <div key={index} className="flex space-x-2 mb-1 hover:bg-gray-800 px-2 py-1 rounded">
                                <div className="text-gray-500 w-20 flex-shrink-0">{offset}:</div>
                                <div className="text-blue-400 flex-1 min-w-0">{line}</div>
                                <div className="text-gray-400 w-24 flex-shrink-0">
                                  {line.replace(/\s/g, '').replace(/[0-9A-F]{2}/g, '.').substring(0, 16)}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>


        {/* Right Panel - Hex View Always Visible */}

        {/*
        <div className="w-[600px] border-l border-gray-700 bg-black">
          <div className="p-4 overflow-y-auto h-full">
            <div className="font-mono text-xs leading-relaxed">
              {hexData.split('\n').map((line, index) => {
                const offset = (index * 16).toString(16).toUpperCase().padStart(8, '0');
                return (
                  <div key={index} className="flex space-x-2 mb-1 hover:bg-gray-800 px-2 py-1 rounded">
                    <div className="text-gray-500 w-20 flex-shrink-0">{offset}:</div>
                      <div className="text-blue-400 flex-1 min-w-0">{line}</div>
                      <div className="text-gray-400 w-24 flex-shrink-0">
                        {line.replace(/\s/g, '').replace(/[0-9A-F]{2}/g, '.').substring(0, 16)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        */}
        </div>


        {/* Status Bar */}
      <div className="bg-gray-800 border-t border-gray-700 px-6 py-2">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div>Ready | Selected: {selectedRow ? `Frame ${selectedRow}` : 'None'}</div>
          <div>Zoom: 100% | Encoding: UTF-8</div>
        </div>
      </div>
    </div>
  );
}

export default App;
