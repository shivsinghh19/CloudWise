import React, { useState } from "react";
import "./App.css";

function App() {
  const [recommendation, setRecommendation] = useState(null);
  const [error, setError] = useState("");
  const [traffic, setTraffic] = useState(100);
const [servers, setServers] = useState(2);
const [elasticityCost, setElasticityCost] = useState(500);
const [savedScenarios, setSavedScenarios] = useState(() => {
  return JSON.parse(localStorage.getItem("cloudScenarios") || "[]");
});

  const analyzeWorkload = () => {
    const users = Number(document.querySelector("#users").value);
    const storage = Number(document.querySelector("#storage").value);
    const transfer = Number(document.querySelector("#transfer").value);

    const workload = document.querySelector("#workload").value;

    const osControl = document.querySelector("#osControl").checked;
    const campusData = document.querySelector("#campusData").checked;

    if (
      !Number.isFinite(users) ||
      !Number.isFinite(storage) ||
      !Number.isFinite(transfer) ||
      !Number.isInteger(users) ||
       users < 1 ||
       storage < 0 ||
       transfer < 0 ||
      document.querySelector("#users").value === "" ||
      document.querySelector("#storage").value === "" ||
      document.querySelector("#transfer").value === ""
    ) {
      setError("Please enter valid workload details.");
      setRecommendation(null);
      return;
    }

    const service = osControl ? "IaaS" : "PaaS";

    const deployment = campusData
      ? "Private Cloud"
      : "Public Cloud";
      // Calculate estimated monthly cloud cost
    const estimatedCost =
  (users * 10) +
  (storage * 2) +
  (transfer * 1.5);
  const providerCosts = {
  AWS: Math.round(estimatedCost * 1.10),
  Azure: Math.round(estimatedCost * 1.05),
  GoogleCloud: Math.round(estimatedCost * 0.95)
};

    setError("");
   setRecommendation({
  service,
  deployment,
  workload,
  users,
  storage,
  transfer,
  estimatedCost,
  providerCosts
  
});
    
  };
  // Elasticity Simulator Logic
  const handleTrafficChange = (e) => {
    const value = Number(e.target.value);

    setTraffic(value);

    const requiredServers = Math.max(2, Math.ceil(value / 100));

    setServers(requiredServers);

    setElasticityCost(requiredServers * 250);
  };
  // Save workload scenario
const saveScenario = () => {
  if (!recommendation) return;

  const newScenario = {
    ...recommendation,
    id: Date.now()
  };

  const updatedScenarios = [...savedScenarios, newScenario];

  setSavedScenarios(updatedScenarios);

  localStorage.setItem(
    "cloudScenarios",
    JSON.stringify(updatedScenarios)
  );

  alert("Scenario saved successfully!");
};

// Load saved scenario
const loadScenario = (scenario) => {
  setRecommendation(scenario);

  document.getElementById("users").value = scenario.users;
  document.getElementById("storage").value = scenario.storage;
  document.getElementById("transfer").value = scenario.transfer;
  document.getElementById("workload").value = scenario.workload;
};

// Delete saved scenario
const deleteScenario = (id) => {
  const updatedScenarios = savedScenarios.filter(
    (scenario) => scenario.id !== id
  );

  setSavedScenarios(updatedScenarios);

  localStorage.setItem(
    "cloudScenarios",
    JSON.stringify(updatedScenarios)
  );
};

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>☁ CloudWise</h2>

        <nav>
          <p className="active">Dashboard</p>
          <p>Workload Analysis</p>
          <p>Cost Calculator</p>
          <p
  onClick={() =>
    document.getElementById("elasticity")?.scrollIntoView({
      behavior: "smooth"
    })
  }
  style={{ cursor: "pointer" }}
>
  Elasticity Simulator
</p>
          <p>Saved Scenarios</p>
          <p>Settings</p>
        </nav>

        <div className="sidebar-bottom">
          <p>Cloud Advisor</p>
          <small>Version 1.0</small>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">

        <header>
          <div>
            <h1>Cloud Dashboard</h1>
            <p>Welcome to your cloud cost advisor.</p>
          </div>

          <button className="profile">Admin</button>
        </header>

        {/* Statistics */}
        <section className="stats">

          <div className="card">
            <p>Monthly Cloud Cost</p>
            <h2>
  {recommendation
    ? `₹${recommendation.estimatedCost.toLocaleString("en-IN")}`
    : "Not calculated"}
</h2>
            <span>Estimated cost</span>
          </div>

          <div className="card">
            <p>Active Instances</p>
            <h2>{String(servers).padStart(2, "0")}</h2>
            <span>Currently configured</span>
          </div>

          <div className="card">
            <p>Potential Savings</p>
            <h2>25%</h2>
            <span>Optimization opportunity</span>
          </div>

          <div className="card">
            <p>Cloud Efficiency</p>
            <h2>85%</h2>
            <span>Estimated utilization</span>
          </div>

        </section>

        {/* Workload Form */}
        <section className="workload">

          <h2>Workload Configuration</h2>
          <p>Enter your application requirements.</p>

          <div className="form-grid">

            <div>
              <label>Number of Users</label>
              <input
                id="users"
                type="number"
                placeholder="Enter users"
                min="1"
              />
            </div>

            <div>
              <label>Storage (GB)</label>
              <input
                id="storage"
                type="number"
                placeholder="Enter storage"
                min="0"
              />
            </div>

            <div>
              <label>Data Transfer (GB)</label>
              <input
                id="transfer"
                type="number"
                placeholder="Enter data transfer"
                min="0"
              />
            </div>

            <div>
              <label>Workload Type</label>
              <select id="workload">
                <option>College ERP</option>
                <option>Food Delivery</option>
                <option>E-commerce</option>
                <option>Education Platform</option>
              </select>
            </div>

          </div>

          {/* Additional Requirements */}
          <div className="requirements">

            <label>
              <input type="checkbox" id="osControl" />
              Need OS-level control
            </label>

            <label>
              <input type="checkbox" id="campusData" />
              Data must stay on campus
            </label>

          </div>

          <button className="analyze" onClick={analyzeWorkload}>
            Analyze Workload
             </button>
          {error && (
            <p style={{ color: "red", marginTop: "15px" }}>
              {error}
            </p>
          )}

        </section>

        {/* Recommendation */}
        <section className="recommendation">

          <h2>Cloud Recommendation</h2>

          {!recommendation && (
            <div className="recommend-box">
              <h3>Recommended Service Model</h3>
              <h2>Waiting for Analysis</h2>
              <p>
                Enter your workload details and click
                Analyze Workload to receive a recommendation.
              </p>
            </div>
          )}

          {recommendation && (
            <div className="recommend-box">

              <h3>Analysis Results</h3>

              <h2>{recommendation.service}</h2>

              <p>
                <strong>Deployment:</strong>{" "}
                {recommendation.deployment}
              </p>

              <p>
                <strong>Workload:</strong>{" "}
                {recommendation.workload}
              </p>

              <p>
                <strong>Users:</strong>{" "}
                {recommendation.users}
              </p>

              <p>
                <strong>Storage:</strong>{" "}
                {recommendation.storage} GB
              </p>

              <p>
                <strong>Data Transfer:</strong>{" "}
                {recommendation.transfer} GB
              </p>
              <p>
               <strong>Estimated Monthly Cost:</strong>{" "}
                ₹{recommendation.estimatedCost.toLocaleString("en-IN")}
              </p>
              <h3>Cloud Provider Comparison</h3>

<div className="cost-graph">

  {Object.entries(recommendation.providerCosts).map(
    ([provider, cost]) => (
      <div className="bar-item" key={provider}>

        <p>
          {provider}: ₹{cost.toLocaleString("en-IN")}
        </p>

        <div className="bar-background">
          <div
            className="bar-fill"
            style={{
              width: `${
                (cost /
                  Math.max(
                    ...Object.values(recommendation.providerCosts)
                  )) * 100
              }%`
            }}
          />
        </div>

      </div>
    )
  )}

</div>

              <p>
                Recommendation generated successfully!
              </p>
              <button className="analyze" onClick={saveScenario}>
  Save Scenario
</button>

            </div>
          )}

        </section>
                {/* Elasticity Simulator */}
        <section className="workload" id="elasticity">

          <h2>Elasticity Simulator</h2>
          <p>Adjust traffic to see automatic cloud scaling.</p>

          <div className="form-grid">

            <div>
              <label>Traffic Load (Users)</label>

              <input
                type="range"
                min="100"
                max="2000"
                step="100"
                value={traffic}
                onChange={handleTrafficChange}
              />

              <h3>{traffic} Users</h3>
            </div>

            <div>
              <label>Active Servers</label>
              <h2>{servers}</h2>
            </div>

            <div>
              <label>Estimated Resource Cost</label>
              <h2>₹{elasticityCost.toLocaleString("en-IN")}</h2>
            </div>

          </div>

          <h3>Traffic Scaling Visualization</h3>

<div style={{
  background: "#e5e7eb",
  height: "25px",
  borderRadius: "10px",
  overflow: "hidden",
  margin: "20px 0"
}}>
  <div style={{
    width: `${(traffic / 2000) * 100}%`,
    height: "100%",
    background: "#2563eb",
    transition: "width 0.3s"
  }} />
</div>

<p>Traffic Load: {traffic} / 2000 Users</p>

<p>Active Servers: {servers}</p>

<h3>
  {traffic >= 1500
    ? "High Traffic - Scaling Up"
    : traffic >= 500
    ? "Medium Traffic - Resources Increased"
    : "Normal Traffic - Resources Stable"}
</h3>

        </section>
        {/* Saved Scenarios */}
<section className="workload">

  <h2>Saved Scenarios</h2>

  <p>View and manage your saved cloud configurations.</p>

  {savedScenarios.length === 0 ? (
    <p>No saved scenarios yet. Analyze and save a workload first.</p>
  ) : (
    savedScenarios.map((scenario) => (

      <div className="saved-card" key={scenario.id}>

        <h3>{scenario.workload}</h3>

        <p>Users: {scenario.users}</p>

        <p>Storage: {scenario.storage} GB</p>

        <p>Data Transfer: {scenario.transfer} GB</p>

        <p>
          Monthly Cost: ₹
          {scenario.estimatedCost.toLocaleString("en-IN")}
        </p>

        <button
  type="button"
  className="analyze"
  onClick={() => loadScenario(scenario)}
>
  Load Scenario
</button>

        <button
          className="delete-btn"
          onClick={() => deleteScenario(scenario.id)}
        >
          Delete
        </button>

      </div>

    ))
  )}

</section>

      </main>
    </div>
  );
}

export default App;