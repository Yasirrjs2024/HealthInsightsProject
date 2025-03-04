// dialogs/HealthMetrics.js
import React, {useState, useEffect, useContext} from 'react';
import axios from 'axios';
import MessageBoxContext from './MessageBoxContext';
import './styles/HealthMetrics.css';

const HealthMetrics = () => {
    const [metrics, setMetrics] = useState([]);
    const [metricType, setMetricType] = useState('');
    const [value, setValue] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const {showMessage} = useContext(MessageBoxContext);
    const userId = localStorage.getItem('userId');
    const [insights, setInsights] = useState('');
    const [insightsRequested, setInsightsRequested] = useState(false);

    const metricOptions = ["Heart Rate", "Temperature", "Systolic BP", "Diastolic BP", "Blood Sugar"];

    useEffect(() => {
        fetchMetrics();
    }, []);

    const fetchMetrics = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get('http://localhost:8080/api/metrics', {params: {userId}});
            setMetrics(response.data);
        } catch (error) {
            showMessage('Failed to fetch metrics. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const addMetric = () => {
        if (!metricType || !value) {
            showMessage('Please select a Metric Type and enter a Value.');
            return;
        }
        axios.post('http://localhost:8080/api/metrics', {
            metricType,
            value: parseFloat(value),
        }, {
            params: {userId},
        })
            .then(() => {
                showMessage('Metric added successfully!');
                fetchMetrics();
            })
            .catch(error => {
                showMessage('Failed to add metric. Please try again.');
            });
    };

    const exportMetricsCSV = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/metrics/export/csv`, {
                params: {userId},
                responseType: 'blob'
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `health_metrics.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            showMessage(`Failed to export CSV file.`);
        }
    };

    const getHealthInsights = async () => {
        setInsightsRequested(true);
        try {
            const response = await axios.get(`http://localhost:8080/api/metrics/insights`, { params: { userId } });

            if (response.data && response.data.trim() !== '') {
                setInsights(response.data);
            } else {
                setInsights(null); // No insights
            }
        } catch (error) {
            showMessage('Failed to fetch health insights.');
        }
    };

    const clearMetrics = async () => {
        if (!userId) {
            showMessage("User ID is missing. Please try again.");
            return;
        }
        if (!window.confirm("Are you sure you want to delete all metrics? This action cannot be undone.")) {
            return;
        }

        try {
            await axios.delete(`http://localhost:8080/api/metrics/delete`, {
                params: { userId },
            });
            showMessage("All health metrics have been deleted.");
            setMetrics([]);
        } catch (error) {
            console.error("Error deleting metrics:", error);
            showMessage("Failed to delete metrics. Please try again.");
        }
    };

    return (
        <div className="health-metrics">
            <h2>Health Metrics</h2>
            <div className="metric-inputs">
                <label>Metric Type:</label>
                <select value={metricType} onChange={(e) => setMetricType(e.target.value)}>
                    <option value="">Select a Metric</option>
                    {metricOptions.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>

                <label>Value:</label>
                <input
                    type="number"
                    placeholder="Enter Value"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />

                <div className="button-group">
                    <button onClick={addMetric}>Add Metric</button>
                    <button onClick={exportMetricsCSV}>Export CSV</button>
                    <button onClick={getHealthInsights}>Get Health Insights</button>
                    <button onClick={clearMetrics}>Clear Metrics</button>
                </div>
            </div>
            {isLoading ? (
                <p>Loading metrics...</p>
            ) : metrics.length === 0 ? (
                <p>You don't have Health Metrics yet.</p>
            ) : (
                <div className="metric-table-container">
                    <table>
                        <thead>
                        <tr>
                            <th>Type</th>
                            <th>Value</th>
                            <th>Time</th>
                        </tr>
                        </thead>
                        <tbody>
                        {metrics.map((metric) => (
                            <tr key={metric.id}>
                                <td>{metric.metricType}</td>
                                <td>{metric.value}</td>
                                <td>{metric.timestamp}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
            {insightsRequested && (
                <div className="health-insights">
                    <h3>Health Insights</h3>
                    {insights ? (
                        <p>{insights}</p>
                    ) : (
                        <p>No insights available yet. Please add some health metrics or refresh for updates.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default HealthMetrics;