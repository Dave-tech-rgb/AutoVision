import React, { useState } from "react";
import CardGrid from "../components/CardGrid.jsx";
import "./DeviceManagement.css";

function DeviceManagement() {
  const [devices, setDevices] = useState([
    { id: 1, name: "Camera 1", location: "Entrance", status: "Online" },
    { id: 2, name: "Camera 2", location: "Parking Lot", status: "Offline" },
  ]);

  const [newDevice, setNewDevice] = useState({ name: "", location: "" });
  const [search, setSearch] = useState("");

  const addDevice = () => {
    if (!newDevice.name.trim() || !newDevice.location.trim()) {
      alert("Please enter both name and location!");
      return;
    }

    const device = {
      id: Date.now(),
      name: newDevice.name,
      location: newDevice.location,
      status: "Online",
    };

    setDevices([...devices, device]);
    setNewDevice({ name: "", location: "" });
  };

  const deleteDevice = (id) => {
    setDevices(devices.filter((d) => d.id !== id));
  };

  const toggleStatus = (id) => {
    setDevices(
      devices.map((d) =>
        d.id === id
          ? { ...d, status: d.status === "Online" ? "Offline" : "Online" }
          : d
      )
    );
  };

  const filteredDevices = devices.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="device-management">
      <h1>Device Management</h1>

      {/* Search bar */}
      <div className="device-search">
        <input
          type="text"
          placeholder="Search devices..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Add Device Form */}
      <div className="device-form">
        <input
          type="text"
          placeholder="Camera Name"
          value={newDevice.name}
          onChange={(e) => setNewDevice({ ...newDevice, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Location"
          value={newDevice.location}
          onChange={(e) =>
            setNewDevice({ ...newDevice, location: e.target.value })
          }
        />
        <button onClick={addDevice}>Add Camera</button>
      </div>

      {/* Device Cards */}
      <CardGrid
        title="Registered Cameras"
        data={filteredDevices}
        renderItem={(device) => (
          <>
            <h3>{device.name}</h3>
            <p>Location: {device.location}</p>
            <p>
              Status:{" "}
              <span className="status-indicator">
                <span
                  className={`status-circle ${
                    device.status === "Online" ? "online" : "offline"
                  }`}
                ></span>
                {device.status}
              </span>
            </p>

            <div className="device-actions">
              <button onClick={() => toggleStatus(device.id)}>
                Toggle Status
              </button>
              <button
                className="delete-btn"
                onClick={() => deleteDevice(device.id)}
              >
                Delete
              </button>
            </div>
          </>
        )}
      />
    </div>
  );
}

export default DeviceManagement;
