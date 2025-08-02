import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default icon issue in React-Leaflet for markers
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const Maps = () => {
  const [members, setMembers] = useState([]);
  const defaultCenter = [10.066499, 124.508384]; // fallback center
  const zoom = 13;

  // Function to fetch members data
  const fetchMembers = () => {
    fetch("https://ormocgrabserver.onrender.com/members")
      .then((res) => res.json())
      .then((data) => {
        const validMembers = data.filter(
          (m) =>
            m.latitude !== null &&
            m.longitude !== null &&
            !isNaN(m.latitude) &&
            !isNaN(m.longitude)
        );
        console.log(validMembers)
        setMembers(validMembers);
      })
      .catch((err) => {
        console.error("Failed to fetch members:", err);
      });
  };

  // Fetch members on component mount
  useEffect(() => {
    fetchMembers();
  }, []);

  // Center the map on the first member if available, otherwise use default
  const center =
    members.length > 0
      ? [members[0].latitude, members[0].longitude]
      : defaultCenter;

    return (
    <div style={{ position: "relative", height: "450px", width: "100%" }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {members.map((member) => (
          <Marker
            key={member.user_name || member.username}
            position={[member.latitude, member.longitude]}
          >
            <Popup>
              <strong>{member.username}</strong>
              <br />
              Lat: {member.latitude.toFixed(6)}, Lon: {member.longitude.toFixed(6)}
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <button
        onClick={fetchMembers}
        style={{
          position: "absolute",
          bottom: "10px",
          left: "50%",
          transform: "translateX(-50%)",
          padding: "8px 16px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "14px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
        }}
      >
        Refresh Locations
      </button>
    </div>
  );
};

export default Maps;
