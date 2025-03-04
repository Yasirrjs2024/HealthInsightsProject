// dialogs/MLPatientMetrics.js
import React, {useState, useContext, useEffect} from 'react';
import axios from 'axios';
import MessageBoxContext from './MessageBoxContext';
import Chart from 'chart.js/auto';
import {Line} from 'react-chartjs-2';
import './styles/MLPatientMetrics.css';
import './styles/PatientMetrics.css';
import {UserContext} from "../components/UserContext";

const MLPatientMetrics = () => {
    const [patients, setPatients] = useState([]);
    const [selectedPatientId, setSelectedPatientId] = useState(null);
    const [metrics, setMetrics] = useState([]);
    const { id: loggedInUserId, username } = useContext(UserContext);
    const [heartRate, setHeartRate] = useState('');
    const [temperature, setTemperature] = useState('');
    const [systolicBP, setSystolicBP] = useState('');
    const [diastolicBP, setDiastolicBP] = useState('');
    const [bloodSugar, setBloodSugar] = useState('');
    const [prediction, setPrediction] = useState(null);
    const [analysisSummary, setAnalysisSummary] = useState('');
    const [healthInsights, setHealthInsights] = useState('');
    const [chartHistoryData, setChartHistoryData] = useState(null);
    const [loading, setLoading] = useState(false);
    const { showMessage } = useContext(MessageBoxContext);

    // Health Metric Limits
    const healthLimits = {
        heartRate: { min: 50, max: 100 },
        temperature: { min: 35, max: 38 },
        systolicBP: { min: 90, max: 140 },
        diastolicBP: { min: 60, max: 90 },
        bloodSugar: { min: 70, max: 140 },
    };

    const fetchPatients = () => {
        axios.get('http://localhost:8080/api/users/patients')
            .then(response => setPatients(response.data))
            .catch(error => {
                showMessage('Failed to fetch patients. Please try again.');
            });
    };
    const fetchMetrics = (patientId) => {
        axios.get('http://localhost:8080/api/metrics', {
            params: { userId: patientId },
        })
            .then(response => setMetrics(response.data))
            .catch(error => {
                showMessage('Failed to fetch metrics. Please try again.');
            });
    };
    useEffect(() => {
        fetchPatients();
    }, []);

    // Send analysisSummary to the selected patient
    const sendAnalysisSummary = () => {
        if (!selectedPatientId || !analysisSummary.trim()) {
            showMessage('Patient and analysis summary are required.');
            return;
        }

        axios.post(
            `http://localhost:8080/api/messages`,
            {
                sender: { id: loggedInUserId },
                receiver: { id: selectedPatientId },
                content: analysisSummary,
            },
            {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
            }
        )
            .then(() => {
                showMessage('Analysis summary sent to the patient successfully.');
            })
            .catch((error) => {
                showMessage('Failed to send analysis summary.');
            });
    };

    // Send healthInsights to the selected patient
    const sendHealthInsights = () => {
        if (!selectedPatientId || !healthInsights.trim()) {
            showMessage('Patient and health insights are required.');
            return;
        }

        axios.post(
            `http://localhost:8080/api/messages`,
            {
                sender: { id: loggedInUserId },
                receiver: { id: selectedPatientId },
                content: healthInsights,
            },
            {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
            }
        )
            .then(() => {
                showMessage('Health insights sent to the patient successfully.');
            })
            .catch((error) => {
                showMessage('Failed to send health insights.');
            });
    }

    const generateHealthInsights = () => {
        let insights = [];
        // Heart Rate
        if (heartRate < healthLimits.heartRate.min) {
            insights.push("⚠️ Heart Rate is too low. Monitor for dizziness or fatigue.");
            insights.push("🩺 Recommended: Increase potassium intake (bananas, avocados). Drink more fluids.");
            insights.push("💊 Suggested Medication: Consult a doctor about beta-blockers.");
        } else if (heartRate > healthLimits.heartRate.max) {
            insights.push("⚠️ High Heart Rate detected. Watch for symptoms like chest pain or palpitations.");
            insights.push("🩺 Recommended: Reduce caffeine and alcohol intake. Try relaxation exercises.");
            insights.push("💊 Suggested Medication: Consider beta-blockers (Metoprolol, Atenolol).");
        } else {
            insights.push("✅ Heart Rate is normal.");
        }

        // Temperature
        if (temperature < healthLimits.temperature.min) {
            insights.push("⚠️ Low body temperature detected. Risk of hypothermia.");
            insights.push("🩺 Recommended: Wear warm clothing and drink warm fluids (tea, soup).");
            insights.push("💊 Suggested Medication: No specific medication, but monitor for infection.");
        } else if (temperature > healthLimits.temperature.max) {
            insights.push("⚠️ High fever detected. Consider hydration and monitoring.");
            insights.push("🩺 Recommended: Increase fluid intake (water, electrolyte drinks). Avoid heavy meals.");
            insights.push("💊 Suggested Medication: Acetaminophen (Tylenol) or Ibuprofen.");
        } else {
            insights.push("✅ Temperature is within the normal range.");
        }

        // Systolic Blood Pressure
        if (systolicBP < healthLimits.systolicBP.min) {
            insights.push("⚠️ Systolic Blood Pressure is too low. Risk of hypotension.");
            insights.push("🩺 Recommended: Increase salt intake (pickles, olives) and drink more water.");
            insights.push("💊 Suggested Medication: Fludrocortisone (consult doctor).");
        } else if (systolicBP > healthLimits.systolicBP.max) {
            insights.push("⚠️ High Systolic Blood Pressure detected. Monitor closely for hypertension.");
            insights.push("🩺 Recommended: Reduce salt and processed food. Increase potassium-rich foods (spinach, beans).");
            insights.push("💊 Suggested Medication: ACE inhibitors (Lisinopril, Ramipril).");
        } else {
            insights.push("✅ Systolic Blood Pressure is normal.");
        }

        // Diastolic Blood Pressure
        if (diastolicBP < healthLimits.diastolicBP.min) {
            insights.push("⚠️ Diastolic Blood Pressure is too low. Risk of fainting or dizziness.");
            insights.push("🩺 Recommended: Eat small frequent meals and increase water intake.");
            insights.push("💊 Suggested Medication: Midodrine (consult doctor).");
        } else if (diastolicBP > healthLimits.diastolicBP.max) {
            insights.push("⚠️ High Diastolic Blood Pressure detected. Lifestyle changes may help.");
            insights.push("🩺 Recommended: Reduce sodium, eat whole grains, and exercise regularly.");
            insights.push("💊 Suggested Medication: Diuretics (Hydrochlorothiazide).");
        } else {
            insights.push("✅ Diastolic Blood Pressure is within the normal range.");
        }

        // Blood Sugar
        if (bloodSugar < healthLimits.bloodSugar.min) {
            insights.push("⚠️ Low Blood Sugar detected. Risk of hypoglycemia.");
            insights.push("🩺 Recommended: Eat fast-acting carbs (fruit juice, honey) and small protein-rich meals.");
            insights.push("💊 Suggested Medication: Glucose tablets or gel.");
        } else if (bloodSugar > healthLimits.bloodSugar.max) {
            insights.push("⚠️ High Blood Sugar detected. Monitor for diabetes-related symptoms.");
            insights.push("🩺 Recommended: Avoid sugary drinks, eat fiber-rich foods (vegetables, legumes).");
            insights.push("💊 Suggested Medication: Metformin (consult doctor for insulin needs).");
        } else {
            insights.push("✅ Blood Sugar is in a healthy range.");
        }
        setHealthInsights(insights.join("\n"));
    };

    const handlePredict = async () => {
        setLoading(true);
        try {
            const response = await axios.post('http://127.0.0.1:8080/api/ml/analyze', {
                heartRate: parseFloat(heartRate),
                temperature: parseFloat(temperature),
                systolicBP: parseFloat(systolicBP),
                diastolicBP: parseFloat(diastolicBP),
                bloodSugar: parseFloat(bloodSugar),
            });

            const anomalies = response.data.anomalies.join(', ') || "None detected";
            const trends = `
                Heart Rate: ${response.data.trends.heartRate}
                Temperature: ${response.data.trends.temperature}
                Systolic BP: ${response.data.trends.systolicBP}
                Diastolic BP: ${response.data.trends.diastolicBP}
                Blood Sugar: ${response.data.trends.bloodSugar}`;

            setPrediction(response.data.prediction);
            setAnalysisSummary(`**Anomalies**: ${anomalies}\n**Trends**:${trends}`);
            // Generate health insights
            generateHealthInsights();
        } catch (err) {
            showMessage('Error fetching prediction. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const chartData = {
        labels: ['Heart Rate', 'Temperature', 'Systolic BP', 'Diastolic BP', 'Blood Sugar'],
        datasets: [
            {
                label: 'Patient Health Metrics',
                data: [heartRate, temperature, systolicBP, diastolicBP, bloodSugar].map(Number),
                borderColor: 'red',
                borderWidth: 2,
                fill: false,
            },
        ],
    };

    const visualizeHistory = () => {
        if (!metrics.length) {
            showMessage("No metric history available for visualization.");
            return;
        }
        // Sort metrics by timestamp (oldest first)
        const sortedMetrics = [...metrics].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

        // Create a numerical index instead of timestamps (1, 2, 3,...)
        const labels = sortedMetrics.map((_, index) => index + 1);

        // Group values by metric type
        const groupedData = {
            heartRate: [],
            temperature: [],
            systolicBP: [],
            diastolicBP: [],
            bloodSugar: [],
        };
        sortedMetrics.forEach(metric => {
            if (metric.metricType === "Heart Rate") groupedData.heartRate.push(metric.value);
            if (metric.metricType === "Temperature") groupedData.temperature.push(metric.value);
            if (metric.metricType === "Systolic BP") groupedData.systolicBP.push(metric.value);
            if (metric.metricType === "Diastolic BP") groupedData.diastolicBP.push(metric.value);
            if (metric.metricType === "Blood Sugar") groupedData.bloodSugar.push(metric.value);
        });
        // Prepare data for Chart.js
        setChartHistoryData({
            labels,
            datasets: [
                { label: "Heart Rate", data: groupedData.heartRate, borderColor: "red", fill: false },
                { label: "Temp", data: groupedData.temperature, borderColor: "grey", fill: false },
                { label: "Systolic BP", data: groupedData.systolicBP, borderColor: "green", fill: false },
                { label: "Diastolic BP", data: groupedData.diastolicBP, borderColor: "black", fill: false },
                { label: "Blood Sugar", data: groupedData.bloodSugar, borderColor: "pink", fill: false },
            ],
        });
    };

    const handleRowClick = (metric) => {
        switch (metric.metricType) {
            case "Heart Rate":
                setHeartRate(metric.value);
                break;
            case "Temperature":
                setTemperature(metric.value);
                break;
            case "Systolic BP":
                setSystolicBP(metric.value);
                break;
            case "Diastolic BP":
                setDiastolicBP(metric.value);
                break;
            case "Blood Sugar":
                setBloodSugar(metric.value);
                break;
            default:
                showMessage("Unknown metric type.");
                break;
        }
    };

    return (
        <div className="ml-patient-metrics">
            <h2>Analyze Patient Metrics (ML)</h2>

            <div className="patient-metrics">
                <select
                    value={selectedPatientId}
                    onChange={(e) => {
                        setSelectedPatientId(e.target.value);
                        fetchMetrics(e.target.value);
                    }}
                >
                    <option value="" disabled selected>Select a patient</option>
                    {patients.map((patient) => (
                        <option key={patient.id} value={patient.id}>
                            {patient.username} ({patient.email})
                        </option>
                    ))}
                </select>
                <table>
                    <thead>
                    <tr>
                        <th>Type</th>
                        <th>Value</th>
                        <th>Timestamp</th>
                    </tr>
                    </thead>
                    <tbody>
                    {metrics.map((metric) => (
                        <tr key={metric.id} onClick={() => handleRowClick(metric)} style={{cursor: "pointer"}}>
                            <td>{metric.metricType}</td>
                            <td>{metric.value}</td>
                            <td>{metric.timestamp}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                <h5 style={{color: 'darkgreen'}}>
                    <strong>Tip:</strong> Click on a metric row to copy its value to the input fields for analysis.
                </h5>
            </div>

            <div className="metric-inputs">
                <label>Heart Rate
                    <input type="number" value={heartRate} onChange={(e) => setHeartRate(e.target.value)}/>
                </label>
                <label>Temperature
                    <input type="number" value={temperature} onChange={(e) => setTemperature(e.target.value)}/>
                </label>
                <label>Systolic BP
                    <input type="number" value={systolicBP} onChange={(e) => setSystolicBP(e.target.value)}/>
                </label>
                <label>Diastolic BP
                    <input type="number" value={diastolicBP} onChange={(e) => setDiastolicBP(e.target.value)}/>
                </label>
                <label>Blood Sugar
                    <input type="number" value={bloodSugar} onChange={(e) => setBloodSugar(e.target.value)}/>
                </label>
            </div>
            <div className="button-container">
                <button className="analyze-button" onClick={handlePredict} disabled={loading}>
                    {loading ? "Processing..." : "Analyze"}
                </button>
                <button className="analyze-button" onClick={visualizeHistory}>Visualize History</button>
                <button className="send-button" onClick={sendAnalysisSummary}>Send Analysis Summary</button>
                <button className="send-button" onClick={sendHealthInsights}>Send Health Insights</button>
            </div>
            <div className="results-section">
                {prediction && <p><strong>Prediction:</strong> {prediction}</p>}
                <label><strong>Analysis Summary</strong></label>
                <textarea
                    value={analysisSummary}
                    readOnly
                    className="edit-box1"
                />
                <label><strong>Health Insights</strong></label>
                <textarea
                    value={healthInsights}
                    readOnly
                    className="edit-box2"
                />
            </div>
            <Line data={chartData}/>
            <h3>Patient Metrics History</h3>
            {chartHistoryData && <Line data={chartHistoryData}/>}
        </div>
    );
};

export default MLPatientMetrics;