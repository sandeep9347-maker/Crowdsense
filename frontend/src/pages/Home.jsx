import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "../css/Home.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFolderPlus } from "@fortawesome/free-solid-svg-icons";

function Home() {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [fileName, setFileName] = useState("");

  const [image, setImage] = useState(null);
  const [count, setCount] = useState(null);
  const [resultImage, setResultImage] = useState(null);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type.startsWith("image/")) {
      const imageURL = URL.createObjectURL(file);
      setSelectedImage(imageURL);
      setFileName(file.name);
      setImage(file);
    } else {
      alert("Please select a valid image file");
    }
  };

  const handleUpload = async () => {

    if (!image) {
      alert("Please upload an image first");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    try {

      const response = await fetch("http://127.0.0.1:5000", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      setCount(data.count);
      setResultImage(`http://127.0.0.1:5000/static/uploads/${data.result_image}`);

    } catch (error) {
      console.error("Error:", error);
      alert("Prediction failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="crowd-video-background">
        <video autoPlay loop muted playsInline>
          <source src="/videos/crowd2.mp4" type="video/mp4" />
        </video>
      </div>

      <div className={`home-container ${animate ? "home-enter" : ""}`}>

        <div className="home-header">

          <div className="welcome-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <span>Welcome Back</span>
          </div>

          <h1 className="home-title">Dashboard</h1>
          <p className="home-subtitle">View Results, Predictions</p>
          <div className="title-decoration"></div>

        </div>

        <div className="dashboard-grid">

          <div className="dashboard-card slide-up" style={{ animationDelay: '0.1s' }}>

            <div className="card-icon-wrapper exams">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
            </div>

            <div className="card-content">

              <h2>Uploaded Picture</h2>
              <p>Upload and preview your image.</p>

              <input
                type="file"
                accept="image/*"
                id="imageUploadHome"
                style={{ display: "none" }}
                onChange={handleImageChange}
              />

              <button
                className="dashboard-btn exams-btn"
                onClick={() =>
                  document.getElementById("imageUploadHome").click()
                }
              >
                <span style={{fontSize:"20px"}}>
                  Upload File
                  <p>
                    <FontAwesomeIcon icon={faFolderPlus} beat size="xl" style={{ color: "rgba(198, 210, 62, 1.00)" }}/>
                  </p>
                </span>

                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>

              {fileName && (
                <p style={{ marginTop: "10px", color: "#4CAF50" }}>
                  Selected: {fileName}
                </p>
              )}

              {selectedImage && (
                <div style={{ marginTop: "15px", textAlign: "center" }}>

                  <img
                    src={selectedImage}
                    alt="Preview"
                    style={{
                      width: "100%",
                      maxWidth: "300px",
                      borderRadius: "10px",
                      boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
                    }}
                  />

                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <button
                      style={{
                        marginTop: "15px",
                        padding: "10px 20px",
                        background: "#4F46E5",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer"
                      }}
                      onClick={handleUpload}
                    >
                      Predict Crowd
                    </button>
                  </div>

                </div>
              )}

              {resultImage && (
                <div style={{ marginTop: "20px", textAlign: "center" }}>
                  <img src={resultImage} width="300"/>
                </div>
              )}

            </div>

            <div className="card-decoration"></div>

          </div>

        </div>

        <div className="stats-section fade-in-delayed">

          <div className="stat-card">
            <div className="stat-number">{count !== null ? count : 0}</div>
            <div className="stat-label">Total Predictions</div>
          </div>

          <div className="stat-card">
            <div className="stat-number">85%</div>
            <div className="stat-label">Accuracy</div>
          </div>

        </div>

      </div>
    </>
  );
}

export default Home;