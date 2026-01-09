// React globals
const { useState, useEffect, useMemo } = React;
const { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } = Recharts;

// Icon Components
const Icon = ({ children, size = 24, style, ...props }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: style,
    ...props
  }, children);
};

const Upload = ({size}) => React.createElement(Icon, {size}, React.createElement('path', {d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}), React.createElement('polyline', {points:"17 8 12 3 7 8"}), React.createElement('line', {x1:"12", y1:"3", x2:"12", y2:"15"}));
const Plus = ({size}) => React.createElement(Icon, {size}, React.createElement('line', {x1:"12", y1:"5", x2:"12", y2:"19"}), React.createElement('line', {x1:"5", y1:"12", x2:"19", y2:"12"}));
const Save = ({size}) => React.createElement(Icon, {size}, React.createElement('path', {d:"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"}), React.createElement('polyline', {points:"17 21 17 13 7 13 7 21"}), React.createElement('polyline', {points:"7 3 7 8 15 8"}));
const Trash2 = ({size}) => React.createElement(Icon, {size}, React.createElement('polyline', {points:"3 6 5 6 21 6"}), React.createElement('path', {d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}), React.createElement('line', {x1:"10", y1:"11", x2:"10", y2:"17"}), React.createElement('line', {x1:"14", y1:"11", x2:"14", y2:"17"}));
const Eye = ({size}) => React.createElement(Icon, {size}, React.createElement('path', {d:"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"}), React.createElement('circle', {cx:"12", cy:"12", r:"3"}));
const Download = ({size}) => React.createElement(Icon, {size}, React.createElement('path', {d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}), React.createElement('polyline', {points:"7 10 12 15 17 10"}), React.createElement('line', {x1:"12", y1:"15", x2:"12", y2:"3"}));
const Filter = ({size}) => React.createElement(Icon, {size}, React.createElement('polygon', {points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"}));
const TrendingUp = ({size}) => React.createElement(Icon, {size}, React.createElement('polyline', {points:"23 6 13.5 15.5 8.5 10.5 1 18"}), React.createElement('polyline', {points:"17 6 23 6 23 12"}));
const MessageCircle = ({size}) => React.createElement(Icon, {size}, React.createElement('path', {d:"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"}));
const Share2 = ({size}) => React.createElement(Icon, {size}, React.createElement('circle', {cx:"18", cy:"5", r:"3"}), React.createElement('circle', {cx:"6", cy:"12", r:"3"}), React.createElement('circle', {cx:"18", cy:"19", r:"3"}), React.createElement('line', {x1:"8.59", y1:"13.51", x2:"15.42", y2:"17.49"}), React.createElement('line', {x1:"15.41", y1:"6.51", x2:"8.59", y2:"10.49"}));
const Heart = ({size}) => React.createElement(Icon, {size}, React.createElement('path', {d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"}));
const X = ({size}) => React.createElement(Icon, {size}, React.createElement('line', {x1:"18", y1:"6", x2:"6", y2:"18"}), React.createElement('line', {x1:"6", y1:"6", x2:"18", y2:"18"}));


const SocialMediaDashboard = () => {
  const [data, setData] = useState([]);
  const [savedViews, setSavedViews] = useState([]);
  const [currentView, setCurrentView] = useState(null);
  const [showCreateView, setShowCreateView] = useState(false);
  const [viewName, setViewName] = useState('');
  const [selectedMetrics, setSelectedMetrics] = useState(['Engagements', 'Impressions', 'Reach', 'Organic Reach']);
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [filterNetwork, setFilterNetwork] = useState('all');
  const [filterContentType, setFilterContentType] = useState('all');
  const [filterPostType, setFilterPostType] = useState('all');
  const [filterProfile, setFilterProfile] = useState('all');
  const [searchText, setSearchText] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [minEngagements, setMinEngagements] = useState('');
  const [maxEngagements, setMaxEngagements] = useState('');
  const [minReach, setMinReach] = useState('');
  const [maxReach, setMaxReach] = useState('');
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const metrics = ['Engagements', 'Reactions', 'Comments', 'Shares', 'Saves', 'Impressions', 'Reach', 'Organic Reach', 'Video Views', 'Post Link Clicks'];
  const allColumns = ['Date', 'Network', 'Post Type', 'Content Type', 'Profile', 'Post', 'Engagements', 'Reactions', 'Comments', 'Shares', 'Saves', 'Impressions', 'Reach', 'Organic Reach', 'Video Views', 'Engagement Rate (per Reach)', 'Click-Through Rate'];

  useEffect(() => {
    loadSavedViews();
  }, []);

  useEffect(() => {
    if (selectedColumns.length === 0 && allColumns.length > 0) {
      setSelectedColumns(['Date', 'Network', 'Post Type', 'Engagements', 'Reach', 'Impressions']);
    }
  }, [data]);

  const loadSavedViews = async () => {
    try {
      const result = await window.storage.list('view:');
      if (result && result.keys) {
        const views = await Promise.all(
          result.keys.map(async (key) => {
            const viewData = await window.storage.get(key);
            return viewData ? { key, ...JSON.parse(viewData.value) } : null;
          })
        );
        setSavedViews(views.filter(Boolean));
      }
    } catch (error) {
      console.log('No saved views yet');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async () => {
    const result = await window.electronAPI.openFile();
    if (!result.canceled && result.fileContent) {
      Papa.parse(result.fileContent, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          const cleanedData = results.data.map(row => ({
            ...row,
            Engagements: parseFloat(row.Engagements) || 0,
            Reactions: parseFloat(row.Reactions) || 0,
            Comments: parseFloat(row.Comments) || 0,
            Shares: parseFloat(row.Shares) || 0,
            Saves: parseFloat(row.Saves) || 0,
            Impressions: parseInt(row.Impressions?.toString().replace(/,/g, '')) || 0,
            Reach: parseInt(row.Reach?.toString().replace(/,/g, '')) || 0,
            'Organic Reach': parseInt(row['Organic Reach']?.toString().replace(/,/g, '')) || 0,
            'Video Views': parseInt(row['Video Views']?.toString().replace(/,/g, '')) || 0,
            'Post Link Clicks': parseFloat(row['Post Link Clicks']) || 0
          }));
          setData(cleanedData);
        }
      });
    }
  };

  const filteredData = useMemo(() => {
    return data.filter(row => {
      const networkMatch = filterNetwork === 'all' || row.Network === filterNetwork;
      const contentMatch = filterContentType === 'all' || row['Content Type'] === filterContentType;
      const postTypeMatch = filterPostType === 'all' || row['Post Type'] === filterPostType;
      const profileMatch = filterProfile === 'all' || row.Profile === filterProfile;
      
      // Text search
      const searchMatch = !searchText || 
        (row.Post && row.Post.toLowerCase().includes(searchText.toLowerCase())) ||
        (row.Profile && row.Profile.toLowerCase().includes(searchText.toLowerCase()));
      
      // Date range
      let dateMatch = true;
      if (dateFrom || dateTo) {
        const rowDate = new Date(row.Date);
        if (dateFrom && rowDate < new Date(dateFrom)) dateMatch = false;
        if (dateTo && rowDate > new Date(dateTo)) dateMatch = false;
      }
      
      // Engagement range
      const engMatch = (!minEngagements || row.Engagements >= parseFloat(minEngagements)) &&
                       (!maxEngagements || row.Engagements <= parseFloat(maxEngagements));
      
      // Reach range
      const reachMatch = (!minReach || row.Reach >= parseFloat(minReach)) &&
                         (!maxReach || row.Reach <= parseFloat(maxReach));
      
      return networkMatch && contentMatch && postTypeMatch && profileMatch && 
             searchMatch && dateMatch && engMatch && reachMatch;
    });
  }, [data, filterNetwork, filterContentType, filterPostType, filterProfile, 
      searchText, dateFrom, dateTo, minEngagements, maxEngagements, minReach, maxReach]);

  const saveView = async () => {
    if (!viewName.trim()) return;
    
    const view = {
      name: viewName,
      metrics: selectedMetrics,
      columns: selectedColumns,
      filterNetwork,
      filterContentType,
      filterPostType,
      filterProfile,
      searchText,
      dateFrom,
      dateTo,
      minEngagements,
      maxEngagements,
      minReach,
      maxReach,
      createdAt: new Date().toISOString()
    };

    try {
      await window.storage.set(`view:${Date.now()}`, JSON.stringify(view));
      await loadSavedViews();
      setShowCreateView(false);
      setViewName('');
    } catch (error) {
      console.error('Error saving view:', error);
    }
  };

  const loadView = (view) => {
    setSelectedMetrics(view.metrics);
    setSelectedColumns(view.columns);
    setFilterNetwork(view.filterNetwork || 'all');
    setFilterContentType(view.filterContentType || 'all');
    setFilterPostType(view.filterPostType || 'all');
    setFilterProfile(view.filterProfile || 'all');
    setSearchText(view.searchText || '');
    setDateFrom(view.dateFrom || '');
    setDateTo(view.dateTo || '');
    setMinEngagements(view.minEngagements || '');
    setMaxEngagements(view.maxEngagements || '');
    setMinReach(view.minReach || '');
    setMaxReach(view.maxReach || '');
    setCurrentView(view);
    setShowCreateView(false);
  };

  const deleteView = async (key) => {
    try {
      await window.storage.delete(key);
      await loadSavedViews();
      if (currentView && currentView.key === key) {
        setCurrentView(null);
      }
    } catch (error) {
      console.error('Error deleting view:', error);
    }
  };

  const getChartData = () => {
    const grouped = {};
    filteredData.forEach(row => {
      const date = row.Date?.split(' ')[0] || 'Unknown';
      if (!grouped[date]) {
        grouped[date] = { date };
        selectedMetrics.forEach(metric => grouped[date][metric] = 0);
      }
      selectedMetrics.forEach(metric => {
        grouped[date][metric] += row[metric] || 0;
      });
    });
    return Object.values(grouped).sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const getNetworkDistribution = () => {
    const networks = {};
    filteredData.forEach(row => {
      const network = row.Network || 'Unknown';
      networks[network] = (networks[network] || 0) + (row.Engagements || 0);
    });
    return Object.entries(networks).map(([name, value]) => ({ name, value }));
  };

  const getContentTypeDistribution = () => {
    const types = {};
    filteredData.forEach(row => {
      const type = row['Content Type'] || 'Unknown';
      types[type] = (types[type] || 0) + (row.Engagements || 0);
    });
    return Object.entries(types).map(([name, value]) => ({ name, value }));
  };

  const getTotalStats = () => {
    return {
      totalPosts: filteredData.length,
      totalEngagements: filteredData.reduce((sum, row) => sum + (row.Engagements || 0), 0),
      totalReach: filteredData.reduce((sum, row) => sum + (row.Reach || 0), 0),
      totalOrganicReach: filteredData.reduce((sum, row) => sum + (row['Organic Reach'] || 0), 0),
      totalImpressions: filteredData.reduce((sum, row) => sum + (row.Impressions || 0), 0),
      avgEngagementRate: (filteredData.reduce((sum, row) => {
        const rate = parseFloat(row['Engagement Rate (per Reach)']?.toString().replace('%', '')) || 0;
        return sum + rate;
      }, 0) / filteredData.length).toFixed(2)
    };
  };

  const stats = data.length > 0 ? getTotalStats() : null;
  const chartData = getChartData();
  const networkData = getNetworkDistribution();
  const contentTypeData = getContentTypeDistribution();

  const COLORS = ['#00f5ff', '#ff00ea', '#ffaa00', '#00ff88', '#ff4757', '#5f27cd', '#a29bfe'];

  const networks = [...new Set(data.map(row => row.Network))].filter(Boolean);
  const contentTypes = [...new Set(data.map(row => row['Content Type']))].filter(Boolean);
  const postTypes = [...new Set(data.map(row => row['Post Type']))].filter(Boolean);
  const profiles = [...new Set(data.map(row => row.Profile))].filter(Boolean);

  const resetData = () => {
    if (window.confirm('Are you sure you want to upload a new CSV? Current data will be cleared.')) {
      setData([]);
      setSavedViews([]);
      setCurrentView(null);
      clearFilters();
    }
  };

  const clearFilters = () => {
    setFilterNetwork('all');
    setFilterContentType('all');
    setFilterPostType('all');
    setFilterProfile('all');
    setSearchText('');
    setDateFrom('');
    setDateTo('');
    setMinEngagements('');
    setMaxEngagements('');
    setMinReach('');
    setMaxReach('');
  };

  const hasActiveFilters = filterNetwork !== 'all' || filterContentType !== 'all' || 
    filterPostType !== 'all' || filterProfile !== 'all' || searchText || dateFrom || 
    dateTo || minEngagements || maxEngagements || minReach || maxReach;

  const getPostsForDate = (date) => {
    if (!date) return [];
    return filteredData.filter(row => {
      const rowDate = row.Date?.split(' ')[0];
      return rowDate === date;
    });
  };

  const selectedDatePosts = selectedDate ? getPostsForDate(selectedDate) : [];

  const exportToCSV = () => {
    const headers = selectedColumns.join(',');
    const rows = filteredData.map(row => 
      selectedColumns.map(col => {
        const value = row[col] || '';
        return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
      }).join(',')
    );
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `social-media-data-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f1419 100%)',
      color: '#e8eaed',
      fontFamily: "'IBM Plex Mono', monospace",
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background elements */}
      <div style={{
        position: 'fixed',
        top: '10%',
        right: '-10%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(0,245,255,0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        animation: 'float 20s ease-in-out infinite',
        zIndex: 0
      }} />
      <div style={{
        position: 'fixed',
        bottom: '10%',
        left: '-10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(255,0,234,0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        animation: 'float 25s ease-in-out infinite reverse',
        zIndex: 0
      }} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Playfair+Display:wght@700;900&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(50px, 50px) scale(1.1); }
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 24px;
          transition: all 0.3s ease;
          animation: slideIn 0.5s ease-out forwards;
        }

        .glass-card:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(0, 245, 255, 0.3);
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .stat-card {
          background: linear-gradient(135deg, rgba(0,245,255,0.1) 0%, rgba(255,0,234,0.1) 100%);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 20px;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 30px rgba(0, 245, 255, 0.2);
        }

        .btn {
          padding: 10px 20px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.05);
          color: #e8eaed;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .btn:hover {
          background: rgba(0, 245, 255, 0.2);
          border-color: #00f5ff;
          transform: translateY(-2px);
        }

        .btn-primary {
          background: linear-gradient(135deg, #00f5ff 0%, #00c8ff 100%);
          border: none;
          color: #0a0e27;
          font-weight: 600;
        }

        .btn-primary:hover {
          background: linear-gradient(135deg, #00ffff 0%, #00d4ff 100%);
          box-shadow: 0 6px 20px rgba(0, 245, 255, 0.4);
        }

        input[type="text"], input[type="file"], select {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 10px 14px;
          color: #e8eaed;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          transition: all 0.3s ease;
          width: 100%;
        }

        input[type="date"], input[type="number"] {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 10px 14px;
          color: #e8eaed;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          transition: all 0.3s ease;
          width: 100%;
        }

        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
        }

        input[type="text"]:focus, select:focus, input[type="date"]:focus, input[type="number"]:focus {
          outline: none;
          border-color: #00f5ff;
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 0 0 3px rgba(0, 245, 255, 0.1);
        }

        input[type="checkbox"] {
          accent-color: #00f5ff;
          width: 18px;
          height: 18px;
          cursor: pointer;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }

        th {
          background: rgba(0, 245, 255, 0.1);
          padding: 12px;
          text-align: left;
          font-weight: 600;
          border-bottom: 2px solid rgba(0, 245, 255, 0.3);
          position: sticky;
          top: 0;
          z-index: 10;
        }

        td {
          padding: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        tr:hover {
          background: rgba(255, 255, 255, 0.03);
        }

        a {
          color: #00f5ff;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        a:hover {
          color: #00ffff;
          text-decoration: underline;
        }

        .metric-chip {
          display: inline-block;
          padding: 4px 12px;
          background: rgba(0, 245, 255, 0.15);
          border: 1px solid rgba(0, 245, 255, 0.3);
          border-radius: 20px;
          font-size: 12px;
          margin: 4px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .metric-chip:hover {
          background: rgba(0, 245, 255, 0.3);
          transform: scale(1.05);
        }

        .metric-chip.selected {
          background: linear-gradient(135deg, #00f5ff 0%, #00c8ff 100%);
          color: #0a0e27;
          font-weight: 600;
          border-color: transparent;
        }

        .upload-area {
          border: 2px dashed rgba(0, 245, 255, 0.3);
          border-radius: 12px;
          padding: 40px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          background: rgba(0, 245, 255, 0.03);
        }

        .upload-area:hover {
          border-color: #00f5ff;
          background: rgba(0, 245, 255, 0.08);
        }

        .view-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .view-card:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(0, 245, 255, 0.3);
          transform: translateX(4px);
        }

        .view-card.active {
          border-color: #00f5ff;
          background: rgba(0, 245, 255, 0.1);
        }

        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(0, 245, 255, 0.3);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 245, 255, 0.5);
        }
      `}</style>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1600px', margin: '0 auto', padding: '40px 20px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '56px',
              fontWeight: '900',
              margin: '0 0 10px 0',
              background: 'linear-gradient(135deg, #00f5ff 0%, #ff00ea 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-2px'
            }}>
              Social Analytics
            </h1>
            <p style={{ fontSize: '16px', color: 'rgba(255, 255, 255, 0.6)', margin: 0 }}>
              Data-driven insights for your social media performance
            </p>
          </div>
          {data.length > 0 && (
            <button className="btn" onClick={resetData} style={{ marginTop: '10px' }}>
              <Upload size={18} />
              Upload New CSV
            </button>
          )}
        </div>

        {/* Upload Section */}
        {data.length === 0 && (
          <div className="glass-card" style={{ marginBottom: '30px' }}>
            <div onClick={handleFileUpload} className="upload-area">
              <Upload size={48} style={{ color: '#00f5ff', marginBottom: '16px' }} />
              <h3 style={{ margin: '0 0 8px 0', fontSize: '20px' }}>Upload CSV Data</h3>
              <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.6)', fontSize: '14px' }}>
                Click to select your social media performance CSV
              </p>
            </div>
          </div>
        )}

        {data.length > 0 && (
          <>
            {/* Stats Overview */}
            {stats && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '30px' }}>
                <div className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <TrendingUp size={24} style={{ color: '#00f5ff' }} />
                    <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Posts</span>
                  </div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#00f5ff' }}>{stats.totalPosts.toLocaleString()}</div>
                </div>
                <div className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <Heart size={24} style={{ color: '#ff00ea' }} />
                    <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Engagements</span>
                  </div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#ff00ea' }}>{stats.totalEngagements.toLocaleString()}</div>
                </div>
                <div className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <Eye size={24} style={{ color: '#ffaa00' }} />
                    <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Reach</span>
                  </div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#ffaa00' }}>{stats.totalReach.toLocaleString()}</div>
                </div>
                <div className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <Eye size={24} style={{ color: '#a29bfe' }} />
                    <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Organic Reach</span>
                  </div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#a29bfe' }}>{stats.totalOrganicReach.toLocaleString()}</div>
                </div>
                <div className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <MessageCircle size={24} style={{ color: '#00ff88' }} />
                    <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Impressions</span>
                  </div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#00ff88' }}>{stats.totalImpressions.toLocaleString()}</div>
                </div>
                <div className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <Share2 size={24} style={{ color: '#5f27cd' }} />
                    <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Avg Eng. Rate</span>
                  </div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#5f27cd' }}>{stats.avgEngagementRate}%</div>
                </div>
              </div>
            )}

            {/* Main Content */}
            <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '30px' }}>
              {/* Sidebar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Create View Button */}
                <button className="btn btn-primary" onClick={() => setShowCreateView(!showCreateView)}>
                  <Plus size={18} />
                  New View
                </button>

                {/* Saved Views */}
                <div className="glass-card" style={{ padding: '16px' }}>
                  <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 16px 0', color: 'rgba(255, 255, 255, 0.6)' }}>
                    Saved Views
                  </h3>
                  {loading ? (
                    <div style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.4)', fontSize: '12px' }}>Loading...</div>
                  ) : savedViews.length === 0 ? (
                    <div style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.4)', fontSize: '12px' }}>No saved views yet</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {savedViews.map(view => (
                        <div
                          key={view.key}
                          className={`view-card ${currentView?.key === view.key ? 'active' : ''}`}
                          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                        >
                          <div onClick={() => loadView(view)} style={{ flex: 1 }}>
                            <div style={{ fontWeight: '600', marginBottom: '4px', fontSize: '13px' }}>{view.name}</div>
                            <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)' }}>
                              {view.metrics.length} metrics • {view.columns.length} columns
                            </div>
                          </div>
                          <button
                            className="btn"
                            onClick={(e) => { e.stopPropagation(); deleteView(view.key); }}
                            style={{ padding: '6px', minWidth: 'auto' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Filters */}
                <div className="glass-card" style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', margin: 0, color: 'rgba(255, 255, 255, 0.6)' }}>
                      <Filter size={14} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                      Filters
                    </h3>
                    {hasActiveFilters && (
                      <button 
                        className="btn" 
                        onClick={clearFilters}
                        style={{ 
                          padding: '4px 8px', 
                          fontSize: '11px',
                          background: 'rgba(255, 0, 0, 0.1)',
                          borderColor: 'rgba(255, 0, 0, 0.3)'
                        }}
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  
                  {/* Basic Filters */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'rgba(255, 255, 255, 0.6)' }}>Search Posts</label>
                      <input
                        type="text"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder="Search in posts..."
                        style={{ fontSize: '12px' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'rgba(255, 255, 255, 0.6)' }}>Network</label>
                      <select value={filterNetwork} onChange={(e) => setFilterNetwork(e.target.value)}>
                        <option value="all">All Networks</option>
                        {networks.map(net => <option key={net} value={net}>{net}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'rgba(255, 255, 255, 0.6)' }}>Content Type</label>
                      <select value={filterContentType} onChange={(e) => setFilterContentType(e.target.value)}>
                        <option value="all">All Types</option>
                        {contentTypes.map(type => <option key={type} value={type}>{type}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Advanced Filters Toggle */}
                  <button 
                    className="btn" 
                    onClick={() => setShowFilters(!showFilters)}
                    style={{ width: '100%', justifyContent: 'center', marginBottom: showFilters ? '16px' : 0 }}
                  >
                    {showFilters ? 'Hide' : 'Show'} Advanced Filters
                  </button>

                  {/* Advanced Filters */}
                  {showFilters && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'rgba(255, 255, 255, 0.6)' }}>Post Type</label>
                        <select value={filterPostType} onChange={(e) => setFilterPostType(e.target.value)}>
                          <option value="all">All Post Types</option>
                          {postTypes.map(type => <option key={type} value={type}>{type}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'rgba(255, 255, 255, 0.6)' }}>Profile</label>
                        <select value={filterProfile} onChange={(e) => setFilterProfile(e.target.value)}>
                          <option value="all">All Profiles</option>
                          {profiles.map(profile => <option key={profile} value={profile}>{profile}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'rgba(255, 255, 255, 0.6)' }}>Date Range</label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <input
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                            placeholder="From"
                            style={{ fontSize: '12px' }}
                          />
                          <input
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                            placeholder="To"
                            style={{ fontSize: '12px' }}
                          />
                        </div>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'rgba(255, 255, 255, 0.6)' }}>Engagements Range</label>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <input
                            type="number"
                            value={minEngagements}
                            onChange={(e) => setMinEngagements(e.target.value)}
                            placeholder="Min"
                            style={{ fontSize: '12px' }}
                          />
                          <input
                            type="number"
                            value={maxEngagements}
                            onChange={(e) => setMaxEngagements(e.target.value)}
                            placeholder="Max"
                            style={{ fontSize: '12px' }}
                          />
                        </div>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'rgba(255, 255, 255, 0.6)' }}>Reach Range</label>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <input
                            type="number"
                            value={minReach}
                            onChange={(e) => setMinReach(e.target.value)}
                            placeholder="Min"
                            style={{ fontSize: '12px' }}
                          />
                          <input
                            type="number"
                            value={maxReach}
                            onChange={(e) => setMaxReach(e.target.value)}
                            placeholder="Max"
                            style={{ fontSize: '12px' }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Main Panel */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                {/* Create View Modal */}
                {showCreateView && (
                  <div className="glass-card">
                    <h3 style={{ fontSize: '20px', marginBottom: '20px' }}>Create New View</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', marginBottom: '8px', color: 'rgba(255, 255, 255, 0.6)' }}>View Name</label>
                        <input
                          type="text"
                          value={viewName}
                          onChange={(e) => setViewName(e.target.value)}
                          placeholder="e.g., Instagram Reels Performance"
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', marginBottom: '8px', color: 'rgba(255, 255, 255, 0.6)' }}>Select Metrics for Charts</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                          {metrics.map(metric => (
                            <span
                              key={metric}
                              className={`metric-chip ${selectedMetrics.includes(metric) ? 'selected' : ''}`}
                              onClick={() => {
                                setSelectedMetrics(prev =>
                                  prev.includes(metric) ? prev.filter(m => m !== metric) : [...prev, metric]
                                );
                              }}
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', marginBottom: '8px', color: 'rgba(255, 255, 255, 0.6)' }}>Select Columns for Table</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                          {allColumns.map(col => (
                            <label key={col} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer' }}>
                              <input
                                type="checkbox"
                                checked={selectedColumns.includes(col)}
                                onChange={(e) => {
                                  setSelectedColumns(prev =>
                                    e.target.checked ? [...prev, col] : prev.filter(c => c !== col)
                                  );
                                }}
                              />
                              {col}
                            </label>
                          ))}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <button className="btn btn-primary" onClick={saveView}>
                          <Save size={18} />
                          Save View
                        </button>
                        <button className="btn" onClick={() => setShowCreateView(false)}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Charts */}
                <div className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <div>
                      <h3 style={{ fontSize: '20px', margin: '0 0 4px 0' }}>Performance Trends</h3>
                      <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.5)' }}>
                        Showing {filteredData.length} of {data.length} posts • Click on any day to see post details
                        {hasActiveFilters && (
                          <span style={{ marginLeft: '8px', color: '#00f5ff' }}>
                            • {[filterNetwork !== 'all', filterContentType !== 'all', filterPostType !== 'all', 
                              filterProfile !== 'all', searchText, dateFrom || dateTo, 
                              minEngagements || maxEngagements, minReach || maxReach]
                              .filter(Boolean).length} filter{[filterNetwork !== 'all', filterContentType !== 'all', filterPostType !== 'all', 
                              filterProfile !== 'all', searchText, dateFrom || dateTo, 
                              minEngagements || maxEngagements, minReach || maxReach]
                              .filter(Boolean).length !== 1 ? 's' : ''} active
                          </span>
                        )}
                      </div>
                      {selectedDate && (
                        <div style={{ 
                          marginTop: '8px', 
                          fontSize: '13px', 
                          color: '#00f5ff',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          📍 Viewing {selectedDatePosts.length} post{selectedDatePosts.length !== 1 ? 's' : ''} from {selectedDate}
                          <button 
                            className="btn" 
                            onClick={() => setSelectedDate(null)}
                            style={{ 
                              padding: '4px 8px', 
                              fontSize: '11px',
                              background: 'rgba(255, 0, 0, 0.1)',
                              borderColor: 'rgba(255, 0, 0, 0.3)'
                            }}
                          >
                            Clear
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart 
                      data={chartData}
                      onClick={(data) => {
                        if (data && data.activeLabel) {
                          setSelectedDate(data.activeLabel);
                        }
                      }}
                      style={{ cursor: 'pointer' }}
                    >
                      <defs>
                        {selectedMetrics.map((metric, idx) => (
                          <linearGradient key={metric} id={`color${idx}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={COLORS[idx % COLORS.length]} stopOpacity={0.3}/>
                            <stop offset="95%" stopColor={COLORS[idx % COLORS.length]} stopOpacity={0}/>
                          </linearGradient>
                        ))}
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                      <XAxis dataKey="date" stroke="rgba(255, 255, 255, 0.4)" style={{ fontSize: '11px' }} />
                      <YAxis stroke="rgba(255, 255, 255, 0.4)" style={{ fontSize: '11px' }} />
                      <Tooltip
                        contentStyle={{
                          background: 'rgba(10, 14, 39, 0.95)',
                          border: '1px solid rgba(0, 245, 255, 0.3)',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      {selectedMetrics.map((metric, idx) => (
                        <Area
                          key={metric}
                          type="monotone"
                          dataKey={metric}
                          stroke={COLORS[idx % COLORS.length]}
                          fillOpacity={1}
                          fill={`url(#color${idx})`}
                          strokeWidth={2}
                        />
                      ))}
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Selected Date Posts Detail */}
                {selectedDate && selectedDatePosts.length > 0 && (
                  <div className="glass-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                      <div>
                        <h3 style={{ fontSize: '20px', margin: 0 }}>
                          Posts from {selectedDate}
                        </h3>
                        <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.5)', marginTop: '4px' }}>
                          {selectedDatePosts.length} post{selectedDatePosts.length !== 1 ? 's' : ''}
                        </div>
                      </div>
                      <button 
                        className="btn" 
                        onClick={() => setSelectedDate(null)}
                        style={{ 
                          background: 'rgba(255, 0, 0, 0.1)',
                          borderColor: 'rgba(255, 0, 0, 0.3)'
                        }}
                      >
                        <X size={18} />
                        Close
                      </button>
                    </div>
                    <div style={{ maxHeight: '500px', overflow: 'auto' }}>
                      <table>
                        <thead>
                          <tr>
                            <th style={{ minWidth: '80px' }}>Time</th>
                            <th style={{ minWidth: '100px' }}>Network</th>
                            <th style={{ minWidth: '100px' }}>Post Type</th>
                            <th style={{ minWidth: '100px' }}>Profile</th>
                            <th style={{ minWidth: '300px' }}>Post Content</th>
                            <th style={{ minWidth: '80px' }}>Engagements</th>
                            <th style={{ minWidth: '80px' }}>Reach</th>
                            <th style={{ minWidth: '80px' }}>Organic Reach</th>
                            <th style={{ minWidth: '80px' }}>Impressions</th>
                            <th style={{ minWidth: '80px' }}>Reactions</th>
                            <th style={{ minWidth: '80px' }}>Comments</th>
                            <th style={{ minWidth: '80px' }}>Shares</th>
                            <th style={{ minWidth: '80px' }}>Saves</th>
                            <th style={{ minWidth: '100px' }}>Eng. Rate</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedDatePosts.map((post, idx) => (
                            <tr key={idx}>
                              <td>{post.Date?.split(' ')[1] || '-'}</td>
                              <td>
                                <span style={{ 
                                  padding: '4px 8px', 
                                  background: 'rgba(0, 245, 255, 0.15)',
                                  borderRadius: '4px',
                                  fontSize: '11px',
                                  fontWeight: '600'
                                }}>
                                  {post.Network}
                                </span>
                              </td>
                              <td>{post['Post Type']}</td>
                              <td style={{ fontSize: '11px' }}>{post.Profile}</td>
                              <td>
                                <div style={{ 
                                  maxWidth: '300px', 
                                  overflow: 'hidden', 
                                  textOverflow: 'ellipsis',
                                  display: '-webkit-box',
                                  WebkitLineClamp: 3,
                                  WebkitBoxOrient: 'vertical',
                                  fontSize: '12px',
                                  lineHeight: '1.4'
                                }}>
                                  {post.Post || '-'}
                                </div>
                                {post.Link && (
                                  <a 
                                    href={post.Link} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    style={{ 
                                      color: '#00f5ff', 
                                      fontSize: '11px',
                                      textDecoration: 'none',
                                      display: 'inline-block',
                                      marginTop: '4px'
                                    }}
                                  >
                                    View Post →
                                  </a>
                                )}
                              </td>
                              <td style={{ fontWeight: '600', color: '#ff00ea' }}>
                                {(post.Engagements || 0).toLocaleString()}
                              </td>
                              <td style={{ fontWeight: '600', color: '#ffaa00' }}>
                                {(post.Reach || 0).toLocaleString()}
                              </td>
                              <td style={{ fontWeight: '600', color: '#a29bfe' }}>
                                {(post['Organic Reach'] || 0).toLocaleString()}
                              </td>
                              <td style={{ fontWeight: '600', color: '#00ff88' }}>
                                {(post.Impressions || 0).toLocaleString()}
                              </td>
                              <td>{(post.Reactions || 0).toLocaleString()}</td>
                              <td>{(post.Comments || 0).toLocaleString()}</td>
                              <td>{(post.Shares || 0).toLocaleString()}</td>
                              <td>{(post.Saves || 0).toLocaleString()}</td>
                              <td>
                                <span style={{
                                  padding: '4px 8px',
                                  background: parseFloat(post['Engagement Rate (per Reach)']?.toString().replace('%', '')) > 1 
                                    ? 'rgba(0, 255, 136, 0.15)' 
                                    : 'rgba(255, 255, 255, 0.05)',
                                  borderRadius: '4px',
                                  fontSize: '11px',
                                  fontWeight: '600'
                                }}>
                                  {post['Engagement Rate (per Reach)'] || '-'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Distribution Charts */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div className="glass-card">
                    <h3 style={{ fontSize: '18px', marginBottom: '20px' }}>Engagements by Network</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={networkData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {networkData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            background: 'rgba(10, 14, 39, 0.95)',
                            border: '1px solid rgba(0, 245, 255, 0.3)',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="glass-card">
                    <h3 style={{ fontSize: '18px', marginBottom: '20px' }}>Engagements by Content Type</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={contentTypeData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                        <XAxis dataKey="name" stroke="rgba(255, 255, 255, 0.4)" style={{ fontSize: '11px' }} />
                        <YAxis stroke="rgba(255, 255, 255, 0.4)" style={{ fontSize: '11px' }} />
                        <Tooltip
                          contentStyle={{
                            background: 'rgba(10, 14, 39, 0.95)',
                            border: '1px solid rgba(0, 245, 255, 0.3)',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Bar dataKey="value" fill="#00f5ff" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Data Table */}
                <div className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '20px', margin: 0 }}>Data Table</h3>
                    <button className="btn" onClick={exportToCSV}>
                      <Download size={18} />
                      Export CSV
                    </button>
                  </div>
                  <div style={{ maxHeight: '600px', overflow: 'auto' }}>
                    <table>
                      <thead>
                        <tr>
                          {selectedColumns.map(col => (
                            <th key={col}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filteredData.slice(0, 100).map((row, idx) => (
                          <tr key={idx}>
                            {selectedColumns.map(col => (
                              <td key={col}>
                                {col === 'Post' ? (
                                  <div style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {row[col]}
                                  </div>
                                ) : typeof row[col] === 'number' ? (
                                  row[col].toLocaleString()
                                ) : (
                                  row[col] || '-'
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {filteredData.length > 100 && (
                      <div style={{ padding: '20px', textAlign: 'center', color: 'rgba(255, 255, 255, 0.5)', fontSize: '12px' }}>
                        Showing first 100 of {filteredData.length} posts
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};



// Render app
document.getElementById('loading').classList.add('hidden');
ReactDOM.render(React.createElement(SocialMediaDashboard), document.getElementById('root'));
