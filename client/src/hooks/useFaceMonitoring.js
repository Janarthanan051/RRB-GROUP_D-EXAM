import { useEffect, useState } from "react";
import * as faceapi from "face-api.js";

export function useFaceMonitoring(active) {
  const [status, setStatus] = useState("Camera idle");
  const [alerts, setAlerts] = useState([]);
  const [cameraReady, setCameraReady] = useState(false);
  const [facePresent, setFacePresent] = useState(true);
  const [multipleFaces, setMultipleFaces] = useState(false);
  const [lookingAway, setLookingAway] = useState(false);

  useEffect(() => {
    if (!active) {
      return undefined;
    }

    let mounted = true;
    let detectionTimer;
    let stream;

    const pushAlert = (message) => {
      setAlerts((current) => {
        if (current.includes(message)) {
          return current;
        }

        return [...current, message];
      });
    };

    async function startMonitoring() {
      try {
        setStatus("Requesting camera access");
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
        if (!mounted) {
          return;
        }

        const video = document.getElementById("monitoring-video");
        if (video) {
          video.srcObject = stream;
          await video.play();
        }

        setCameraReady(true);
        setStatus("Loading face monitoring models");

        try {
          await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
            faceapi.nets.faceLandmark68Net.loadFromUri("/models")
          ]);

          setStatus("Face monitoring active");
          detectionTimer = window.setInterval(async () => {
            const videoElement = document.getElementById("monitoring-video");
            if (!videoElement) {
              return;
            }

            const detections = await faceapi
              .detectAllFaces(videoElement, new faceapi.TinyFaceDetectorOptions())
              .withFaceLandmarks();

            if (detections.length === 0) {
              setFacePresent(false);
              setMultipleFaces(false);
              setLookingAway(false);
              pushAlert("Face not detected");
              return;
            }

            if (detections.length > 1) {
              setFacePresent(true);
              setMultipleFaces(true);
              setLookingAway(false);
              pushAlert("Multiple persons detected");
              return;
            }

            const detection = detections[0];
            const box = detection.detection.box;
            const centerX = box.x + box.width / 2;
            const centerY = box.y + box.height / 2;
            const offCenter = centerX < box.width * 0.35 || centerX > box.width * 1.35 || centerY < box.height * 0.35;

            setFacePresent(true);
            setMultipleFaces(false);
            setLookingAway(offCenter);

            if (offCenter) {
              pushAlert("Suspicious activity");
            }
          }, 3000);
        } catch (error) {
          setStatus("Camera active, model files not found");
        }
      } catch (error) {
        if (mounted) {
          setStatus("Camera permission denied");
          pushAlert("Camera access blocked");
        }
      }
    }

    startMonitoring();

    return () => {
      mounted = false;
      if (detectionTimer) {
        window.clearInterval(detectionTimer);
      }
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [active]);

  return { status, alerts, cameraReady, facePresent, multipleFaces, lookingAway };
}
