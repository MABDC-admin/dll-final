"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Kiosk.module.css";
import { logAttendance } from "@/app/actions/attendance";

export default function KioskClient({ students }: { students: any[] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [toast, setToast] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Clock
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);

    // Camera setup
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => {
          console.error("Camera access denied or unavailable.", err);
        });
    }

    return () => clearInterval(timer);
  }, []);

  const simulateScan = async () => {
    if (students.length === 0) {
      setError("No students in the database to scan.");
      setTimeout(() => setError(null), 3000);
      return;
    }

    setIsScanning(true);
    setToast(null);

    // Simulate AI processing delay
    setTimeout(async () => {
      // Pick a random student for the simulation
      const randomStudent = students[Math.floor(Math.random() * students.length)];
      
      const result = await logAttendance(randomStudent.id);
      
      setIsScanning(false);
      
      if (result.error) {
        setError(result.error);
        setTimeout(() => setError(null), 4000);
      } else if (result.success) {
        setToast({
          student: result.student,
          status: result.status,
          action: result.action,
          time: result.time
        });
        
        // Hide toast after 4 seconds
        setTimeout(() => setToast(null), 4000);
      }
    }, 1500);
  };

  return (
    <div className={styles.kioskContainer}>
      <div className={styles.header}>
        <div className={styles.logo}>LEDGER<span style={{fontWeight: 300}}> KIOSK</span></div>
        <div className={styles.clock}>{time}</div>
      </div>

      <div className={styles.cameraContainer}>
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          muted 
          className={styles.videoFeed}
        ></video>
        
        <div className={styles.scanOverlay}>
          {isScanning && <div className={styles.scanLine}></div>}
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.instruction}>
          {isScanning ? "Scanning facial biometrics..." : "Please face the camera to log your attendance."}
        </div>
        <button 
          onClick={simulateScan} 
          disabled={isScanning}
          className={styles.simBtn}
        >
          Simulate Face Scan
        </button>
      </div>

      {error && (
        <div className={styles.toastError}>
          {error}
        </div>
      )}

      {toast && (
        <div className={styles.toastCard}>
          <div className={styles.toastPhoto}></div>
          <div className={styles.toastName}>{toast.student.name}</div>
          <div className={styles.toastMeta}>{toast.student.gradeLevel} - Section {toast.student.section}</div>
          
          <div className={`${styles.toastStatus} ${toast.status === 'LATE' ? styles.statusLate : styles.statusPresent}`}>
            {toast.action === 'TIMEIN' ? 'TIME IN: ' : 'TIME OUT: '}
            {toast.status}
          </div>
          
          <div className={styles.toastTime}>{toast.time}</div>
        </div>
      )}
    </div>
  );
}
