import React, { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsQR from "jsqr";
import "./QrScan.css";

function QrScan() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [qrResult, setQrResult] = useState("");
  const [error, setError] = useState("");
  const [showComplete, setShowComplete] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let stream;
    let animationId;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        scanLoop();
      } catch (err) {
        setError("카메라 접근에 실패했습니다.");
      }
    };

    const scanLoop = () => {
      animationId = requestAnimationFrame(scanLoop);
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas && video.readyState === 4) {
        const ctx = canvas.getContext("2d");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, canvas.width, canvas.height);
        if (code && code.data) {
          handleQr(code.data);
        }
      }
    };

    const handleQr = (data) => {
      if (qrResult) return; // 이미 처리된 경우 중복 방지
      setQrResult(data);

      try {
        const url = new URL(data);
        const place = url.searchParams.get("place");
        if (place) {
          const stamps = JSON.parse(localStorage.getItem("stamps") || "{}");
          stamps[place] = true;
          localStorage.setItem("stamps", JSON.stringify(stamps));
          setShowComplete(true); // 인증 완료 화면 표시
        }
      } catch (e) {
        // QR이 URL이 아니거나 place 파라미터 없음
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [qrResult]);

  if (showComplete) {
    return (
      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <h2>장소 인증이 완료되었습니다!</h2>
        <button
          onClick={() => navigate("/stamp")}
          style={{
            marginTop: "32px",
            padding: "16px 32px",
            fontSize: "1.2rem",
            borderRadius: "16px",
            border: "none",
            background: "#ffe16a",
            cursor: "pointer",
          }}
        >
          스템프 화면으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="qrscan-container">
      <h2 className="qrscan-title">QR 코드 스캔</h2>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="qrscan-video"
        style={{ width: "100%", maxWidth: "400px" }}
      />
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <div className="qrscan-result">
        {qrResult ? (
          <p>결과: {qrResult}</p>
        ) : (
          <p>QR 코드를 카메라에 비춰주세요.</p>
        )}
        {error && <p className="qrscan-error">{error}</p>}
      </div>
    </div>
  );
}

export default QrScan;
