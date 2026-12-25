import { useState } from 'react';
import { AlertTriangle, Bell, Cpu, Flame, Gauge, Thermometer, Waves } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Interactive Browser Simulator for MC208 (Internet of Things Lab).
 * Clearly labeled as a simulation so students without physical Raspberry Pi
 * hardware can test DHT11, Ultrasonic HC-SR04, PIR Motion, MQ-2 Gas, and Servo PWM.
 */
export default function IoTSimulator() {
  const { t } = useLanguage();
  const [temp, setTemp] = useState(29);
  const [humidity, setHumidity] = useState(62);
  const [distance, setDistance] = useState(45);
  const [motionDetected, setMotionDetected] = useState(false);
  const [gasPpm, setGasPpm] = useState(140);
  const [servoAngle, setServoAngle] = useState(90);

  const ultrasonicAlert = distance < 20;
  const gasAlert = gasPpm > 350;
  const tempAlert = temp >= 38;
  // Standard 50Hz hobby servo formula: 2.5% (0 deg) -> 12.5% (180 deg)
  const dutyCycle = (2.5 + (servoAngle / 180) * 10).toFixed(2);

  const mqttPayload = JSON.stringify(
    {
      device_id: 'rpi-sim-01',
      temp_c: temp,
      humidity_pct: humidity,
      distance_cm: distance,
      pir_motion: motionDetected,
      gas_ppm: gasPpm,
      servo_deg: servoAngle,
    },
    null,
    2
  );

  return (
    <section className="iot-sim-card" aria-label="Interactive IoT sensor and actuator simulator">
      <div className="iot-sim-head">
        <div>
          <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Cpu size={18} />
            {t('Interactive IoT Hardware Simulator (MC208)', 'इंटरैक्टिव IoT हार्डवेयर सिम्युलेटर (MC208)')}
          </h2>
          <p className="section-subheading" style={{ marginBottom: 0 }}>
            {t(
              'Practice sensor thresholds, LCD output, PWM duty cycle, and MQTT JSON payloads without physical Raspberry Pi hardware.',
              'बिना वास्तविक Raspberry Pi के सेंसर थ्रेशोल्ड, LCD आउटपुट, PWM ड्यूटी साइकिल और MQTT JSON पेलोड का अभ्यास करें।'
            )}
          </p>
        </div>
        <span className="tag tag-warning">{t('Simulation Mode', 'सिमुलेशन मोड')}</span>
      </div>

      <div className="iot-sim-grid">
        {/* Controls Column */}
        <div className="iot-controls">
          <div className="iot-control-row">
            <label htmlFor="sim-temp">
              <Thermometer size={14} /> DHT11 Temp: <strong>{temp}°C</strong>
            </label>
            <input
              id="sim-temp"
              type="range"
              min="10"
              max="55"
              value={temp}
              onChange={(e) => setTemp(Number(e.target.value))}
            />
          </div>

          <div className="iot-control-row">
            <label htmlFor="sim-hum">
              <Gauge size={14} /> DHT11 Humidity: <strong>{humidity}%</strong>
            </label>
            <input
              id="sim-hum"
              type="range"
              min="20"
              max="95"
              value={humidity}
              onChange={(e) => setHumidity(Number(e.target.value))}
            />
          </div>

          <div className="iot-control-row">
            <label htmlFor="sim-dist">
              <Waves size={14} /> HC-SR04 Distance: <strong>{distance} cm</strong>
            </label>
            <input
              id="sim-dist"
              type="range"
              min="5"
              max="120"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
            />
          </div>

          <div className="iot-control-row">
            <label htmlFor="sim-gas">
              <Flame size={14} /> MQ-2 Gas / Smoke: <strong>{gasPpm} ppm</strong>
            </label>
            <input
              id="sim-gas"
              type="range"
              min="50"
              max="700"
              step="10"
              value={gasPpm}
              onChange={(e) => setGasPpm(Number(e.target.value))}
            />
          </div>

          <div className="iot-control-row">
            <label htmlFor="sim-servo">
              <Cpu size={14} /> Servo PWM Angle: <strong>{servoAngle}°</strong> ({dutyCycle}% duty)
            </label>
            <input
              id="sim-servo"
              type="range"
              min="0"
              max="180"
              value={servoAngle}
              onChange={(e) => setServoAngle(Number(e.target.value))}
            />
          </div>

          <button
            type="button"
            id="sim-pir-toggle"
            className={`btn ${motionDetected ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setMotionDetected((prev) => !prev)}
          >
            <Bell size={15} />
            <span>
              {motionDetected
                ? t('PIR Motion: DETECTED (Click to Reset)', 'PIR मोशन: पता चला (रीसेट करें)')
                : t('Trigger PIR Motion Sensor', 'PIR मोशन सेंसर सक्रिय करें')}
            </span>
          </button>
        </div>

        {/* Live Virtual Output Display */}
        <div className="iot-outputs">
          {/* 16x2 Virtual LCD */}
          <div className="iot-lcd">
            <div className="iot-lcd-line">T:{String(temp).padStart(2, '0')}C  H:{String(humidity).padStart(2, '0')}%  {tempAlert ? 'HOT!' : 'OK  '}</div>
            <div className="iot-lcd-line">D:{String(distance).padStart(3, '0')}cm  GAS:{gasPpm}</div>
          </div>

          {/* Visual Servo Arm + Alert Pills */}
          <div className="iot-visual-row">
            <svg viewBox="0 0 140 85" className="servo-svg" role="img" aria-label="Simulated servo motor arm">
              <path d="M20 70 A50 50 0 0 1 120 70" fill="none" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="4 3" />
              <g transform={`translate(70, 70) rotate(${servoAngle - 180})`}>
                <rect x="0" y="-5" width="46" height="10" rx="5" fill="var(--brand-primary)" />
              </g>
              <circle cx="70" cy="70" r="9" fill="#0f2744" />
              <circle cx="70" cy="70" r="4" fill="#14b8a6" />
              <text x="70" y="16" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontWeight="700">
                {servoAngle}° · {dutyCycle}% PWM
              </text>
            </svg>

            <div className="iot-alert-stack">
              <span className={`tag ${ultrasonicAlert ? 'tag-error' : 'tag-success'}`}>
                {ultrasonicAlert ? 'Buzzer ON (<20cm)' : 'Distance Safe'}
              </span>
              <span className={`tag ${gasAlert ? 'tag-error' : 'tag-success'}`}>
                {gasAlert ? 'MQ-2 Cloud Alert!' : 'Air Normal'}
              </span>
              <span className={`tag ${motionDetected ? 'tag-warning' : 'tag-teal'}`}>
                {motionDetected ? 'SMTP Alert Sent (Sim)' : 'PIR Idle'}
              </span>
            </div>
          </div>

          <pre className="code-block" style={{ fontSize: '0.76rem' }}>
            <code>{mqttPayload}</code>
          </pre>

          {(ultrasonicAlert || gasAlert || tempAlert) && (
            <div className="iot-alert-note">
              <AlertTriangle size={14} />
              <span>Threshold breached — simulated actuator/cloud notification active.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
